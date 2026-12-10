import * as fs from 'fs';
import * as path from 'path';
import { FLAG_SPECS, FlagSpec } from '../../data/flagSpecs';
import { countries } from '../../data/countries';
import {
  DIFFICULTY_MIX, FALLBACK_FAKE, FUN_PALETTE, FakeDifficulty, FakeFlag, MIN_DIFFERENCE, REAL_PALETTE,
  closestRealFlag, generateFakeFlag, hasSplitBand, generateImpostorFlag, isPlausible, looksLikeRealFlag, mulberry32, pickDifficulty, offensiveFlag,
} from '../fakeFlags';
import { GRID_CELLS, colorFamily, specColors, specToShapes } from '../flagGeometry';

const SEEDS = 2000;
const byId = (id: string): FlagSpec => {
  const spec = FLAG_SPECS.find((s) => s.id === id);
  if (!spec) throw new Error(`no spec for ${id}`);
  return spec;
};

// One run over many seeds, shared by the tests below
const fakes: FakeFlag[] = [];
beforeAll(() => {
  for (let seed = 1; seed <= SEEDS; seed++) fakes.push(generateImpostorFlag(mulberry32(seed)));
}, 120000);

describe('flag specs', () => {
  it('cover most countries, with app ids and no duplicates', () => {
    const ids = new Set(countries.map((c) => c.id));
    expect(FLAG_SPECS.length).toBeGreaterThanOrEqual(160);
    expect(new Set(FLAG_SPECS.map((s) => s.id)).size).toBe(FLAG_SPECS.length);
    for (const s of FLAG_SPECS) expect(ids.has(s.id)).toBe(true);
  });

  it('use valid hex colours, sensible ratios and stay on the flag', () => {
    for (const s of FLAG_SPECS) {
      expect(s.ratio).toBeGreaterThanOrEqual(1);
      expect(s.ratio).toBeLessThanOrEqual(2.6);
      for (const c of specColors(s)) expect(c).toMatch(/^#[0-9A-F]{6}$/);
      for (const shape of specToShapes(s)) {
        for (const [x, y] of shape.rings.flat()) {
          expect(x).toBeGreaterThanOrEqual(-0.001);
          expect(x).toBeLessThanOrEqual(1.001);
          expect(y).toBeGreaterThanOrEqual(-0.001);
          expect(y).toBeLessThanOrEqual(1.001);
        }
      }
    }
  });

  it('skip disc-dominated flags', () => {
    for (const id of ['jp', 'bd', 'br', 'kr', 'pw', 'la']) expect(FLAG_SPECS.some((s) => s.id === id)).toBe(false);
  });
});

describe('real-flag detection', () => {
  it('recognises every real spec', () => {
    for (const s of FLAG_SPECS) expect(looksLikeRealFlag({ ...s, id: 'x' })).toBe(true);
  });

  it('recognises mirrors, near-twins and proportion-only changes', () => {
    const ie = byId('ie');
    // Ireland mirrored is Côte d'Ivoire
    expect(looksLikeRealFlag({ ...ie, field: { ...ie.field, colors: [...ie.field.colors].reverse() } })).toBe(true);
    // Chad's blue with Romania's yellow and red
    expect(looksLikeRealFlag({ ...byId('td'), field: { dir: 'v', colors: ['#002B7F', '#FECB00', '#CE1126'] } })).toBe(true);
    // The Union Jack at a different ratio is still the Union Jack
    expect(looksLikeRealFlag({ ...byId('gb'), ratio: 1.25 })).toBe(true);
    // Sweden with its cross a little thicker
    const se = byId('se');
    expect(looksLikeRealFlag({ ...se, elements: [{ kind: 'cross', x: 0.375, y: 0.5, t: 0.24, color: '#FECC02' }] })).toBe(true);
  });

  it('does not flag clearly different layouts', () => {
    expect(looksLikeRealFlag(FALLBACK_FAKE.spec)).toBe(false);
  });
});

describe('generateFakeFlag', () => {
  it('never produces a real flag, a mirror of one or a near-copy', () => {
    const realKeys = new Set(FLAG_SPECS.map((s) => JSON.stringify([s.field, s.elements])));
    for (const f of fakes) {
      expect(realKeys.has(JSON.stringify([f.spec.field, f.spec.elements]))).toBe(false);
      expect(closestRealFlag(f.spec).distance).toBeGreaterThan(GRID_CELLS * MIN_DIFFERENCE);
    }
  }, 120000);

  it('is deterministic per seed', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const a = generateImpostorFlag(mulberry32(seed));
      const b = generateImpostorFlag(mulberry32(seed));
      expect(JSON.stringify(a)).toBe(JSON.stringify(b));
      expect(JSON.stringify(a)).toBe(JSON.stringify(fakes[seed - 1]));
    }
    const distinct = new Set(fakes.slice(0, 200).map((f) => JSON.stringify(f.spec)));
    expect(distinct.size).toBeGreaterThan(190);
  });

  it('follows the difficulty mix', () => {
    const rng = mulberry32(42);
    const counts: Record<FakeDifficulty, number> = { hard: 0, medium: 0, obvious: 0 };
    for (let i = 0; i < 20000; i++) counts[pickDifficulty(rng)]++;
    for (const [difficulty, share] of DIFFICULTY_MIX) expect(Math.abs(counts[difficulty] / 20000 - share)).toBeLessThan(0.02);

    const generated: Record<FakeDifficulty, number> = { hard: 0, medium: 0, obvious: 0 };
    for (const f of fakes) generated[f.difficulty]++;
    expect(generated.hard / SEEDS).toBeGreaterThan(0.55);
    expect(generated.hard / SEEDS).toBeLessThan(0.65);
    expect(generated.medium / SEEDS).toBeGreaterThan(0.25);
    expect(generated.medium / SEEDS).toBeLessThan(0.35);
    expect(generated.obvious / SEEDS).toBeGreaterThan(0.07);
    expect(generated.obvious / SEEDS).toBeLessThan(0.13);
  });

  it('builds hard fakes from 2-4 changes using only real-flag colours', () => {
    const palette = new Set(REAL_PALETTE);
    const hard = fakes.filter((f) => f.difficulty === 'hard');
    expect(hard.length).toBeGreaterThan(1000);
    for (const f of hard) {
      expect(f.changes.length).toBeGreaterThanOrEqual(2);
      expect(f.changes.length).toBeLessThanOrEqual(4);
      for (const c of specColors(f.spec)) expect(palette.has(c)).toBe(true);
    }
  });

  it('keeps medium fakes on real colours and gives obvious fakes playful ones', () => {
    const palette = new Set(REAL_PALETTE);
    for (const f of fakes) {
      if (f.difficulty === 'medium') for (const c of specColors(f.spec)) expect(palette.has(c)).toBe(true);
      if (f.difficulty === 'obvious') expect(specColors(f.spec).some((c) => FUN_PALETTE.includes(c))).toBe(true);
    }
    for (const c of FUN_PALETTE) expect(palette.has(c)).toBe(false);
  });

  it('only returns plausible fakes and never needs the fallback', () => {
    for (const f of fakes) {
      expect(f.changes).not.toContain('fallback');
      expect(isPlausible(f.spec)).toBe(true);
      expect(new Set(specColors(f.spec).map(colorFamily)).size).toBeGreaterThanOrEqual(2);
      expect(FLAG_SPECS.some((s) => s.id === f.sourceId)).toBe(true);
    }
    expect(isPlausible(FALLBACK_FAKE.spec)).toBe(true);
  });

  it('rejects a star whose points run into a band of its own colour', () => {
    // Vanuatu with a yellow star in the black triangle, its tips on the yellow arm
    const vu = byId('vu');
    const touching: FlagSpec = { ...vu, elements: [...vu.elements, { kind: 'star', cx: 0.3, cy: 0.5, r: 0.12, points: 5, color: '#FDCE12' }] };
    expect(isPlausible(touching)).toBe(false);
    // The same star well inside the triangle stands out
    const inside: FlagSpec = { ...vu, elements: [...vu.elements, { kind: 'star', cx: 0.12, cy: 0.5, r: 0.08, points: 5, color: '#FDCE12' }] };
    expect(isPlausible(inside)).toBe(true);
  });

  it('never splits one colour with a thin line unless the real flag does', () => {
    // Green, white, a thin orange line, white again: no designer would draw it
    const split: FlagSpec = { id: 'x', ratio: 2, field: { dir: 'h', colors: ['#078930', '#FFFFFF', '#E87511', '#FFFFFF'], weights: [3, 3, 0.4, 3] }, elements: [] };
    expect(hasSplitBand(specToShapes(split))).toBe(true);
    // Real flags that do it keep it (Nauru's yellow line, Denmark's cross)
    expect(hasSplitBand(specToShapes(byId('nr')))).toBe(true);
    expect(hasSplitBand(specToShapes(byId('dk')))).toBe(true);
    for (const f of fakes) {
      if (hasSplitBand(specToShapes(f.spec))) expect(hasSplitBand(specToShapes(byId(f.sourceId)))).toBe(true);
    }
  });

  it('honours an explicit difficulty', () => {
    const rng = mulberry32(7);
    for (const d of ['hard', 'medium', 'obvious'] as const) {
      for (let i = 0; i < 20; i++) expect(generateFakeFlag(rng, d).difficulty).toBe(d);
    }
  });
});

