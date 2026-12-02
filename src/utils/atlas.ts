import { BASELINE_REGIONS, BaselineRegionId } from '../types';
import { getFlagsForCategory } from '../data';
import { MASTERED_STREAK, FADE_STEP_MS } from './config';

/** Per-flag stats, as stored by storage.ts (only the fields this needs). */
export type FlagStatsLike = Record<string, { rightStreak: number; right: number; wrong: number; lastRightAt?: number }>;

export interface RegionProgress {
  id: BaselineRegionId;
  /** Flags known and fresh. */
  mastered: number;
  total: number;
  /** Whole-number percent, 0-100, each level counting a third. */
  pct: number;
}

export interface Atlas {
  /** Percent of the way to knowing every flag, 0-100 (each level counts a third). */
  overall: number;
  mastered: number;
  /** Flags that were known but have faded a level: worth a refresh. */
  fading: number;
  total: number;
  regions: RegionProgress[];
  /** True once the player has answered any flag. */
  started: boolean;
}

const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));

/**
 * A flag's level, 0 to MASTERED_STREAK (3 = known). Each right answer in a row
 * adds one, a wrong answer drops it to 0, and every FADE_STEP_MS without a
 * right answer takes one away. Long streaks (5 right in a row) bank extra
 * steps before a flag starts fading.
 */
export function flagLevel(s: FlagStatsLike[string] | undefined, now: number): number {
  if (!s || s.rightStreak <= 0) return 0;
  const stepsFaded = Math.max(0, Math.floor((now - (s.lastRightAt ?? now)) / FADE_STEP_MS));
  return Math.max(0, Math.min(MASTERED_STREAK, s.rightStreak - stepsFaded));
}

/** How much a flag counts toward the atlas: its level as a share of known. */
export function flagStrength(s: FlagStatsLike[string] | undefined, now: number): number {
  return flagLevel(s, now) / MASTERED_STREAK;
}

/** How much of the world the player knows, by region, with forgetting built in. */
export function computeAtlas(stats: FlagStatsLike, now: number = Date.now()): Atlas {
  const strengthOf = (id: string) => flagStrength(stats[id], now);
  const regions = BASELINE_REGIONS.map((id) => {
    const flags = getFlagsForCategory(id);
    const strengths = flags.map((f) => strengthOf(f.id));
    const sum = strengths.reduce((a, b) => a + b, 0);
    return { id, mastered: strengths.filter((x) => x === 1).length, total: flags.length, pct: pct(sum, flags.length) };
  });
  const all = getFlagsForCategory('all').map((f) => strengthOf(f.id));
  const sum = all.reduce((a, b) => a + b, 0);
  const started = Object.values(stats).some((s) => s.right + s.wrong > 0);
  return {
    overall: pct(sum, all.length),
    mastered: all.filter((x) => x === 1).length,
    fading: getFlagsForCategory('all').filter((f) => {
      const st = stats[f.id];
      return !!st && st.rightStreak >= MASTERED_STREAK && flagLevel(st, now) < MASTERED_STREAK;
    }).length,
    total: all.length,
    regions,
    started,
  };
}

/**
 * The region to aim Play at: the one with the lowest mastery. New players
 * (nothing answered yet) get null, so their first round draws from every flag.
 */
export function weakestRegion(atlas: Atlas, rand: () => number = Math.random): BaselineRegionId | null {
  if (!atlas.started || atlas.regions.length === 0) return null;
  const low = Math.min(...atlas.regions.map((r) => r.pct));
  // Regions tied for weakest take turns, so a fresh start doesn't always open on the first
  const tied = atlas.regions.filter((r) => r.pct === low);
  return tied[Math.floor(rand() * tied.length)].id;
}

export type CountryStanding = 'known' | 'learning' | 'fading' | 'new';

/**
 * Where the player stands on each country, for the atlas map: known (level 3),
 * fading (was known, has slipped), learning (1 or 2), or new.
 */
export function standings(stats: FlagStatsLike, now: number = Date.now()): Record<string, { standing: CountryStanding; level: number }> {
  const out: Record<string, { standing: CountryStanding; level: number }> = {};
  for (const f of getFlagsForCategory('all')) {
    const s = stats[f.id];
    const level = flagLevel(s, now);
    const standing: CountryStanding = level >= MASTERED_STREAK ? 'known'
      : s && s.rightStreak >= MASTERED_STREAK ? 'fading'
      : level > 0 ? 'learning'
      : 'new';
    out[f.id] = { standing, level };
  }
  return out;
}
