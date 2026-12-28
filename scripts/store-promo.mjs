// Promotional App Store and Google Play screenshots: node scripts/store-promo.mjs [folder,...] [shot,...]
// Each plain capture in screenshots/ios and screenshots/android (see store-screenshots.mjs) goes
// in a device frame under one short line, on the app's own ground. Written to screenshots/ios-promo
// and screenshots/android-promo.
// Needs Playwright with Chromium. The lines are in LINES below.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = path.join(ROOT, 'screenshots');

// Shot: the line above it. A second array entry is drawn in the accent colour.
const LINES = {
  '01_home': ['Learn every flag', 'in the world'],
  '02_games': ['Nine games,', 'one atlas'],
  '03_play': ['Name the flag,', 'build a streak'],
  '04_where_am_i': ['Find it', 'on the map'],
  '05_name_them_all': ['Name them all', 'from memory'],
  '06_describe_it': ['A party game', 'for the whole room'],
  '07_live_with_friends': ['Play live', 'with friends'],
  '08_more_flags': ['US states, cantons,', 'cities and more'],
  '09_atlas': ['Watch your atlas', 'fill in'],
  '10_geofacts': ['Test what you know', 'about the world'],
};

// Folder: canvas width and height in points, scale, and whether the device is a tablet
const SIZES = {
  iphone: [430, 932, 3, false],
  'iphone-6.5': [414, 896, 3, false],
  'iphone-6.3': [402, 874, 3, false],
  'iphone-6.1': [393, 852, 3, false],
  'iphone-duo-outer': [466, 678, 3, false],
  'iphone-duo-inner': [669, 951, 3, true],
  ipad: [1024, 1366, 2, true],
  'android-phone': [432, 768, 2.5, false],
  'android-tablet': [810, 1440, 2, true],
};

// The app's dark palette (src/utils/theme.ts) and its one accent (brand.json)
const accent = JSON.parse(fs.readFileSync(path.join(ROOT, 'brand.json'), 'utf8')).accent;
const GROUND = '#0b0b0d';
const BEZEL = '#141417';
const EDGE = '#3C3C42';
const TEXT = '#F4F4F5';

const font = fs.readFileSync(path.join(ROOT, 'node_modules/@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf')).toString('base64');

/** One page: the line, then the capture in a frame that fills what is left. */
function pageHtml(w, h, tablet, [first, second], image) {
  // Everything is sized from the canvas, so every device gets the same picture
  const u = Math.min(w, h * 0.5) / 100;
  const title = (tablet ? 8.4 : 9.2) * u;
  const top = h * (tablet ? 0.05 : 0.055);
  const head = title * 2.3;
  const gap = h * 0.035;
  const bottom = h * 0.04;
  const bezel = (tablet ? 1.6 : 2.2) * u;
  const frameH = h - top - head - gap - bottom;
  const screenH = frameH - bezel * 2;
  const screenW = screenH * (w / h);
  const radius = (tablet ? 4 : 9) * u;
  return `<!doctype html><html><head><style>
    @font-face { font-family: Inter; font-weight: 700; src: url(data:font/ttf;base64,${font}); }
    html, body { margin: 0; width: ${w}px; height: ${h}px; background: ${GROUND}; overflow: hidden; }
    h1 { margin: 0; padding-top: ${top}px; height: ${head}px; font: 700 ${title}px/1.15 Inter; letter-spacing: -0.02em; color: ${TEXT}; text-align: center; }
    h1 span { display: block; color: ${accent}; }
    .frame { margin: ${gap}px auto 0; width: ${screenW}px; height: ${screenH}px; padding: ${bezel}px; background: ${BEZEL}; border: 1px solid ${EDGE}; border-radius: ${radius + bezel}px; box-sizing: content-box; }
    .frame img { display: block; width: 100%; height: 100%; border-radius: ${radius}px; }
  </style></head><body>
    <h1>${first}<span>${second}</span></h1>
    <div class="frame"><img src="data:image/png;base64,${image}"></div>
  </body></html>`;
}

const folders = process.argv[2]?.split(',');
const picked = process.argv[3]?.split(',');
const browser = await chromium.launch();
for (const [dir, [w, h, dpr, tablet]] of Object.entries(SIZES)) {
  if (folders && !folders.includes(dir)) continue;
  const [store, folder] = dir.startsWith('android-') ? ['android', dir.slice('android-'.length)] : ['ios', dir];
  const from = path.join(SHOTS, store, folder);
  const to = path.join(SHOTS, `${store}-promo`, folder);
  fs.mkdirSync(to, { recursive: true });
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr });
  const page = await context.newPage();
  for (const [name, line] of Object.entries(LINES)) {
    if (picked && !picked.some((s) => name.includes(s))) continue;
    const capture = path.join(from, `${name}.png`);
    // Google Play takes eight, so its sets leave some out
    if (store === 'android' && !fs.existsSync(capture)) continue;
    const image = fs.readFileSync(capture).toString('base64');
    await page.setContent(pageHtml(w, h, tablet, line, image));
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
    const file = path.join(to, `${name}.png`);
    await page.screenshot({ path: file });
    console.log('ok', path.relative(ROOT, file));
  }
  await context.close();
}
await browser.close();
