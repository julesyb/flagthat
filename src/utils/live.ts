import { GameConfig, REGION_IDS } from '../types';
import { COUNT_IN_SECONDS } from './config';
import { BOARD_ANIMALS, boardAnimal, isBoardName, makeBoardName, seededBoardName } from './boardNames';
import { generateQuestions, shuffleArray } from './gameEngine';
import { getFlagById, getFlagByName, getAllFlags } from '../data';
import { countryNeighbors } from '../data/countryNeighbors';
import { getNeighborPool, MIN_NEIGHBOR_POOL } from './neighborPool';
import { FakeFlag, generateImpostorFlag, mulberry32 } from './fakeFlags';
import { countryCapitals } from '../data/countryCapitals';
import { hasDisputedCapital, isDisputed } from '../data/disputed';
import { buildGeoQuestion, dealGeoRound, generateSeededGeoQuiz, GeoQuizQuestion } from '../data/facts';

/*
 * Live play: everyone in a room answers the same flags at the same moment.
 * The host deals the questions; each phone then runs the same clock from the
 * moment the round started, so no server has to keep time. This file holds
 * the pure parts (timing, scoring, standings) so they can be unit tested.
 */

/** Time to answer each question, unless the host sets another. */
export const LIVE_QUESTION_MS = 15_000;
/** What the host may set as the time per question, in seconds. */
export const LIVE_SECONDS_MIN = 3;
export const LIVE_SECONDS_MAX = 200;

/** A typed whole number from min to max, or null when it isn't one. */
export function parseWholeNumber(input: string, min: number, max: number): number | null {
  const text = input.trim();
  if (!/^\d+$/.test(text)) return null;
  const n = Number(text);
  return n >= min && n <= max ? n : null;
}

/** A typed time per question in ms, or null when it isn't a whole number in range. */
export function parseLiveSeconds(input: string): number | null {
  const n = parseWholeNumber(input, LIVE_SECONDS_MIN, LIVE_SECONDS_MAX);
  return n === null ? null : n * 1000;
}
/** Once everyone has answered, the picks stay on screen this long before the answer shows. */
export const LIVE_SETTLE_MS = 1_500;
/** 3, 2, 1 before the first flag. */
export const LIVE_COUNTDOWN_MS = COUNT_IN_SECONDS * 1000;
/** The gap between one flag and the next. */
export interface LivePace {
  /** How long the answer shows. */
  revealMs: number;
  /** The count-in to the next flag. */
  nextMs: number;
}
export const LIVE_PACE: LivePace = { revealMs: 2_000, nextMs: 2_000 };
/** The gap in builds that don't send one: a room with one of them in it keeps to this. */
export const LIVE_PACE_OLD: LivePace = { revealMs: 4_000, nextMs: LIVE_COUNTDOWN_MS };
/** No gap is longer than this. */
const LIVE_PACE_MAX_MS = 30_000;

/** The host's pace for a round: the quick one only if every phone in the room can follow it. */
export function paceFor(players: LivePlayer[]): LivePace {
  return players.every((p) => p.paced) ? LIVE_PACE : LIVE_PACE_OLD;
}

/** The pace sent with a round; missing (an older host) or not usable means the old one. */
export function readPace(sent: Partial<LivePace> | undefined): LivePace {
  const ok = (ms: unknown): ms is number => typeof ms === 'number' && ms >= 0 && ms <= LIVE_PACE_MAX_MS;
  return sent && ok(sent.revealMs) && ok(sent.nextMs) ? { revealMs: sent.revealMs, nextMs: sent.nextMs } : LIVE_PACE_OLD;
}
/** Flags in a live round. */
export const LIVE_ROUND_SIZE = 10;
/** A live round needs someone to play against. */
export const LIVE_MIN_PLAYERS = 2;
/** Most points for an instant right answer; a right answer is worth at least half. */
export const LIVE_MAX_POINTS = 1000;

/** Room PINs: no 0/O or 1/I/L, so they read aloud and type cleanly. */
const PIN_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const PIN_LENGTH = 5;

export function generatePin(random: () => number = Math.random): string {
  let pin = '';
  for (let i = 0; i < PIN_LENGTH; i++) pin += PIN_ALPHABET[Math.floor(random() * PIN_ALPHABET.length)];
  return pin;
}

