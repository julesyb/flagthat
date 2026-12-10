// Fake flags for Flag Impostor, built from real ones.
//
// hard:    a real flag with 2-4 small changes, using only colours real flags use
// medium:  a real layout with bigger changes (another flag's palette, an added
//          triangle, canton, cross or band)
// obvious: a plausible layout in colours no country uses (peach, hot pink, lilac...)
//
// Every result is checked against every real spec (and its mirror images) on a
// coarse colour grid, so a fake is never a near-copy of a real flag.
// Pure and seedable: pass any () => number in [0, 1).

import { FLAG_SPECS, FlagElement, FlagSpec, Hex, Point, StarElement } from '../data/flagSpecs';
import {
  COLOR_FAMILIES, GRID_CELLS, GRID_COLS, GRID_ROWS, Shape, colorAt, colorDistance, colorFamily, gridDistance, rasterVariants, rasterize, shapeContains, specColors, specToShapes,
} from './flagGeometry';

export type Rng = () => number;
export type FakeDifficulty = 'hard' | 'medium' | 'obvious';

export interface FakeFlag {
  spec: FlagSpec;
  difficulty: FakeDifficulty;
  /** The real flag it was built from */
  sourceId: string;
  /** What was changed, for debugging and tests */
  changes: string[];
}

/** Small, fast, seedable PRNG */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const DIFFICULTY_MIX: ReadonlyArray<readonly [FakeDifficulty, number]> = [
  ['hard', 0.6],
  ['medium', 0.3],
  ['obvious', 0.1],
];

export function pickDifficulty(rng: Rng): FakeDifficulty {
  let roll = rng();
  for (const [difficulty, share] of DIFFICULTY_MIX) {
    if (roll < share) return difficulty;
    roll -= share;
  }
  return 'hard';
}

const pick = <T,>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)];
const clone = (spec: FlagSpec): FlagSpec => JSON.parse(JSON.stringify(spec)) as FlagSpec;
const up = (hex: Hex): Hex => hex.toUpperCase();

// ── Real palettes ──

/** Every colour a real flag spec uses */
export const REAL_PALETTE: readonly Hex[] = [...new Set(FLAG_SPECS.flatMap((s) => specColors(s)))];
const REAL_PALETTE_SET = new Set(REAL_PALETTE);

/** Colours that share a flag with the given colour somewhere */
const PARTNERS: ReadonlyMap<Hex, readonly Hex[]> = (() => {
  const map = new Map<Hex, Set<Hex>>();
  for (const s of FLAG_SPECS) {
    const cols = specColors(s);
    for (const a of cols) {
      const set = map.get(a) ?? new Set<Hex>();
      for (const b of cols) if (b !== a) set.add(b);
      map.set(a, set);
    }
  }
  return new Map([...map].map(([k, set]) => [k, [...set]]));
})();

/** Playful colours that no national flag uses */
export const FUN_PALETTE: readonly Hex[] = [
  '#FFB38A', // peach
  '#FF4FA3', // hot pink
  '#C8A2C8', // lilac
  '#1A9E9E', // teal
  '#7B4A2D', // brown
  '#6B2F8A', // purple
  '#9EE6C3', // mint
  '#B5E61D', // lime
  '#FF6F61', // coral
  '#8A8D91', // grey
];

// ── Real flag grids ──

/** Share of grid cells that must differ from every real flag (and its mirrors) */
export const MIN_DIFFERENCE = 0.1;
const TOO_CLOSE = Math.round(GRID_CELLS * MIN_DIFFERENCE);

interface RealGrid { id: string; ratio: number; grids: Uint8Array[] }
let realGrids: RealGrid[] | null = null;
function getRealGrids(): RealGrid[] {
  if (!realGrids) {
    realGrids = FLAG_SPECS.map((s) => ({ id: s.id, ratio: s.ratio, grids: rasterVariants(rasterize(specToShapes(s))) }));
  }
  return realGrids;
}

const RATIO_DEPENDENT = new Set<FlagElement['kind']>(['cross', 'greekCross', 'saltire', 'star', 'unionJack']);

/**
 * The spec's grid as it would look at a given real flag's proportions, so a
 * change of proportions alone never makes a fake (stars and crosses keep
 * their shape on screen, so their footprint depends on the ratio).
 */
