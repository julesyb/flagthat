#!/usr/bin/env node
// Retakes the App Store screenshots in screenshots/ios/, dark mode, seven
// screens at every display size, from the web build in a headless browser.
//
//   npm run build:web
//   npm run screenshots                 every size
//   npm run screenshots -- iphone ipad  only these sizes
//   npm run screenshots -- --out=/tmp/shots --only=04,07 iphone
//
// Needs Playwright with Chromium where Node can find it (it is not a
// dependency of the app), and a connection: the live shot is a real room with
// four players. The player is made up (12 day streak, 84 of 195 countries
// known) and Math.random is seeded, so every size shows the same round.

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

// Points and scale that give each display's App Store pixel size
// (docs/app-store-connect.md)
const DEVICES = {
  'iphone': { width: 430, height: 932, scale: 3 },
  'iphone-6.5': { width: 414, height: 896, scale: 3 },
  'iphone-6.3': { width: 402, height: 874, scale: 3 },
  'iphone-6.1': { width: 393, height: 852, scale: 3 },
  'iphone-duo-outer': { width: 466, height: 678, scale: 3 },
  'iphone-duo-inner': { width: 669, height: 951, scale: 3 },
  'ipad': { width: 1024, height: 1366, scale: 2 },
};
const SHOTS = ['01', '02', '03', '04', '05', '06', '07'];
const ROUND_SEED = 11;
const GUESTS = 3;

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const outRoot = path.resolve(option('out') ?? path.join(ROOT, 'screenshots', 'ios'));
const only = option('only')?.split(',') ?? SHOTS;
const names = args.filter((a) => !a.startsWith('--'));
const devices = names.length ? names : Object.keys(DEVICES);
const unknown = devices.filter((d) => !DEVICES[d]);
if (unknown.length) {
  console.error(`Unknown size: ${unknown.join(', ')}. Sizes: ${Object.keys(DEVICES).join(', ')}`);
  process.exit(1);
}
if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  console.error('No web build in dist/. Run `npm run build:web` first.');
  process.exit(1);
}

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('Playwright not found. Install it outside the app, e.g. `npm i -g playwright && npx playwright install chromium`.');
  process.exit(1);
}

