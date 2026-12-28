// App Store and Google Play screenshots, taken from the web build: node scripts/store-screenshots.mjs [folder,...] [shot,...]
// Run `npm run build:web` first. Needs Playwright with Chromium, python3 with Pillow, and a
// connection (the live game shot opens a real room with three guests).
// Dark mode, a seeded atlas and a 12 day streak; the website's App Store badge is hidden on Home.
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'screenshots');
const PORT = 4174;
const BASE = `http://localhost:${PORT}`;
// Folder: width, height and scale of the screen
const SIZES = {
  iphone: [430, 932, 3],
  'iphone-6.5': [414, 896, 3],
  'iphone-6.3': [402, 874, 3],
  'iphone-6.1': [393, 852, 3],
  'iphone-duo-outer': [466, 678, 3],
  'iphone-duo-inner': [669, 951, 3],
  ipad: [1024, 1366, 2],
  // Google Play likes 9:16: 1080 x 1920, and 1620 x 2880 for both tablet slots
  'android-phone': [432, 768, 2.5],
  'android-tablet': [810, 1440, 2],
};
// Google Play takes eight at most, so these two stay out of its sets
const NOT_ON_PLAY = ['02_games', '10_geofacts'];

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.ttf': 'font/ttf', '.css': 'text/css', '.ico': 'image/x-icon' };
/** The web build, with every unknown path answered by the app (as vercel.json does). */
const server = http.createServer((req, res) => {
  let file = path.join(DIST, decodeURIComponent(new URL(req.url, BASE).pathname));
  if (!file.startsWith(DIST) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, 'index.html');
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const src = fs.readFileSync(path.join(ROOT, 'src/data/countries.ts'), 'utf8');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const cfg = (o) => encodeURIComponent(JSON.stringify(o));

// A player partway through: some flags known, some learning, a few missed
const rows = [...src.matchAll(/id: '([a-z]+)', name: '(?:[^'\\]|\\.)*', region: '([A-Za-z ]+)'/g)].map((m) => ({ id: m[1], region: m[2] }));
function rng(a) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function seedStorage() {
  const r = rng(7); const now = Date.now(); const stats = {};
  const known = { Europe: 0.6, Americas: 0.35, Asia: 0.3, Africa: 0.15, Oceania: 0.25 };
  const big = { us: 2, ca: 2, au: 2, ru: 3, br: 3, in: 3, fr: 3, de: 3, it: 3, es: 3, gb: 3, jp: 3, mx: 3, ar: 2, cn: 2, za: 3, eg: 3, se: 3, no: 3 };
  for (const { id, region } of rows) {
    const x = r(); const k = known[region] ?? 0.3;
    let lvl = big[id] ?? (x < k ? 3 : x < k + 0.15 ? (r() < 0.5 ? 1 : 2) : 0);
    if (lvl === 0 && r() < 0.12) { stats[id] = { right: 1, wrong: 2, rightStreak: 0 }; continue; }
    if (lvl === 0) continue;
    stats[id] = { right: lvl + 1, wrong: lvl === 3 ? 0 : 1, rightStreak: lvl, lastRightAt: now };
  }
  const d = new Date(); const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return {
    '@flagsareus_flag_stats': JSON.stringify(stats),
    '@flagsareus_day_streak': JSON.stringify({ lastDate: today, streak: 12, best: 12 }),
    '@flagsareus_settings': JSON.stringify({ soundEnabled: false, hapticsEnabled: false, dailyReminderEnabled: false, reminderHour: 9, reminderMinute: 0, locale: 'en', themeMode: 'dark', missTips: true, reminderAsked: true, postDaily: false, postDailyTold: true }),
  };
}

let browser;
async function open({ w = 430, h = 932, dpr = 1, seed = 1, storage = seedStorage(), touch = true } = {}) {
  browser ??= await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, colorScheme: 'dark', hasTouch: touch, isMobile: touch, locale: 'en-US', reducedMotion: 'reduce' });
  await ctx.addInitScript(([storage, seed]) => {
    if (!sessionStorage.getItem('__seeded')) { for (const [k, v] of Object.entries(storage)) localStorage.setItem(k, v); sessionStorage.setItem('__seeded', '1'); }
    let a = seed; Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }, [storage, seed]);
  const page = await ctx.newPage();
  return page;
}

