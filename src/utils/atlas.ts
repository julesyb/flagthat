import { BASELINE_REGIONS, BaselineRegionId } from '../types';
import { getFlagsForCategory } from '../data';
import { MASTERED_STREAK } from './config';

/** Per-flag stats, as stored by storage.ts (only the fields this needs). */
export type FlagStatsLike = Record<string, { rightStreak: number; right: number; wrong: number }>;

export interface RegionProgress {
  id: BaselineRegionId;
  mastered: number;
  total: number;
  /** Whole-number percent, 0-100. */
  pct: number;
}

export interface Atlas {
  /** Percent of every flag mastered, 0-100. */
  overall: number;
  mastered: number;
  total: number;
  regions: RegionProgress[];
  /** True once the player has answered any flag. */
  started: boolean;
}

const pct = (n: number, d: number) => (d === 0 ? 0 : Math.round((n / d) * 100));

/**
 * How much of the world the player knows: a flag counts as mastered after
 * MASTERED_STREAK right answers in a row (the same rule Practice uses).
 */
export function computeAtlas(stats: FlagStatsLike): Atlas {
  const isMastered = (id: string) => (stats[id]?.rightStreak ?? 0) >= MASTERED_STREAK;
  const regions = BASELINE_REGIONS.map((id) => {
    const flags = getFlagsForCategory(id);
    const mastered = flags.filter((f) => isMastered(f.id)).length;
    return { id, mastered, total: flags.length, pct: pct(mastered, flags.length) };
  });
  const all = getFlagsForCategory('all');
  const mastered = all.filter((f) => isMastered(f.id)).length;
  const started = Object.values(stats).some((s) => s.right + s.wrong > 0);
  return { overall: pct(mastered, all.length), mastered, total: all.length, regions, started };
}

/**
 * The region to aim Play at: the one with the lowest mastery. New players
 * (nothing answered yet) get null, so their first round draws from every flag.
 */
export function weakestRegion(atlas: Atlas): BaselineRegionId | null {
  if (!atlas.started) return null;
  let best: RegionProgress | null = null;
  for (const r of atlas.regions) {
    if (!best || r.pct < best.pct) best = r;
  }
  return best ? best.id : null;
}