// Every country's id, English name and region, read from the app's own list
const countries = [...fs.readFileSync(path.join(ROOT, 'src/data/countries.ts'), 'utf8')
  .matchAll(/\{ id: '(\w+)', name: (?:'([^']*)'|"([^"]*)"), region: '(\w+)'/g)]
  .map((m) => ({ id: m[1], name: m[2] ?? m[3], region: m[4] }));
const nameOf = Object.fromEntries(countries.map((c) => [c.id, c.name]));

/** A small seeded generator, the same one the pages get as Math.random. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The made-up player: Europe mostly known, Africa mostly new. */
function seedStorage(now) {
  const known = { Europe: 0.75, Americas: 0.45, Asia: 0.3, Africa: 0.15, Oceania: 0.2 };
  const learning = { Europe: 0.15, Americas: 0.3, Asia: 0.3, Africa: 0.25, Oceania: 0.3 };
  const alwaysKnown = ['fr', 'de', 'it', 'es', 'gb', 'us', 'ca', 'br', 'jp', 'au', 'in', 'mx', 'se', 'no'];
  const rnd = mulberry32(7);
  const flagStats = {};
  for (const c of countries) {
    const r = rnd();
    if (alwaysKnown.includes(c.id) || r < known[c.region]) {
      flagStats[c.id] = { wrong: 1, right: 6, rightStreak: 5, lastRightAt: now };
    } else if (r < known[c.region] + learning[c.region]) {
      flagStats[c.id] = { wrong: 2, right: 2, rightStreak: rnd() < 0.5 ? 1 : 2, lastRightAt: now };
    }
  }
  return {
    '@flagsareus_settings': JSON.stringify({ themeMode: 'dark', locale: 'en', soundEnabled: false, hapticsEnabled: false, reminderAsked: true }),
    '@flagsareus_stats': JSON.stringify({ totalGamesPlayed: 48, totalCorrect: 412, totalAnswered: 480, bestStreak: 17, bestTimeAttackScore: 23 }),
    '@flagsareus_flag_stats': JSON.stringify(flagStats),
    '@flagsareus_day_streak': JSON.stringify({ lastDate: new Date(now).toISOString().slice(0, 10), streak: 12, best: 12 }),
  };
}

/** Serves dist/, with index.html for every app route. */
function serve() {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.ico': 'image/x-icon', '.ttf': 'font/ttf', '.css': 'text/css', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.webmanifest': 'application/manifest+json' };
  const server = http.createServer((req, res) => {
    let file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(DIST) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(DIST, 'index.html');
    res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

/** A fresh browser profile at one size: dark, still, seeded. */
async function openPage(browser, base, { width, height, scale }, seed) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    colorScheme: 'dark',
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'UTC',
    hasTouch: true,
  });
  await context.addInitScript((s) => {
    let a = s >>> 0;
    Math.random = () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }, seed);
  await context.addInitScript((data) => {
    if (localStorage.getItem('@screenshots_seeded')) return;
    for (const key of Object.keys(data)) localStorage.setItem(key, data[key]);
    localStorage.setItem('@screenshots_seeded', '1');
  }, seedStorage(Date.now()));
  const page = await context.newPage();
  page.base = base;
  return page;
}

async function capture(browser, base, device, dir) {
  const page = await openPage(browser, base, DEVICES[device], ROUND_SEED);
  const want = (n) => only.includes(n);
  const go = async (route) => { await page.goto(base + route); await page.waitForTimeout(2500); };
  const shot = async (file, settleMs = 900) => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(settleMs);
    await page.screenshot({ path: path.join(dir, `${file}.png`) });
  };
  const pickGame = async (label) => {
    await go('/games');
    await page.getByText(label, { exact: true }).click();
    await page.waitForTimeout(400);
  };
  const flagOnScreen = async (p) => {
    await p.waitForSelector('img[src*="/flags/"]', { timeout: 20000 });
    return p.evaluate(() => document.querySelector('img[src*="/flags/"]').src.match(/flags\/(\w+)\./)[1]);
  };

  if (want('01')) { await go('/'); await shot('01_home', 2400); }
  if (want('03')) { await go('/atlas'); await shot('03_atlas'); }

  // A whole Classic Quiz round, every answer right: the third answer is
  // "a right answer", and the round ends on Results
  if (want('02') || want('07')) {
    await pickGame('Questions');
    await page.getByText('Start quiz').click();
    for (let i = 0; i < 10; i++) {
      await page.waitForFunction((n) => document.body.innerText.includes(`${n} / 10`), i + 1);
      // Think for a second or two, so Results shows human times
      await page.waitForTimeout(900 + ((i * 537) % 1100));
      await page.getByRole('button', { name: nameOf[await flagOnScreen(page)], exact: true }).click();
      // The green row shows only for a moment before the next flag
      if (i === 2 && want('02')) { await page.waitForTimeout(150); await page.screenshot({ path: path.join(dir, '02_play.png') }); }
    }
    // The review list fades in row by row
    if (want('07')) await shot('07_results', 8000);
  }

  if (want('05')) {
    await pickGame('Questions');
    await page.getByRole('button', { name: /^With friends/ }).click();
    await page.getByRole('button', { name: /^Set the rules/ }).click();
    await shot('05_rules');
  }

  if (want('06')) {
    await pickGame('GeoFacts');
    await page.getByRole('button', { name: /^Start/ }).click();
    await shot('06_geofacts', 2400);
  }

  // A real live room: this page hosts, three more join with the PIN, and two
  // of them answer, so the host's question reads "2 of 4 answered"
  if (want('04')) {
    await pickGame('Questions');
    await page.getByRole('button', { name: /^With friends/ }).click();
    await page.getByRole('button', { name: 'Create game' }).click();
    const pinText = page.locator('[aria-label]').filter({ hasText: /^[A-Z0-9]{4,6}$/ }).first();
    await pinText.waitFor({ timeout: 15000 });
    const pin = (await pinText.textContent()).trim();
    const guests = [];
    for (let g = 0; g < GUESTS; g++) {
      // Each guest needs its own seed, or they would all be the same phone
      const guest = await openPage(browser, base, { width: 390, height: 800, scale: 1 }, 1000 + g * 77 + (Date.now() % 1000));
      await guest.goto(`${base}/l/${pin}`);
      guests.push(guest);
    }
    await page.waitForFunction(() => {
      const start = document.querySelector('[aria-label="Start"]');
      return start && start.getAttribute('aria-disabled') !== 'true';
    }, null, { timeout: 30000 });
    await page.waitForTimeout(1500);
    await page.getByRole('button', { name: 'Start', exact: true }).click();
    await flagOnScreen(page);
    for (const [g, guest] of guests.slice(0, 2).entries()) {
      await flagOnScreen(guest);
      const options = guest.getByRole('button').filter({ hasNotText: /^$/ });
      await options.nth((await options.count()) - 1 - g).click();
    }
    await page.waitForFunction(() => document.body.innerText.includes('2 of 4'), null, { timeout: 10000 });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(dir, '04_live_with_friends.png') });
    for (const guest of guests) await guest.context().close();
  }

  await page.context().close();
}

const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
let failed = false;
try {
  for (const device of devices) {
    const dir = path.join(outRoot, device);
    fs.mkdirSync(dir, { recursive: true });
    process.stdout.write(`${device} `);
    await capture(browser, base, device, dir);
    console.log('done');
  }
} catch (err) {
  failed = true;
  console.error(`\n${err.stack ?? err}`);
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
