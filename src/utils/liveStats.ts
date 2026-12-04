import AsyncStorage from '@react-native-async-storage/async-storage';
import { callServer } from './server';
import { hasPostedDaily, clearPostedDaily } from './dailyBoard';
import { hasUsedChallengeServer, clearUsedChallengeServer } from './challengeServer';

/*
 * Reset data on the server. Older builds saved finished live games for a
 * friends board; that board is gone and nothing is saved any more, but the
 * flag they set still tells Reset to ask the server to forget this player.
 */

const PLAYED_LIVE_KEY = '@flagsareus_played_live';

export async function hasPlayedLive(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(PLAYED_LIVE_KEY)) === '1'; } catch { return false; }
}

/** Reset data: take this player out of every saved live game, daily board and challenge. */
export async function forgetLivePlayer(playerId: string): Promise<void> {
  if (!(await hasPlayedLive()) && !(await hasPostedDaily()) && !(await hasUsedChallengeServer())) return;
  // Offline or refused: this throws and the flags stay, so the next Reset asks again
  await callServer('flagthat_forget', {}, playerId);
  try { await AsyncStorage.removeItem(PLAYED_LIVE_KEY); } catch { /* ignore */ }
  await clearPostedDaily();
  await clearUsedChallengeServer();
}
