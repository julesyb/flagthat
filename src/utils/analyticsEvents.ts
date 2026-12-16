import type { GameMode } from '../types';

/** A game mode, or Describe it, which plays outside the game modes. */
export type AnalyticsGame = GameMode | 'describe';

/**
 * What players do, counted on the website only (Vercel Web Analytics custom
 * events, sent by analytics.web.ts; the apps send nothing). Events carry the
 * game and how it went, never a name, id, code or PIN. Kept apart from
 * analytics.ts because on web './analytics' resolves to the web twin itself.
 */
export type AnalyticsEvent =
  | { name: 'Game Start'; props: { game: AnalyticsGame; play: 'solo' | 'live'; from: 'games' | 'quick-play' | 'daily' } }
  | { name: 'Game Finish'; props: { game: GameMode; questions: number; score: number; challenge: boolean } }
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