function gridsByRatio(spec: FlagSpec): (ratio: number) => Uint8Array {
  if (!spec.elements.some((el) => RATIO_DEPENDENT.has(el.kind))) {
    const grid = rasterize(specToShapes(spec));
    return () => grid;
  }
  const cache = new Map<number, Uint8Array>();
  return (ratio) => {
    let grid = cache.get(ratio);
    if (!grid) {
      grid = rasterize(specToShapes({ ...spec, ratio }));
      cache.set(ratio, grid);
    }
    return grid;
  };
}

/** The real flag that looks most like this spec, with the number of grid cells that differ */
export function closestRealFlag(spec: FlagSpec): { id: string; distance: number } {
  const gridAt = gridsByRatio(spec);
  let best = { id: '', distance: Infinity };
  for (const real of getRealGrids()) {
    const grid = gridAt(real.ratio);
    for (const g of real.grids) {
      const d = gridDistance(grid, g, best.distance);
      if (d < best.distance) best = { id: real.id, distance: d };
    }
  }
  return best;
}

const structureKey = (spec: FlagSpec): string => JSON.stringify([spec.field, spec.elements]).toUpperCase();
let realStructures: Set<string> | null = null;

/** True when the spec is (or is a near-copy or mirror of) a real flag */
export function looksLikeRealFlag(spec: FlagSpec): boolean {
  realStructures ??= new Set(FLAG_SPECS.map(structureKey));
  if (realStructures.has(structureKey(spec))) return true;
  const gridAt = gridsByRatio(spec);
  return getRealGrids().some((real) => {
    const grid = gridAt(real.ratio);
    return real.grids.some((g) => gridDistance(grid, g, TOO_CLOSE) <= TOO_CLOSE);
  });
}

/** Most white a fake may be (Finland, Israel and Georgia sit around 0.6-0.65) */
const MAX_WHITE = 0.7;

/** Index of the topmost shape below `upTo` that covers (x, y), or -1 */
function topShapeAt(shapes: Shape[], x: number, y: number, upTo: number): number {
  const self = shapes[upTo];
  for (let i = upTo - 1; i >= 0; i--) {
    // The other bar of the same cross is part of the same mark
    const sibling = self && shapes[i].emblem && shapes[i].color === self.color;
    if (!sibling && shapeContains(shapes[i], x, y)) return i;
  }
  return -1;
}

/** True when most of a sizeable shape sits on its own colour family (a blue triangle on a blue stripe) */
function blendsIn(shapes: Shape[], i: number): boolean {
  const fam = colorFamily(shapes[i].color);
  let inside = 0;
  let same = 0;
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const x = (c + 0.5) / GRID_COLS;
      const y = (r + 0.5) / GRID_ROWS;
      if (!shapeContains(shapes[i], x, y)) continue;
      inside++;
      const under = colorAt(shapes, x, y, i);
      if (under && colorFamily(under) === fam) same++;
    }
  }
  if (inside < GRID_CELLS * 0.03 || same / inside <= 0.5) return false;
  // A backdrop for something drawn on top (a canton under a star or cross) may match the field
  const ring = shapes[i].rings[0];
  const cx = ring.reduce((a, p) => a + p[0], 0) / ring.length;
  const cy = ring.reduce((a, p) => a + p[1], 0) / ring.length;
  return !shapes.slice(i + 1).some((later) => shapeContains(later, cx, cy));
}

/** Share of a flag's edge a band may span and still read as a thin line */
const THIN_BAND = 0.12;
const EDGE_SAMPLES = 240;

/**
 * True when a thin band has the same colour on both sides (white, a thin orange
 * line, white again). Real flags split two colours with a line, never one colour
 * from itself. Read along the fly edge and the top and bottom edges, where emblems,
 * cantons and hoist triangles rarely reach.
 */
export function hasSplitBand(shapes: Shape[]): boolean {
  const lines: ((t: number) => [number, number])[] = [
    (t) => [0.99, t],
    (t) => [t, 0.01],
    (t) => [t, 0.99],
  ];
  for (const at of lines) {
    const runs: { fam: string; len: number }[] = [];
    for (let k = 0; k < EDGE_SAMPLES; k++) {
      const [x, y] = at((k + 0.5) / EDGE_SAMPLES);
      const fam = colorFamily(colorAt(shapes, x, y) ?? '#FFFFFF');
      const last = runs[runs.length - 1];
      if (last && last.fam === fam) last.len++;
      else runs.push({ fam, len: 1 });
    }
    for (let k = 1; k < runs.length - 1; k++) {
      const thin = runs[k].len < EDGE_SAMPLES * THIN_BAND;
      if (thin && runs[k - 1].fam === runs[k + 1].fam && runs[k - 1].len >= runs[k].len && runs[k + 1].len >= runs[k].len) return true;
    }
  }
  return false;
}

