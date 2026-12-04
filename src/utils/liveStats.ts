import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import { getPlayerSecret } from './playerSecret';
import { Standing } from './live';
import { hasPostedDaily, clearPostedDaily } from './dailyBoard';
import { hasUsedChallengeServer, clearUsedChallengeServer } from './challengeServer';

/*
 * Finished live games, saved for the friends board. Only players who have
 * played live ever talk to the server here: solo players never connect.
 */

const PLAYED_LIVE_KEY = '@flagsareus_played_live';

export interface LiveSummary {
  games: number;
  avgRank: number | null;
  wins: number;
  rightPct: number | null;
  avgRightMs: number | null;
  avgWrongMs: number | null;
}

export interface FriendRow {
  /** An opaque key the server makes for this friend (never their player id). */
  key: string;
  name: string;
  games: number;
  myWins: number;
  theirWins: number;
  rightPct: number | null;
  avgRightMs: number | null;
  avgWrongMs: number | null;
}

const num = (v: unknown): number | null => (v === null || v === undefined ? null : Number(v));

export async function hasPlayedLive(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(PLAYED_LIVE_KEY)) === '1'; } catch { return false; }
}

/** The device id behind a room id (the device id plus a per-screen tag). */
export const deviceIdOf = (roomId: string): string => roomId.split('.')[0];

/**
 * Save a finished round. Every phone in the room sends it; the server keeps the
 * first. `myRoomId` is this phone's id in the room: the server only takes a
 * game from one of its players. Throws when the server didn't take it.
 */
export async function recordLiveGame(roundId: string, pin: string, questionCount: number, rows: Standing[], myRoomId: string): Promise<void> {
  // Marked before sending, so Reset data asks the server to forget even a save that may have landed
  try { await AsyncStorage.setItem(PLAYED_LIVE_KEY, '1'); } catch { /* ignore */ }
  const players = rows.map((r) => ({
    // Room ids are the device id plus a per-screen tag; stats use the device id
    player_id: deviceIdOf(r.player.id),
    name: r.player.name.slice(0, 20),
    points: r.points,
    rank: r.rank,
    right_count: r.right,
    answered: r.answered,
    avg_right_ms: r.avgRightMs,
    avg_wrong_ms: r.avgWrongMs,
  }));
  const { error } = await supabase().rpc('flagthat_record_game', {
    p_player_id: deviceIdOf(myRoomId), p_secret: await getPlayerSecret(),
    p_round_id: roundId, p_pin: pin, p_question_count: questionCount, p_players: players,
  });
  if (error) throw new Error(error.message);
}

export async function fetchLiveSummary(playerId: string): Promise<LiveSummary | null> {
  const { data, error } = await supabase().rpc('flagthat_my_summary', { p_player_id: playerId, p_secret: await getPlayerSecret() });
  if (error || !Array.isArray(data) || data.length === 0) return null;
  const r = data[0] as Record<string, unknown>;
  const games = Number(r.games) || 0;
  if (games === 0) return null;
  return {
    games,
    avgRank: num(r.avg_rank),
    wins: Number(r.wins) || 0,
    rightPct: num(r.right_pct),
    avgRightMs: num(r.avg_right_ms),
    avgWrongMs: num(r.avg_wrong_ms),
  };
}

export async function fetchFriendsBoard(playerId: string): Promise<FriendRow[]> {
  const { data, error } = await supabase().rpc('flagthat_board', { p_player_id: playerId, p_secret: await getPlayerSecret() });
  if (error || !Array.isArray(data)) return [];
  return (data as Record<string, unknown>[]).map((r) => ({
    key: String(r.friend_key),
    name: String(r.name),
    games: Number(r.games) || 0,
    myWins: Number(r.my_wins) || 0,
    theirWins: Number(r.their_wins) || 0,
    rightPct: num(r.right_pct),
    avgRightMs: num(r.avg_right_ms),
    avgWrongMs: num(r.avg_wrong_ms),
  }));
}

/** Reset data: take this player out of every saved live game, daily board and challenge. */
export async function forgetLivePlayer(playerId: string): Promise<void> {
  if (!(await hasPlayedLive()) && !(await hasPostedDaily()) && !(await hasUsedChallengeServer())) return;
  const { error } = await supabase().rpc('flagthat_forget', { p_player_id: playerId, p_secret: await getPlayerSecret() });
  // Offline or refused: keep the flags, so the next Reset asks again
  if (error) throw new Error(error.message);
  try { await AsyncStorage.removeItem(PLAYED_LIVE_KEY); } catch { /* ignore */ }
  await clearPostedDaily();
  await clearUsedChallengeServer();
}
