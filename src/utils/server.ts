import { supabase } from './supabase';
import { getPlayerSecret } from './playerSecret';
import { SERVER_TIMEOUT_MS } from './config';
import { isOnline } from './connectivity';

/*
 * The one way the app calls the server. Every flagthat_* function is listed
 * here, every call gives up after SERVER_TIMEOUT_MS, a refusal throws, and a
 * call made as a player always carries this phone's secret with its id.
 * (Live play talks over Realtime channels instead, in useLiveRoom.)
 */

/** The server functions the app calls. serverLimits.test.ts checks each one is in the migrations. */
export const SERVER_FUNCTIONS = [
  'flagthat_challenge_create',
  'flagthat_challenge_get',
  'flagthat_challenge_play',
  'flagthat_challenge_boards',
  'flagthat_daily_post',
  'flagthat_daily_board',
  'flagthat_daily_top',
  'flagthat_forget',
] as const;

export type ServerFunction = (typeof SERVER_FUNCTIONS)[number];

function withTimeout<T>(p: PromiseLike<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), SERVER_TIMEOUT_MS);
    Promise.resolve(p).then(
      (v) => { clearTimeout(timer); resolve(v); },
      (e) => { clearTimeout(timer); reject(e); },
    );
  });
}

/**
 * Call a server function and return what it gives back. Pass `playerId` for
 * any function that acts as a player: the id and this phone's secret are added.
 * Throws when offline, timed out or refused. Known to be offline, it throws
 * straight away instead of waiting out the timeout.
 */
export async function callServer(
  fn: ServerFunction,
  args: Record<string, unknown>,
  playerId?: string,
): Promise<unknown> {
  if (!isOnline()) throw new Error('offline');
  const params = playerId === undefined
    ? args
    : { ...args, p_player_id: playerId, p_secret: await getPlayerSecret() };
  const { data, error } = await withTimeout(supabase().rpc(fn, params));
  if (error) throw new Error(error.message);
  return data;
}
