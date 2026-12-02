import { computeAtlas, weakestRegion } from '../atlas';
import { getFlagsForCategory } from '../../data';
import { MASTERED_STREAK } from '../config';

const mastered = { right: MASTERED_STREAK, wrong: 0, rightStreak: MASTERED_STREAK };

describe('atlas', () => {
  it('is empty and unstarted for a new player', () => {
    const a = computeAtlas({});
    expect(a.started).toBe(false);
    expect(a.overall).toBe(0);
    expect(a.regions.map((r) => r.id)).toEqual(['africa', 'asia', 'europe', 'americas', 'oceania']);
    expect(weakestRegion(a)).toBeNull();
  });

  it('counts a flag as mastered only after the right-answer streak', () => {
    const europe = getFlagsForCategory('europe');
    const stats = {
      [europe[0].id]: mastered,
      [europe[1].id]: { right: 5, wrong: 1, rightStreak: MASTERED_STREAK - 1 },
    };
    const a = computeAtlas(stats);
    const eu = a.regions.find((r) => r.id === 'europe')!;
    expect(eu.mastered).toBe(1);
    expect(eu.total).toBe(europe.length);
    expect(a.mastered).toBe(1);
    expect(a.started).toBe(true);
  });

  it('aims at the weakest region', () => {
    const stats: Record<string, typeof mastered> = {};
    for (const id of ['africa', 'asia', 'europe', 'americas'] as const) {
      for (const f of getFlagsForCategory(id).slice(0, 5)) stats[f.id] = mastered;
    }
    expect(weakestRegion(computeAtlas(stats))).toBe('oceania');
  });

  it('takes turns between regions tied for weakest', () => {
    const stats = { [getFlagsForCategory('europe')[0].id]: mastered };
    const a = computeAtlas(stats);
    expect(weakestRegion(a, () => 0)).toBe('africa');
    expect(weakestRegion(a, () => 0.99)).toBe('oceania');
  });
});

describe('flag levels fade without practice', () => {
  const { flagLevel } = jest.requireActual('../atlas') as typeof import('../atlas');
  const { FADE_STEP_MS } = jest.requireActual('../config') as typeof import('../config');
  const now = Date.UTC(2026, 11, 2);
  const at = (stepsAgo: number, extraMs = 0) => now - stepsAgo * FADE_STEP_MS - extraMs;

  it('counts right answers in a row up to known', () => {
    expect(flagLevel({ rightStreak: 1, right: 1, wrong: 0, lastRightAt: now }, now)).toBe(1);
    expect(flagLevel({ rightStreak: 3, right: 3, wrong: 0, lastRightAt: now }, now)).toBe(3);
    expect(flagLevel({ rightStreak: 7, right: 7, wrong: 0, lastRightAt: now }, now)).toBe(3);
  });

  it('drops one level per step without a right answer, down to forgotten', () => {
    const known = (lastRightAt: number) => ({ rightStreak: 3, right: 3, wrong: 0, lastRightAt });
    expect(flagLevel(known(at(0, 1000)), now)).toBe(3);
    expect(flagLevel(known(at(1)), now)).toBe(2);
    expect(flagLevel(known(at(2)), now)).toBe(1);
    expect(flagLevel(known(at(3)), now)).toBe(0);
    expect(flagLevel(known(at(10)), now)).toBe(0);
  });

  it('long streaks bank extra steps before fading', () => {
    expect(flagLevel({ rightStreak: 5, right: 5, wrong: 0, lastRightAt: at(2) }, now)).toBe(3);
    expect(flagLevel({ rightStreak: 5, right: 5, wrong: 0, lastRightAt: at(3) }, now)).toBe(2);
  });

  it('a miss resets the flag', () => {
    expect(flagLevel({ rightStreak: 0, right: 9, wrong: 1, lastRightAt: now }, now)).toBe(0);
  });

  it('the atlas moves from the first right answer and shows fading flags', () => {
    const { computeAtlas } = jest.requireActual('../atlas') as typeof import('../atlas');
    const fresh = computeAtlas({ fr: { rightStreak: 1, right: 1, wrong: 0, lastRightAt: now } }, now);
    const known = computeAtlas({ fr: { rightStreak: 3, right: 3, wrong: 0, lastRightAt: now } }, now);
    const faded = computeAtlas({ fr: { rightStreak: 3, right: 3, wrong: 0, lastRightAt: at(1) } }, now);
    const europe = (a: typeof fresh) => a.regions.find((r) => r.id === 'europe')!.pct;
    expect(europe(fresh)).toBeGreaterThan(0);
    expect(europe(known)).toBeGreaterThan(europe(fresh));
    expect(known.mastered).toBe(1);
    expect(faded.mastered).toBe(0);
    expect(faded.fading).toBe(1);
  });
});
