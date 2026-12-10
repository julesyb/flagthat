import { ChallengeData, encodeChallenge, generateShortCode } from './challengeCode';
import { createServerChallenge, postChallengePlay, fetchChallengeBoards, ChallengePlay, placesOf } from './challengeServer';
import { addChallengeToHistory, addPendingChallengeUpload, addPendingChallengePlay, getPlayerId } from './storage';
import { getCachedChallengeBoards } from './boardCache';
import { upgradedCodeFor } from './offlineSync';
import { APP_URL } from './config';

/*
 * Sending a challenge and saving a friend's play, the same for every game.
 * A round is saved on the server once, however many times Send is tapped;
 * offline the link carries the whole round.
 */

export interface PlayedAnswer { correct: boolean; timeMs: number }

export interface ChallengeLink {
  /** The round's encoded string */
  code: string;
  /** The six-letter server code, or null when the server couldn't be reached */
  serverCode: string | null;
  /** What history and Join know the challenge by */
  shortCode: string;
  link: string;
}

/**
 * The link to send. Pass the server code from an earlier send of the same
 * round so it isn't saved twice. Null when the round can't be encoded.
 */
export async function makeChallengeLink(data: ChallengeData, earlierServerCode: string | null = null): Promise<ChallengeLink | null> {
  const code = encodeChallenge(data);
  if (!code) return null;
  // Sent offline earlier and saved on the server since: the same code, not a second save
  let serverCode = earlierServerCode ?? upgradedCodeFor(generateShortCode(data)) ?? null;
  if (!serverCode) {
    try {
      serverCode = await createServerChallenge(await getPlayerId(), code, { name: data.hostName, results: data.hostResults });
    } catch {
      serverCode = null; // offline: the long link
    }
  }
  return { code, serverCode, shortCode: serverCode ?? generateShortCode(data), link: `${APP_URL}/c/${serverCode ?? code}` };
}

/** The sender's own entry in challenge history. Sent offline, it is saved on the server once back online. */
export async function recordSentChallenge(sent: ChallengeLink, data: ChallengeData): Promise<void> {
  await addChallengeToHistory({
    shortCode: sent.shortCode,
    mode: data.mode,
    date: new Date().toISOString(),
    myName: data.hostName,
    myScore: data.hostResults.filter((r) => r.correct).length,
    totalFlags: data.hostResults.length,
    opponentName: null,
    opponentScore: null,
    direction: 'sent',
    fullCode: sent.code,
    myResults: data.hostResults.map((r) => r.correct),
    ...(sent.serverCode && { server: true }),
  });
  if (!sent.serverCode) {
    await addPendingChallengeUpload({
      shortCode: sent.shortCode, code: sent.code, play: { name: data.hostName, results: data.hostResults }, queuedAt: Date.now(),
    });
  }
}

/** Questions never reached count as missed, so a play is out of the whole round. */
export function padToRound(played: PlayedAnswer[], total: number): PlayedAnswer[] {
  const missing = Math.max(0, total - played.length);
  return [...played, ...Array.from({ length: missing }, () => ({ correct: false, timeMs: 0 }))];
}

/** A friend's entry in challenge history, so the same challenge can't be played again. */
export function recordReceivedChallenge(challenge: ChallengeData, myName: string, played: PlayedAnswer[]): Promise<void> {
  return addChallengeToHistory({
    shortCode: challenge.serverCode ?? generateShortCode(challenge),
    mode: challenge.mode,
    date: new Date().toISOString(),
    myName,
    myScore: played.filter((r) => r.correct).length,
    totalFlags: played.length,
    opponentName: challenge.hostName,
    opponentScore: challenge.hostResults.filter((r) => r.correct).length,
    direction: 'received',
    fullCode: encodeChallenge(challenge) || '',
    myResults: played.map((r) => r.correct),
    opponentResults: challenge.hostResults.map((r) => r.correct),
    ...(challenge.serverCode && { server: true }),
  });
}

/**
 * Saves a friend's play (padded to the whole round) on the server, then fetches everyone who played.
 * Offline, the play waits in storage for offlineSync, and the board is the one last fetched, if any.
 */
export async function postPlayAndFetchBoard(serverCode: string, name: string, played: PlayedAnswer[], roundLength: number): Promise<ChallengePlay[]> {
  const playerId = await getPlayerId();
  const play = { name, results: padToRound(played, roundLength) };
  try {
    await postChallengePlay(serverCode, playerId, play);
  } catch {
    await addPendingChallengePlay({ code: serverCode, play, queuedAt: Date.now() });
  }
  try {
    const boards = await fetchChallengeBoards([serverCode], playerId);
    return boards.get(serverCode) ?? [];
  } catch (e) {
    const cached = await getCachedChallengeBoards([serverCode]);
    if (!cached) throw e;
    return cached.value.get(serverCode) ?? [];
  }
}

/** Board rows for DailyLeaderboard, ties sharing a place, with this player's own name. */
export function boardEntries(board: ChallengePlay[], myName: string) {
  const places = placesOf(board);
  return board.map((p, i) => ({ name: p.isMe ? myName : p.name, score: p.correct, totalTimeMs: p.timeMs, isMe: p.isMe, rank: places[i] }));
}
