import AsyncStorage from '@react-native-async-storage/async-storage';
import { callServer } from './server';
import { isBoardName, makeBoardName } from './boardNames';

export { BOARD_ANIMALS, SKIPPED_NUMBERS, makeBoardName, isBoardName, seededBoardName, boardNameLabel } from './boardNames';

/*
 * Today's board for the Daily Challenge. A player posts only when they tap
 * "Post my score", under a made-up name (see boardNames.ts).
 */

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
  return { rows, players, me: rows.find((r) => r.isMe) ?? null };
}