const RAD = Math.PI / 180;
const widthAt = (phi) => { const p2 = phi * phi, p4 = p2 * p2; return 0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)); };
const heightAt = (phi) => { const p2 = phi * phi, p4 = p2 * p2; return phi * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4))); };
/** Screen point of a latitude and longitude on the biggest map svg of the page. */
async function mapPoint(page, lat, lng, C = { x: 500, y: 292.857335 }, S = 183.557065) {
  const phi = lat * RAD; const mx = C.x + S * lng * RAD * widthAt(phi), my = C.y - S * heightAt(phi);
  return page.evaluate(([mx, my]) => {
    const svg = [...document.querySelectorAll('svg')].filter((s) => s.getAttribute('viewBox')).sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0];
    const [vx, vy, vw, vh] = svg.getAttribute('viewBox').split(/\s+/).map(Number); const r = svg.getBoundingClientRect();
    const k = Math.min(r.width / vw, r.height / vh);
    return { x: r.left + r.width / 2 + (mx - (vx + vw / 2)) * k, y: r.top + r.height / 2 + (my - (vy + vh / 2)) * k };
  }, [mx, my]);
}

const names = Object.fromEntries([...src.matchAll(/id: '([a-z]+)', name: '((?:[^'\\]|\\.)*)'/g)].map((m) => [m[1], m[2].replace(/\\'/g, "'")]));
/** The country code of the biggest flag on the page. */
const bigFlag = (p) => p.evaluate(() => {
  const imgs = [...document.querySelectorAll('img')].filter((i) => /\/flags[^/]*\/[a-z]{2}\./.test(i.src)).sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width);
  return imgs[0]?.src.match(/\/([a-z]{2})\.[0-9a-f]+\.png/)?.[1];
});