/**
 * Elements stand out from what is under them. Stars and small crosses stay on the flag, stand out from what is under them,
 * and do not straddle another element (a star half on a triangle, half on a stripe).
 */
export function isPlausible(spec: FlagSpec): boolean {
  const shapes = specToShapes(spec);
  const fieldCount = spec.field.colors.length;
  for (let i = fieldCount; i < shapes.length; i++) {
    const s = shapes[i];
    if (!s.emblem) {
      if (blendsIn(shapes, i)) return false;
      continue;
    }
    const ring = s.rings[0];
    const cx = ring.reduce((a, p) => a + p[0], 0) / ring.length;
    const cy = ring.reduce((a, p) => a + p[1], 0) / ring.length;
    const under = topShapeAt(shapes, cx, cy, i);
    if (under >= 0 && colorFamily(shapes[under].color) === colorFamily(s.color)) return false;
    for (const [x, y] of ring) {
      if (x < -0.001 || x > 1.001 || y < -0.001 || y > 1.001) return false;
      const j = topShapeAt(shapes, x, y, i);
      // Every point stands out too: a yellow star whose tips run into a yellow band melts into it
      if (j >= 0 && colorFamily(shapes[j].color) === colorFamily(s.color)) return false;
      if (j !== under && j >= fieldCount && !shapeContains(shapes[j], cx, cy)) return false;
    }
  }
  if (new Set(shapes.map((s) => colorFamily(s.color))).size < 2) return false;
  // A mostly white flag vanishes on a white card
  const grid = rasterize(shapes);
  const white = COLOR_FAMILIES.indexOf('white');
  return grid.filter((f) => f === white).length <= GRID_CELLS * MAX_WHITE;
}

// ── Editing helpers ──

/** Colours the spec sets itself (field and elements, not the fixed Union Jack) */
function ownColors(spec: FlagSpec): Hex[] {
  const seen = new Set<Hex>(spec.field.colors.map(up));
  for (const el of spec.elements) if (el.kind !== 'unionJack') seen.add(up(el.color));
  return [...seen];
}

function recolor(spec: FlagSpec, map: (hex: Hex) => Hex): FlagSpec {
  const out = clone(spec);
  out.field.colors = out.field.colors.map((c) => map(up(c)));
  out.elements = out.elements.map((el) => (el.kind === 'unionJack' ? el : { ...el, color: map(up(el.color)) }));
  return out;
}

const isStar = (el: FlagElement): el is StarElement => el.kind === 'star';

/** A real-flag colour that appears alongside one of these colours, but is not one of them */
function partnerColor(rng: Rng, cols: Hex[]): Hex | null {
  const options = [...new Set(cols.flatMap((c) => PARTNERS.get(c) ?? []))].filter((c) =>
    cols.every((own) => colorFamily(own) !== colorFamily(c)));
  return options.length ? pick(rng, options) : null;
}

/** The field colour under a point (for picking a colour that stands out there) */
function baseColorAt(spec: FlagSpec, x: number, y: number): Hex {
  return colorAt(specToShapes(spec), x, y) ?? '#FFFFFF';
}

function contrastingColor(rng: Rng, spec: FlagSpec, x: number, y: number, palette: Hex[]): Hex {
  const under = colorFamily(baseColorAt(spec, x, y));
  const options = palette.filter((c) => colorFamily(c) !== under);
  return options.length ? pick(rng, options) : under === 'white' ? '#000000' : '#FFFFFF';
}

/** Spots where flags put a star: centre, canton, hoist triangle, fly */
function starAnchors(spec: FlagSpec): { x: number; y: number; r: number }[] {
  const out = [
    { x: 0.5, y: 0.5, r: 0.16 },
    { x: 0.25 / spec.ratio, y: 0.25, r: 0.1 },
    { x: 0.5 / spec.ratio, y: 0.5, r: 0.13 },
    { x: 1 - 0.35 / spec.ratio, y: 0.3, r: 0.1 },
  ];
  for (const el of spec.elements) {
    if (el.kind === 'triangle') out.push({ x: el.depth * 0.33, y: 0.5, r: Math.min(0.13, el.depth * 0.3 * spec.ratio) });
    if (el.kind === 'rect' && el.x === 0 && el.y === 0 && el.w < 0.6) out.push({ x: el.w / 2, y: el.h / 2, r: Math.min(el.h, el.w * spec.ratio) * 0.3 });
  }
  return out;
}

