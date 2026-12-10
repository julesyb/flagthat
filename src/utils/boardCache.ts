import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ChallengePlay } from './challengeServer';
import type { Board } from './dailyBoard';
import { MAX_CHALLENGE_HISTORY } from './config';
import { getLocale } from './i18n';

/*
 * The last copy of each board this phone fetched, so friends' scores stay in
 * view offline (shown "as of" when they were fetched) instead of vanishing.
 * Only what the server already sent this phone is kept, and only on it.
 */

const CHALLENGE_BOARDS_KEY = '@flagsareus_board_cache_challenges';
const DAILY_BOARD_KEY = '@flagsareus_board_cache_daily';
/** Room for every challenge in history, sent and played. */
const MAX_CACHED_CHALLENGES = MAX_CHALLENGE_HISTORY * 2;

export interface Cached<T> {
  value: T;
  /** When it was fetched (ms) */
  savedAt: number;
}

type ChallengeStore = Record<string, Cached<ChallengePlay[]>>;

async function readChallengeStore(): Promise<ChallengeStore> {
  try {
    const json = await AsyncStorage.getItem(CHALLENGE_BOARDS_KEY);
    const data: unknown = json ? JSON.parse(json) : {};
    return data && typeof data === 'object' && !Array.isArray(data) ? (data as ChallengeStore) : {};
  } catch {
    return {};
  }
}

/** Keep freshly fetched boards, newest first, dropping the oldest past the limit. */
export async function saveChallengeBoards(boards: Map<string, ChallengePlay[]>, codes: string[], now = Date.now()): Promise<void> {
  try {
    const store = await readChallengeStore();
    // A code asked for with no plays back has an empty board, kept as such
    for (const code of codes) store[code] = { value: boards.get(code) ?? [], savedAt: now };
    const kept = Object.entries(store)
      .sort((a, b) => b[1].savedAt - a[1].savedAt)
      .slice(0, MAX_CACHED_CHALLENGES);
    await AsyncStorage.setItem(CHALLENGE_BOARDS_KEY, JSON.stringify(Object.fromEntries(kept)));
  } catch {
    // Silently fail
  }
}

/** The last fetched boards for these codes, and when the oldest of them was fetched. */
export async function getCachedChallengeBoards(codes: string[]): Promise<Cached<Map<string, ChallengePlay[]>> | null> {
  const store = await readChallengeStore();
  const boards = new Map<string, ChallengePlay[]>();
  let savedAt = Infinity;
  for (const code of codes) {
    const hit = store[code];
    if (!hit || !Array.isArray(hit.value)) continue;
    boards.set(code, hit.value);
    savedAt = Math.min(savedAt, hit.savedAt);
  }
  return boards.size ? { value: boards, savedAt } : null;
}

/** Today's board as last fetched. One day is kept: an older one means nothing offline. */
export async function saveDailyBoardCache(day: string, board: Board, now = Date.now()): Promise<void> {
  try {
    await AsyncStorage.setItem(DAILY_BOARD_KEY, JSON.stringify({ day, value: board, savedAt: now }));
  } catch {
    // Silently fail
  }
}

export async function getCachedDailyBoard(day: string): Promise<Cached<Board> | null> {
  try {
    const json = await AsyncStorage.getItem(DAILY_BOARD_KEY);
    const data = json ? (JSON.parse(json) as { day?: string; value?: Board; savedAt?: number }) : null;
    if (!data || data.day !== day || !data.value || typeof data.savedAt !== 'number') return null;
    return { value: data.value, savedAt: data.savedAt };
  } catch {
    return null;
  }
}

export async function clearBoardCache(): Promise<void> {
  try { await AsyncStorage.multiRemove([CHALLENGE_BOARDS_KEY, DAILY_BOARD_KEY]); } catch { /* ignore */ }
}

/** When a saved board was fetched, as the player reads it: "14:05", or the date and time on another day. */
export function formatSavedAt(savedAt: number, now = Date.now()): string {
  const at = new Date(savedAt);
  const locale = getLocale();
  const time = at.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
  if (at.toDateString() === new Date(now).toDateString()) return time;
  return `${at.toLocaleDateString(locale, { month: 'short', day: 'numeric' })}, ${time}`;
}