const SHOTS = {
  '01_home': async (o) => {
    const p = await open({ ...o, seed: 1 });
    await p.goto(BASE + '/'); await wait(2500);
    const badge = p.getByLabel('Download on the App Store');
    if (await badge.count()) await badge.first().evaluate((el) => { el.parentElement.style.display = 'none'; });
    return p;
  },
  '02_games': async (o) => {
    const p = await open({ ...o, seed: 1 });
    await p.goto(BASE + '/games'); await wait(2500);
    return p;
  },
  '03_play': async (o) => {
    const p = await open({ ...o, seed: 21 });
    await p.goto(BASE + '/Game?config=' + cfg({ mode: 'medium', category: 'oceania', questionCount: 10 })); await wait(2500);
    for (let i = 0; i < 3; i++) {
      const id = await bigFlag(p);
      await p.getByText(names[id], { exact: true }).click();
      if (i < 2) { await wait(700); if (await p.getByText('Next', { exact: true }).count()) await p.getByText('Next', { exact: true }).click(); else await p.keyboard.press('Enter'); await wait(900); }
    }
    await wait(500);
    return p;
  },
  '04_where_am_i': async (o) => {
    const p = await open({ ...o, seed: 13 });
    await p.goto(BASE + '/WhereAmI?config=' + cfg({ mode: 'whereami', category: 'europe', questionCount: 5, difficulty: 'easy' })); await wait(2500);
    const pt = await mapPoint(p, 46.8, 2.6);
    await p.touchscreen.tap(pt.x, pt.y); await wait(700);
    return p;
  },
  '05_name_them_all': async (o) => {
    const p = await open({ ...o, seed: 1 });
    await p.goto(BASE + '/ListGame?config=' + cfg({ mode: 'list', category: 'all', questionCount: 25, seed: 2082 })); await wait(2500);
    for (const n of ['France', 'Poland', 'Austria', 'Denmark', 'Belgium']) { await p.keyboard.type(n, { delay: 40 }); await p.keyboard.press('Enter'); await wait(500); }
    return p;
  },
  '06_describe_it': async (o) => {
    // A phone draws the round turned a quarter (native only), so take it wide and turn the picture
    const turn = o.w < 768;
    const p = await open({ ...o, ...(turn && { w: o.h, h: o.w }), seed: 12 });
    await p.goto(BASE + '/Describe?timeLimit=120&teams=2&rounds=3'); await wait(2000);
    await p.getByText('Start', { exact: true }).click();
    await p.getByText('Got it', { exact: true }).waitFor({ timeout: 10000 }); await wait(700);
    p.turn = turn;
    return p;
  },
  '09_atlas': async (o) => {
    const p = await open({ ...o, seed: 1 });
    await p.goto(BASE + '/atlas'); await wait(3000);
    return p;
  },
  '10_geofacts': async (o) => {
    const p = await open({ ...o, seed: 1 });
    await p.goto(BASE + '/GeoFacts?difficulty=medium&questionCount=10'); await wait(2500);
    return p;
  },
  '08_more_flags': async (o) => {
    const p = await open({ ...o, seed: 1 });
    await p.goto(BASE + '/browse'); await wait(2500);
    await p.getByText('Countries', { exact: true }).click(); await wait(600);
    await p.getByText('US states', { exact: true }).click(); await wait(1500);
    return p;
  },
  '07_live_with_friends': async (o) => {
    const host = await open({ ...o, seed: 5 });
    await host.goto(BASE + '/'); await wait(2500);
    await host.getByText('Play with friends', { exact: true }).click(); await wait(1500);
    await host.getByText('Questions', { exact: true }).click(); await wait(1500);
    await host.getByText('Create game', { exact: true }).click();
    await host.waitForURL(/\/l\/[A-Za-z]{4,}/, { timeout: 20000 });
    const pin = host.url().split('/l/')[1].split(/[?#]/)[0];
    const guests = [];
    for (const seed of [11, 23, 37]) { const g = await open({ w: 430, h: 932, dpr: 1, seed }); await g.goto(BASE + '/l/' + pin); guests.push(g); }
    await wait(5000);
    await host.getByText('Start', { exact: true }).click();
    await guests[0].getByText(/Answers will be revealed/).waitFor({ timeout: 15000 });
    await wait(1200);
    for (const g of guests.slice(0, 2)) { const id = await bigFlag(g); await g.getByText(names[id], { exact: true }).click(); await wait(300); }
    await host.getByText('2 of 4 answered').waitFor({ timeout: 8000 });
    host.cleanup = () => Promise.all(guests.map((g) => g.context().close()));
    return host;
  },
};

if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error('No web build: run npm run build:web first'); process.exit(1); }
await new Promise((r) => server.listen(PORT, r));
const folders = process.argv[2]?.split(',');
const picked = process.argv[3]?.split(',');
let failed = 0;
for (const [dir, [w, h, dpr]] of Object.entries(SIZES)) {
  if (folders && !folders.includes(dir)) continue;
  const play = dir.startsWith('android-');
  const out = play ? path.join(OUT, 'android', dir.slice('android-'.length)) : path.join(OUT, 'ios', dir);
  fs.mkdirSync(out, { recursive: true });
  for (const [name, take] of Object.entries(SHOTS)) {
    if (picked && !picked.some((s) => name.includes(s))) continue;
    if (play && NOT_ON_PLAY.includes(name)) continue;
    const file = path.join(out, `${name}.png`);
    let done = false;
    for (let attempt = 1; attempt <= 3 && !done; attempt++) {
      try {
        const page = await take({ w, h, dpr });
        await page.screenshot({ path: file });
        if (page.turn) execFileSync('python3', ['-c', 'import sys; from PIL import Image; Image.open(sys.argv[1]).rotate(-90, expand=True).save(sys.argv[1])', file]);
        await page.cleanup?.();
        await page.context().close();
        done = true;
        console.log('ok', path.relative(ROOT, file));
      } catch (e) {
        console.log('retry', path.relative(ROOT, file), e.message.split('\n')[0]);
      }
    }
    if (!done) failed++;
  }
}
await browser?.close();
server.close();
process.exit(failed ? 1 : 0);
