// Structural specs for real national flags, used to build convincing fakes
// for Flag Impostor. Coordinates are fractions of the flag: x of the width,
// y of the height. Sizes that must stay square on screen (star radius, cross
// and saltire thickness, Greek cross arms) are fractions of the height.
//
// Small or complex emblems (coats of arms, seals, wheels, crests) are left out:
// a spec describes how the flag reads at a glance, not every detail.
//
// Skipped (dominated by a disc, crescent, map or complex emblem, which fakes
// could not copy without circles):
//   Africa: dz Algeria, bi Burundi, km Comoros, sz Eswatini, et Ethiopia,
//           ma Morocco, tn Tunisia, ug Uganda
//   Asia:   bd Bangladesh, bt Bhutan, bn Brunei, cy Cyprus, jp Japan,
//           kz Kazakhstan, kg Kyrgyzstan, la Laos, mv Maldives, np Nepal,
//           kp North Korea, pk Pakistan, sa Saudi Arabia, kr South Korea,
//           lk Sri Lanka, tr Turkey, tm Turkmenistan
//   Europe: al Albania, xk Kosovo, me Montenegro
//   Americas: bz Belize, br Brazil, dm Dominica
//   Oceania: ki Kiribati, pw Palau

export type Hex = string;
export type Point = readonly [number, number];

/** The background: one or more equal (or weighted) stripes. One colour is a plain field. */
export interface StripeField {
  dir: 'h' | 'v';
  colors: Hex[];
  weights?: number[];
}

export type FlagElement =
  /** Any axis-aligned rectangle: cantons, hoist bands, panels */
  | { kind: 'rect'; x: number; y: number; w: number; h: number; color: Hex }
  /** Isosceles triangle on the hoist, apex at (depth, 0.5). `inset` trims the base at top and bottom. */
  | { kind: 'triangle'; depth: number; inset?: number; color: Hex }
  /** Full-span cross; bars centred on x and y, thickness t (of height) */
  | { kind: 'cross'; x: number; y: number; t: number; color: Hex }
  /** Free-standing cross: arm is the half-length, t the thickness (both of height) */
  | { kind: 'greekCross'; cx: number; cy: number; arm: number; t: number; color: Hex }
  /** Corner-to-corner X, thickness t (of height) */
  | { kind: 'saltire'; t: number; color: Hex }
  /** Corner-to-corner band. up: lower hoist to upper fly. t is how far it reaches along each edge. */
  | { kind: 'band'; dir: 'up' | 'down'; t: number; color: Hex }
  /** Star polygon. r of height, inner as a share of r, rot in degrees. */
  | { kind: 'star'; cx: number; cy: number; r: number; points: number; inner?: number; rot?: number; color: Hex }
  | { kind: 'polygon'; points: Point[]; holes?: Point[][]; color: Hex }
  /** The Union Jack as a canton of size w x h at the top left */
  | { kind: 'unionJack'; w: number; h: number };

export interface FlagSpec {
  id: string;
  /** width / height */
  ratio: number;
  field: StripeField;
  elements: FlagElement[];
}

export type ElementKind = FlagElement['kind'];
export type StarElement = Extract<FlagElement, { kind: 'star' }>;

// ── Builders (keep the table below readable) ──

const W = '#FFFFFF';
const K = '#000000';

export const UNION_JACK_COLORS = { blue: '#012169', white: W, red: '#C8102E' } as const;

const h = (colors: Hex[], weights?: number[]): StripeField => (weights ? { dir: 'h', colors, weights } : { dir: 'h', colors });
const v = (colors: Hex[], weights?: number[]): StripeField => (weights ? { dir: 'v', colors, weights } : { dir: 'v', colors });
const f = (id: string, ratio: number, field: StripeField, ...elements: FlagElement[]): FlagSpec => ({ id, ratio, field, elements });

const rect = (x: number, y: number, w: number, hh: number, color: Hex): FlagElement => ({ kind: 'rect', x, y, w, h: hh, color });
const tri = (depth: number, color: Hex, inset?: number): FlagElement =>
  inset ? { kind: 'triangle', depth, inset, color } : { kind: 'triangle', depth, color };
const cross = (x: number, t: number, color: Hex, y = 0.5): FlagElement => ({ kind: 'cross', x, y, t, color });
const greek = (cx: number, cy: number, arm: number, t: number, color: Hex): FlagElement => ({ kind: 'greekCross', cx, cy, arm, t, color });
const band = (dir: 'up' | 'down', t: number, color: Hex): FlagElement => ({ kind: 'band', dir, t, color });
const poly = (color: Hex, points: Point[], holes?: Point[][]): FlagElement =>
  holes ? { kind: 'polygon', points, holes, color } : { kind: 'polygon', points, color };

function star(cx: number, cy: number, r: number, color: Hex, opts: { points?: number; inner?: number; rot?: number } = {}): FlagElement {
  const s: StarElement = { kind: 'star', cx, cy, r, points: opts.points ?? 5, color };
  if (opts.inner !== undefined) s.inner = opts.inner;
  if (opts.rot !== undefined) s.rot = opts.rot;
  return s;
}

