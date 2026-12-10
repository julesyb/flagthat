import type { GameQuestion, GameResult } from '../types';

/**
 * A solo round kept in the browser tab, so refreshing the page comes back to
 * the same flags and answers instead of dealing a new round. The round's id
 * sits in the page's URL (`round`); the round itself in sessionStorage, which
 * lasts as long as the tab. One round per tab: a new one replaces the last.
 * Apps have no sessionStorage, so on iOS and Android this does nothing.
 */

export interface SavedRound {
  id: string;
  questions: GameQuestion[];
  results: GameResult[];
}

interface RoundStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const ROUND_KEY = 'flagthat.round';

function roundStore(): RoundStore | null {
  try {
    const store = (globalThis as { sessionStorage?: RoundStore }).sessionStorage;
    return store ?? null;
  } catch {
    // Storage can be blocked (private modes, sandboxed frames)
    return null;
  }
}

/** Whether a round can come back after a refresh here (web only). */
export function canResumeRounds(): boolean {
  return roundStore() !== null;
}

/** A short id for a new round, to put in its URL. */
export function newRoundId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function saveRound(round: SavedRound): void {
  try { roundStore()?.setItem(ROUND_KEY, JSON.stringify(round)); } catch { /* full or blocked: the round just won't come back */ }
}

const isQuestion = (q: unknown): q is GameQuestion => {
  const v = q as GameQuestion | null;
  return !!v && typeof v.flag?.id === 'string' && typeof v.flag?.name === 'string' && Array.isArray(v.options);
};

const isResult = (r: unknown): r is GameResult => {
  const v = r as GameResult | null;
  return !!v && isQuestion(v.question) && typeof v.userAnswer === 'string' && typeof v.correct === 'boolean';
};

/** The round saved under this id, or nothing when it is gone or not this one. */
export function loadRound(id: string): SavedRound | null {
  try {
    const json = roundStore()?.getItem(ROUND_KEY);
    if (!json) return null;
    const round = JSON.parse(json) as SavedRound;
    if (round?.id !== id) return null;
    if (!Array.isArray(round.questions) || round.questions.length === 0 || !round.questions.every(isQuestion)) return null;
    if (!Array.isArray(round.results) || round.results.length > round.questions.length || !round.results.every(isResult)) return null;
    return round;
  } catch {
    return null;
  }
}

/** Forget the round once it is finished or left. */
export function clearRound(): void {
  try { roundStore()?.removeItem(ROUND_KEY); } catch { /* ignore */ }
}

/**
 * Where a saved round picks up: the next unanswered question, with the lives
 * and streak its answers left. `over` when every question was answered or the
 * lives had run out, so the round goes straight to Results.
 */
export function resumePoint(results: GameResult[], questionCount: number, guessLimit: number) {
  const wrongCount = results.filter((r) => !r.correct).length;
  let streak = 0;
  for (let i = results.length - 1; i >= 0 && results[i].correct; i--) streak++;
  const outOfLives = guessLimit > 0 && wrongCount >= guessLimit;
  return {
    index: Math.min(results.length, questionCount - 1),
    wrongCount,
    streak,
    over: results.length >= questionCount || outOfLives,
    outOfLives,
  };
}
