import type { ProgressLog } from './storage';
import { dateString } from './storage';

/** Weeks of accuracy Stats shows. */
export const PROGRESS_WEEKS = 8;
/** Answers a week needs before its accuracy counts toward the trend (a single question says little). */
export const PROGRESS_MIN_ANSWERS = 10;
/** Points of change that still read as steady. */
export const PROGRESS_STEADY_POINTS = 3;
/** How far back the countries-known gain looks. */
export const PROGRESS_KNOWN_DAYS = 30;

function daysBefore(now: Date, days: number): Date {
  // Calendar days, so a change of clocks never skips or repeats one
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
}

export interface WeekAccuracy {
  /** The week's first day. */
  from: Date;
  answered: number;
  correct: number;
  /** Whole-number percent, or null for a week with no answers. */
  pct: number | null;
}

/**
 * Accuracy over the last `weeks` weeks, oldest first. Each week is seven days
 * ending on a multiple of seven days back from today, so the last one is
 * always the seven days up to today.
 */
export function weeklyAccuracy(log: ProgressLog, now: Date = new Date(), weeks: number = PROGRESS_WEEKS): WeekAccuracy[] {
  const out: WeekAccuracy[] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    let answered = 0;
    let correct = 0;
    for (let d = 0; d < 7; d++) {
      const day = log[dateString(daysBefore(now, w * 7 + d))];
      if (day) { answered += day.a; correct += day.c; }
    }
    out.push({ from: daysBefore(now, w * 7 + 6), answered, correct, pct: answered > 0 ? Math.round((correct / answered) * 100) : null });
  }
  return out;
}

export interface AccuracyTrend {
  direction: 'up' | 'down' | 'steady';
  /** Accuracy in the first week that counts, and in the latest one. */
  from: number;
  to: number;
  /** The first week's first day. */
  since: Date;
}

/** Earliest week with enough answers against the latest one, or null with fewer than two such weeks. */
export function accuracyTrend(weeks: readonly WeekAccuracy[]): AccuracyTrend | null {
  const counted = weeks.filter((w) => w.answered >= PROGRESS_MIN_ANSWERS && w.pct !== null);
  if (counted.length < 2) return null;
  const first = counted[0];
  const last = counted[counted.length - 1];
  const diff = last.pct! - first.pct!;
  return {
    direction: Math.abs(diff) < PROGRESS_STEADY_POINTS ? 'steady' : diff > 0 ? 'up' : 'down',
    from: first.pct!,
    to: last.pct!,
    since: first.from,
  };
}

export interface KnownGain {
  /** Countries known at the latest count. */
  now: number;
  /** More than at the baseline (never below zero: known countries can fade). */
  gain: number;
  /** The day compared with. */
  since: Date;
}

/**
 * Countries known now against `days` ago (or the first count, if that is
 * later), or null before there are two counts on different days.
 */
export function knownGain(log: ProgressLog, now: Date = new Date(), days: number = PROGRESS_KNOWN_DAYS): KnownGain | null {
  const today = dateString(now);
  const counts = Object.entries(log)
    .filter(([date, d]) => d.k !== undefined && date <= today)
    .sort(([a], [b]) => (a < b ? -1 : 1));
  if (counts.length < 2) return null;
  const cutoff = dateString(daysBefore(now, days));
  const before = counts.filter(([date]) => date <= cutoff);
  const [baseDate, base] = before.length > 0 ? before[before.length - 1] : counts[0];
  const [, latest] = counts[counts.length - 1];
  const [y, m, d] = baseDate.split('-').map(Number);
  return { now: latest.k!, gain: Math.max(0, latest.k! - base.k!), since: new Date(y, m - 1, d) };
}
