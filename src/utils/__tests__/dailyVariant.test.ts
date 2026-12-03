import { DAILY_VARIANTS, getDailyVariant } from '../gameEngine';

function dateAt(start: Date, i: number): string {
  const d = new Date(start.getTime() + i * 86400000);
  return d.toISOString().slice(0, 10);
}

describe('daily variant', () => {
  const start = new Date(Date.UTC(2026, 0, 1));

  it('never repeats the kind of game two days in a row', () => {
    for (let i = 0; i < 800; i++) {
      expect(getDailyVariant(dateAt(start, i)).gameType).not.toBe(getDailyVariant(dateAt(start, i + 1)).gameType);
    }
  });

  it('uses every variant once every twelve days', () => {
    for (let i = 0; i < 400; i += 12) {
      const seen = new Set(Array.from({ length: 12 }, (_, k) => DAILY_VARIANTS.indexOf(getDailyVariant(dateAt(start, i + k)))));
      expect(seen.size).toBe(DAILY_VARIANTS.length);
    }
  });

  it('crosses month and year ends without a jump', () => {
    const a = DAILY_VARIANTS.indexOf(getDailyVariant('2026-12-31'));
    const b = DAILY_VARIANTS.indexOf(getDailyVariant('2027-01-01'));
    expect(b).toBe((a + 1) % DAILY_VARIANTS.length);
  });

  it('keeps 3 December 2026 as it was when the schedule changed', () => {
    expect(getDailyVariant('2026-12-03')).toEqual({ gameType: 'quiz', difficulty: 'medium', displayMode: 'map' });
  });
});