/** Polygon given in "pixel" units (x from 0 to ratio, y from 0 to 1) */
const pxPoly = (ratio: number, color: Hex, pts: Point[]): FlagElement => poly(color, pts.map(([x, y]) => [x / ratio, y] as const));

/** Shape given around the origin (-1..1), placed at (cx, cy) with size s (of height) */
const placed = (ratio: number, color: Hex, cx: number, cy: number, s: number, pts: Point[]): FlagElement =>
  poly(color, pts.map(([x, y]) => [cx + (x * s) / ratio, cy + y * s] as const));

/** Stars spread on an arc around (cx, cy), radius R of height, angles in degrees */
function starArc(ratio: number, cx: number, cy: number, R: number, from: number, to: number, n: number, r: number, color: Hex): FlagElement[] {
  const out: FlagElement[] = [];
  for (let i = 0; i < n; i++) {
    const a = ((from + ((to - from) * i) / Math.max(1, n - 1)) * Math.PI) / 180;
    out.push(star(cx + (R * Math.cos(a)) / ratio, cy + R * Math.sin(a), r, color));
  }
  return out;
}

/** Star rotated so one point aims at (tx, ty) */
function starToward(ratio: number, cx: number, cy: number, r: number, color: Hex, tx: number, ty: number): FlagElement {
  const a = (Math.atan2(ty - cy, (tx - cx) * ratio) * 180) / Math.PI;
  return star(cx, cy, r, color, { rot: Math.round(a + 90) });
}

/** Serrated hoist band (Bahrain, Qatar): n points between x = base and x = tip */
function serration(base: number, tip: number, n: number, color: Hex): FlagElement {
  const pts: Point[] = [[0, 0], [base, 0]];
  for (let i = 0; i < n; i++) {
    pts.push([tip, (2 * i + 1) / (2 * n)]);
    pts.push([base, (2 * i + 2) / (2 * n)]);
  }
  pts.push([0, 1]);
  return poly(color, pts);
}

/** Y-shaped pall: arms from the hoist corners meet at x = j, then run to the fly with half-height b */
const pall = (dx: number, j: number, b: number, color: Hex): FlagElement =>
  poly(color, [[0, 0], [dx, 0], [j, 0.5 - b], [1, 0.5 - b], [1, 0.5 + b], [j, 0.5 + b], [dx, 1], [0, 1]]);

/** Outlined triangle (half of a Star of David) */
function triangleOutline(ratio: number, cx: number, cy: number, R: number, d: number, up: boolean, color: Hex): FlagElement {
  const ring = (rr: number): Point[] =>
    [0, 120, 240].map((deg) => {
      const a = ((deg + (up ? -90 : 90)) * Math.PI) / 180;
      return [cx + (rr * Math.cos(a)) / ratio, cy + rr * Math.sin(a)] as const;
    });
  return poly(color, ring(R), [ring(R - 2 * d)]);
}

function usStars(): FlagElement[] {
  const cw = 0.4;
  const ch = 7 / 13;
  const out: FlagElement[] = [];
  for (let row = 0; row < 9; row++) {
    const y = ((row + 1) * ch) / 10;
    const n = row % 2 === 0 ? 6 : 5;
    for (let j = 0; j < n; j++) {
      const x = row % 2 === 0 ? ((2 * j + 1) * cw) / 12 : ((2 * j + 2) * cw) / 12;
      out.push(star(x, y, 0.031, W));
    }
  }
  return out;
}

function checker(ratio: number, x0: number, y0: number, cell: number, cols: number, rows: number, a: Hex, b: Hex): FlagElement[] {
  const out: FlagElement[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out.push(rect(x0 + (c * cell) / ratio, y0 + r * cell, cell / ratio, cell, (r + c) % 2 === 0 ? a : b));
    }
  }
  return out;
}

const alternate = (a: Hex, b: Hex, n: number): Hex[] => Array.from({ length: n }, (_, i) => (i % 2 === 0 ? a : b));

const MAPLE: Point[] = [
  [0, -1], [0.12, -0.75], [0.28, -0.82], [0.22, -0.38], [0.48, -0.62], [0.52, -0.5], [0.8, -0.56], [0.7, -0.28],
  [0.84, -0.22], [0.48, 0.08], [0.55, 0.25], [0.05, 0.18], [0.05, 0.6], [-0.05, 0.6], [-0.05, 0.18], [-0.55, 0.25],
  [-0.48, 0.08], [-0.84, -0.22], [-0.7, -0.28], [-0.8, -0.56], [-0.52, -0.5], [-0.48, -0.62], [-0.22, -0.38],
  [-0.28, -0.82], [-0.12, -0.75],
];

const CEDAR: Point[] = [
  [0, -1], [0.35, -0.45], [0.2, -0.45], [0.6, 0.1], [0.4, 0.1], [0.85, 0.65], [0.08, 0.65], [0.08, 1], [-0.08, 1],
  [-0.08, 0.65], [-0.85, 0.65], [-0.4, 0.1], [-0.6, 0.1], [-0.2, -0.45], [-0.35, -0.45],
];

