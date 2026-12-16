import type { GameMode } from '../types';

/** A game mode, or Describe it, which plays outside the game modes. */
export type AnalyticsGame = GameMode | 'describe';

/**
 * What players do, counted on the website only (Vercel Web Analytics custom
 * events, sent by analytics.web.ts; the apps send nothing). Events carry the
 * game and how it went, never a name, id, code or PIN, and at most two
 * properties each (the fewest any plan with custom events allows). Kept apart from
 * analytics.ts because on web './analytics' resolves to the web twin itself.
 */
export type AnalyticsEvent =
  | { name: 'Game Start'; props: { game: AnalyticsGame; from: 'games' | 'live' | 'quick-play' | 'daily' } }
  // A friend's challenge finishes as Challenge Play, every other round as Game Finish
  | { name: 'Game Finish' | 'Challenge Play'; props: { game: GameMode; score: number } }
  | { name: 'Challenge Send'; props: { game: GameMode; how: 'share' | 'copy' } }
  | { name: 'Live Room'; props: { role: 'host' | 'guest' } }
  | { name: 'Live Start'; props: { game: GameMode; players: number } }
  | { name: 'Daily Post' }
  | { name: 'App Store Click' };

/** A score as a percentage rounded to the nearest ten, so a round can't be picked out. */
export function scoreBand(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 10) * 10;
}
