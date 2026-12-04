import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import { getPlayerSecret } from './playerSecret';
import { packBits, unpackBits } from './challengeCode';

/*
 * Challenges kept on the server. Sending one saves the round under a short
 * code with the sender's play; everyone who opens the link plays the same
 * round and their play is saved with it, so the sender sees how friends did
 * without anyone sending results back. Only a player who sends or plays a
 * challenge ever talks to the server here.
 */

const USED_KEY = '@flagsareus_challenge_server';
/** Give up on the server after this long and send the long link instead. */
const SERVER_TIMEOUT_MS = 6000;

export interface ChallengePlay {
  name: string;
  correct: number;
  total: number;
  timeMs: number;
  results: boolean[] | null;
  isMe: boolean;
  isHost: boolean;
}

/** What a place needs: how many right, and the round's time when it is known. */
interface Placed { correct: number; timeMs?: number }
/** Places with ties shared: more right first, then the faster round where both times are known. */
export function placesOf(players: Placed[]): number[] {
  const beats = (a: Placed, b: Placed) =>
    a.correct > b.correct || (a.correct === b.correct && a.timeMs !== undefined && b.timeMs !== undefined && a.timeMs < b.timeMs);
  return players.map((p) => 1 + players.filter((o) => beats(o, p)).length);
}

export interface PlaySummary {
  name: string;
  results: { correct: boolean; timeMs: number }[];
}

function withTimeout<T>(p: PromiseLike<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), SERVER_TIMEOUT_MS);
    Promise.resolve(p).then(
      (v) => { clearTimeout(timer); resolve(v); },
      (e) => { clearTimeout(timer); reject(e); },
    );
  });
}

async function markUsed(): Promise<void> {
  try { await AsyncStorage.setItem(USED_KEY, '1'); } catch { /* ignore */ }
}

/** Whether this phone ever sent or played a server challenge, so Reset data knows to ask the server to forget it. */
export async function hasUsedChallengeServer(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(USED_KEY)) === '1'; } catch { return false; }
}

export async function clearUsedChallengeServer(): Promise<void> {
  try { await AsyncStorage.removeItem(USED_KEY); } catch { /* ignore */ }
}

async function playArgs(playerId: string, play: PlaySummary) {
  return {
    p_player_id: playerId,
    p_secret: await getPlayerSecret(),
    p_name: play.name.slice(0, 20) || 'Player',
    p_correct: play.results.filter((r) => r.correct).length,
    p_total: play.results.length,
    p_time_ms: Math.max(0, Math.round(play.results.reduce((s, r) => s + r.timeMs, 0))),
    p_results: packBits(play.results.map((r) => r.correct)),
  };
}

/** Save a round (its encoded string) with the sender's play. Returns the six-letter code. */
export async function createServerChallenge(playerId: string, payload: string, play: PlaySummary): Promise<string> {
  await markUsed();
  const { data, error } = await withTimeout(supabase().rpc('flagthat_challenge_create', {
    p_payload: payload, ...(await playArgs(playerId, play)),
  }));
  if (error || typeof data !== 'string') throw new Error(error?.message ?? 'no code');
  return data;
}

/** The round behind a code: its encoded string, or null when there is no such challenge. Throws when offline. */
export async function fetchServerChallenge(code: string): Promise<string | null> {
  const { data, error } = await withTimeout(supabase().rpc('flagthat_challenge_get', { p_code: code }));
  if (error) throw new Error(error.message);
  return typeof data === 'string' ? data : null;
}

/** A friend's play. The first one counts. */
export async function postChallengePlay(code: string, playerId: string, play: PlaySummary): Promise<void> {
  await markUsed();
  const { error } = await withTimeout(supabase().rpc('flagthat_challenge_play', { p_code: code, ...(await playArgs(playerId, play)) }));
  if (error) throw new Error(error.message);
}

/** Everyone who played each challenge, best first, by code. */
export async function fetchChallengeBoards(codes: string[], playerId: string): Promise<Map<string, ChallengePlay[]>> {
  const boards = new Map<string, ChallengePlay[]>();
  if (codes.length === 0) return boards;
  const { data, error } = await withTimeout(supabase().rpc('flagthat_challenge_boards', { p_codes: codes, p_player_id: playerId, p_secret: await getPlayerSecret() }));
  if (error || !Array.isArray(data)) throw new Error(error?.message ?? 'no boards');
  for (const r of data as Record<string, unknown>[]) {
    const total = Number(r.total) || 0;
    const play: ChallengePlay = {
      name: String(r.name),
      correct: Number(r.correct) || 0,
      total,
      timeMs: Number(r.time_ms) || 0,
      results: unpackBits(String(r.results ?? ''), total),
      isMe: r.is_me === true,
      isHost: r.is_host === true,
    };
    const code = String(r.code);
    boards.set(code, [...(boards.get(code) ?? []), play]);
  }
  return boards;
}
