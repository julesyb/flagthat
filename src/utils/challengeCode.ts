import { isBoardName } from './boardNames';
import { playerLabel } from './playerNames';
import { getAllFlags } from '../data';
import { FlagItem, GameQuestion, GameMode, GameConfig, GeoDifficulty, GEO_DIFFICULTIES, DisplayMode } from '../types';
import { FACT_CATEGORIES } from '../data/factPool';
import type { GeoTopic } from '../data/facts';
import { shuffleArray } from './gameEngine';
import { twinPairs } from '../data/countryAliases';
import { APP_DOMAIN, GEO_KEY_LENGTH, MAX_CHALLENGE_FLAGS, MAX_CHALLENGE_NAME_LENGTH, MAX_HOSTNAME_LENGTH, SHORT_CODE_LENGTH, SHARE_GRID_ROW_SIZE, EASY_CHOICE_COUNT, STANDARD_CHOICE_COUNT } from './config';
import { t } from './i18n';
import { formatTime } from './gameHelpers';

/** Longest time limit a challenge link may carry, in seconds */
const MAX_CHALLENGE_TIME_LIMIT = 600;

/** Modes that support the challenge feature */
// New modes are only ever added at the end: the position is in every challenge link.
export const CHALLENGE_MODES: GameMode[] = [
  'flagpuzzle', 'easy', 'medium', 'hard', 'timeattack', 'neighbors', 'capitalconnection', 'impostor', 'geofacts', 'list',
];

/** Real flags shown per question: Flag Impostor shows three next to one fake. */
export function flagsPerQuestion(mode: GameMode): number {
  return mode === 'impostor' ? 3 : 1;
}

/** Modes whose round is rebuilt from a seed alone (no flags in the link). */
const SEED_ONLY_MODES: GameMode[] = ['geofacts'];
/** Modes whose link carries a seed. */
const SEEDED_MODES: GameMode[] = ['impostor', 'list', ...SEED_ONLY_MODES];
/** A GeoFacts question's key in a link. */
const GEO_KEY = new RegExp(`^[0-9a-z]{${GEO_KEY_LENGTH}}$`);

/** Questions in a challenge. */
export function challengeLength(c: Pick<ChallengeData, 'mode' | 'flagIds' | 'questionCount'>): number {
  if (SEED_ONLY_MODES.includes(c.mode)) return c.questionCount ?? 0;
  return Math.floor(c.flagIds.length / flagsPerQuestion(c.mode));
}

export interface ChallengeData {
  hostName: string;
  mode: GameMode;
  timeLimit: number;
  flagIds: string[];
  hostResults: { correct: boolean; timeMs: number }[];
  difficulty?: 'easy' | 'medium' | 'hard';
  /** Flag Impostor: the seed that makes the fakes. GeoFacts: the seed that makes the questions. Name them all: the list's code. */
  seed?: number;
  /** GeoFacts: how many questions (its link carries no flags). */
  questionCount?: number;
  /** GeoFacts: each question's key (`geoKeyOf`), so every phone asks the same ones. Older links have only the seed. */
  geoKeys?: string[];
  /** GeoFacts Mixed: which questions are typed. */
  geoTyped?: boolean[];
  /** GeoFacts: two options, four, typed, or half typed. */
  geoDifficulty?: GeoDifficulty;
  /** GeoFacts: one fact topic, or all (left out). */
  geoTopic?: GeoTopic;
  /** Flag or map: a Map Quiz challenge is played on the map too. Left out means flags. */
  displayMode?: DisplayMode;
  /** The six-letter code a server challenge is saved under. Never part of the encoded round. */
  serverCode?: string;
}

// GeoFacts topics by their place in a link (0 is all)
const GEO_TOPICS: GeoTopic[] = ['all', ...FACT_CATEGORIES];

export type DecodeResult =
  | { status: 'ok'; data: ChallengeData }
  | { status: 'unsupported' }
  | { status: 'invalid' };

// ── V3 raw URL-safe format (no base64) ──
// name~modeIdx~timeLimit~flagIds~correctHex~totalDeci
// correctHex: correct/wrong bits packed as hex (e.g. "2d6" for 1011010110)
// totalDeci: total answer time in deciseconds (single number)