/** A typed PIN, cleaned up (spaces, lower case), or null if it can't be one. */
export function normalisePin(input: string): string | null {
  const pin = input.replace(/[^a-z0-9]/gi, '').toUpperCase();
  if (pin.length !== PIN_LENGTH) return null;
  for (const ch of pin) if (!PIN_ALPHABET.includes(ch)) return null;
  return pin;
}

/**
 * The room a PIN from a link or route names. PINs aren't case-sensitive, so
 * this is always upper case; a PIN that isn't valid is still upper-cased, so
 * the screen lands on "No game with that PIN" rather than a different room.
 */
export function livePinFrom(input: string): string {
  return normalisePin(input) ?? input.trim().toUpperCase();
}

export interface LiveQuestion {
  /** The flag asked about (flag and capital rounds). */
  flagId?: string;
  /**
   * What players pick between, as sent over the room: English country names
   * (flag rounds), English capital names (capital rounds) or option numbers
   * (GeoFacts, whose text each phone builds in its own language).
   */
  options: string[];
  /** The right option; flag rounds leave it out (it is the flag's country). */
  answer?: string;
  kind?: 'capital' | 'fact' | 'neighbor' | 'impostor';
  /** Flag Impostor: the three real flags and the seed that makes the fake. */
  realFlags?: string[];
  fakeSeed?: number;
  /** GeoFacts: the question itself, so every phone asks the same one (older builds sent only the seed). */
  factId?: string;
  /** GeoFacts: the round's seed, size and this question's place in it. */
  factSeed?: number;
  factCount?: number;
  factIndex?: number;
}

export interface LivePlayer {
  id: string;
  name: string;
  host: boolean;
  /** This player's build follows the pace sent with a round (older ones only know the old gap). */
  paced?: boolean;
}

export interface LiveAnswer {
  playerId: string;
  index: number;
  choice: string;
  ms: number;
}

/** GeoFacts rounds rebuilt from their seed, once per phone. */
const factRounds = new Map<string, GeoQuizQuestion[]>();
/** GeoFacts questions built from their id, once per phone. */
const factBuilt = new Map<string, GeoQuizQuestion | null>();
export function factQuestion(q: LiveQuestion): GeoQuizQuestion | undefined {
  if (q.factSeed === undefined || q.factCount === undefined || q.factIndex === undefined) return undefined;
  if (q.factId !== undefined) {
    const key = `${q.factSeed}:${q.factIndex}:${q.factId}`;
    if (!factBuilt.has(key)) factBuilt.set(key, buildGeoQuestion({ id: q.factId, typed: false }, q.factSeed, q.factIndex));
    return factBuilt.get(key) ?? undefined;
  }
  const key = `${q.factSeed}:${q.factCount}`;
  let round = factRounds.get(key);
  if (!round) { round = generateSeededGeoQuiz(q.factCount, q.factSeed); factRounds.set(key, round); }
  return round[q.factIndex];
}

/** Israel and Palestine both claim Jerusalem (kept in step with generatedQuestions.ts). */
const CONTESTED_CAPITALS: Record<string, string> = { il: 'ps', ps: 'il' };

