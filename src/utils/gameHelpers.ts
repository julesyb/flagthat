import { GameResult } from '../types';
import { t } from './i18n';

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

/** A round's time: 57.9s (57.9秒 in Chinese), or 1:05 past a minute. A day from before times were kept shows "-". */
export function formatTime(ms: number): string {
  if (!(ms > 0)) return '-';
  const totalSeconds = ms / 1000;
  if (totalSeconds < 60) {
    return `${Math.round(totalSeconds * 10) / 10}${t('common.secondsAbbr')}`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
