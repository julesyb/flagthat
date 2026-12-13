#!/usr/bin/env node
// Makes the web build installable and able to open offline. Runs after
// `expo export --platform web` (see vercel.json and `npm run build:web`):
//  - dist/manifest.webmanifest from app.json (name, description, splash ground)
//  - links to it, the theme colours and the iPhone home-screen icon in dist/index.html
//  - dist/sw.js, a service worker holding every file of this build. Its cache
//    is named after a hash of the build, so each deploy installs fresh and
//    clears the last one.
// The icons themselves (public/icon-*.png) are drawn by `npm run brand`.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const app = JSON.parse(fs.readFileSync(path.join(ROOT, 'app.json'), 'utf8')).expo;

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('dist/index.html not found: run `npx expo export --platform web` first');
  process.exit(1);
}

// The light and dark grounds the splash screen uses
const splash = (app.plugins ?? []).find((p) => Array.isArray(p) && p[0] === 'expo-splash-screen')?.[1] ?? {};
const light = splash.backgroundColor ?? '#FFFFFF';
const dark = splash.dark?.backgroundColor ?? light;

const manifest = {
  name: app.web?.name ?? app.name,
  short_name: app.web?.shortName ?? app.name,
  description: app.web?.description ?? '',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: light,
  theme_color: light,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};
fs.writeFileSync(path.join(DIST, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2));

// Safari's own "Get the app" banner on iPhone and iPad. The id comes from
// APP_STORE_URL in config.ts, so the store link lives in one place.
const configTs = fs.readFileSync(path.join(ROOT, 'src/utils/config.ts'), 'utf8');
const appStoreId = (configTs.match(/APP_STORE_URL = '[^']*\/id(\d+)'/) || [])[1];
if (!appStoreId) throw new Error('build-pwa: no App Store id in APP_STORE_URL');

const indexPath = path.join(DIST, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');
if (!html.includes('rel="manifest"')) {
  const head = [
    '<link rel="manifest" href="/manifest.webmanifest"/>',
    `<meta name="theme-color" content="${light}" media="(prefers-color-scheme: light)"/>`,
    `<meta name="theme-color" content="${dark}" media="(prefers-color-scheme: dark)"/>`,
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>',
    '<meta name="apple-mobile-web-app-capable" content="yes"/>',
    `<meta name="apple-mobile-web-app-title" content="${manifest.short_name}"/>`,
    `<meta name="apple-itunes-app" content="app-id=${appStoreId}"/>`,
  ].join('\n');
  html = html.replace('</head>', `${head}\n</head>`);
  fs.writeFileSync(indexPath, html);
}

// Every file of the build, by URL. Not the worker itself, the build's own
// metadata, or the app-link files phones read from the server.
const SKIP = new Set(['sw.js', 'metadata.json']);
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}
const files = walk(DIST)
  .map((f) => path.relative(DIST, f).split(path.sep).join('/'))
  .filter((f) => !SKIP.has(f) && !f.startsWith('.well-known/'))
  .sort();

const hash = crypto.createHash('sha256');
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(DIST, f)));
const version = hash.digest('hex').slice(0, 12);

const toUrl = (f) => (f === 'index.html' ? '/' : '/' + encodeURI(f));
// Without these nothing opens: cached first, all or nothing
const shell = files.filter((f) => f === 'index.html' || f.startsWith('_expo/') || f === 'manifest.webmanifest').map(toUrl);
// Flags, fonts, sounds and the rest: one that fails doesn't stop the others
const rest = files.map(toUrl).filter((u) => !shell.includes(u));

const sw = `// Written by scripts/build-pwa.mjs for build ${version}. Do not edit.
const CACHE = 'flagthat-${version}';
const SHELL = ${JSON.stringify(shell)};
const REST = ${JSON.stringify(rest)};

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL);
    await Promise.allSettled(REST.map((url) => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('flagthat-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Other sites (the game server) and Vercel's own scripts go straight to the network
  if (url.origin !== self.location.origin || url.pathname.startsWith('/_vercel/')) return;

  if (request.mode === 'navigate') {
    // Pages: the network when it answers, so a deploy shows at once; offline, the
    // page itself if it is one of the static pages, otherwise the app
    event.respondWith(fetch(request).catch(async () =>
      (await caches.match(url.pathname + '.html')) || (await caches.match('/'))));
    return;
  }

  // Files: every name carries its build's hash, so a cached copy is always right
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && response.type === 'basic') {
      const cache = await caches.open(CACHE);
      cache.put(request, response.clone());
    }
    return response;
  })());
});
`;
fs.writeFileSync(path.join(DIST, 'sw.js'), sw);

console.log(`build-pwa: manifest, index.html links and sw.js (${files.length} files, cache flagthat-${version})`);