const MODE_INDEX = new Map(CHALLENGE_MODES.map((m, i) => [m, i]));
const INDEX_MODE = new Map(CHALLENGE_MODES.map((m, i) => [i, m]));

/**
 * Right and wrong answers as hex, first answer in the highest bit: the same
 * text a single number gave for short rounds, with no length limit.
 */
export function packBits(bits: boolean[]): string {
  const padded = Array(((4 - (bits.length % 4)) % 4)).fill(false).concat(bits);
  let hex = '';
  for (let i = 0; i < padded.length; i += 4) {
    hex += ((padded[i] ? 8 : 0) | (padded[i + 1] ? 4 : 0) | (padded[i + 2] ? 2 : 0) | (padded[i + 3] ? 1 : 0)).toString(16);
  }
  return hex.replace(/^0+(?=.)/, '') || '0';
}

/** The `n` answers back from packBits, or null if the text can't hold them */
export function unpackBits(hex: string, n: number): boolean[] | null {
  if (!/^[0-9a-f]+$/i.test(hex)) return null;
  const all: boolean[] = [];
  for (const ch of hex) {
    const v = parseInt(ch, 16);
    all.push(!!(v & 8), !!(v & 4), !!(v & 2), !!(v & 1));
  }
  // Anything set beyond the round's length means a broken code
  const extra = all.length - n;
  if (extra > 0 && all.slice(0, extra).some(Boolean)) return null;
  return extra >= 0 ? all.slice(extra) : Array(-extra).fill(false).concat(all);
}

/**
 * A name as it travels in a link: letters and digits in any script (José, 小明),
 * spaces as underscores, nothing that could break the link apart ('~', '.', '%').
 */
export function sanitizeName(name: string): string {
  const kept = name.normalize('NFC').replace(/\s+/g, '_').replace(/[^\p{L}\p{M}\p{N}_]/gu, '');
  // Cut by characters, not UTF-16 units, so a letter is never split in half
  return Array.from(kept).slice(0, MAX_CHALLENGE_NAME_LENGTH).join('') || 'Player';
}

/** The name written into a link: ASCII stays as it is, so older links read the same. */
function nameForLink(name: string): string {
  // A made-up name ("otter-42") travels as it is
  return isBoardName(name) ? name : encodeURIComponent(sanitizeName(name));
}

/**
 * A name read back from a link, or null if it can't be one. Older links only
 * ever held ASCII letters, digits and underscores, which decode to themselves.
 */