describe('no circles', () => {
  it('draws only straight-edged paths', () => {
    const root = path.join(__dirname, '..', '..');
    for (const file of ['components/FakeFlagSvg.tsx', 'utils/flagGeometry.ts', 'utils/fakeFlags.ts', 'data/flagSpecs.ts']) {
      const src = fs.readFileSync(path.join(root, file), 'utf8');
      expect(src).not.toMatch(/\b(Circle|Ellipse)\b/);
      expect(src).not.toMatch(/kind: 'circle'|kind: 'disc'/);
    }
  });
});

describe('no hate symbols', () => {
  const K = '#000000';
  const W = '#FFFFFF';
  const R = '#DD0000';
  const B = '#002868';
  const spec = (field: FlagSpec['field'], elements: FlagSpec['elements'] = []): FlagSpec => ({ id: 'x', ratio: 1.5, field, elements });
  it('spots each one', () => {
    expect(offensiveFlag(spec({ dir: 'h', colors: [K, W, R] }))).toBe('imperialTricolour');
    expect(offensiveFlag(spec({ dir: 'h', colors: [W] }, [{ kind: 'cross', x: 0.4, y: 0.5, t: 0.15, color: K }, { kind: 'rect', x: 0, y: 0, w: 0.3, h: 0.3, color: R }]))).toBe('warFlagCross');
    expect(offensiveFlag(spec({ dir: 'h', colors: [R] }, [{ kind: 'greekCross', cx: 0.5, cy: 0.5, arm: 0.3, t: 0.1, color: K }]))).toBe('warFlagCross');
    expect(offensiveFlag(spec({ dir: 'h', colors: [R] }, [{ kind: 'saltire', t: 0.2, color: B }]))).toBe('confederate');
    expect(offensiveFlag(spec({ dir: 'h', colors: [B] }, [{ kind: 'star', cx: 0.5, cy: 0.5, r: 0.2, points: 5, rot: 36, color: W }]))).toBe('invertedPentagram');
    expect(offensiveFlag(spec({ dir: 'h', colors: [K] }, [{ kind: 'star', cx: 0.5, cy: 0.5, r: 0.2, points: 5, color: W }]))).toBe('blackStandard');
  });
  it('lets ordinary flags through', () => {
    // Yemen's red-white-black, England's red cross on white, Jamaica's saltire, an upright star
    expect(offensiveFlag(spec({ dir: 'h', colors: [R, W, K] }))).toBeNull();
    expect(offensiveFlag(spec({ dir: 'h', colors: [W] }, [{ kind: 'cross', x: 0.5, y: 0.5, t: 0.2, color: R }]))).toBeNull();
    expect(offensiveFlag(spec({ dir: 'h', colors: ['#009B3A'] }, [{ kind: 'saltire', t: 0.2, color: '#FED100' }]))).toBeNull();
    expect(offensiveFlag(spec({ dir: 'h', colors: [B] }, [{ kind: 'star', cx: 0.5, cy: 0.5, r: 0.2, points: 5, color: W }]))).toBeNull();
  });
  it('do not catch any real flag', () => {
    expect(FLAG_SPECS.filter((s) => offensiveFlag(s)).map((s) => s.id)).toEqual([]);
  });
  it('are never dealt as a fake, at any difficulty', () => {
    const rng = mulberry32(2024);
    for (let i = 0; i < 6000; i++) {
      const d: FakeDifficulty = i % 3 === 0 ? 'hard' : i % 3 === 1 ? 'medium' : 'obvious';
      expect(offensiveFlag(generateFakeFlag(rng, d).spec)).toBeNull();
    }
    expect(offensiveFlag(FALLBACK_FAKE.spec)).toBeNull();
  });
});