// ── Mutations ──

type Mutation = (spec: FlagSpec, rng: Rng) => FlagSpec | null;

const swapColors: Mutation = (spec, rng) => {
  const cols = ownColors(spec);
  if (cols.length < 2) return null;
  const a = pick(rng, cols);
  const b = pick(rng, cols.filter((c) => c !== a));
  return recolor(spec, (c) => (c === a ? b : c === b ? a : c));
};

/** A colour swapped for a close neighbour from real flags (navy to sky blue, red to maroon, yellow to orange) */
const nearColor: Mutation = (spec, rng) => {
  const cols = ownColors(spec);
  const from = pick(rng, cols);
  const fam = colorFamily(from);
  const near = REAL_PALETTE.filter((c) => colorFamily(c) !== fam && cols.every((own) => colorFamily(own) !== colorFamily(c)))
    .sort((a, b) => colorDistance(from, a) - colorDistance(from, b))
    .slice(0, 4);
  if (!near.length) return null;
  const to = pick(rng, near);
  return recolor(spec, (c) => (c === from ? to : c));
};

/** One colour replaced by a colour that shares a real flag with the others */
const partnerRecolor: Mutation = (spec, rng) => {
  const cols = ownColors(spec);
  const from = pick(rng, cols);
  const to = partnerColor(rng, cols.filter((c) => c !== from));
  return to ? recolor(spec, (c) => (c === from ? to : c)) : null;
};

const reverseStripes: Mutation = (spec) => {
  const { colors, weights } = spec.field;
  if (colors.length < 2 || colors.join() === [...colors].reverse().join()) return null;
  const out = clone(spec);
  out.field.colors = [...colors].reverse();
  if (weights) out.field.weights = [...weights].reverse();
  return out;
};

const rotateStripes: Mutation = (spec, rng) => {
  const { colors } = spec.field;
  if (colors.length < 3 || new Set(colors).size < 3) return null;
  const out = clone(spec);
  const k = rng() < 0.5 ? 1 : colors.length - 1;
  out.field.colors = colors.map((_, i) => colors[(i + k) % colors.length]);
  return out;
};

const addStripe: Mutation = (spec, rng) => {
  const { colors } = spec.field;
  if (colors.length > 4 || (colors.length === 1 && spec.elements.length > 0)) return null;
  const extra = colors.length >= 2 && rng() < 0.4 ? colors[colors.length - 2] : partnerColor(rng, ownColors(spec));
  if (!extra) return null;
  const out = clone(spec);
  const at = pick(rng, [0, colors.length]);
  out.field.colors.splice(at, 0, extra);
  delete out.field.weights;
  if (out.field.colors.some((c, i) => i > 0 && c === out.field.colors[i - 1])) return null;
  return out;
};

const removeStripe: Mutation = (spec, rng) => {
  const { colors, weights } = spec.field;
  if (colors.length < 3 || colors.length > 7) return null;
  const out = clone(spec);
  const at = Math.floor(rng() * colors.length);
  out.field.colors.splice(at, 1);
  if (weights) out.field.weights = weights.filter((_, i) => i !== at);
  if (out.field.colors.some((c, i) => i > 0 && c === out.field.colors[i - 1])) return null;
  return out;
};

/** Horizontal stripes become vertical (or the other way), when nothing on top depends on the direction */
const flipOrientation: Mutation = (spec) => {
  if (spec.field.colors.length < 2) return null;
  if (spec.elements.some((el) => el.kind !== 'star' && el.kind !== 'greekCross')) return null;
  const out = clone(spec);
  out.field.dir = spec.field.dir === 'h' ? 'v' : 'h';
  return out;
};