/** The host deals a round: flags, capitals or GeoFacts, by the game picked. */
export function dealLiveRound(config: Pick<GameConfig, 'mode' | 'category'>, count = LIVE_ROUND_SIZE): LiveQuestion[] {
  if (config.mode === 'neighbors') return dealNeighbors(count, config.category);
  if (config.mode === 'impostor') return dealImpostor(count);
  if (config.mode === 'geofacts') {
    // Drawn from what the host has asked, so the room doesn't get the same facts again
    const { seed, picks, questions } = dealGeoRound(count);
    return questions.map((q, i) => ({
      kind: 'fact' as const, factId: picks[i].id, factSeed: seed, factCount: count, factIndex: i,
      options: q.options.map((_, j) => String(j)), answer: String(q.answerIndex),
    }));
  }
  // Timed Quiz and Flag Puzzle run as quick flag rounds; their clock is the room's
  const mode = ['capitalconnection', 'timeattack', 'flagpuzzle'].includes(config.mode) ? 'medium' : config.mode;
  const flagRound = generateQuestions({ mode, category: config.category, questionCount: count * 2, displayMode: 'flag' });
  if (config.mode === 'capitalconnection') {
    // The same flags, answered with capitals; skip any with a country that has none
    const capitalOf = (name: string) => countryCapitals[getFlagByName(name)?.id ?? ''];
    // Both claim Jerusalem: neither is offered as a wrong answer to the other
    const contested = (q: { flag: { id: string }; options: string[] }) => {
      const rival = CONTESTED_CAPITALS[q.flag.id];
      return !!rival && q.options.some((o) => getFlagByName(o)?.id === rival);
    };
    return flagRound
      .filter((q) => q.options.every((o) => !!capitalOf(o) && !hasDisputedCapital(getFlagByName(o)?.id ?? '')) && !contested(q))
      .slice(0, count)
      .map((q) => ({ kind: 'capital' as const, flagId: q.flag.id, options: q.options.map(capitalOf), answer: capitalOf(q.flag.name) }));
  }
  return flagRound.slice(0, count).map((q) => ({ flagId: q.flag.id, options: q.options }));
}

/** "Which country borders X?": one real neighbour, three from nearby that aren't. */
function dealNeighbors(count: number, category: GameConfig['category'] = 'all'): LiveQuestion[] {
  const all = getAllFlags();
  const byId = new Map(all.map((f) => [f.id, f]));
  // The picked region, unless it has too few countries with neighbours
  const regional = getNeighborPool(category);
  const pool = shuffleArray(regional.length >= MIN_NEIGHBOR_POOL ? regional : getNeighborPool('all')).slice(0, count);
  return pool.map((id) => {
    const country = byId.get(id)!;
    const borders = new Set(countryNeighbors[id] ?? []);
    const answer = byId.get(shuffleArray([...borders].filter((n) => byId.has(n)))[0])!;
    const region = REGION_IDS.find((r) => country.tags.includes(r));
    const notBorders = all.filter((f) => f.id !== id && !borders.has(f.id) && !isDisputed(f.id));
    const near = shuffleArray(notBorders.filter((f) => !!region && f.tags.includes(region)));
    const far = shuffleArray(notBorders.filter((f) => !(region && f.tags.includes(region))));
    const decoys = [...near, ...far].slice(0, 3);
    return { kind: 'neighbor' as const, flagId: id, options: shuffleArray([answer, ...decoys]).map((f) => f.name), answer: answer.name };
  });
}

/** Four flags, one fake. The fake is rebuilt from its seed on every phone. */
function dealImpostor(count: number): LiveQuestion[] {
  const real = shuffleArray(getAllFlags()).slice(0, count * 3).map((f) => f.id);
  return Array.from({ length: Math.floor(real.length / 3) }, (_, i) => {
    const seed = Math.floor(Math.random() * 2 ** 31);
    return {
      kind: 'impostor' as const, realFlags: real.slice(i * 3, i * 3 + 3), fakeSeed: seed,
      options: ['0', '1', '2', '3'], answer: String(impostorLayout(seed).fakeIndex),
    };
  });
}

/** The fake flag and where it sits, from the seed. */
export function impostorLayout(seed: number): { fake: FakeFlag; fakeIndex: number } {
  const rng = mulberry32(seed);
  const fake = generateImpostorFlag(rng);
  return { fake, fakeIndex: Math.floor(rng() * 4) };
}

export function correctName(q: LiveQuestion): string | undefined {
  return q.answer ?? (q.flagId ? getFlagById(q.flagId)?.name : undefined);
}

export function isCorrect(q: LiveQuestion, choice: string): boolean {
  return correctName(q) === choice;
}

/** Faster right answers score more; wrong or missing answers score nothing. */
export function pointsFor(correct: boolean, ms: number, questionMs: number = LIVE_QUESTION_MS): number {
  if (!correct) return 0;
  const left = Math.max(0, Math.min(1, 1 - ms / questionMs));
  return Math.round(LIVE_MAX_POINTS / 2 + (LIVE_MAX_POINTS / 2) * left);
}

