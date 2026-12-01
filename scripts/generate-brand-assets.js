#!/usr/bin/env node
// Redraws every icon from brand.json: app icon, in-app mark, splash image,
// favicon, the website mark and the Android adaptive icon layers.
// Run after changing the brand colour:  npm run brand
//
// The icon is "the Hand": three flags held like a hand of cards, near-black
// on the brand colour. Geometry here is the single source for the artwork.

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
// One flag card: black body, a tile-coloured gap around it, a black frame
// inside, and a flag pattern drawn in the tile colour.
function card(gap, ink, x, y, w, h, r, face) {
  const id = `c${clipId++}`;
  const inset = 30;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${ink}" stroke="${gap}" stroke-width="18"/>` +
    `<clipPath id="${id}"><rect x="${x + inset}" y="${y + inset}" width="${w - inset * 2}" height="${h - inset * 2}" rx="${Math.max(r - 22, 6)}"/></clipPath>` +
    `<g clip-path="url(#${id})">${face(x + inset, y + inset, w - inset * 2, h - inset * 2)}</g>`
  );
}

function hand({ tile, ink, pattern, scale = 1 }) {
  const thinV = (x, y, w, h) => `<rect x="${x + w * 0.4}" y="${y}" width="${w * 0.2}" height="${h}" fill="${pattern}"/>`;
  const thinH = (x, y, w, h) => `<rect x="${x}" y="${y + h * 0.4}" width="${w}" height="${h * 0.2}" fill="${pattern}"/>`;
  const nordic = (x, y, w, h) =>
    `<rect x="${x}" y="${y + h * 0.4}" width="${w}" height="${h * 0.2}" fill="${pattern}"/>` +
    `<rect x="${x + w * 0.28}" y="${y}" width="${h * 0.2}" height="${h}" fill="${pattern}"/>`;
  const angles = [-22, 0, 22];
  const faces = [thinV, nordic, thinH];
  // Outer cards first, the centre card on top
  const cards = [0, 2, 1]
    .map((i) => `<g transform="rotate(${angles[i]} 512 980)">${card(tile, ink, 292, 330, 440, 300, 33, faces[i])}</g>`)
    .join('');
  return `<g transform="translate(512 512) scale(${scale}) translate(-512 -512)">${cards}</g>`;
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
// Android adaptive icon: the hand inside the safe zone, background is the tile colour
write('android-icon-foreground.png', render(svg({ body: hand({ tile: ACCENT, ink: INK, pattern: ACCENT, scale: 0.62 }) }), 1024));
write('android-icon-background.png', toOpaqueRgb(render(svg({ background: ACCENT, body: '' }), 1024)));
write('android-icon-monochrome.png', render(svg({ body: hand({ tile: 'transparent', ink: '#FFFFFF', pattern: 'transparent', scale: 0.62 }) }), 1024));
