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
});
