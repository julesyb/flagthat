import { weeklyAccuracy, accuracyTrend, knownGain, PROGRESS_WEEKS } from '../progress';
import type { ProgressLog } from '../storage';

const now = new Date(2026, 11, 16, 15, 0);

describe('weekly accuracy', () => {
  it('adds up each seven days, the last ending today, oldest first', () => {
    const log: ProgressLog = {
      '2026-12-16': { a: 10, c: 9 },
      '2026-12-10': { a: 10, c: 7 }, // still this week (7 days: Dec 10 to 16)
      '2026-12-09': { a: 4, c: 1 }, // last week
    };
    const weeks = weeklyAccuracy(log, now);
    expect(weeks).toHaveLength(PROGRESS_WEEKS);
    expect(weeks[7]).toMatchObject({ answered: 20, correct: 16, pct: 80 });
    expect(weeks[7].from.getDate()).toBe(10);
    expect(weeks[6]).toMatchObject({ answered: 4, correct: 1, pct: 25 });
    expect(weeks[0].pct).toBeNull();
  });
});

describe('accuracy trend', () => {
  const week = (pct: number | null, answered: number, daysAgo: number) =>
    ({ from: new Date(2026, 11, 10 - daysAgo), answered, correct: 0, pct });

  it('compares the first week with enough answers to the latest', () => {
    expect(accuracyTrend([week(60, 20, 21), week(90, 2, 14), week(null, 0, 7), week(75, 30, 0)]))
      .toMatchObject({ direction: 'up', from: 60, to: 75 });
    expect(accuracyTrend([week(80, 20, 7), week(70, 20, 0)])).toMatchObject({ direction: 'down', from: 80, to: 70 });
    expect(accuracyTrend([week(80, 20, 7), week(82, 20, 0)])).toMatchObject({ direction: 'steady' });
  });

  it('says nothing with fewer than two weeks that count', () => {
    expect(accuracyTrend([week(60, 5, 7), week(80, 20, 0)])).toBeNull();
    expect(accuracyTrend([])).toBeNull();
  });
});

describe('countries known', () => {
  it('compares today with the last count a month or more ago', () => {
    const log: ProgressLog = {
      '2026-10-01': { a: 0, c: 0, k: 10 },
      '2026-11-10': { a: 0, c: 0, k: 20 },
      '2026-11-20': { a: 0, c: 0, k: 30 },
      '2026-12-16': { a: 0, c: 0, k: 42 },
    };
    const g = knownGain(log, now)!;
    expect(g.now).toBe(42);
    expect(g.gain).toBe(22);
    expect(g.since.getDate()).toBe(10);
  });

  it('uses the first count when there is no month yet, and never goes below zero', () => {
    const log: ProgressLog = { '2026-12-10': { a: 0, c: 0, k: 15 }, '2026-12-16': { a: 0, c: 0, k: 12 } };
    expect(knownGain(log, now)).toMatchObject({ now: 12, gain: 0 });
    expect(knownGain({ '2026-12-16': { a: 1, c: 1, k: 3 } }, now)).toBeNull();
  });
});