export type LivePhase =
  | { kind: 'countdown'; index: number; msLeft: number }
  | { kind: 'race'; msLeft: number; msIn: number }
  | { kind: 'question'; index: number; msLeft: number; msIn: number }
  | { kind: 'reveal'; index: number; msLeft: number }
  | { kind: 'done' };

/** Where a round is, given when it started on this phone. */
export function phaseAt(now: number, startedAt: number, count: number, questionMs: number = LIVE_QUESTION_MS, pace: LivePace = LIVE_PACE): LivePhase {
  const t = Math.max(0, now - startedAt);
  if (t < LIVE_COUNTDOWN_MS) return { kind: 'countdown', index: 0, msLeft: LIVE_COUNTDOWN_MS - t };
  // Each flag: the question, its answer, then the count-in to the next one
  const sinceFirst = t - LIVE_COUNTDOWN_MS;
  const slot = questionMs + pace.revealMs + pace.nextMs;
  const index = Math.floor(sinceFirst / slot);
  const inQuestion = sinceFirst - index * slot;
  if (index >= count || (index === count - 1 && inQuestion >= questionMs + pace.revealMs)) return { kind: 'done' };
  if (inQuestion < questionMs) return { kind: 'question', index, msLeft: questionMs - inQuestion, msIn: inQuestion };
  const inReveal = inQuestion - questionMs;
  if (inReveal < pace.revealMs) return { kind: 'reveal', index, msLeft: pace.revealMs - inReveal };
  return { kind: 'countdown', index: index + 1, msLeft: slot - inQuestion };
}

/**
 * A timed race (Timed Quiz with friends): 3, 2, 1, then one clock for the
 * whole deck. Everyone goes through the same flags at their own speed.
 */
export function racePhaseAt(now: number, startedAt: number, raceMs: number): LivePhase {
  const t = Math.max(0, now - startedAt);
  if (t < LIVE_COUNTDOWN_MS) return { kind: 'countdown', index: 0, msLeft: LIVE_COUNTDOWN_MS - t };
  const msIn = t - LIVE_COUNTDOWN_MS;
  if (msIn < raceMs) return { kind: 'race', msLeft: raceMs - msIn, msIn };
  return { kind: 'done' };
}

/** Where a round is now (null with no round): a race runs one clock, every other round one per flag. */
export function livePhaseOf(
  round: { startedAt: number; questions: unknown[]; questionMs: number; raceMs?: number; pace?: LivePace } | null | undefined,
  now: number,
): LivePhase | null {
  if (!round) return null;
  return round.raceMs
    ? racePhaseAt(now, round.startedAt, round.raceMs)
    : phaseAt(now, round.startedAt, round.questions.length, round.questionMs, round.pace);
}

/**
 * What the screen shows of a phase: its kind, its flag and the whole seconds
 * left. The live screen redraws only when this changes (about once a second),
 * not on every tick of the clock.
 */
export function phaseKey(phase: LivePhase | null): string {
  if (!phase) return 'none';
  if (phase.kind === 'done') return 'done';
  const index = 'index' in phase ? phase.index : '';
  return `${phase.kind}:${index}:${Math.ceil(phase.msLeft / 1000)}`;
}

/** Flags dealt for a race: more than anyone gets through, two a second, within what a broadcast carries. */
export const LIVE_RACE_DECK_MIN = 30;
export const LIVE_RACE_DECK_MAX = 150;
export function raceDeckSize(raceMs: number): number {
  return Math.min(LIVE_RACE_DECK_MAX, Math.max(LIVE_RACE_DECK_MIN, Math.ceil(raceMs / 500)));
}

/**
 * Race standings: most right wins; on a tie, whoever got there first.
 * Each answer's ms is from the start of the race, so the time an answer took
 * is the gap since that player's previous one.
 */
