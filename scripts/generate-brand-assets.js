#!/usr/bin/env node
// Redraws every icon from brand.json: app icon, in-app mark, splash image,
// favicon, the website mark, the Android adaptive icon layers and the reminder icon.
// Run after changing the brand colour:  npm run brand
//
// The icon is "the Hand": three waving flags held like a hand of cards,
// near-black on the brand colour. Geometry here is the single source for the artwork.

const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');
const { PNG } = require('pngjs');
const brand = require('../brand.json');

const ROOT = path.join(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const INK = '#0B0B0D';
const ACCENT = brand.accent;

let clipId = 0;

// A waving flag: top and bottom edges are the same S-curve with amplitude a.
const edge = (x, y, w, a, back) =>
  back
    ? `C ${x + (2 * w) / 3} ${y + a} ${x + w / 3} ${y - a} ${x} ${y}`
    : `C ${x + w / 3} ${y - a} ${x + (2 * w) / 3} ${y + a} ${x + w} ${y}`;
const flagPath = (x, y, w, h, a) => `M ${x} ${y} ${edge(x, y, w, a)} L ${x + w} ${y + h} ${edge(x, y + h, w, a, true)} Z`;

// One flag: ink body with soft corners and a tile-coloured gap around it.
// The front flag carries a Nordic cross that waves with it.
function flag(gap, ink, pattern, x, y, w, h, a, cross) {
  const d = flagPath(x, y, w, h, a);
  let out =
    `<path d="${d}" fill="none" stroke="${gap}" stroke-width="60" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="${ink}" stroke="${ink}" stroke-width="28" stroke-linejoin="round"/>`;
  if (cross) {
    const id = `c${clipId++}`;
    const t = h * 0.22;
    const cy = y + h / 2;
    const band = `M ${x - 40} ${cy - t / 2} ${edge(x - 40, cy - t / 2, w + 80, a)} L ${x + w + 40} ${cy + t / 2} ${edge(x - 40, cy + t / 2, w + 80, a, true)} Z`;
    out +=
      `<clipPath id="${id}"><path d="${d}"/></clipPath>` +
      `<g clip-path="url(#${id})"><path d="${band}" fill="${pattern}"/>` +
      `<rect x="${x + w * 0.3}" y="${y - 100}" width="${t}" height="${h + 200}" fill="${pattern}"/></g>`;
  }
  return out;
}

// "The Hand": three waving flags held like a hand of cards. The back two
// turn about their own centres and sit lower, so nothing pokes out above.
function hand({ tile, ink, pattern, scale = 1 }) {
  const w = 400, h = 272, wave = 70, angle = 24, dx = 150, dy = 72;
  const x = 512 - w / 2, y = 512 - h / 2 - 24, cy = y + h / 2;
  const back = [-1, 1]
    .map((s) => `<g transform="translate(${s * dx} ${dy}) rotate(${s * angle} 512 ${cy})">${flag(tile, ink, pattern, x, y, w, h, wave, false)}</g>`)
    .join('');
  const front = flag(tile, ink, pattern, x, y, w, h, wave, true);
  return `<g transform="translate(512 512) scale(${scale}) translate(-512 -512)">${back}${front}</g>`;
}

function svg({ background, body, rounded = false }) {
  const bg = background
    ? rounded
      ? `<rect width="1024" height="1024" rx="229" fill="${background}"/>`
      : `<rect width="1024" height="1024" fill="${background}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${bg}${body}</svg>`;
}

function render(svgText, size) {
  return new Resvg(svgText, { fitTo: { mode: 'width', value: size } }).render().asPng();
}

// App Store icons must not contain an alpha channel: re-encode as RGB.
function toOpaqueRgb(pngBuffer) {
  const src = PNG.sync.read(pngBuffer);
  return PNG.sync.write(src, { colorType: 2 });
}

function write(name, buf) {
  fs.writeFileSync(path.join(ASSETS, name), buf);
  console.log('wrote assets/' + name);
}

const iconBody = hand({ tile: ACCENT, ink: INK, pattern: ACCENT });

write('icon.png', toOpaqueRgb(render(svg({ background: ACCENT, body: iconBody }), 1024)));
write('splash-icon.png', render(svg({ background: ACCENT, body: iconBody, rounded: true }), 512));
const markPng = render(svg({ background: ACCENT, body: iconBody, rounded: true }), 96);
write('mark.png', markPng);
// The website pages (privacy, support, terms) show the same mark
fs.writeFileSync(path.join(ROOT, 'public', 'mark.png'), markPng);
console.log('wrote public/mark.png');
write('favicon.png', render(svg({ background: ACCENT, body: iconBody, rounded: true }), 64));
// The installable web app (public/manifest.webmanifest): the icon at the sizes
// browsers ask for, and a maskable one with the hand inside the safe zone
function writePublic(name, buf) {
  fs.writeFileSync(path.join(ROOT, 'public', name), buf);
  console.log('wrote public/' + name);
}
writePublic('icon-192.png', toOpaqueRgb(render(svg({ background: ACCENT, body: iconBody }), 192)));
writePublic('icon-512.png', toOpaqueRgb(render(svg({ background: ACCENT, body: iconBody }), 512)));
writePublic('icon-maskable-512.png', toOpaqueRgb(render(svg({ background: ACCENT, body: hand({ tile: ACCENT, ink: INK, pattern: ACCENT, scale: 0.62 }) }), 512)));
writePublic('apple-touch-icon.png', toOpaqueRgb(render(svg({ background: ACCENT, body: iconBody }), 180)));
// Android adaptive icon: the hand inside the safe zone, background is the tile colour
write('android-icon-foreground.png', render(svg({ body: hand({ tile: ACCENT, ink: INK, pattern: ACCENT, scale: 0.62 }) }), 1024));
write('android-icon-background.png', toOpaqueRgb(render(svg({ background: ACCENT, body: '' }), 1024)));
// Monochrome (Android themed icons): white flags with real see-through gaps.
// Drawn white on black, then brightness becomes alpha.
function luminanceToAlpha(pngBuffer) {
  const img = PNG.sync.read(pngBuffer);
  for (let i = 0; i < img.data.length; i += 4) {
    img.data[i + 3] = img.data[i];
    img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
  }
  return PNG.sync.write(img);
}
write('android-icon-monochrome.png', luminanceToAlpha(render(svg({ background: '#000000', body: hand({ tile: '#000000', ink: '#FFFFFF', pattern: '#000000', scale: 0.62 }) }), 1024)));
// Android's status bar icon for the daily reminder: Android keeps only the shape, so it is white on nothing
write('notification-icon.png', luminanceToAlpha(render(svg({ background: '#000000', body: hand({ tile: '#000000', ink: '#FFFFFF', pattern: '#000000' }) }), 96)));
