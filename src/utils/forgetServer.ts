import { callServer } from './server';
import { hasPostedDaily, clearPostedDaily } from './dailyBoard';
import { hasUsedChallengeServer, clearUsedChallengeServer } from './challengeServer';

/*
 * Reset data on the server: this player's Daily posts and challenges. Only a
 * phone that ever posted or used a server challenge asks.
 */

/** Asks the server to forget this player. Throws when offline or refused, and the flags stay so the next Reset asks again. */
export async function forgetServerData(playerId: string): Promise<void> {
  if (!(await hasPostedDaily()) && !(await hasUsedChallengeServer())) return;
  await callServer('flagthat_forget', {}, playerId);
  await clearPostedDaily();
  await clearUsedChallengeServer();
}
