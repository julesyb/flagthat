import { GameConfig } from '../types';
import { generateQuestions } from './gameEngine';
import { getFlagById } from '../data';

/*
 * Live play: everyone in a room answers the same flags at the same moment.
 * The host deals the questions; each phone then runs the same clock from the
 * moment the round started, so no server has to keep time. This file holds
 * the pure parts (timing, scoring, standings) so they can be unit tested.
 */

/** Time to answer each flag. */
export const LIVE_QUESTION_MS = 10_000;
/** Time the answer and standings show before the next flag. */
export const LIVE_REVEAL_MS = 4_000;
/** 3, 2, 1 before the first flag. */
export const LIVE_COUNTDOWN_MS = 3_000;
/** Flags in a live round. */
export const LIVE_ROUND_SIZE = 10;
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

export interface LiveQuestion {
  flagId: string;
  /** English country names, as in solo rounds; shown translated. */
  options: string[];
}

export interface LivePlayer {
  id: string;
  name: string;
  host: boolean;
}

export interface LiveAnswer {
  playerId: string;
  index: number;
  choice: string;
  ms: number;
}

/** The host deals a round. */
export function dealLiveRound(config: Pick<GameConfig, 'mode' | 'category'>, count = LIVE_ROUND_SIZE): LiveQuestion[] {
  return generateQuestions({ mode: config.mode, category: config.category, questionCount: count, displayMode: 'flag' })
    .map((q) => ({ flagId: q.flag.id, options: q.options }));
}

export function correctName(q: LiveQuestion): string | undefined {
  return getFlagById(q.flagId)?.name;
}

export function isCorrect(q: LiveQuestion, choice: string): boolean {
  return correctName(q) === choice;
}

/** Faster right answers score more; wrong or missing answers score nothing. */
export function pointsFor(correct: boolean, ms: number): number {
  if (!correct) return 0;
  const left = Math.max(0, Math.min(1, 1 - ms / LIVE_QUESTION_MS));
  return Math.round(LIVE_MAX_POINTS / 2 + (LIVE_MAX_POINTS / 2) * left);
}

export type LivePhase =
  | { kind: 'countdown'; msLeft: number }
  | { kind: 'question'; index: number; msLeft: number; msIn: number }
  | { kind: 'reveal'; index: number; msLeft: number }
  | { kind: 'done' };

/** Where a round is, given when it started on this phone. */
export function phaseAt(now: number, startedAt: number, count: number): LivePhase {
  const t = now - startedAt;
  if (t < LIVE_COUNTDOWN_MS) return { kind: 'countdown', msLeft: LIVE_COUNTDOWN_MS - t };
  const slot = LIVE_QUESTION_MS + LIVE_REVEAL_MS;
  const tq = t - LIVE_COUNTDOWN_MS;
  const index = Math.floor(tq / slot);
  if (index >= count) return { kind: 'done' };
  const inSlot = tq - index * slot;
  if (inSlot < LIVE_QUESTION_MS) return { kind: 'question', index, msLeft: LIVE_QUESTION_MS - inSlot, msIn: inSlot };
  return { kind: 'reveal', index, msLeft: slot - inSlot };
}

/** Milliseconds from the start of the round to the end of the last reveal. */
export function roundLengthMs(count: number): number {
  return LIVE_COUNTDOWN_MS + count * (LIVE_QUESTION_MS + LIVE_REVEAL_MS);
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
export function standings(players: LivePlayer[], answers: LiveAnswer[], questions: LiveQuestion[], upTo = questions.length): Standing[] {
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
    row.points += pointsFor(right, a.ms);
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