function nameFromLink(raw: string): string | null {
  if (!raw || raw.length > MAX_HOSTNAME_LENGTH * 12) return null;
  let name: string;
  try {
    name = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (!name || Array.from(name).length > MAX_HOSTNAME_LENGTH || /[~%]/.test(name)) return null;
  return name;
}

/**
 * Encode challenge data into a URL-safe string.
 * No base64 - the output goes directly into the URL path.
 */
export function encodeChallenge(data: ChallengeData): string | null {
  if (data.hostResults.length > MAX_CHALLENGE_FLAGS) return null; // keeps the link a sensible length
  if (data.hostResults.length !== challengeLength(data)) return null;
  if (data.flagIds.length % flagsPerQuestion(data.mode) !== 0) return null;
  if (SEEDED_MODES.includes(data.mode) && data.seed === undefined) return null;
  if (data.flagIds.some((id) => id.length !== 2)) return null;
  if (data.geoKeys && (data.mode !== 'geofacts' || data.geoKeys.length !== challengeLength(data) || data.geoKeys.some((k) => !GEO_KEY.test(k)))) return null;
  const modeIdx = MODE_INDEX.get(data.mode);
  if (modeIdx === undefined) return null;

  const name = nameForLink(data.hostName);
  // GeoFacts has no flags: "g" and its questions' keys stand in their place ("q" and a count in older links)
  const flagPart = data.geoKeys ? `g${data.geoKeys.join('')}`
    : SEED_ONLY_MODES.includes(data.mode) ? `q${challengeLength(data)}` : data.flagIds.join('');
  // Then ".seed", and for Mixed which questions are typed
  const typedPart = data.geoKeys && data.geoDifficulty === 'mixed' && data.geoTyped ? `.${packBits(data.geoTyped)}` : '';
  const flags = flagPart + (data.seed !== undefined ? `.${(data.seed >>> 0).toString(36)}` : '') + typedPart;
  const correctHex = packBits(data.hostResults.map((r) => r.correct));
  const totalDeci = Math.round(data.hostResults.reduce((s, r) => s + r.timeMs, 0) / 100);

  const base = `${name}~${modeIdx}~${data.timeLimit}~${flags}~${correctHex}~${totalDeci}`;
  // GeoFacts keeps its own difficulty in the same place
  // as one digit, then the topic as a second digit when there is one
  if (data.mode === 'geofacts' && (data.geoDifficulty || (data.geoTopic && data.geoTopic !== 'all'))) {
    const topic = data.geoTopic && data.geoTopic !== 'all' ? String(GEO_TOPICS.indexOf(data.geoTopic)) : '';
    return `${base}~${GEO_DIFFICULTIES.indexOf(data.geoDifficulty ?? 'medium')}${topic}`;
  }
  // Difficulty as one digit, then "m" for a Map Quiz. Older builds read only
  // the digit, so a map link still opens there (as flags)
  const diffIdx = data.difficulty ? String(data.difficulty === 'easy' ? 0 : data.difficulty === 'hard' ? 2 : 1) : '';
  const map = data.mode !== 'geofacts' && data.displayMode === 'map' ? 'm' : '';
  return diffIdx || map ? `${base}~${diffIdx}${map}` : base;
}

/** Strip URL prefixes so users can paste full URLs into the code input */
function stripUrlPrefix(input: string): string {
  const escaped = APP_DOMAIN.replace(/\./g, '\\.');
  return input
    .replace(new RegExp(`^https?://${escaped}/c/`, 'i'), '')
    .replace(new RegExp(`^${escaped}/c/`, 'i'), '')
    .replace(/^flagthat:\/\/c\//i, '');
}

/**
 * The six-letter code of a challenge saved on the server, from a code or a
 * pasted link, or null. Long codes (the round itself) are never six letters.
 */
export function serverCodeOf(input: string): string | null {
  const code = stripUrlPrefix(input.trim()).replace(/\/+$/, '').toUpperCase();
  return new RegExp(`^[${CODE_CHARS}]{${SHORT_CODE_LENGTH}}$`).test(code) ? code : null;
}

/**
 * Decode a challenge code string back into ChallengeData.
 * Supports V3 raw (~-separated), V2 (FT2:base64), and V1 (FT:base64).
 * Also handles full URLs pasted into the input field.
 */
export function decodeChallenge(code: string): DecodeResult {
  try {
    const trimmed = stripUrlPrefix(code.trim());
    // V3 raw format: contains ~ separators
    if (trimmed.includes('~')) {
      const data = decodeV3Raw(trimmed);
      return data ? { status: 'ok', data } : { status: 'invalid' };
    }
    // V3 base64 (transitional, from earlier builds)
    if (trimmed.startsWith('FT3-')) {
      const data = decodeV3Base64(trimmed.slice(4));
      return data ? { status: 'ok', data } : { status: 'invalid' };
    }
    if (trimmed.startsWith('FT2:')) {
      const data = decodeV2(trimmed.slice(4));
      return data ? { status: 'ok', data } : { status: 'invalid' };
    }
    if (trimmed.startsWith('FT:')) {
      const data = decodeV1(trimmed.slice(3));
      return data ? { status: 'ok', data } : { status: 'invalid' };
    }
    if (/^FT\d+[-:]/.test(trimmed)) {
      return { status: 'unsupported' };
    }
    return { status: 'invalid' };
  } catch {
    return { status: 'invalid' };
  }
}

function decodeV3Raw(raw: string): ChallengeData | null {
  const parts = raw.split('~');
  if (parts.length < 6 || parts.length > 7) return null;

  const [rawName, modeIdxStr, timeLimitStr, flagsField, correctHex, totalDeciStr, diffIdxStr] = parts;
  const hostName = nameFromLink(rawName);
  if (!hostName) return null;
  const modeIdx = parseInt(modeIdxStr, 10);
  const mode = INDEX_MODE.get(modeIdx);
  if (!mode) return null;
  // Flags, then ".seed", then (GeoFacts Mixed) which questions are typed
  const [flagsRaw, seedStr, typedStr, ...more] = flagsField.split('.');
  if (more.length > 0) return null;
  const per = flagsPerQuestion(mode);
  const seedOnly = SEED_ONLY_MODES.includes(mode);
  const countMatch = seedOnly ? /^q(\d{1,3})$/.exec(flagsRaw) : null;
  const keysMatch = seedOnly ? new RegExp(`^g((?:[0-9a-z]{${GEO_KEY_LENGTH}})+)$`).exec(flagsRaw) : null;
  const geoKeys = keysMatch ? keysMatch[1].match(new RegExp(`.{${GEO_KEY_LENGTH}}`, 'g')) ?? undefined : undefined;
  const questionCount = countMatch ? parseInt(countMatch[1], 10) : geoKeys?.length;
  if (typedStr !== undefined && !geoKeys) return null;
  const geoTyped = geoKeys && typedStr !== undefined ? unpackBits(typedStr, geoKeys.length) : undefined;
  if (geoTyped === null) return null;
  if (seedOnly && (!questionCount || questionCount > MAX_CHALLENGE_FLAGS)) return null;
  const flags = seedOnly ? '' : flagsRaw;
  if (!hostName || hostName.length > MAX_HOSTNAME_LENGTH || (!seedOnly && (flags.length === 0 || flags.length % (2 * per) !== 0 || flags.length > MAX_CHALLENGE_FLAGS * 2 * per))) return null;
  let seed: number | undefined;
  if (SEEDED_MODES.includes(mode)) {
    if (!seedStr || !/^[0-9a-z]{1,7}$/.test(seedStr)) return null;
    seed = parseInt(seedStr, 36);
  } else if (seedStr !== undefined) {
    return null;
  }

  const timeLimit = parseInt(timeLimitStr, 10);
  if (isNaN(timeLimit) || timeLimit < 0 || timeLimit > MAX_CHALLENGE_TIME_LIMIT) return null;

  const flagIds: string[] = [];
  for (let i = 0; i < flags.length; i += 2) {
    flagIds.push(flags.slice(i, i + 2));
  }

  const totalDeci = parseInt(totalDeciStr, 10);
  if (isNaN(totalDeci)) return null;

  const n = questionCount ?? flagIds.length / per;
  const correctBits = unpackBits(correctHex, n);
  if (!correctBits) return null;
  // The link holds only the round's total time: spread it over every answer,
  // so a round with nothing right still keeps its time
  const avgTimeMs = n > 0 ? Math.round((totalDeci * 100) / n) : 0;
  const hostResults = correctBits.map((correct) => ({ correct, timeMs: avgTimeMs }));

  const diffMap: Record<number, 'easy' | 'medium' | 'hard'> = { 0: 'easy', 1: 'medium', 2: 'hard' };
  const diffIdx = diffIdxStr !== undefined ? parseInt(diffIdxStr.charAt(0), 10) : NaN;
  const geoDifficulty = mode === 'geofacts' ? GEO_DIFFICULTIES[diffIdx] : undefined;
  const topicIdx = mode === 'geofacts' && diffIdxStr && diffIdxStr.length === 2 ? parseInt(diffIdxStr.charAt(1), 10) : NaN;
  const geoTopic = GEO_TOPICS[topicIdx] && topicIdx > 0 ? GEO_TOPICS[topicIdx] : undefined;
  const difficulty = mode === 'geofacts' ? undefined : diffMap[diffIdx];
  const displayMode: DisplayMode | undefined = mode !== 'geofacts' && diffIdxStr?.endsWith('m') ? 'map' : undefined;

  return { hostName, mode, timeLimit, flagIds, hostResults, ...(difficulty && { difficulty }), ...(displayMode && { displayMode }), ...(geoDifficulty && { geoDifficulty }), ...(geoTopic && { geoTopic }), ...(seed !== undefined && { seed }), ...(questionCount !== undefined && { questionCount }), ...(geoKeys && { geoKeys }), ...(geoTyped && { geoTyped }) };
}

// Transitional: decode FT3- base64 codes from earlier builds
function decodeV3Base64(encoded: string): ChallengeData | null {
  const payload = fromUrlSafeBase64(encoded);
  const parts = payload.split('|');
  if (parts.length !== 5) return null;

  const [hostName, modeIdxStr, timeLimitStr, flags, packed] = parts;
  if (!hostName || hostName.length > MAX_HOSTNAME_LENGTH || flags.length === 0 || flags.length % 2 !== 0) return null;

  const modeIdx = parseInt(modeIdxStr, 10);
  const mode = INDEX_MODE.get(modeIdx);
  if (!mode) return null;

  const timeLimit = parseInt(timeLimitStr, 10);
  if (isNaN(timeLimit) || timeLimit < 0 || timeLimit > MAX_CHALLENGE_TIME_LIMIT) return null;

  const flagIds: string[] = [];
  for (let i = 0; i < flags.length; i += 2) {
    flagIds.push(flags.slice(i, i + 2));
  }

  if (packed.length !== flagIds.length * 2) return null;
  const hostResults = flagIds.map((_, i) => {
    const val = parseInt(packed.slice(i * 2, i * 2 + 2), 36);
    return val === 0
      ? { correct: false, timeMs: 0 }
      : { correct: true, timeMs: (val - 1) * 100 };
  });

  return { hostName, mode, timeLimit, flagIds, hostResults };
}

function decodeV2(encoded: string): ChallengeData | null {
  const payload = fromBase64(encoded);
  const parts = payload.split('|');
  if (parts.length !== 6) return null;

  const [hostName, modeIdxStr, timeLimitStr, flags, bits, timesStr] = parts;
  if (!hostName || hostName.length > MAX_HOSTNAME_LENGTH || flags.length === 0 || flags.length % 2 !== 0) return null;

  const modeIdx = parseInt(modeIdxStr, 10);
  const mode = INDEX_MODE.get(modeIdx);
  if (!mode) return null;

  const timeLimit = parseInt(timeLimitStr, 10);
  if (isNaN(timeLimit) || timeLimit < 0 || timeLimit > MAX_CHALLENGE_TIME_LIMIT) return null;

  const flagIds: string[] = [];
  for (let i = 0; i < flags.length; i += 2) {
    flagIds.push(flags.slice(i, i + 2));
  }

  if (bits.length !== flagIds.length) return null;
  const times = timesStr.split(',');
  if (times.length !== flagIds.length) return null;

  const hostResults = flagIds.map((_, i) => ({
    correct: bits[i] === '1',
    timeMs: parseInt(times[i], 10) * 100,
  }));

  return { hostName, mode, timeLimit, flagIds, hostResults };
}

// Legacy V1 decoder
interface CompactChallengeV1 {
  n: string;
  m: string;
  t: number;
  f: string[];
  r: [number, number][];
}

function decodeV1(encoded: string): ChallengeData | null {
  const json = fromBase64(encoded);
  const compact: CompactChallengeV1 = JSON.parse(json);

  if (typeof compact.n !== 'string' || !compact.n || compact.n.length > MAX_HOSTNAME_LENGTH) return null;
  if (typeof compact.t !== 'number' || compact.t < 0 || compact.t > MAX_CHALLENGE_TIME_LIMIT) return null;
  if (!Array.isArray(compact.f) || !Array.isArray(compact.r)) return null;
  if (compact.f.length === 0 || compact.f.length > MAX_CHALLENGE_FLAGS || compact.f.length !== compact.r.length) {
    return null;
  }
  if (!compact.f.every((id) => typeof id === 'string')) return null;

  const mode = (compact.m || 'flagpuzzle') as GameMode;
  if (!CHALLENGE_MODES.includes(mode)) return null;

  return {
    hostName: compact.n,
    mode,
    timeLimit: compact.t,
    flagIds: compact.f,
    hostResults: compact.r.map(([c, t]) => ({ correct: c === 1, timeMs: t })),
  };
}

/**
 * Build GameQuestion array from challenge flag IDs.
 * For modes with multiple choice, generates options per question.
 */
export function buildChallengeQuestions(flagIds: string[], mode: GameMode, difficulty?: 'easy' | 'medium' | 'hard'): GameQuestion[] | null {
  const allFlags = getAllFlags();
  const flagMap = new Map<string, FlagItem>(allFlags.map((f) => [f.id, f]));
  const effectiveDifficulty = difficulty || (mode === 'easy' ? 'easy' : mode === 'hard' ? 'hard' : 'medium');

  const questions: GameQuestion[] = [];
  for (const id of flagIds) {
    const flag = flagMap.get(id);
    if (!flag) return null;

    const isHardMode = effectiveDifficulty === 'hard';
    const needsOptions = !isHardMode && (mode === 'easy' || mode === 'medium' || mode === 'timeattack');
    let options: string[] = [];
    if (needsOptions) {
      const choiceCount = effectiveDifficulty === 'easy' ? EASY_CHOICE_COUNT : STANDARD_CHOICE_COUNT;
      const otherFlags = allFlags.filter((f) => f.id !== flag.id);
      const twinNames = twinPairs[flag.name] || [];
      const twinFlags = otherFlags.filter((f) => twinNames.includes(f.name));
      const nonTwinFlags = otherFlags.filter((f) => !twinNames.includes(f.name));
      const wrongCount = choiceCount - 1;
      const selectedTwins = shuffleArray(twinFlags).slice(0, wrongCount);
      const remaining = wrongCount - selectedTwins.length;
      const selectedOthers = shuffleArray(nonTwinFlags).slice(0, remaining);
      const wrongOptions = [...selectedTwins, ...selectedOthers].map((f) => f.name);
      options = shuffleArray([flag.name, ...wrongOptions]);
    }

    questions.push({ flag, options });
  }
  return questions;
}

/** Screen names that support challenge play */
export type ChallengeScreenName = 'Game' | 'FlagPuzzle' | 'Neighbors' | 'CapitalConnection' | 'FlagImpostor' | 'GeoFacts' | 'ListGame';

/** The game settings that deal a challenge's round again: same mode, flags, clock and look. */
export function challengeGameConfig(challenge: ChallengeData): GameConfig {
  return {
    mode: challenge.mode,
    category: 'all',
    questionCount: challengeLength(challenge),
    ...(challenge.seed !== undefined && { seed: challenge.seed }),
    timeLimit: challenge.timeLimit,
    ...(challenge.difficulty && { difficulty: challenge.difficulty }),
    // A Map Quiz challenge is played on the map, as it was sent
    ...(challenge.displayMode && { displayMode: challenge.displayMode }),
  };
}

export function getScreenForMode(mode: GameMode): ChallengeScreenName {
  const map: Partial<Record<GameMode, ChallengeScreenName>> = {
    flagpuzzle: 'FlagPuzzle',
    neighbors: 'Neighbors',
    capitalconnection: 'CapitalConnection',
    impostor: 'FlagImpostor',
    geofacts: 'GeoFacts',
    list: 'ListGame',
  };
  return map[mode] || 'Game';
}

// ── Short challenge code ──
// Short-code alphabet: omits easily-confused characters (I, O, 0, 1) so codes
// stay unambiguous when read aloud or typed by hand.
/** The letters a challenge code uses (no I, O, 0 or 1). The server uses the same set */
export const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// djb2 string hash: deterministic, fast, non-cryptographic. Used only to spread
// challenge content across the short-code space, so collision-resistance is not a goal.
function simpleHash(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/**
 * Derive a short, human-friendly code (SHORT_CODE_LENGTH chars from CODE_CHARS)
 * deterministically from a challenge's contents - host, mode, flags and results.
 * Identical challenge content always produces the same code.
 */
export function generateShortCode(data: ChallengeData): string {
  // The name as it travels in the link, so host and friend get the same code
  // Seed-only rounds (GeoFacts) have no flags, so their seed and rules tell two rounds apart
  const round = SEED_ONLY_MODES.includes(data.mode) ? `|${data.seed ?? ''}|${data.geoDifficulty ?? ''}|${data.geoTopic ?? ''}` : '';
  const seed = `${sanitizeName(data.hostName)}|${data.mode}|${data.flagIds.join('')}|${data.hostResults.map((r) => r.correct ? '1' : '0').join('')}${round}`;
  let hash = simpleHash(seed);
  let code = '';
  for (let i = 0; i < SHORT_CODE_LENGTH; i++) {
    code += CODE_CHARS[hash % CODE_CHARS.length];
    hash = simpleHash(code + seed.slice(i));
  }
  return code;
}

/**
 * A played round's time as challenges show it: Name them all the whole round
 * ("16.8s total"), other games a pace per answer ("5.6s avg").
 */
export function challengeTimeLabel(results: { timeMs: number }[], mode?: GameMode): string {
  const totalMs = results.reduce((s, r) => s + r.timeMs, 0);
  if (mode === 'list') return t('challenge.shareCardTotal', { time: formatTime(totalMs) });
  const avg = results.length > 0 ? Math.round(totalMs / results.length / 100) / 10 : 0;
  return t('challenge.shareCardAvg', { time: avg });
}

/**
 * Generate a Wordle-style challenge share card.
 * Shows a visual grid of results with speed indicators,
 * the host's score, and a deep link to play.
 * Name them all shows the round's total time: a pace per answer means little in a list.
 */
export function generateChallengeShareCard(
  results: { correct: boolean; timeMs: number }[],
  hostName: string,
  challengeUrl: string,
  mode?: GameMode,
): string {
  const correct = results.filter((r) => r.correct).length;
  const total = results.length;

  // Build visual grid: green = correct, red = wrong
  const grid = results.map((r) => {
    return r.correct ? '\u2b1b' : '\u2b1c'; // black square = correct, white square = wrong
  });

  // Split into rows of 5
  const rows: string[] = [];
  for (let i = 0; i < grid.length; i += SHARE_GRID_ROW_SIZE) {
    rows.push(grid.slice(i, i + SHARE_GRID_ROW_SIZE).join(''));
  }
  const gridStr = rows.join('\n');

  const header = t('challenge.shareCardHeader', { correct, total });
  const avg = challengeTimeLabel(results, mode);
  const cta = t('challenge.shareCardCta', { name: playerLabel(hostName) });

  return `${header}\n${avg}\n\n${gridStr}\n\n${cta}\n${challengeUrl}`;
}

// ── Response code: recipient sends results back to challenger ──

export interface ChallengeResponseData {
  recipientName: string;
  shortCode: string;
  recipientScore: number;
  totalFlags: number;
  /** Per-question correct/wrong results (true = correct). Optional for backward compat with old codes. */
  resultDetails?: boolean[];
}

/**
 * Encode a challenge response into a URL-safe string.
 * Format: R~recipientName~shortCode~score~totalFlags[~correctHex]
 * The R~ prefix distinguishes response codes from challenge codes.
 * correctHex (optional): per-question correct/wrong bits packed as hex.
 */
export function encodeResponse(data: ChallengeResponseData): string {
  const name = nameForLink(data.recipientName);
  const base = `R~${name}~${data.shortCode}~${data.recipientScore}~${data.totalFlags}`;
  if (data.resultDetails && data.resultDetails.length > 0 && data.resultDetails.length === data.totalFlags) {
    return `${base}~${packBits(data.resultDetails)}`;
  }
  return base;
}

export type DecodeResponseResult =
  | { status: 'ok'; data: ChallengeResponseData }
  | { status: 'invalid' };

/** Strip URL prefixes from a response code so users can paste full URLs */
function stripResponseUrlPrefix(input: string): string {
  const escaped = APP_DOMAIN.replace(/\./g, '\\.');
  return input
    .replace(new RegExp(`^https?://${escaped}/r/`, 'i'), '')
    .replace(new RegExp(`^${escaped}/r/`, 'i'), '')
    .replace(/^flagthat:\/\/r\//i, '');
}

/**
 * Decode a challenge response code string.
 * Handles full URLs pasted by the user.
 */
export function decodeResponse(code: string): DecodeResponseResult {
  try {
    const trimmed = stripResponseUrlPrefix(code.trim());
    if (!trimmed.startsWith('R~')) return { status: 'invalid' };

    const parts = trimmed.slice(2).split('~'); // strip R~ prefix
    if (parts.length !== 4 && parts.length !== 5) return { status: 'invalid' };

    const [rawName, shortCode, scoreStr, totalStr, bitsHex] = parts;
    const recipientName = nameFromLink(rawName);
    if (!recipientName || !shortCode || shortCode.length !== SHORT_CODE_LENGTH) return { status: 'invalid' };

    const recipientScore = parseInt(scoreStr, 10);
    const totalFlags = parseInt(totalStr, 10);
    if (isNaN(recipientScore) || isNaN(totalFlags) || recipientScore < 0 || totalFlags <= 0) return { status: 'invalid' };
    if (totalFlags > MAX_CHALLENGE_FLAGS || recipientScore > totalFlags || recipientName.length > MAX_HOSTNAME_LENGTH) return { status: 'invalid' };

    let resultDetails: boolean[] | undefined;
    if (bitsHex) {
      resultDetails = unpackBits(bitsHex, totalFlags) ?? undefined;
    }

    return { status: 'ok', data: { recipientName, shortCode, recipientScore, totalFlags, resultDetails } };
  } catch {
    return { status: 'invalid' };
  }
}

// ── Daily challenge share code ──
// Format: D~name~date~score~totalDeci
// Since every player gets the same daily questions, we only need name + date + score + speed.
// The date identifies which daily challenge, score is correct count, totalDeci is total time in deciseconds.

export interface DailyShareData {
  name: string;
  date: string;       // YYYY-MM-DD
  score: number;       // correct count (0-10)
  totalTimeMs: number; // total completion time in ms
}

export function encodeDailyShare(data: DailyShareData): string {
  const name = nameForLink(data.name);
  const totalDeci = Math.round(data.totalTimeMs / 100);
  return `D~${name}~${data.date}~${data.score}~${totalDeci}`;
}

export type DecodeDailyResult =
  | { status: 'ok'; data: DailyShareData }
  | { status: 'invalid' };

export function decodeDailyShare(code: string): DecodeDailyResult {
  try {
    const escaped = APP_DOMAIN.replace(/\./g, '\\.');
    const trimmed = code.trim()
      .replace(new RegExp(`^https?://${escaped}/d/`, 'i'), '')
      .replace(new RegExp(`^${escaped}/d/`, 'i'), '')
      .replace(/^flagthat:\/\/d\//i, '');

    if (!trimmed.startsWith('D~')) return { status: 'invalid' };
    const parts = trimmed.slice(2).split('~');
    if (parts.length !== 4) return { status: 'invalid' };

    const [rawName, date, scoreStr, totalDeciStr] = parts;
    const name = nameFromLink(rawName);
    if (!name || !name.trim() || name.length > MAX_HOSTNAME_LENGTH) return { status: 'invalid' };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { status: 'invalid' };

    const score = parseInt(scoreStr, 10);
    const totalDeci = parseInt(totalDeciStr, 10);
    if (isNaN(score) || isNaN(totalDeci) || score < 0 || totalDeci < 0) return { status: 'invalid' };

    return { status: 'ok', data: { name, date, score, totalTimeMs: totalDeci * 100 } };
  } catch {
    return { status: 'invalid' };
  }
}

// ── Base64 helpers (for legacy V1/V2 decoding only) ──

function fromBase64(encoded: string): string {
  if (typeof atob === 'function') {
    return decodeURIComponent(escape(atob(encoded)));
  }
  return Buffer.from(encoded, 'base64').toString('utf-8');
}

function fromUrlSafeBase64(encoded: string): string {
  let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) b64 += '=';
  return fromBase64(b64);
}
