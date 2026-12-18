import { isOnline } from './connectivity';
import { ServerRefusal } from './server';
import {
  getPlayerId, getPendingChallengePlays, removePendingChallengePlay, getPendingChallengeUploads, removePendingChallengeUpload,
  isSentOffline, upgradeSentChallenge, getPendingDailyPost, clearPendingDailyPost,
} from './storage';
import { postChallengePlay, createServerChallenge } from './challengeServer';
import { postDailyScore, canStillPost } from './dailyBoard';
import { getTodayDateString } from './gameEngine';

/*
 * Everything a player did offline that the server should hear about, sent
 * once there is a connection again: friends' challenge plays, challenges sent
 * as long links, and a Daily score posted to Today's board. Runs on start, on
 * reconnect and when the app comes back to the front (useOfflineSync), and
 * when Stats opens. One run at a time; each item leaves its queue only once
 * the server has it.
 */

let running: Promise<boolean> | null = null;
const listeners = new Set<() => void>();
/** Challenges saved on the server this session, by the short code they had before. */
const upgraded: Record<string, string> = {};

/** Hear when a run sent something, so a screen can refetch. Returns the unsubscribe. */
export function onSynced(fn: () => void): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** The server code a challenge sent offline was given once back online, if it has been. */
export function upgradedCodeFor(localCode: string): string | undefined {
  return upgraded[localCode];
}

/** Send whatever is waiting. Resolves true when anything reached the server. */
export function syncPending(): Promise<boolean> {
  if (!isOnline()) return Promise.resolve(false);
  if (!running) running = run().finally(() => { running = null; });
  return running;
}

async function run(): Promise<boolean> {
  const playerId = await getPlayerId();
  let sent = false;

  for (const p of await getPendingChallengePlays()) {
    if (!isOnline()) break;
    try {
      await postChallengePlay(p.code, playerId, p.play);
      await removePendingChallengePlay(p.code);
      sent = true;
    } catch (e) {
      // Refused for good: drop it. Anything else (no connection, a busy server): next time
      if (e instanceof ServerRefusal) await removePendingChallengePlay(p.code);
    }
  }

  for (const u of await getPendingChallengeUploads()) {
    if (!isOnline()) break;
    // Sent again online in the meantime, or cleared from history: nothing to do
    if (!(await isSentOffline(u.shortCode))) {
      await removePendingChallengeUpload(u.shortCode);
      continue;
    }
    try {
      const serverCode = await createServerChallenge(playerId, u.code, u.play);
      await upgradeSentChallenge(u.shortCode, serverCode);
      upgraded[u.shortCode] = serverCode;
      await removePendingChallengeUpload(u.shortCode);
      sent = true;
    } catch (e) {
      if (e instanceof ServerRefusal) await removePendingChallengeUpload(u.shortCode);
    }
  }

  const daily = await getPendingDailyPost();
  if (daily && isOnline()) {
    if (!canStillPost(daily.day, getTodayDateString())) {
      await clearPendingDailyPost();
    } else {
      try {
        await postDailyScore(daily.day, playerId, daily.name, daily.correct, daily.timeMs);
        await clearPendingDailyPost();
        sent = true;
      } catch (e) {
        if (e instanceof ServerRefusal) await clearPendingDailyPost();
      }
    }
  }

  if (sent) for (const fn of [...listeners]) fn();
  return sent;
}
