// Turns flag specs into plain polygons (for drawing) and coarse colour grids
// (for comparing flags). Pure: no React, no platform code.
//
// Every shape is straight-edged: rectangles, triangles, stars and polygons.
// There are no circles or arcs anywhere in procedurally drawn flags.

import { FlagElement, FlagSpec, Hex, Point, UNION_JACK_COLORS } from '../data/flagSpecs';

export interface Shape {
  /** First ring is the outline, any further rings are holes (even-odd fill) */
  rings: Point[][];
  color: Hex;
  /** A small mark on top of the field (star, cross) that must stand out from what is under it */
  emblem: boolean;
}

// ── Geometry ──

const rectRing = (x: number, y: number, w: number, h: number): Point[] => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/**
 * The two diagonals of a box (in pixel units where the flag is ratio x 1),
 * each as a band of thickness d, returned in flag fractions.
 */
function saltireRings(ratio: number, ox: number, oy: number, bw: number, bh: number, d: number): Point[][] {
  const theta = Math.atan2(bh, bw);
  const dx = d / 2 / Math.sin(theta);
  const dy = d / 2 / Math.cos(theta);
  const toFlag = (pts: Point[]): Point[] => pts.map(([x, y]) => [(ox + x) / ratio, oy + y] as const);
  const down: Point[] = [[0, 0], [dx, 0], [bw, bh - dy], [bw, bh], [bw - dx, bh], [0, dy]];
  const up: Point[] = down.map(([x, y]) => [x, bh - y] as const);
  return [toFlag(down), toFlag(up)];
}

function starRing(ratio: number, cx: number, cy: number, r: number, points: number, inner: number, rot: number): Point[] {
  const ring: Point[] = [];
  const start = ((rot - 90) * Math.PI) / 180;
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 === 0 ? r : r * inner;
    const a = start + (i * Math.PI) / points;
    ring.push([cx + (rr * Math.cos(a)) / ratio, cy + rr * Math.sin(a)]);
  }
  return ring;
}

/** Default inner radius so a five-pointed star has straight shoulders */
export const STAR_INNER = 0.382;

function elementShapes(el: FlagElement, ratio: number): Shape[] {
  const plain = (rings: Point[][], color: Hex, emblem = false): Shape => ({ rings, color, emblem });
  switch (el.kind) {
    case 'rect':
      return [plain([rectRing(el.x, el.y, el.w, el.h)], el.color)];
    case 'triangle': {
      const inset = el.inset ?? 0;
      return [plain([[[0, inset], [el.depth, 0.5], [0, 1 - inset]]], el.color)];
    }
    case 'cross': {
      const tx = el.t / ratio;
      return [
        plain([rectRing(0, el.y - el.t / 2, 1, el.t)], el.color),
        plain([rectRing(el.x - tx / 2, 0, tx, 1)], el.color),
      ];
    }
    case 'greekCross': {
      const ax = el.arm / ratio;
      const tx = el.t / ratio;
      return [
        plain([rectRing(el.cx - ax, el.cy - el.t / 2, 2 * ax, el.t)], el.color, true),
        plain([rectRing(el.cx - tx / 2, el.cy - el.arm, tx, 2 * el.arm)], el.color, true),
      ];
    }
    case 'saltire':
      return saltireRings(ratio, 0, 0, ratio, 1, el.t).map((ring) => plain([ring], el.color));
    case 'band': {
      const t = el.t;
      const up: Point[] = [[0, 1], [0, 1 - t], [1 - t, 0], [1, 0], [1, t], [t, 1]];
      const pts = el.dir === 'up' ? up : up.map(([x, y]) => [x, 1 - y] as const);
      return [plain([pts], el.color)];
    }
    case 'star':
      return [plain([starRing(ratio, el.cx, el.cy, el.r, el.points, el.inner ?? STAR_INNER, el.rot ?? 0)], el.color, true)];
    case 'polygon':
      return [plain([el.points, ...(el.holes ?? [])], el.color)];
    case 'unionJack': {
      const { blue, white, red } = UNION_JACK_COLORS;
      const cw = el.w * ratio;
      const ch = el.h;
      const toFlag = (pts: Point[]): Point[] => pts.map(([x, y]) => [x / ratio, y] as const);
      const bar = (t: number, color: Hex): Shape[] => [
        plain([toFlag(rectRing(0, ch / 2 - t / 2, cw, t))], color),
        plain([toFlag(rectRing(cw / 2 - t / 2, 0, t, ch))], color),
      ];
      return [
        plain([rectRing(0, 0, el.w, el.h)], blue),
        ...saltireRings(ratio, 0, 0, cw, ch, ch * 0.2).map((r) => plain([r], white)),
        ...saltireRings(ratio, 0, 0, cw, ch, ch * 0.067).map((r) => plain([r], red)),
        ...bar(ch / 3, white),
        ...bar(ch / 5, red),
      ];
    }
  }
}

/** All shapes of a flag, back to front, in flag fractions (0..1 on both axes) */
export function specToShapes(spec: FlagSpec): Shape[] {
  const { dir, colors, weights } = spec.field;
  const w = weights ?? colors.map(() => 1);
  const total = w.reduce((a, b) => a + b, 0);
  const shapes: Shape[] = [];
  let at = 0;
  colors.forEach((color, i) => {
    const size = w[i] / total;
    const ring = dir === 'h' ? rectRing(0, at, 1, size) : rectRing(at, 0, size, 1);
    shapes.push({ rings: [ring], color, emblem: false });
    at += size;
  });
  for (const el of spec.elements) shapes.push(...elementShapes(el, spec.ratio));
  return shapes;
}

