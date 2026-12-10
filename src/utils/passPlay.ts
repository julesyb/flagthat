import type { ChallengeData } from './challengeCode';
import { placesOf } from './challengeServer';
import { BOARD_ANIMALS, boardAnimal, makeBoardName } from './boardNames';

/*
 * Pass and play: one phone, a few players, the same round. The first player's
 * round is dealt again to each next player as a challenge that never leaves
 * the phone (no link, no server, so it works offline), and Results shows
 * everyone who played. Guests' rounds don't count toward the phone owner's
 * stats. Kept in memory: a pass-and-play game lasts as long as the app is open.
 * Nobody types a name: each next player gets a made-up one, an animal nobody
 * in the game has yet while any are left.
 */

export interface PassPlayer {
  name: string;
  correct: number;
  timeMs: number;
}

interface Session {
  id: string;
  players: PassPlayer[];
}

let session: Session | null = null;
let nextId = 1;

/** Start a game with the first player's round. Returns the id its challenge carries. */
export function startPassPlay(first: PassPlayer): string {
  const id = `pass-${nextId++}`;
  session = { id, players: [first] };
  return id;
}

/** Add a player's round to the game. Does nothing once another game has started. */
export function addPassPlayer(id: string, player: PassPlayer): void {
  if (session?.id !== id) return;
  session.players.push(player);
}

/** Everyone who has played this game, best first, ties sharing a place; `turn` is when each played. */
export function passStandings(id: string): (PassPlayer & { rank: number; turn: number })[] {
  if (session?.id !== id) return [];
  const places = placesOf(session.players);
  return session.players
    .map((p, i) => ({ ...p, rank: places[i], turn: i }))
    .sort((a, b) => a.rank - b.rank);
}

/** The round for a player in a pass-and-play game: the first player's round, never sent anywhere. */
export function passChallenge(round: ChallengeData, id: string): ChallengeData {
  const { serverCode: _serverCode, ...local } = round;
  return { ...local, passPlay: id };
}

/** A made-up name for the next player in game `id`: an animal nobody in it has yet, while any are left. */
export function nextPassName(id: string, rand: () => number = Math.random): string {
  const names = session?.id === id ? session.players.map((p) => p.name) : [];
  const taken = new Set(names.map(boardAnimal));
  const free = BOARD_ANIMALS.filter((a) => !taken.has(a));
  for (;;) {
    const name = makeBoardName(rand, undefined, free.length > 0 ? free : BOARD_ANIMALS);
    if (!names.includes(name)) return name;
  }
}
