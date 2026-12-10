import AsyncStorage from '@react-native-async-storage/async-storage';
import { callServer } from './server';
import { t } from './i18n';
import { saveDailyBoardCache } from './boardCache';

/*
 * Today's board for the Daily Challenge. A player posts only when they tap
 * "Post my score". Names are generated: an animal and a number, stored as a
 * key ("otter-42") and shown in each phone's language. Nobody types a name, so
 * there is nothing personal to keep and nothing rude to moderate. The list is
 * picked to be fine for kids in every language: no animal with a slang second
 * meaning, and no joke numbers.
 */

/** Keep in step with the list in the flagthat_daily_board migration. */
export const BOARD_ANIMALS = [
  'otter', 'fox', 'owl', 'panda', 'koala', 'tiger', 'falcon', 'dolphin', 'penguin', 'lynx', 'heron',
  'badger', 'bison', 'camel', 'eagle', 'gecko', 'jaguar', 'kiwi', 'lemur', 'llama', 'moose',
  'orca', 'puffin', 'raven', 'seal', 'swan', 'toucan', 'walrus', 'yak', 'zebra',
] as const;

const NAME_KEY = '@flagsareus_board_name';
const POSTED_KEY = '@flagsareus_board_posted';

export interface BoardRow {
  rank: number;
  name: string;
  correct: number;
  timeMs: number;
  isMe: boolean;
}

export interface Board {
  rows: BoardRow[];
  players: number;
  me: BoardRow | null;
}

/** Numbers kids pass around as rude jokes. Never dealt (the server refuses them too). */
export const SKIPPED_NUMBERS: readonly number[] = [69];

/** A fresh name key, e.g. "otter-42". Never the same as `not`. */
export function makeBoardName(rand: () => number = Math.random, not?: string): string {
  for (;;) {
    const animal = BOARD_ANIMALS[Math.floor(rand() * BOARD_ANIMALS.length)];
    const n = 1 + Math.floor(rand() * 99);
    const key = `${animal}-${n}`;
    if (key !== not && !SKIPPED_NUMBERS.includes(n)) return key;
  }
}

const NAME_RE = /^([a-z]{2,12})-([1-9][0-9]?)$/;

export function isBoardName(key: string): boolean {
  const m = NAME_RE.exec(key);
  return !!m && (BOARD_ANIMALS as readonly string[]).includes(m[1]) && !SKIPPED_NUMBERS.includes(Number(m[2]));
}

/** "otter-42" as the player reads it: "Otter 42", "Loutre 42", "水獭 42". */
export function boardNameLabel(key: string): string {
  const m = NAME_RE.exec(key);
  if (!m) return key;
  return `${t(`animals.${m[1]}`)} ${m[2]}`;
}

/** This phone's board name, made on first ask. */
export async function getBoardName(): Promise<string> {
  try {
    const saved = await AsyncStorage.getItem(NAME_KEY);
    if (saved && isBoardName(saved)) return saved;
  } catch { /* fall through */ }
  const fresh = makeBoardName();
  await saveBoardName(fresh);
  return fresh;
}

export async function saveBoardName(key: string): Promise<void> {
  try { await AsyncStorage.setItem(NAME_KEY, key); } catch { /* ignore */ }
}

/** The day this phone last posted, so Results shows the board straight away on a second look. */
export async function getPostedDay(): Promise<string | null> {
  try { return await AsyncStorage.getItem(POSTED_KEY); } catch { return null; }
}

/** Whether this phone ever posted, so Reset data knows to ask the server to forget it. */
export async function hasPostedDaily(): Promise<boolean> {
  return (await getPostedDay()) !== null;
}

export async function clearPostedDaily(): Promise<void> {
  try { await AsyncStorage.multiRemove([POSTED_KEY, NAME_KEY]); } catch { /* ignore */ }
}

export async function postDailyScore(day: string, playerId: string, name: string, correct: number, timeMs: number): Promise<void> {
  await callServer('flagthat_daily_post', {
    p_day: day, p_name: name, p_correct: correct, p_time_ms: Math.max(0, Math.round(timeMs)),
  }, playerId);
  try { await AsyncStorage.setItem(POSTED_KEY, day); } catch { /* ignore */ }
}

export async function fetchDailyBoard(day: string, playerId: string): Promise<Board> {
  const data = await callServer('flagthat_daily_board', { p_day: day }, playerId);
  if (!Array.isArray(data)) throw new Error('no board');
  const rows: BoardRow[] = (data as Record<string, unknown>[]).map((r) => ({
    rank: Number(r.rank),
    name: String(r.name),
    correct: Number(r.correct),
    timeMs: Number(r.time_ms),
    isMe: r.is_me === true,
  }));
  const players = data.length ? Number((data[0] as Record<string, unknown>).players) || 0 : 0;
  const board = { rows, players, me: rows.find((r) => r.isMe) ?? null };
  await saveDailyBoardCache(day, board);
  return board;
}

/** The day before a YYYY-MM-DD day. */
export function dayBefore(day: string): string {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10);
}

/** Whether the server still takes a post for this day: it allows only a day either side of its own today. */
export function canStillPost(day: string, today: string): boolean {
  return day >= dayBefore(today);
}
