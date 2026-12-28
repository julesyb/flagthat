// Google Play's feature graphic, 1024 x 500: node scripts/store-feature.mjs
// The icon in the logo's corner brackets, the wordmark and one line, on the app's dark ground.
// Written to screenshots/android/feature-graphic.png. Needs Playwright with Chromium.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { PNG } = require('pngjs');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'screenshots', 'android', 'feature-graphic.png');
const LINE = 'Learn every flag in the world';

const b64 = (file) => fs.readFileSync(path.join(ROOT, file)).toString('base64');
const { accent } = JSON.parse(fs.readFileSync(path.join(ROOT, 'brand.json'), 'utf8'));
const font = (weight, name) => `@font-face { font-family: Inter; font-weight: ${weight}; src: url(data:font/ttf;base64,${b64(`node_modules/@expo-google-fonts/inter/${name}/Inter_${name}.ttf`)}); }`;

const html = `<!doctype html><html><head><style>
  ${font(700, '700Bold')} ${font(500, '500Medium')}
  html, body { margin: 0; width: 1024px; height: 500px; background: #0B0B0D; }
  body { display: flex; align-items: center; justify-content: center; gap: 64px; font-family: Inter; }
  .frame { position: relative; padding: 28px; }
  .frame img { display: block; width: 208px; height: 208px; border-radius: 46px; }
  .frame i { position: absolute; width: 36px; height: 36px; border: 0 solid ${accent}; }
  .tl { top: 0; left: 0; border-width: 4px 0 0 4px !important; } .tr { top: 0; right: 0; border-width: 4px 4px 0 0 !important; }
  .bl { bottom: 0; left: 0; border-width: 0 0 4px 4px !important; } .br { bottom: 0; right: 0; border-width: 0 4px 4px 0 !important; }
  h1 { margin: 0; font: 700 104px/1 Inter; letter-spacing: -0.03em; color: #F4F4F5; }
  h1 span { color: #8B8D96; }
  p { margin: 24px 0 0 4px; font: 500 32px/1.2 Inter; color: #F4F4F5; }
</style></head><body>
  <div class="frame"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><img src="data:image/png;base64,${b64('assets/icon.png')}"></div>
  <div><h1>flag<span>that</span></h1><p>${LINE}</p></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1024, height: 500 } });
await page.setContent(html);
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
fs.mkdirSync(path.dirname(OUT), { recursive: true });
// Google Play refuses an alpha channel
fs.writeFileSync(OUT, PNG.sync.write(PNG.sync.read(await page.screenshot()), { colorType: 2 }));
await browser.close();
console.log('ok', path.relative(ROOT, OUT));