const moveStar: Mutation = (spec, rng) => {
  const stars = spec.elements.filter(isStar);
  if (!stars.length || stars.length > 3) return null;
  const s = pick(rng, stars);
  const anchors = starAnchors(spec).filter((a) => Math.abs(a.x - s.cx) + Math.abs(a.y - s.cy) > 0.15);
  if (!anchors.length) return null;
  const a = pick(rng, anchors);
  const out = clone(spec);
  out.elements = spec.elements.map((el) => (el === s ? { ...s, cx: a.x, cy: a.y, r: Math.min(s.r, a.r * 1.2), rot: 0 } : el));
  return out;
};

const addStar: Mutation = (spec, rng) => {
  if (spec.elements.filter(isStar).length > 2) return null;
  const a = pick(rng, starAnchors(spec));
  const color = contrastingColor(rng, spec, a.x, a.y, ['#FFFFFF', '#FFFFFF', '#FCD116', ...ownColors(spec)]);
  const roll = rng();
  const points = roll < 0.8 ? 5 : roll < 0.9 ? 6 : 7;
  const out = clone(spec);
  const el: StarElement = { kind: 'star', cx: a.x, cy: a.y, r: a.r * (0.8 + rng() * 0.4), points, color };
  out.elements.push(el);
  return out;
};

const removeStar: Mutation = (spec, rng) => {
  const stars = spec.elements.filter(isStar);
  if (!stars.length) return null;
  const out = clone(spec);
  const all = stars.length > 1 && rng() < 0.5;
  const victim = pick(rng, stars);
  out.elements = spec.elements.filter((el) => (all ? !isStar(el) : el !== victim));
  return out;
};

const shiftCross: Mutation = (spec, rng) => {
  if (!spec.elements.some((el) => el.kind === 'cross')) return null;
  const centred = rng() < 0.5;
  const scale = centred ? 1 : pick(rng, [0.6, 1.5]);
  const out = clone(spec);
  out.elements = spec.elements.map((el) =>
    el.kind === 'cross' ? { ...el, x: centred ? (el.x < 0.45 ? 0.5 : 0.36) : el.x, t: Math.min(0.4, el.t * scale) } : el);
  return out;
};

const RATIOS = [1.25, 1.5, 5 / 3, 2] as const;

/** Stripe widths, triangle depth, canton, star and band sizes, or the flag's proportions */
const proportions: Mutation = (spec, rng) => {
  const out = clone(spec);
  const options: (() => boolean)[] = [];
  const n = spec.field.colors.length;
  if (n === 3 || n === 2) {
    options.push(() => {
      const presets = n === 3 ? [[1, 2, 1], [2, 1, 1], [1, 1, 2], [1, 3, 1]] : [[2, 1], [1, 2], [3, 1]];
      const current = (spec.field.weights ?? []).join();
      const choices = presets.filter((p) => p.join() !== current);
      out.field.weights = rng() < 0.3 && spec.field.weights ? undefined : pick(rng, choices);
      if (!out.field.weights) delete out.field.weights;
      return true;
    });
  }
  const scaleAll = (kind: FlagElement['kind'], fn: (el: FlagElement, k: number) => FlagElement) => {
    if (!spec.elements.some((el) => el.kind === kind)) return;
    options.push(() => {
      const k = pick(rng, [0.6, 1.6]);
      out.elements = out.elements.map((el) => (el.kind === kind ? fn(el, k) : el));
      return true;
    });
  };
  scaleAll('triangle', (el, k) => (el.kind === 'triangle' ? { ...el, depth: Math.min(1, Math.max(0.15, el.depth * k)) } : el));
  scaleAll('star', (el, k) => (el.kind === 'star' ? { ...el, r: Math.min(0.4, el.r * k) } : el));
  scaleAll('band', (el, k) => (el.kind === 'band' ? { ...el, t: Math.min(0.6, el.t * k) } : el));
  scaleAll('rect', (el, k) => (el.kind === 'rect' && el.x === 0 && el.y === 0 && el.h < 1
    ? { ...el, w: Math.min(0.6, el.w * k), h: Math.min(0.75, el.h * k) } : el));
  if (!options.length) return null;
  pick(rng, options)();
  out.ratio = pick(rng, RATIOS.filter((r) => Math.abs(r - spec.ratio) > 0.01));
  return out;
};

// Bigger changes (medium)

