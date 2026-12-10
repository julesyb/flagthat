import { GameResult } from '../types';

/** Count correct answers in a results array. */
export function countCorrect(results: GameResult[]): number {
  return results.filter((r) => r.correct).length;
}

/** Count wrong answers in a results array. */
export function countWrong(results: GameResult[]): number {
  return results.filter((r) => !r.correct).length;
}

/** Calculate progress fraction (0-1) for question-based game screens. */
export function calculateProgress(currentIndex: number, total: number): number {
  return total > 0 ? (currentIndex + 1) / total : 0;
}

/** A running clock: m:ss, or h:mm:ss past an hour. */
export function formatClock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const ss = String(total % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}