export function raceStandings(players: LivePlayer[], answers: LiveAnswer[], questions: LiveQuestion[]): Standing[] {
  const list = players.map((player) => {
    const mine = answers
      .filter((a) => a.playerId === player.id && questions[a.index])
      .filter((a, i, all) => all.findIndex((b) => b.index === a.index) === i)
      .sort((a, b) => a.index - b.index);
    let prev = 0;
    let right = 0;
    let lastRightMs = Infinity;
    let rightMs = 0;
    let wrongMs = 0;
    for (const a of mine) {
      const took = Math.max(0, a.ms - prev);
      prev = a.ms;
      if (isCorrect(questions[a.index], a.choice)) { right += 1; rightMs += took; lastRightMs = a.ms; } else { wrongMs += took; }
    }
    const wrong = mine.length - right;
    return {
      player, points: right, right, answered: mine.length, rank: 0, lastRightMs,
      avgRightMs: right > 0 ? Math.round(rightMs / right) : null,
      avgWrongMs: wrong > 0 ? Math.round(wrongMs / wrong) : null,
    };
  }).sort((a, b) => b.right - a.right || a.lastRightMs - b.lastRightMs || a.player.name.localeCompare(b.player.name));
  // Only a dead heat shares a place
  list.forEach((r, i) => {
    const p = list[i - 1];
    r.rank = p && p.right === r.right && p.lastRightMs === r.lastRightMs ? p.rank : i + 1;
  });
  return list.map(({ lastRightMs: _lastRightMs, ...r }) => r);
}

/** A player's average time over every answer they gave, right or wrong; null with none. */
export function averageMs(s: Pick<Standing, 'right' | 'answered' | 'avgRightMs' | 'avgWrongMs'>): number | null {
  if (s.answered === 0) return null;
  return ((s.avgRightMs ?? 0) * s.right + (s.avgWrongMs ?? 0) * (s.answered - s.right)) / s.answered;
}

/** Whether the flag coming up (from 0) opens the second half: the one time standings show mid-round. */
export function isHalfway(index: number, count: number): boolean {
  return index > 0 && index === Math.ceil(count / 2);
}

/** Milliseconds from the start of the round to the end of the last reveal. */
export function roundLengthMs(count: number, questionMs: number = LIVE_QUESTION_MS, pace: LivePace = LIVE_PACE): number {
  return LIVE_COUNTDOWN_MS + count * (questionMs + pace.revealMs) + Math.max(0, count - 1) * pace.nextMs;
}

export interface Standing {
  player: LivePlayer;
  points: number;
  right: number;
  answered: number;
  /** Average time to a right answer, ms; null with none right. */
  avgRightMs: number | null;
  /** Average time to a wrong answer, ms; null with none wrong. */
  avgWrongMs: number | null;
  rank: number;
}

/**
 * Standings after the given number of revealed questions. Only the first
 * answer a player gives to each question counts.
 */