const addTriangle: Mutation = (spec, rng) => {
  const depth = pick(rng, [0.25, 1 / 3, 0.4, 0.5]);
  const clear = (el: FlagElement) => el.kind === 'star' && el.cx - el.r / spec.ratio > depth + 0.05;
  if (spec.field.dir !== 'h' || !spec.elements.every(clear)) return null;
  const color = partnerColor(rng, ownColors(spec));
  if (!color) return null;
  const out = clone(spec);
  out.elements.unshift({ kind: 'triangle', depth, color });
  if (rng() < 0.5) out.elements.push({ kind: 'star', cx: depth * 0.33, cy: 0.5, r: 0.1, points: 5, color: contrastingColor(rng, out, depth * 0.33, 0.5, ['#FFFFFF', '#FCD116']) });
  return out;
};

const addCanton: Mutation = (spec, rng) => {
  if (spec.field.dir !== 'h' || spec.elements.length > 0) return null;
  const color = partnerColor(rng, ownColors(spec)) ?? '#002868';
  const n = spec.field.colors.length;
  const hh = n >= 4 ? Math.ceil(n / 2) / n : 0.5;
  const w = Math.min(0.5, (hh * pick(rng, [1, 1.3])) / spec.ratio);
  const out = clone(spec);
  out.elements.push({ kind: 'rect', x: 0, y: 0, w, h: hh, color });
  if (rng() < 0.7) out.elements.push({ kind: 'star', cx: w / 2, cy: hh / 2, r: hh * 0.3, points: 5, color: contrastingColor(rng, out, w / 2, hh / 2, ['#FFFFFF', '#FCD116']) });
  return out;
};

const addHoistBand: Mutation = (spec, rng) => {
  if (spec.field.dir !== 'h' || spec.field.colors.length < 2 || spec.elements.length > 0) return null;
  const color = partnerColor(rng, ownColors(spec));
  if (!color) return null;
  const out = clone(spec);
  out.elements.push({ kind: 'rect', x: 0, y: 0, w: pick(rng, [0.25, 1 / 3]), h: 1, color });
  return out;
};

const addFimbriation: Mutation = (spec, rng) => {
  const { colors, weights } = spec.field;
  if (colors.length !== 3 || weights) return null;
  const line = colors.every((c) => colorFamily(c) !== 'white') ? '#FFFFFF' : pick(rng, ['#000000', '#FCD116']);
  if (colors.some((c) => colorFamily(c) === colorFamily(line))) return null;
  const out = clone(spec);
  out.field.colors = [colors[0], line, colors[1], line, colors[2]];
  out.field.weights = [5, 1, 5, 1, 5];
  return out;
};

const addCross: Mutation = (spec, rng) => {
  if (spec.field.colors.length > 2 || spec.elements.length > 0) return null;
  const color = contrastingColor(rng, spec, 0.36, 0.5, ['#FFFFFF', '#FCD116', ...ownColors(spec), ...REAL_PALETTE.slice(0, 20)]);
  const x = pick(rng, [0.36, 0.5]);
  const out = clone(spec);
  out.elements.push({ kind: 'cross', x, y: 0.5, t: 0.22, color });
  if (rng() < 0.4) {
    const inner = partnerColor(rng, [color, ...ownColors(spec)]);
    if (inner) out.elements.push({ kind: 'cross', x, y: 0.5, t: 0.11, color: inner });
  }
  return out;
};

/** A diagonal band across a plain or two-colour field (two colours become the triangles either side) */
const addBand: Mutation = (spec, rng) => {
  const { colors, dir: stripeDir } = spec.field;
  if (spec.elements.length > 0 || colors.length > 2 || (colors.length === 2 && stripeDir !== 'h')) return null;
  const color = partnerColor(rng, ownColors(spec));
  if (!color) return null;
  const dir = rng() < 0.5 ? 'up' : 'down';
  const out = clone(spec);
  out.field = { dir: 'h', colors: [colors[0]] };
  if (colors.length === 2) {
    const corner: Point[] = dir === 'up' ? [[1, 0], [1, 1], [0, 1]] : [[0, 0], [0, 1], [1, 1]];
    out.elements.push({ kind: 'polygon', points: corner, color: colors[1] });
  }
  if (rng() < 0.6) {
    const edge = [colors[0], colors[1] ?? colors[0], color].some((c) => colorFamily(c) === 'white') ? '#FCD116' : '#FFFFFF';
    out.elements.push({ kind: 'band', dir, t: 0.4, color: edge });
  }
  out.elements.push({ kind: 'band', dir, t: 0.3, color });
  return out;
};

