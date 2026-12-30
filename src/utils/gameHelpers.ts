import { FlagItem, GameQuestion, GameResult } from '../types';
import { getFlagByName } from '../data';
import { countryCapitals } from '../data/countryCapitals';
import { flagName } from '../data/countryNames';
import { placeName } from '../data/placeNames';
import { t } from './i18n';

/**
 * Whether a question asked for the country's capital. Read from its options, so
 * it holds for a Daily (whose mode is just daily) and for rounds already saved:
 * the capital is among them, and unlike a flag question's they aren't all countries.
 */
export function asksCapital({ flag, options }: GameQuestion): boolean {
  const capital = countryCapitals[flag.id];
  return !!capital && options.includes(capital) && options.some((o) => !getFlagByName(o));
}

/** A capital question's answer: "Roseau, Dominica", or just "Singapore" where the two share a name. */
export function capitalAnswer(flag: FlagItem): string {
  const country = flagName(flag);
  const capital = placeName(countryCapitals[flag.id] ?? '');
  return !capital || capital === country ? country : `${capital}, ${country}`;
}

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
