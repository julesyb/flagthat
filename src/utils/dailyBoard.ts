import AsyncStorage from '@react-native-async-storage/async-storage';
import { callServer } from './server';
import { BOARD_NAME_KEY } from './boardNames';
import { saveDailyBoardCache } from './boardCache';

export { BOARD_ANIMALS, SKIPPED_NUMBERS, makeBoardName, isBoardName, seededBoardName, getBoardName, saveBoardName } from './boardNames';
export { boardNameLabel, playerLabel } from './playerNames';

/*
 * Today's board for the Daily Challenge. A player posts only when they tap
 * "Post my score", under a made-up name (see boardNames.ts).
 */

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


/** The day this phone last posted, so Results shows the board straight away on a second look. */
export async function getPostedDay(): Promise<string | null> {
  try { return await AsyncStorage.getItem(POSTED_KEY); } catch { return null; }
}

/** Whether this phone ever posted, so Reset data knows to ask the server to forget it. */
export async function hasPostedDaily(): Promise<boolean> {
  return (await getPostedDay()) !== null;
}

export async function clearPostedDaily(): Promise<void> {
  try { await AsyncStorage.multiRemove([POSTED_KEY, BOARD_NAME_KEY]); } catch { /* ignore */ }
}

export async function postDailyScore(day: string, playerId: string, name: string, correct: number, timeMs: number): Promise<void> {
  await callServer('flagthat_daily_post', {
    p_day: day, p_name: name, p_correct: correct, p_time_ms: Math.max(0, Math.round(timeMs)),
  }, playerId);
  try { await AsyncStorage.setItem(POSTED_KEY, day); } catch { /* ignore */ }
}

function toBoard(data: unknown): Board {
  if (!Array.isArray(data)) throw new Error('no board');
  const rows: BoardRow[] = (data as Record<string, unknown>[]).map((r) => ({
    rank: Number(r.rank),
    name: String(r.name),
    correct: Number(r.correct),
    timeMs: Number(r.time_ms),
    isMe: r.is_me === true,
  }));
  const players = data.length ? Number((data[0] as Record<string, unknown>).players) || 0 : 0;
  return { rows, players, me: rows.find((r) => r.isMe) ?? null };
}

/** A day's board as this player: the top ten plus their own row. Sends the player id. */
export async function fetchDailyBoard(day: string, playerId: string): Promise<Board> {
  const board = toBoard(await callServer('flagthat_daily_board', { p_day: day }, playerId));
  await saveDailyBoardCache(day, board);
  return board;
}

/** A day's top ten for anyone. Sends the day and nothing about this phone. */
export async function fetchDailyTop(day: string): Promise<Board> {
  const board = toBoard(await callServer('flagthat_daily_top', { p_day: day }));
  await saveDailyBoardCache(day, board);
  return board;
}

/**
 * A day's board to look at. A phone that has posted before is already known to
 * the server, so it asks as itself and gets its own row; one that never posted
 * asks for the open top ten and stays unknown.
 */
export async function loadDailyBoard(day: string, getId: () => Promise<string>): Promise<Board> {
  return (await hasPostedDaily()) ? fetchDailyBoard(day, await getId()) : fetchDailyTop(day);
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