/** Every colour a spec uses, in first-seen order */
export function specColors(spec: FlagSpec): Hex[] {
  const seen = new Set<Hex>();
  for (const s of specToShapes(spec)) seen.add(s.color.toUpperCase());
  return [...seen];
}

// ── Colour ──

export function hexToRgb(hex: Hex): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function colorDistance(a: Hex, b: Hex): number {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

export const COLOR_FAMILIES = [
  'white', 'black', 'grey', 'red', 'maroon', 'orange', 'yellow', 'green', 'teal', 'lightblue', 'blue', 'purple', 'pink', 'brown',
] as const;
export type ColorFamily = (typeof COLOR_FAMILIES)[number];

/** The name a person would give a colour at a glance: two flags that differ only within a family look the same */
export function colorFamily(hex: Hex): ColorFamily {
  let fam = familyCache.get(hex);
  if (!fam) {
    fam = classify(hex);
    familyCache.set(hex, fam);
  }
  return fam;
}

const familyCache = new Map<Hex, ColorFamily>();

function classify(hex: Hex): ColorFamily {
  const [r, g, b] = hexToRgb(hex).map((c) => c / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (l > 0.9 || (s < 0.15 && l > 0.65)) return 'white';
  if (l < 0.1 || (s < 0.2 && l < 0.3)) return 'black';
  if (s < 0.15) return 'grey';
  let hue = 0;
  if (d > 0) {
    if (max === r) hue = ((g - b) / d) % 6;
    else if (max === g) hue = (b - r) / d + 2;
    else hue = (r - g) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  if (hue >= 340 || hue < 15) return l < 0.34 ? 'maroon' : l > 0.7 ? 'pink' : 'red';
  if (hue < 42) return l < 0.4 ? 'brown' : 'orange';
  if (hue < 70) return l < 0.3 ? 'brown' : 'yellow';
  if (hue < 165) return 'green';
  if (hue < 186) return 'teal';
  if (hue < 250) return l >= 0.42 ? 'lightblue' : 'blue';
  if (hue < 290) return 'purple';
  return 'pink';
}

const FAMILY_INDEX: Record<ColorFamily, number> = Object.fromEntries(COLOR_FAMILIES.map((f, i) => [f, i])) as Record<ColorFamily, number>;

// ── Coarse grid for comparing flags ──

export const GRID_COLS = 24;
export const GRID_ROWS = 16;
export const GRID_CELLS = GRID_COLS * GRID_ROWS;

function inRing(x: number, y: number, ring: Point[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export function shapeContains(shape: Shape, x: number, y: number): boolean {
  let inside = false;
  for (const ring of shape.rings) if (inRing(x, y, ring)) inside = !inside;
  return inside;
}

/** Colour of the topmost shape at (x, y), looking only at shapes[0..upTo) */
export function colorAt(shapes: Shape[], x: number, y: number, upTo = shapes.length): Hex | null {
  for (let i = upTo - 1; i >= 0; i--) if (shapeContains(shapes[i], x, y)) return shapes[i].color;
  return null;
}

/** Family index per grid cell, row by row */
export function rasterize(shapes: Shape[]): Uint8Array {
  const out = new Uint8Array(GRID_CELLS);
  const fam = new Map<Hex, number>();
  const boxes = shapes.map((s) => {
    const xs = s.rings[0].map((p) => p[0]);
    const ys = s.rings[0].map((p) => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] as const;
  });
  const topColor = (x: number, y: number): Hex => {
    for (let i = shapes.length - 1; i >= 0; i--) {
      const [x0, y0, x1, y1] = boxes[i];
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && shapeContains(shapes[i], x, y)) return shapes[i].color;
    }
    return '#FFFFFF';
  };
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const color = topColor((c + 0.5) / GRID_COLS, (r + 0.5) / GRID_ROWS);
      let idx = fam.get(color);
      if (idx === undefined) {
        idx = FAMILY_INDEX[colorFamily(color)];
        fam.set(color, idx);
      }
      out[r * GRID_COLS + c] = idx;
    }
  }
  return out;
}

/** The grid and its mirror images (left-right, top-bottom, both) */
export function rasterVariants(grid: Uint8Array): Uint8Array[] {
  const flip = (fx: boolean, fy: boolean): Uint8Array => {
    const out = new Uint8Array(GRID_CELLS);
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        out[r * GRID_COLS + c] = grid[(fy ? GRID_ROWS - 1 - r : r) * GRID_COLS + (fx ? GRID_COLS - 1 - c : c)];
      }
    }
    return out;
  };
  return [grid, flip(true, false), flip(false, true), flip(true, true)];
}

/** Number of cells that differ, stopping early once it passes `limit` */
export function gridDistance(a: Uint8Array, b: Uint8Array, limit = GRID_CELLS): number {
  let diff = 0;
  for (let i = 0; i < GRID_CELLS; i++) {
    if (a[i] !== b[i] && ++diff > limit) return diff;
  }
  return diff;
}