export function standings(
  players: LivePlayer[], answers: LiveAnswer[], questions: LiveQuestion[], upTo = questions.length, questionMs: number = LIVE_QUESTION_MS,
): Standing[] {
  const seen = new Set<string>();
  const rows = new Map<string, Standing & { rightMsTotal: number; wrongMsTotal: number }>();
  for (const p of players) rows.set(p.id, { player: p, points: 0, right: 0, answered: 0, avgRightMs: null, avgWrongMs: null, rank: 0, rightMsTotal: 0, wrongMsTotal: 0 });
  for (const a of answers) {
    if (a.index < 0 || a.index >= upTo) continue;
    const key = `${a.playerId}:${a.index}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const row = rows.get(a.playerId);
    const q = questions[a.index];
    if (!row || !q) continue;
    const right = isCorrect(q, a.choice);
    row.answered += 1;
    row.points += pointsFor(right, a.ms, questionMs);
    if (right) { row.right += 1; row.rightMsTotal += a.ms; } else { row.wrongMsTotal += a.ms; }
  }
  const list = [...rows.values()]
    .map(({ rightMsTotal, wrongMsTotal, ...r }) => {
      const wrong = r.answered - r.right;
      return {
        ...r,
        avgRightMs: r.right > 0 ? Math.round(rightMsTotal / r.right) : null,
        avgWrongMs: wrong > 0 ? Math.round(wrongMsTotal / wrong) : null,
      };
    })
    .sort((a, b) => b.points - a.points || b.right - a.right || a.player.name.localeCompare(b.player.name));
  // Equal points share a place
  list.forEach((r, i) => { r.rank = i > 0 && list[i - 1].points === r.points ? list[i - 1].rank : i + 1; });
  return list;
}

/** How one player did on one flag. */
export interface LiveCard {
  choice?: string;
  right: boolean;
  points: number;
  /** Time this answer took; undefined with no answer. */
  ms?: number;
  /** Right before anyone else who was right (never when nobody else was). */
  fastest: boolean;
}

/**
 * A player's round, flag by flag. In a race an answer's ms is from the start
 * of the race, so its time is the gap since that player's previous one.
 */
export function liveCards(
  playerId: string | null, picks: Record<number, string>, answers: LiveAnswer[], questions: LiveQuestion[], questionMs: number, race = false,
): LiveCard[] {
  const at = new Map<string, LiveAnswer>();
  for (const a of answers) {
    const key = `${a.playerId}:${a.index}`;
    if (!at.has(key)) at.set(key, a);
  }
  const took = (a: LiveAnswer) => (race ? Math.max(0, a.ms - (at.get(`${a.playerId}:${a.index - 1}`)?.ms ?? 0)) : a.ms);
  const bestOther = new Map<number, number>();
  for (const a of at.values()) {
    const q = questions[a.index];
    if (a.playerId === playerId || !q || !isCorrect(q, a.choice)) continue;
    bestOther.set(a.index, Math.min(bestOther.get(a.index) ?? Infinity, took(a)));
  }
  return questions.map((q, i) => {
    const choice = picks[i];
    const right = choice !== undefined && isCorrect(q, choice);
    const mine = at.get(`${playerId}:${i}`);
    const ms = choice !== undefined && mine ? took(mine) : undefined;
    const other = bestOther.get(i);
    return {
      choice, right, ms,
      points: race ? Number(right) : pointsFor(right, ms ?? questionMs, questionMs),
      fastest: right && ms !== undefined && other !== undefined && ms < other,
    };
  });
}

/*
 * Who a room listens to. Broadcasts on a public Realtime channel can come from
 * anyone who knows the PIN, so these checks only keep honest phones in step
 * and stop casual tampering: real sender auth needs private channels.
 */

/**
 * A round or an early end counts only from the room's host, as presence shows it.
 * A message with no `from` counts for nothing.
 */
export function isHostSender(from: unknown, players: LivePlayer[]): boolean {
  return typeof from === 'string' && players.some((p) => p.id === from && p.host);
}

/** An answer counts only from the player it names, for a flag in the round, and only the first one. */
export function acceptAnswer(
  a: { playerId?: unknown; index?: unknown; choice?: unknown; ms?: unknown },
  from: unknown,
  answers: LiveAnswer[],
  questionCount: number,
): a is LiveAnswer {
  if (typeof a.playerId !== 'string' || a.playerId !== from) return false;
  if (typeof a.index !== 'number' || !Number.isInteger(a.index) || a.index < 0 || a.index >= questionCount) return false;
  if (typeof a.choice !== 'string' || typeof a.ms !== 'number' || !Number.isFinite(a.ms) || a.ms < 0) return false;
  return !answers.some((x) => x.playerId === a.playerId && x.index === a.index);
}

/** How many players in the room now have answered this flag (answers from players who left don't count). */
export function answeredByPresent(answers: LiveAnswer[], index: number, players: LivePlayer[]): number {
  const present = new Set(players.map((p) => p.id));
  return new Set(answers.filter((a) => a.index === index && present.has(a.playerId)).map((a) => a.playerId)).size;
}

/**
 * Who the final standings cover: everyone in the room now, plus anyone seen
 * during the round who answered and then left, so leaving at the last reveal
 * doesn't wipe a player from the results.
 */
export function roundRoster(present: LivePlayer[], seen: LivePlayer[], answers: LiveAnswer[]): LivePlayer[] {
  const ids = new Set(present.map((p) => p.id));
  const answered = new Set(answers.map((a) => a.playerId));
  const gone = seen.filter((p) => !ids.has(p.id) && answered.has(p.id));
  const goneIds = new Set<string>();
  return [...present, ...gone.filter((p) => (goneIds.has(p.id) ? false : (goneIds.add(p.id), true)))];
}

/**
 * The name key a player shows under in a live room. Names are made up, an
 * animal and a number like Today's board, so nobody can type a real name, a
 * classmate's or a rude one. Older builds still send a typed name: that player
 * shows under a made-up one from their id instead. No name: still joining.
 */
export function roomNameKey(name: unknown, id: string): string {
  if (typeof name !== 'string' || !name) return '';
  return isBoardName(name) ? name : seededBoardName(id);
}

/**
 * My name key in the room: one animal per player, so nobody has to tell two
 * otters apart. Two players with the same animal: the one whose id sorts first
 * keeps it, the other takes an animal nobody in the room has. Once every animal
 * is taken (more players than animals), only the whole name has to differ.
 */
export function uniqueRoomName(mine: string, myId: string, players: LivePlayer[], rand: () => number = Math.random): string {
  const others = players.filter((p) => p.id !== myId && p.name);
  const takenNames = new Set(others.map((p) => p.name));
  const takenAnimals = new Set(others.map((p) => boardAnimal(p.name)));
  const free = BOARD_ANIMALS.filter((a) => !takenAnimals.has(a));
  const clash = (p: LivePlayer) => p.name === mine || (free.length > 0 && boardAnimal(p.name) === boardAnimal(mine));
  if (!others.some((p) => p.id < myId && clash(p))) return mine;
  for (;;) {
    const next = makeBoardName(rand, mine, free.length > 0 ? free : BOARD_ANIMALS);
    if (!takenNames.has(next)) return next;
  }
}

/*
 * Removing a player. The host names whole devices (the saved player id, not the
 * per-screen tag), so the same phone can't come straight back in with the PIN
 * from a new screen or tab. Every phone drops a removed device from the room
 * and the standings.
 */

/** The device a room id belongs to: the saved player id, without the per-screen tag. */
export function deviceOf(id: string): string {
  const dot = id.lastIndexOf('.');
  return dot > 0 ? id.slice(0, dot) : id;
}

/** Whether a room id is from a device the host removed. */
export function isRemoved(id: string, removed: readonly string[]): boolean {
  return removed.length > 0 && removed.includes(deviceOf(id));
}

/** Longest device id a removal may name (saved player ids are far shorter). */
const REMOVED_ID_MAX = 64;

/**
 * The devices a removal names, if it is from the room's host as presence shows it.
 * Unlike rounds, a removal with no sender counts for nothing, and the host's own
 * device can never be removed.
 */
export function acceptRemovals(msg: { from?: unknown; removed?: unknown }, players: LivePlayer[]): string[] {
  if (typeof msg.from !== 'string' || !Array.isArray(msg.removed)) return [];
  if (!players.some((p) => p.id === msg.from && p.host)) return [];
  const hosts = new Set(players.filter((p) => p.host).map((p) => deviceOf(p.id)));
  hosts.add(deviceOf(msg.from));
  const list = msg.removed.filter((d): d is string => typeof d === 'string' && d.length > 0 && d.length <= REMOVED_ID_MAX && !hosts.has(d));
  return [...new Set(list)];
}

/*
 * Locking a room. The host locks it to the devices in it now: anyone else who
 * comes in with the PIN is turned away. Unlocking lets new players in again.
 */

/** Whether a room id is kept out by a lock (`allowed` is null when the room is open). */
export function isLockedOut(id: string, allowed: readonly string[] | null): boolean {
  return allowed !== null && !allowed.includes(deviceOf(id));
}

/**
 * The devices a lock lets in, null for open, or undefined when the message
 * doesn't count: only the room's host may lock or unlock, and their own device
 * is always in.
 */
export function acceptLock(msg: { from?: unknown; allowed?: unknown }, players: LivePlayer[]): string[] | null | undefined {
  if (typeof msg.from !== 'string' || !players.some((p) => p.id === msg.from && p.host)) return undefined;
  if (msg.allowed === null) return null;
  if (!Array.isArray(msg.allowed)) return undefined;
  const list = msg.allowed.filter((d): d is string => typeof d === 'string' && d.length > 0 && d.length <= REMOVED_ID_MAX);
  return [...new Set([...list, deviceOf(msg.from)])];
}