const TRIDENT: Point[] = [
  [-0.04, 0.55], [-0.04, 0.05], [-0.3, 0.05], [-0.36, -0.5], [-0.28, -0.3], [-0.24, -0.05], [-0.04, -0.05], [-0.04, -0.45],
  [0, -0.62], [0.04, -0.45], [0.04, -0.05], [0.24, -0.05], [0.28, -0.3], [0.36, -0.5], [0.3, 0.05], [0.04, 0.05], [0.04, 0.55],
];

const TEMPLE: Point[] = [
  [-1, 0.6], [1, 0.6], [1, 0.35], [0.75, 0.35], [0.62, -0.3], [0.5, 0.35], [0.28, 0.35], [0, -0.85], [-0.28, 0.35],
  [-0.5, 0.35], [-0.62, -0.3], [-0.75, 0.35], [-1, 0.35],
];

function sunburst(ratio: number, color: Hex): FlagElement[] {
  const c: Point = [ratio / 2, 0.5];
  const rays: Point[][] = [
    [c, [0.25, 0], [0, 0], [0, 0.17]],
    [c, [ratio - 0.25, 0], [ratio, 0], [ratio, 0.17]],
    [c, [0.25, 1], [0, 1], [0, 0.83]],
    [c, [ratio - 0.25, 1], [ratio, 1], [ratio, 0.83]],
    [c, [0, 0.42], [0, 0.58]],
    [c, [ratio, 0.42], [ratio, 0.58]],
    [c, [ratio / 2 - 0.11, 0], [ratio / 2 + 0.11, 0]],
    [c, [ratio / 2 - 0.11, 1], [ratio / 2 + 0.11, 1]],
  ];
  return [...rays.map((r) => pxPoly(ratio, color, r)), star(0.5, 0.5, 0.17, color, { points: 16, inner: 0.85 })];
}

const UJ = { kind: 'unionJack', w: 0.5, h: 0.5 } as const;

// ── The table ──

