import { DAILY_SCHEDULE_FROM, DAILY_VARIANTS, getDailyVariant, getDailyFlags, getDailyConfig, generateDailyQuestions } from '../gameEngine';
import { getAllFlags } from '../../data';
import { countryCapitals } from '../../data/countryCapitals';

const DAY = 86400000;
const start = Date.parse(`${DAILY_SCHEDULE_FROM}T00:00:00Z`);
const dateAt = (i: number) => new Date(start + i * DAY).toISOString().slice(0, 10);

describe('daily schedule', () => {
  it('never repeats the kind of game or the difficulty two days in a row', () => {
    for (let i = 0; i < 800; i++) {
      const a = getDailyVariant(dateAt(i));
      const b = getDailyVariant(dateAt(i + 1));
      expect(b.gameType).not.toBe(a.gameType);
      expect(b.difficulty).not.toBe(a.difficulty);
    }
  });

  it('has a medium day every three days', () => {
    for (let i = 0; i < 400; i++) {
      const three = [0, 1, 2].map((k) => getDailyVariant(dateAt(i + k)).difficulty);
      expect(three).toContain('medium');
    }
  });

  it('uses every variant once every twelve days', () => {
    for (let i = 0; i < 400; i += 12) {
      const seen = new Set(Array.from({ length: 12 }, (_, k) => DAILY_VARIANTS.indexOf(getDailyVariant(dateAt(i + k)))));
      expect(seen.size).toBe(DAILY_VARIANTS.length);
    }
  });

  it('crosses month and year ends without a jump', () => {
    const a = DAILY_VARIANTS.indexOf(getDailyVariant('2026-12-31'));
    const b = DAILY_VARIANTS.indexOf(getDailyVariant('2027-01-01'));
    expect(b).toBe((a + 1) % DAILY_VARIANTS.length);
  });

  it('keeps days before the change as they were played', () => {
    expect(getDailyVariant('2026-12-03')).toEqual({ gameType: 'quiz', difficulty: 'medium', displayMode: 'map' });
    expect(generateDailyQuestions('2026-12-03').map((q) => q.flag.id)).toEqual(['dk', 'cn', 'dj', 'sb', 'co', 'mz', 'am', 'ca', 'dm', 'va']);
  });
});

describe('daily flags', () => {
  const total = getAllFlags().length;

  it('deals ten different flags a day', () => {
    for (let i = 0; i < 400; i++) {
      const ids = getDailyFlags(dateAt(i)).map((f) => f.id);
      expect(ids).toHaveLength(10);
      expect(new Set(ids).size).toBe(10);
    }
  });

  it('shows no flag twice until all have been shown', () => {
    // A deck lasts about 20 days, and a flag never comes back within ten.
    for (let i = 10; i < 800; i++) {
      const recent = new Set<string>();
      for (let j = i - 9; j < i; j++) for (const f of getDailyFlags(dateAt(j))) recent.add(f.id);
      expect(getDailyFlags(dateAt(i)).filter((f) => recent.has(f.id))).toEqual([]);
    }
  });

  it('gives every flag the same share over a year', () => {
    const freq: Record<string, number> = {};
    for (let i = 0; i < 394; i++) for (const f of getDailyFlags(dateAt(i))) freq[f.id] = (freq[f.id] || 0) + 1;
    const v = Object.values(freq);
    expect(v.length).toBe(total);
    expect(Math.max(...v) - Math.min(...v)).toBeLessThanOrEqual(1);
  });

  it('only deals flags with a capital on capitals days', () => {
    for (let i = 0; i < 60; i++) {
      const c = getDailyConfig(dateAt(i));
      if (getDailyVariant(dateAt(i)).gameType !== 'capitalconnection') continue;
      expect(c.dailyFlagIds).toHaveLength(10);
      for (const id of c.dailyFlagIds ?? []) expect(countryCapitals[id]).toBeTruthy();
    }
  });
});