const removeElement: Mutation = (spec, rng) => {
  const candidates = spec.elements.filter((el) => el.kind !== 'star');
  if (!candidates.length) return null;
  const victim = pick(rng, candidates);
  const out = clone(spec);
  out.elements = spec.elements.filter((el) => el !== victim);
  return out;
};

/** Same layout, another real flag's colours */
const transplantPalette: Mutation = (spec, rng) => {
  const cols = ownColors(spec);
  const donor = pick(rng, FLAG_SPECS.filter((s) => s.id !== spec.id && ownColors(s).length >= Math.min(2, cols.length)));
  const palette = ownColors(donor);
  const offset = Math.floor(rng() * palette.length);
  return recolor(spec, (c) => palette[(cols.indexOf(c) + offset) % palette.length]);
};

const HARD_MUTATIONS: Record<string, Mutation> = {
  swapColors, nearColor, partnerRecolor, reverseStripes, rotateStripes, addStripe, removeStripe, flipOrientation,
  moveStar, addStar, removeStar, shiftCross, proportions,
};

const MEDIUM_MUTATIONS: Record<string, Mutation> = {
  transplantPalette, addTriangle, addCanton, addHoistBand, addFimbriation, addCross, addBand, removeElement,
};

/** Apply `count` different mutations, picked at random from those that fit */
function mutate(spec: FlagSpec, rng: Rng, pool: Record<string, Mutation>, count: number, changes: string[]): FlagSpec {
  let current = spec;
  const names = Object.keys(pool);
  const used = new Set<string>();
  for (let tries = 0; used.size < count && tries < 30; tries++) {
    const name = pick(rng, names);
    if (used.has(name)) continue;
    const next = pool[name](current, rng);
    if (!next) continue;
    current = next;
    used.add(name);
    changes.push(name);
  }
  return current;
}

function funRecolor(spec: FlagSpec, rng: Rng): FlagSpec {
  const cols = ownColors(spec);
  const fun = [...FUN_PALETTE];
  for (let i = fun.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [fun[i], fun[j]] = [fun[j], fun[i]];
  }
  const keepIndex = Math.floor(rng() * cols.length);
  const map = new Map<Hex, Hex>();
  let next = 0;
  cols.forEach((c, i) => {
    const fam = colorFamily(c);
    // Keep one white or black (or nothing) so the layout still reads as a flag
    const keep = i !== keepIndex && cols.length > 1 && (fam === 'white' || fam === 'black') && rng() < 0.6;
    map.set(c, keep ? c : fun[next++ % fun.length]);
  });
  return recolor(spec, (c) => map.get(c) ?? c);
}

function buildCandidate(rng: Rng, difficulty: FakeDifficulty): FakeFlag {
  const source = pick(rng, FLAG_SPECS);
  const changes: string[] = [];
  let spec: FlagSpec;
  if (difficulty === 'hard') {
    spec = mutate(source, rng, HARD_MUTATIONS, 2 + Math.floor(rng() * 3), changes);
  } else if (difficulty === 'medium') {
    spec = mutate(source, rng, MEDIUM_MUTATIONS, 1, changes);
    spec = mutate(spec, rng, { ...HARD_MUTATIONS, ...MEDIUM_MUTATIONS }, 1 + Math.floor(rng() * 2), changes);
  } else {
    spec = funRecolor(source, rng);
    changes.push('funPalette');
    if (rng() < 0.5) spec = mutate(spec, rng, HARD_MUTATIONS, 1, changes);
  }
  return { spec: { ...spec, id: `fake-${source.id}` }, difficulty, sourceId: source.id, changes };
}

/**
 * On a white card a white edge stripe disappears, so green-white-orange-white
 * reads as Ireland. Returns the plain-stripe flag without its white edges.
 */
function withoutWhiteEdges(spec: FlagSpec): FlagSpec | null {
  const { colors, weights } = spec.field;
  if (spec.elements.length > 0 || colors.length < 2) return null;
  const white = (c: Hex) => colorFamily(c) === 'white';
  let from = 0;
  let to = colors.length;
  while (from < to && white(colors[from])) from++;
  while (to > from && white(colors[to - 1])) to--;
  if ((from === 0 && to === colors.length) || to - from < 1) return null;
  const field = { ...spec.field, colors: colors.slice(from, to) };
  if (weights) field.weights = weights.slice(from, to);
  else delete field.weights;
  return { ...spec, field };
}