export const FLAG_SPECS: FlagSpec[] = [
  // Africa
  f('ao', 1.5, h(['#CC092F', K])),
  f('bj', 1.5, h(['#FCD116', '#E8112D']), rect(0, 0, 0.4, 1, '#008751')),
  f('bw', 1.5, h(['#75AADB', W, K, W, '#75AADB'], [9, 1, 4, 1, 9])),
  f('bf', 1.5, h(['#EF2B2D', '#009E49']), star(0.5, 0.5, 0.17, '#FCD116')),
  f('cv', 5 / 3, h(['#003893', W, '#CF2027', W, '#003893'], [6, 1, 1, 1, 3]),
    ...starArc(5 / 3, 0.375, 0.625, 0.25, 0, 324, 10, 0.045, '#F7D116')),
  f('cm', 1.5, v(['#007A5E', '#CE1126', '#FCD116']), star(0.5, 0.5, 0.15, '#FCD116')),
  f('cf', 5 / 3, h(['#003082', W, '#289728', '#FFCE00']), rect(0.4, 0, 0.2, 1, '#D21034'), star(0.18, 0.125, 0.09, '#FFCE00')),
  f('td', 1.5, v(['#002664', '#FECB00', '#C60C30'])),
  f('cg', 1.5, h(['#FBDE4A']), poly('#009543', [[0, 0], [0.667, 0], [0, 1]]), poly('#DC241F', [[1, 0], [1, 1], [0.333, 1]])),
  f('cd', 4 / 3, h(['#007FFF']), band('up', 0.32, '#F7D618'), band('up', 0.24, '#CE1021'), star(0.17, 0.24, 0.15, '#F7D618')),
  f('ci', 1.5, v(['#F77F00', W, '#009E60'])),
  f('dj', 1.5, h(['#6AB2E7', '#12AD2B']), tri(0.5, W), star(0.17, 0.5, 0.1, '#D7141A')),
  f('eg', 1.5, h(['#CE1126', W, K])),
  f('gq', 1.5, h(['#3E9A00', W, '#E32118']), tri(0.2, '#0073CE')),
  f('er', 2, h(['#12AD2B', '#4189DD']), tri(1, '#EA0437')),
  f('ga', 4 / 3, h(['#009E60', '#FCD116', '#3A75C4'])),
  f('gm', 1.5, h(['#CE1126', W, '#0C1C8C', W, '#3A7728'], [6, 1, 4, 1, 6])),
  f('gh', 1.5, h(['#CE1126', '#FCD116', '#006B3F']), star(0.5, 0.5, 0.16, K)),
  f('gn', 1.5, v(['#CE1126', '#FCD116', '#009460'])),
  f('gw', 2, h(['#FCD116', '#009E49']), rect(0, 0, 1 / 3, 1, '#CE1126'), star(1 / 6, 0.5, 0.14, K)),
  f('ke', 1.5, h([K, W, '#BB0000', W, '#006600'], [6, 1, 6, 1, 6])),
  f('ls', 1.5, h(['#00209F', W, '#009543'], [3, 4, 3])),
  f('lr', 1.9, h(alternate('#BF0A30', W, 11)), rect(0, 0, 5 / 11 / 1.9, 5 / 11, '#002868'), star(2.5 / 11 / 1.9, 2.5 / 11, 0.12, W)),
  f('ly', 2, h(['#E70013', K, '#239E46'], [1, 2, 1])),
  f('mg', 1.5, h(['#FC3D32', '#007E3A']), rect(0, 0, 1 / 3, 1, W)),
  f('mw', 1.5, h([K, '#CE1126', '#339E35'])),
  f('ml', 1.5, v(['#14B53A', '#FCD116', '#CE1126'])),
  f('mr', 1.5, h(['#D01C1F', '#00A95C', '#D01C1F'], [1, 4, 1]), star(0.5, 0.36, 0.09, '#FFD700')),
  f('mu', 1.5, h(['#EA2839', '#1A206D', '#FFD500', '#00A551'])),
  f('mz', 1.5, h(['#007168', W, K, W, '#FCE100'], [6, 1, 6, 1, 6]), tri(0.46, '#D21034'), star(0.16, 0.5, 0.13, '#FCE100')),
  f('na', 1.5, h(['#003580']), poly('#009543', [[1, 0], [1, 1], [0, 1]]), band('up', 0.4, W), band('up', 0.31, '#D21034'),
    star(0.2, 0.27, 0.15, '#FFCE00', { points: 12, inner: 0.55 })),
  f('ne', 7 / 6, h(['#E05206', W, '#0DB02B'])),
  f('ng', 2, v(['#008751', W, '#008751'])),
  f('rw', 1.5, h(['#00A1DE', '#FAD201', '#20603D'], [2, 1, 1]), star(0.83, 0.25, 0.14, '#E5BE01', { points: 24, inner: 0.6 })),
  f('st', 2, h(['#12AD2B', '#FFCE00', '#12AD2B'], [2, 3, 2]), tri(1 / 3, '#D21034'), star(0.5, 0.5, 0.11, K), star(0.75, 0.5, 0.11, K)),
  f('sn', 1.5, v(['#00853F', '#FDEF42', '#E31B23']), star(0.5, 0.5, 0.14, '#00853F')),
  f('sc', 2, h(['#003F87']),
    poly('#FCD856', [[0, 1], [1 / 3, 0], [2 / 3, 0]]),
    poly('#D62828', [[0, 1], [2 / 3, 0], [1, 0], [1, 1 / 3]]),
    poly(W, [[0, 1], [1, 1 / 3], [1, 2 / 3]]),
    poly('#007A3D', [[0, 1], [1, 2 / 3], [1, 1]])),
  f('sl', 1.5, h(['#1EB53A', W, '#0072C6'])),
  f('so', 1.5, h(['#4189DD']), star(0.5, 0.5, 0.2, W)),
  f('za', 1.5, h(['#E03C31', '#001489']),
    pall(0.2, 0.46, 0.2, W), pall(0.1, 0.42, 0.13, '#007749'),
    poly('#FFB81C', [[0, 0.14], [0.29, 0.5], [0, 0.86]]), poly(K, [[0, 0.22], [0.23, 0.5], [0, 0.78]])),
  f('ss', 2, h([K, W, '#DA121A', W, '#078930'], [6, 1, 6, 1, 6]), tri(0.35, '#0F47AF'), star(0.12, 0.5, 0.13, '#FCDD09')),
  f('sd', 2, h(['#D21034', W, K]), tri(1 / 3, '#007229')),
  f('tz', 1.5, h(['#1EB53A']), poly('#00A3DD', [[1, 0], [1, 1], [0, 1]]), band('up', 0.36, '#FCD116'), band('up', 0.28, K)),
  f('tg', 1.618, h(alternate('#006A4E', '#FFCE00', 5)), rect(0, 0, 0.6 / 1.618, 0.6, '#D21034'), star(0.3 / 1.618, 0.3, 0.17, W)),
  f('zm', 1.5, h(['#198A00']), rect(0.7, 0.375, 0.1, 0.625, '#DE2010'), rect(0.8, 0.375, 0.1, 0.625, K), rect(0.9, 0.375, 0.1, 0.625, '#EF7D00')),
  f('zw', 2, h(['#006400', '#FFD200', '#D40000', K, '#D40000', '#FFD200', '#006400']), tri(0.5, K), tri(0.46, W, 0.05),
    star(0.15, 0.5, 0.12, '#D40000')),

  // Asia
  f('af', 1.5, v([K, '#BE0000', '#007A36'])),
  f('am', 2, h(['#D90012', '#0033A0', '#F2A800'])),
  f('az', 2, h(['#00B5E2', '#EF3340', '#509E2F'])),
  f('bh', 5 / 3, h(['#CE1126']), serration(0.25, 0.4, 5, W)),
  f('kh', 25 / 16, h(['#032EA1', '#E00025', '#032EA1'], [1, 2, 1]), placed(25 / 16, W, 0.5, 0.5, 0.25, TEMPLE)),
  f('cn', 1.5, h(['#EE1C25']), star(1 / 6, 0.25, 0.15, '#FFFF00'),
    starToward(1.5, 1 / 3, 0.1, 0.05, '#FFFF00', 1 / 6, 0.25), starToward(1.5, 0.4, 0.2, 0.05, '#FFFF00', 1 / 6, 0.25),
    starToward(1.5, 0.4, 0.35, 0.05, '#FFFF00', 1 / 6, 0.25), starToward(1.5, 1 / 3, 0.45, 0.05, '#FFFF00', 1 / 6, 0.25)),
  f('ge', 1.5, h([W]), cross(0.5, 0.2, '#FF0000'),
    greek(0.2, 0.2, 0.09, 0.05, '#FF0000'), greek(0.8, 0.2, 0.09, 0.05, '#FF0000'),
    greek(0.2, 0.8, 0.09, 0.05, '#FF0000'), greek(0.8, 0.8, 0.09, 0.05, '#FF0000')),
  f('in', 1.5, h(['#FF9933', W, '#138808'])),
  f('id', 1.5, h(['#FF0000', W])),
  f('ir', 7 / 4, h(['#239F40', W, '#DA0000'])),
  f('iq', 1.5, h(['#CE1126', W, K])),
  f('il', 11 / 8, h([W]), rect(0, 0.1, 1, 0.15, '#0038B8'), rect(0, 0.75, 1, 0.15, '#0038B8'),
    triangleOutline(11 / 8, 0.5, 0.5, 0.2, 0.03, true, '#0038B8'), triangleOutline(11 / 8, 0.5, 0.5, 0.2, 0.03, false, '#0038B8')),
  f('jo', 2, h([K, W, '#007A3D']), tri(0.5, '#CE1126'), star(0.17, 0.5, 0.07, W, { points: 7 })),
  f('kw', 2, h(['#007A3D', W, '#CE1126']), poly(K, [[0, 0], [0.25, 1 / 3], [0.25, 2 / 3], [0, 1]])),
  f('lb', 1.5, h(['#ED1C24', W, '#ED1C24'], [1, 2, 1]), placed(1.5, '#00A651', 0.5, 0.5, 0.22, CEDAR)),
  f('my', 2, h(alternate('#CC0001', W, 14)), rect(0, 0, 0.5, 8 / 14, '#010066'), star(0.3, 0.286, 0.15, '#FFCC00', { points: 14, inner: 0.45 })),
  f('mn', 2, v(['#C4272F', '#015197', '#C4272F'])),
  f('mm', 1.5, h(['#FECB00', '#34B233', '#EA2839']), star(0.5, 0.54, 0.4, W)),
  f('om', 2, h([W, '#DB161B', '#008000']), rect(0, 0, 0.25, 1, '#DB161B')),
  f('ps', 2, h([K, W, '#009736']), tri(1 / 3, '#CE1126')),
  f('ph', 2, h(['#0038A8', '#CE1126']), tri(0.433, W), star(0.15, 0.5, 0.13, '#FCD116', { points: 8, inner: 0.5 }),
    star(0.04, 0.12, 0.04, '#FCD116'), star(0.04, 0.88, 0.04, '#FCD116'), star(0.37, 0.5, 0.04, '#FCD116')),
  f('qa', 28 / 11, h(['#8A1538']), serration(0.3, 0.38, 9, W)),
  f('sg', 1.5, h(['#EF3340', W]), ...starArc(1.5, 0.3, 0.24, 0.1, -90, 198, 5, 0.035, W)),
  f('sy', 1.5, h(['#007A3D', W, K]), star(0.3, 0.5, 0.1, '#CE1126'), star(0.5, 0.5, 0.1, '#CE1126'), star(0.7, 0.5, 0.1, '#CE1126')),
  f('tw', 1.5, h(['#FE0000']), rect(0, 0, 0.5, 0.5, '#000095'), star(0.25, 0.25, 0.17, W, { points: 12, inner: 0.55 })),
  f('tj', 2, h(['#CC0000', W, '#006600'], [2, 3, 2])),
  f('th', 1.5, h(['#A51931', W, '#2D2A4A', W, '#A51931'], [1, 1, 2, 1, 1])),
  f('tl', 2, h(['#DC241F']), tri(0.5, '#FFC72C'), tri(1 / 3, K), star(0.12, 0.5, 0.11, W, { rot: -30 })),
  f('ae', 2, h(['#00732F', W, K]), rect(0, 0, 0.25, 1, '#FF0000')),
  f('uz', 2, h(['#0099B5', '#CE1126', W, '#CE1126', '#1EB53A'], [10, 1, 9, 1, 10])),
  f('vn', 1.5, h(['#DA251D']), star(0.5, 0.5, 0.3, '#FFFF00')),
  f('ye', 1.5, h(['#CE1126', W, K])),

  // Europe
  f('ad', 10 / 7, v(['#10069F', '#FEDF00', '#D50032'], [8, 9, 8])),
  f('at', 1.5, h(['#C8102E', W, '#C8102E'])),
  f('by', 2, h(['#C8313E', '#4AA657'], [2, 1]), rect(0, 0, 0.11, 1, W),
    ...[0.0625, 0.1875, 0.3125, 0.4375, 0.5625, 0.6875, 0.8125, 0.9375].map((y) =>
      poly('#C8313E', [[0.055, y - 0.05], [0.09, y], [0.055, y + 0.05], [0.02, y]]))),
  f('be', 15 / 13, v([K, '#FDDA24', '#EF3340'])),
  f('ba', 2, h(['#002395']), poly('#FECB00', [[0.265, 0], [0.735, 0], [0.735, 1]]),
    ...[0.07, 0.19, 0.31, 0.43, 0.55, 0.67, 0.79, 0.91].map((t) => star(0.265 + 0.47 * t - 0.075, t, 0.06, W))),
  f('bg', 5 / 3, h([W, '#00966E', '#D62612'])),
  f('hr', 2, h(['#FF0000', W, '#171796']), ...checker(2, 0.41, 0.28, 0.09, 4, 5, '#FF0000', W)),
  f('cz', 1.5, h([W, '#D7141A']), tri(0.5, '#11457E')),
  f('dk', 37 / 28, h(['#C8102E']), cross(0.378, 0.143, W)),
  f('ee', 11 / 7, h(['#0072CE', K, W])),
  f('fi', 18 / 11, h([W]), cross(0.361, 0.273, '#002F6C')),
  f('fr', 1.5, v(['#002654', W, '#CE1126'])),
  f('de', 5 / 3, h([K, '#DD0000', '#FFCE00'])),
  f('gr', 1.5, h(alternate('#0D5EAF', W, 9)), rect(0, 0, 5 / 9 / 1.5, 5 / 9, '#0D5EAF'),
    rect(0, 2 / 9, 5 / 9 / 1.5, 1 / 9, W), rect(2 / 9 / 1.5, 0, 1 / 9 / 1.5, 5 / 9, W)),
  f('hu', 2, h(['#CE2939', W, '#477050'])),
  f('is', 25 / 18, h(['#02529C']), cross(0.36, 0.222, W), cross(0.36, 0.111, '#DC1E35')),
  f('ie', 2, v(['#169B62', W, '#FF883E'])),
  f('it', 1.5, v(['#009246', W, '#CE2B37'])),
  f('lv', 2, h(['#9E3039', W, '#9E3039'], [2, 1, 2])),
  f('li', 5 / 3, h(['#002B7F', '#CE1126'])),
  f('lt', 5 / 3, h(['#FDB913', '#006A44', '#C1272D'])),
  f('lu', 5 / 3, h(['#EF3340', W, '#00A3E0'])),
  f('mt', 1.5, v([W, '#CF142B'])),
  f('md', 2, v(['#0046AE', '#FFD200', '#CC092F'])),
  f('mc', 5 / 4, h(['#CE1126', W])),
  f('nl', 1.5, h(['#AE1C28', W, '#21468B'])),
  f('mk', 2, h(['#D20000']), ...sunburst(2, '#FFE600')),
  f('no', 22 / 16, h(['#BA0C2F']), cross(0.364, 0.25, W), cross(0.364, 0.125, '#00205B')),
  f('pl', 1.6, h([W, '#DC143C'])),
  f('pt', 1.5, v(['#046A38', '#DA291C'], [2, 3])),
  f('ro', 1.5, v(['#002B7F', '#FCD116', '#CE1126'])),
  f('ru', 1.5, h([W, '#0039A6', '#D52B1E'])),
  f('sm', 4 / 3, h([W, '#5EB6E4'])),
  f('rs', 1.5, h(['#C6363C', '#0C4076', W])),
  f('sk', 1.5, h([W, '#0B4EA2', '#EE1C25'])),
  f('si', 2, h([W, '#005DA4', '#ED1C24'])),
  f('es', 1.5, h(['#AA151B', '#F1BF00', '#AA151B'], [1, 2, 1])),
  f('se', 1.6, h(['#006AA7']), cross(0.375, 0.2, '#FECC02')),
  f('ch', 1, h(['#DA291C']), greek(0.5, 0.5, 0.3125, 0.1875, W)),
  f('ua', 1.5, h(['#0057B7', '#FFD700'])),
  f('gb', 2, h([UNION_JACK_COLORS.blue]), { kind: 'unionJack', w: 1, h: 1 }),
  f('va', 1, v(['#FFE000', W])),

  // Americas
  f('ag', 1.5, h(['#CE1126']), poly(K, [[0, 0], [1, 0], [0.5, 1]]),
    star(0.5, 0.45, 0.17, '#FCD116', { points: 16, inner: 0.55 }),
    poly('#0072C6', [[0.225, 0.45], [0.775, 0.45], [0.7, 0.6], [0.3, 0.6]]), poly(W, [[0.3, 0.6], [0.7, 0.6], [0.5, 1]])),
  f('ar', 1.6, h(['#74ACDF', W, '#74ACDF']), star(0.5, 0.5, 0.13, '#F6B40E', { points: 16, inner: 0.6 })),
  f('bs', 2, h(['#00778B', '#FFC72C', '#00778B']), tri(0.433, K)),
  f('bb', 1.5, v(['#00267F', '#FFC726', '#00267F']), placed(1.5, K, 0.5, 0.5, 0.5, TRIDENT)),
  f('bo', 1.5, h(['#D52B1E', '#F9E300', '#007934'])),
  f('ca', 2, v(['#D80621', W, '#D80621'], [1, 2, 1]), placed(2, '#D80621', 0.5, 0.48, 0.38, MAPLE)),
  f('cl', 1.5, h([W, '#D52B1E']), rect(0, 0, 1 / 3, 0.5, '#0039A6'), star(1 / 6, 0.25, 0.1, W)),
  f('co', 1.5, h(['#FCD116', '#003893', '#CE1126'], [2, 1, 1])),
  f('cr', 5 / 3, h(['#002B7F', W, '#CE1126', W, '#002B7F'], [1, 1, 2, 1, 1])),
  f('cu', 2, h(alternate('#002A8F', W, 5)), tri(0.433, '#CB1515'), star(0.144, 0.5, 0.13, W)),
  f('do', 1.6, h([W]), rect(0, 0, 0.5, 0.5, '#002D62'), rect(0.5, 0, 0.5, 0.5, '#CE1126'),
    rect(0, 0.5, 0.5, 0.5, '#CE1126'), rect(0.5, 0.5, 0.5, 0.5, '#002D62'), cross(0.5, 0.2, W)),
  f('ec', 2, h(['#FFDD00', '#034EA2', '#ED1C24'], [2, 1, 1])),
  f('sv', 5 / 3, h(['#0F47AF', W, '#0F47AF'])),
  f('gd', 5 / 3, h(['#CE1126']),
    poly('#FCD116', [[0.0857, 0.143], [0.914, 0.143], [0.5, 0.5]]), poly('#FCD116', [[0.0857, 0.857], [0.914, 0.857], [0.5, 0.5]]),
    poly('#007A5E', [[0.0857, 0.143], [0.5, 0.5], [0.0857, 0.857]]), poly('#007A5E', [[0.914, 0.143], [0.5, 0.5], [0.914, 0.857]]),
    ...[0.3, 0.5, 0.7].flatMap((x) => [star(x, 0.0714, 0.05, '#FCD116'), star(x, 0.929, 0.05, '#FCD116')])),
  f('gt', 1.6, v(['#4997D0', W, '#4997D0'])),
  f('gy', 5 / 3, h(['#009E49']), tri(1, W), tri(0.95, '#FCD116', 0.04), tri(0.5, K), tri(0.46, '#CE1126', 0.05)),
  f('ht', 5 / 3, h(['#00209F', '#D21034']), rect(0.375, 0.3, 0.25, 0.4, W)),
  f('hn', 2, h(['#00BCE4', W, '#00BCE4']), star(0.5, 0.5, 0.05, '#00BCE4'), star(0.38, 0.42, 0.05, '#00BCE4'),
    star(0.38, 0.58, 0.05, '#00BCE4'), star(0.62, 0.42, 0.05, '#00BCE4'), star(0.62, 0.58, 0.05, '#00BCE4')),
  f('jm', 2, h(['#009B3A']), poly(K, [[0, 0], [0.5, 0.5], [0, 1]]), poly(K, [[1, 0], [0.5, 0.5], [1, 1]]), { kind: 'saltire', t: 0.13, color: '#FED100' }),
  f('mx', 7 / 4, v(['#006847', W, '#CE1126'])),
  f('ni', 5 / 3, h(['#0067C6', W, '#0067C6'])),
  f('pa', 1.5, h([W]), rect(0.5, 0, 0.5, 0.5, '#DA121A'), rect(0, 0.5, 0.5, 0.5, '#072357'),
    star(0.25, 0.25, 0.11, '#072357'), star(0.75, 0.75, 0.11, '#DA121A')),
  f('py', 20 / 11, h(['#D52B1E', W, '#0038A8'])),
  f('pe', 1.5, v(['#D91023', W, '#D91023'])),
  f('kn', 1.5, h(['#009E49']), poly('#CE1126', [[1, 0], [1, 1], [0, 1]]), band('up', 0.42, '#FCD116'), band('up', 0.32, K),
    star(0.36, 0.64, 0.08, W, { rot: 20 }), star(0.64, 0.36, 0.08, W, { rot: 20 })),
  f('lc', 2, h(['#66CCFF']), poly(W, [[0.5, 0.1], [0.67, 0.9], [0.33, 0.9]]), poly(K, [[0.5, 0.2], [0.635, 0.9], [0.365, 0.9]]),
    poly('#FCD116', [[0.5, 0.5], [0.67, 0.9], [0.33, 0.9]])),
  f('vc', 1.5, v(['#002674', '#FCD116', '#009E60'], [1, 2, 1]),
    ...[[0.42, 0.38], [0.58, 0.38], [0.5, 0.62]].map(([x, y]) => placed(1.5, '#009E60', x, y, 0.13, [[0, -1], [0.6, 0], [0, 1], [-0.6, 0]]))),
  f('sr', 1.5, h(['#377E3F', W, '#B40A2D', W, '#377E3F'], [2, 1, 4, 1, 2]), star(0.5, 0.5, 0.2, '#ECC81D')),
  f('tt', 5 / 3, h(['#DA1A35']), band('down', 0.4, W), band('down', 0.3, K)),
  f('us', 1.9, h(alternate('#B22234', W, 13)), rect(0, 0, 0.4, 7 / 13, '#3C3B6E'), ...usStars()),
  f('uy', 1.5, h(alternate(W, '#0038A8', 9)), rect(0, 0, 5 / 9 / 1.5, 5 / 9, W), star(5 / 18 / 1.5, 5 / 18, 0.17, '#FCD116', { points: 16, inner: 0.55 })),
  f('ve', 1.5, h(['#FFCC00', '#00247D', '#CF142B']), ...starArc(1.5, 0.5, 0.66, 0.26, 205, 335, 8, 0.04, W)),

  // Oceania
  f('au', 2, h([UNION_JACK_COLORS.blue]), UJ, star(0.25, 0.75, 0.15, W, { points: 7, inner: 0.45 }),
    star(0.75, 0.17, 0.07, W, { points: 7, inner: 0.45 }), star(0.87, 0.39, 0.065, W, { points: 7, inner: 0.45 }),
    star(0.63, 0.43, 0.07, W, { points: 7, inner: 0.45 }), star(0.75, 0.83, 0.075, W, { points: 7, inner: 0.45 }),
    star(0.81, 0.55, 0.035, W)),
  f('fj', 2, h(['#68BFE5']), UJ),
  f('mh', 1.9, h(['#003893']), poly('#DD7500', [[0, 1], [1, 0.17], [1, 0.34]]), poly(W, [[0, 1], [1, 0], [1, 0.17]]),
    star(0.2, 0.27, 0.16, W, { points: 24, inner: 0.35 })),
  f('fm', 1.9, h(['#75B2DD']), star(0.5, 0.2, 0.09, W), star(0.5, 0.8, 0.09, W), star(0.5 - 0.3 / 1.9, 0.5, 0.09, W), star(0.5 + 0.3 / 1.9, 0.5, 0.09, W)),
  f('nr', 2, h(['#002B7F']), rect(0, 0.458, 1, 0.083, '#FFC61E'), star(0.25, 0.73, 0.13, W, { points: 12, inner: 0.55 })),
  f('nz', 2, h(['#00247D']), UJ,
    ...([[0.75, 0.22, 0.085], [0.87, 0.44, 0.07], [0.65, 0.48, 0.085], [0.75, 0.8, 0.09]] as const).flatMap(([x, y, r]) => [
      star(x, y, r, W), star(x, y, r * 0.65, '#CC142B')])),
  f('pg', 4 / 3, h([K]), poly('#CE1126', [[0, 0], [1, 0], [1, 1]]),
    star(0.22, 0.38, 0.06, W), star(0.12, 0.6, 0.06, W), star(0.33, 0.58, 0.06, W), star(0.22, 0.82, 0.06, W), star(0.27, 0.66, 0.035, W)),
  f('ws', 2, h(['#CE1126']), rect(0, 0, 0.5, 0.5, '#002B7F'), star(0.25, 0.1, 0.05, W), star(0.17, 0.23, 0.055, W),
    star(0.34, 0.2, 0.055, W), star(0.25, 0.4, 0.065, W), star(0.29, 0.28, 0.03, W)),
  f('sb', 2, h(['#0051BA']), poly('#215B33', [[1, 0], [1, 1], [0, 1]]), band('up', 0.07, '#FCD116'),
    star(0.08, 0.15, 0.06, W), star(0.28, 0.15, 0.06, W), star(0.18, 0.3, 0.06, W), star(0.08, 0.45, 0.06, W), star(0.28, 0.45, 0.06, W)),
  f('to', 2, h(['#C10000']), rect(0, 0, 0.4, 0.5, W), greek(0.2, 0.25, 0.17, 0.1, '#C10000')),
  f('tv', 2, h(['#5B97B1']), UJ,
    ...([[0.6, 0.8], [0.69, 0.6], [0.77, 0.87], [0.84, 0.3], [0.9, 0.6], [0.93, 0.12], [0.7, 0.38], [0.82, 0.68], [0.95, 0.42]] as const).map(
      ([x, y]) => star(x, y, 0.05, '#FFCE00'))),
  f('vu', 5 / 3, h(['#D21034', '#009543']), pall(0.16, 0.46, 0.11, K), pall(0.09, 0.44, 0.045, '#FDCE12'),
    poly(K, [[0, 0.13], [0.37, 0.5], [0, 0.87]])),
];

export const FLAG_SPEC_BY_ID: ReadonlyMap<string, FlagSpec> = new Map(FLAG_SPECS.map((s) => [s.id, s]));