/*
 * Fakes mix parts of real flags, so by chance one could land on a flag people
 * know as a hate symbol. Children from every background play this, so these
 * are never dealt. Circles are already never drawn (no Nazi disc, no rising
 * sun, no Celtic cross), and nothing makes hooked or rune shapes.
 */
export type OffensiveFlag = 'imperialTricolour' | 'warFlagCross' | 'confederate' | 'invertedPentagram' | 'blackStandard';

const reds = new Set(['red', 'maroon']);

/** Why a flag would read as a hate symbol, or null when it doesn't. */
export function offensiveFlag(spec: FlagSpec): OffensiveFlag | null {
  const field = spec.field.colors.map(colorFamily);
  const families = new Set(specColors(spec).map(colorFamily));
  const isRed = (f: string) => reds.has(f);
  // Black, white and red top to bottom (or hoist to fly): the old German imperial flag, flown by neo-Nazis
  if (field.length === 3 && field[0] === 'black' && field[1] === 'white' && isRed(field[2])) return 'imperialTricolour';
  // Only black, white and red with a cross on it: the Nazi war flag, the Iron Cross
  const onlyBlackWhiteRed = [...families].every((f) => f === 'black' || f === 'white' || isRed(f));
  const hasCross = spec.elements.some((el) => el.kind === 'cross' || el.kind === 'greekCross' || el.kind === 'saltire');
  if (onlyBlackWhiteRed && families.has('black') && [...families].some(isRed) && hasCross) return 'warFlagCross';
  // A blue saltire over red: the Confederate battle flag
  if (field.some(isRed) && spec.elements.some((el) => el.kind === 'saltire' && colorFamily(el.color) === 'blue')) return 'confederate';
  // A five-point star with a point straight down reads as an upside-down pentagram
  if (spec.elements.some((el) => el.kind === 'star' && el.points === 5 && (((el.rot ?? 0) % 72) + 72) % 72 === 36)) return 'invertedPentagram';
  // A black field with only white marks: the black standard of jihadist groups
  if (field.every((f) => f === 'black') && spec.elements.length > 0
    && spec.elements.every((el) => el.kind !== 'unionJack' && colorFamily(el.color) === 'white')) return 'blackStandard';
  return null;
}

function isValid(fake: FakeFlag): boolean {
  const { spec, difficulty, changes } = fake;
  if (!changes.length) return false;
  if (offensiveFlag(spec)) return false;
  if (difficulty === 'hard' && specColors(spec).some((c) => !REAL_PALETTE_SET.has(c))) return false;
  if (difficulty === 'obvious' && !specColors(spec).some((c) => FUN_PALETTE.includes(c))) return false;
  if (!isPlausible(spec) || looksLikeRealFlag(spec)) return false;
  // One colour split by a thin line only where the real flag does it (Denmark, Nauru)
  const source = FLAG_SPECS.find((f) => f.id === fake.sourceId);
  if (hasSplitBand(specToShapes(spec)) && !(source && hasSplitBand(specToShapes(source)))) return false;
  const trimmed = withoutWhiteEdges(spec);
  if (!trimmed) return true;
  // Without its white edges it must still read as a flag, and not as a real one
  return new Set(trimmed.field.colors.map(colorFamily)).size >= 2 && !looksLikeRealFlag(trimmed);
}

/** Used only if every attempt fails, which the tests show does not happen in practice */
export const FALLBACK_FAKE: FakeFlag = {
  spec: {
    id: 'fake-fallback',
    ratio: 1.5,
    field: { dir: 'h', colors: ['#1A9E9E'] },
    elements: [{ kind: 'cross', x: 0.36, y: 0.5, t: 0.2, color: '#FFB38A' }],
  },
  difficulty: 'obvious',
  sourceId: 'se',
  changes: ['fallback'],
};

export function generateFakeFlag(rng: Rng, difficulty: FakeDifficulty): FakeFlag {
  for (let attempt = 0; attempt < 80; attempt++) {
    const fake = buildCandidate(rng, difficulty);
    if (isValid(fake)) return fake;
  }
  return FALLBACK_FAKE;
}

/** A fake at the usual mix: mostly hard, some medium, a few obvious */
export function generateImpostorFlag(rng: Rng = Math.random): FakeFlag {
  return generateFakeFlag(rng, pickDifficulty(rng));
}
