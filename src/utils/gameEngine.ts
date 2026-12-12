import { GameMode, FlagItem, GameQuestion, GameResult, GameConfig } from '../types';
import { getFlagsForCategory, getAllFlags } from '../data';
import { EXTRA_FLAGS } from '../data/extraFlags';
import { countryAliases, twinPairs } from '../data/countryAliases';
import { translateName } from '../data/countryNames';
import { countryCapitals } from '../data/countryCapitals';
import { placeName } from '../data/placeNames';
import { APP_DOMAIN, DAILY_QUESTION_COUNT, SHARE_GRID_ROW_SIZE, EASY_CHOICE_COUNT, STANDARD_CHOICE_COUNT } from './config';
import {
  getFlagLastShownSync,
  getFlagStatsSync,
  getFlagCycleStartSync,
  startFlagCycle,
  FlagLastShown,
  FlagStats,
} from './storage';
import { t } from './i18n';

/** Maps a GameMode to its display-label i18n key. Quiz difficulty modes (easy/medium/hard) all display as "Quiz". */
export function modeLabelKey(mode: GameMode): string {
  if (mode === 'easy' || mode === 'medium' || mode === 'hard') return 'modes.quiz';
  return `modes.${mode}`;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Rotates a pool of items so that the least-recently-shown items come first.
 * Ties (including flags that have never been shown) are randomized via a prior shuffle.
 * Relies on Array.prototype.sort being stable (ES2019+), which all supported engines honor.
 *
 * This is the mechanism that enforces "no repeats until you've seen everything else":
 * callers select the first N items from the result, so a flag that was just shown
 * cannot reappear until every other flag in the pool has been shown at least as recently.
 *
 * `getId` extracts the flag id for each item so callers can pass either FlagItem
 * objects or bare id strings (as Neighbors does with its eligible country-code list).
 */
export function rotateByLeastRecentlyShown<T>(
  items: T[],
  getId: (item: T) => string,
  lastShown?: FlagLastShown,
): T[] {
  const map = lastShown ?? getFlagLastShownSync();
  const shuffled = shuffleArray(items);
  return shuffled.sort((a, b) => (map[getId(a)] ?? 0) - (map[getId(b)] ?? 0));
}

// ── Spaced-repetition: two-lane selection ──────────────────────────────
//
// Two competing goals:
//   1. "Go through the whole list before anything repeats" — hard cycle.
//   2. "If I got Mozambique wrong, show it again soon" — spaced repetition.
//
// A single sorted queue can't do both. If you get one wrong it goes to
// the back of the rotation queue — you won't see it again for 200 flags.
// That kills learning.
//
// Solution: two lanes.
//
//   ROTATION LANE (hard cycle guarantee):
//     Each pool goes through passes. Pick at random among the flags not
//     yet shown in this pass; flags already shown in it are hard-excluded.
//     Flags in the most recently shown half of the pool wait too, so the
//     end of one pass doesn't come straight back early in the next.
//     Once too few are left, finish them and start a new pass, filling
//     from the stalest half of the pool so the last game doesn't repeat.
//
//     Why not just take the N stalest? A game stamps all its flags with
//     the same time, so the next pass would deal those same flags
//     together again, game after game, in the same order.
//
//   URGENT LANE (spaced repetition override):
//     Reserve up to ~20% of question slots (min 1, max 2) for flags the
//     user is actively struggling with (rightStreak === 0, wrong > 0),
//     regardless of when they were last shown. These bypass the cycle.
//     Capped so it can't dominate and feel like "the same flags again."

/** How much of the game to reserve for urgent misses (20%, min 1, max 2). */
function urgentSlotCount(totalCount: number): number {
  if (totalCount <= 2) return 0; // don't take over tiny games
  return Math.min(2, Math.max(1, Math.floor(totalCount * 0.2)));
}

/**
 * Weighted sampling without replacement via Efraimidis-Spirakis reservoir
 * keys: draw U ~ Uniform(0,1) for each item, compute key = -ln(U) / weight,
 * keep the `count` items with the smallest keys.
 */
export function weightedSampleWithoutReplacement<T>(
  items: T[],
  getWeight: (item: T) => number,
  count: number,
): T[] {
  if (count <= 0 || items.length === 0) return [];
  if (count >= items.length) return shuffleArray(items);
  const keyed = items.map((item) => {
    const w = Math.max(getWeight(item), 1e-6);
    const u = Math.random() || 1e-12;
    return { item, key: -Math.log(u) / w };
  });
  keyed.sort((a, b) => a.key - b.key);
  return keyed.slice(0, count).map((x) => x.item);
}

/** A short, stable fingerprint of a pool's ids, so each pool keeps its own pass. */
function poolKey(ids: string[]): string {
  const sorted = [...ids].sort();
  let h = 0x811c9dc5;
  for (const id of sorted) {
    for (let i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    h ^= 0x2c; // separator, so ['ab','c'] and ['a','bc'] differ
    h = Math.imul(h, 0x01000193);
  }
  return `${sorted.length}:${(h >>> 0).toString(36)}`;
}

/**
 * The main selection primitive used by every non-deterministic game mode.
 *
 * Guarantees:
 *   • Hard cycle: a flag cannot appear in the rotation lane until every
 *     other flag in the pool has been shown first.
 *   • Fresh groupings: within a pass, flags are drawn at random from those
 *     still to come, so the same flags don't keep landing in one game.
 *   • Spaced repetition: flags the user is struggling with can re-surface
 *     within 1-2 games via the urgent lane, even if they were just shown.
 *   • Non-determinism: rotation picks are random within the pass, the
 *     urgent lane uses weighted sampling, and the final result is shuffled.
 */
export function selectFlagsForGame<T>(
  pool: T[],
  count: number,
  getId: (item: T) => string,
  opts?: { lastShown?: FlagLastShown; flagStats?: FlagStats },
): T[] {
  if (pool.length === 0 || count <= 0) return [];
  const actualCount = Math.min(count, pool.length);
  const lastShown = opts?.lastShown ?? getFlagLastShownSync();
  const flagStats = opts?.flagStats ?? getFlagStatsSync();

  // ── Urgent lane: pull struggling flags that bypass the cycle ──
  const maxUrgent = urgentSlotCount(actualCount);
  let urgentPicks: T[] = [];
  const urgentSet = new Set<string>();

  if (maxUrgent > 0) {
    // Struggling = last answer was wrong and they haven't recovered.
    // Weighted sample by wrong-count so harder flags get more priority,
    // but it stays unpredictable across runs.
    const struggling = pool.filter((item) => {
      const s = flagStats[getId(item)];
      return s && s.rightStreak === 0 && s.wrong > 0;
    });
    if (struggling.length > 0) {
      urgentPicks = weightedSampleWithoutReplacement(
        struggling,
        (item) => flagStats[getId(item)]?.wrong ?? 1,
        Math.min(maxUrgent, struggling.length),
      );
      for (const item of urgentPicks) urgentSet.add(getId(item));
    }
  }

  // ── Rotation lane: hard cycle for the remaining slots ──
  const rotationCount = actualCount - urgentPicks.length;
  const rotationPool = pool.filter((item) => !urgentSet.has(getId(item)));
  const key = poolKey(pool.map(getId));
  const cycleStart = getFlagCycleStartSync(key);
  const seenThisPass = (item: T) => {
    const shownAt = lastShown[getId(item)];
    return !!shownAt && shownAt >= cycleStart;
  };
  const unseen = rotationPool.filter((item) => !seenThisPass(item));
  // The most recently shown half of the pool sits out, even across a new pass
  const byAge = rotateByLeastRecentlyShown(rotationPool, getId, lastShown);
  const recent = new Set(
    byAge.slice(byAge.length - Math.floor(byAge.length / 2)).filter((item) => !!lastShown[getId(item)]).map(getId),
  );
  const ready = unseen.filter((item) => !recent.has(getId(item)));

  let rotationPicks: T[];
  if (ready.length >= rotationCount) {
    rotationPicks = shuffleArray(ready).slice(0, rotationCount);
  } else if (unseen.length >= rotationCount) {
    // Not enough have waited long enough: top up with the stalest of the rest
    const waiting = rotateByLeastRecentlyShown(unseen.filter((item) => recent.has(getId(item))), getId, lastShown);
    rotationPicks = [...ready, ...waiting.slice(0, rotationCount - ready.length)];
  } else {
    // Pass complete: finish what's left and start a new pass. Fill from the
    // stalest half at random, so the flags just played don't come straight
    // back and the opening game of each pass isn't the same group.
    const seen = rotateByLeastRecentlyShown(rotationPool.filter(seenThisPass), getId, lastShown);
    const fill = rotationCount - unseen.length;
    const window = seen.slice(0, Math.max(fill, Math.ceil(seen.length / 2)));
    rotationPicks = [...unseen, ...shuffleArray(window).slice(0, fill)];
    startFlagCycle(key, Date.now());
  }

  // ── Combine and shuffle so urgent flags don't cluster at the start ──
  return shuffleArray([...urgentPicks, ...rotationPicks]);
}

// Seeded PRNG (mulberry32) - deterministic shuffle for daily challenge
function seededRandom(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(array: T[], seed: number): T[] {
  const shuffled = [...array];
  const rng = seededRandom(seed);
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Returns a numeric seed from a date string like "2026-03-11"
function dateSeed(dateStr: string): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash + dateStr.charCodeAt(i)) | 0;
  }
  return hash;
}

export function getTodayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// Daily challenge mode variants. Each day takes the next one in this list:
// the kind of game changes every day (a quiz every other day), and the
// difficulty steps medium, hard, easy, so no two days in a row are as hard.
// Excludes neighbors and flash flag.
export type DailyGameType = 'quiz' | 'flagpuzzle' | 'capitalconnection';

export type DailyVariant = {
  gameType: DailyGameType;
  difficulty: 'easy' | 'medium' | 'hard';
  displayMode: 'flag' | 'map';
};

export const DAILY_VARIANTS: DailyVariant[] = [
  { gameType: 'quiz', difficulty: 'medium', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'hard', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'easy', displayMode: 'map' },
  { gameType: 'flagpuzzle', difficulty: 'medium', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'hard', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'easy', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'medium', displayMode: 'map' },
  { gameType: 'flagpuzzle', difficulty: 'hard', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'easy', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'medium', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'hard', displayMode: 'map' },
  { gameType: 'capitalconnection', difficulty: 'easy', displayMode: 'map' },
];

/**
 * The first day of this schedule. Earlier days keep the old one, so a past
 * daily's review still shows the flags that were played.
 */
export const DAILY_SCHEDULE_FROM = '2026-12-04';

// The old schedule: a variant and a flag shuffle from a hash of the date.
const LEGACY_DAILY_VARIANTS: DailyVariant[] = [
  { gameType: 'quiz', difficulty: 'easy', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'medium', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'hard', displayMode: 'flag' },
  { gameType: 'quiz', difficulty: 'easy', displayMode: 'map' },
  { gameType: 'quiz', difficulty: 'medium', displayMode: 'map' },
  { gameType: 'quiz', difficulty: 'hard', displayMode: 'map' },
  { gameType: 'flagpuzzle', difficulty: 'medium', displayMode: 'flag' },
  { gameType: 'flagpuzzle', difficulty: 'hard', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'easy', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'medium', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'hard', displayMode: 'flag' },
  { gameType: 'capitalconnection', difficulty: 'easy', displayMode: 'map' },
];

const isLegacyDay = (date: string) => date < DAILY_SCHEDULE_FROM;

/** Days since 1970-01-01 for a "yyyy-mm-dd" date, the same on every phone. */
function dayNumber(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Get the daily challenge variant for a given date. Deterministic per day. */
export function getDailyVariant(dateStr?: string): DailyVariant {
  const date = dateStr || getTodayDateString();
  if (isLegacyDay(date)) return LEGACY_DAILY_VARIANTS[Math.abs(dateSeed(date)) % LEGACY_DAILY_VARIANTS.length];
  const n = dayNumber(date);
  if (!Number.isFinite(n)) return DAILY_VARIANTS[0];
  return DAILY_VARIANTS[mod(n, DAILY_VARIANTS.length)];
}

/*
 * Flags taken out of the game since the daily schedule began (Taiwan and
 * Kosovo, see src/data/disputed.ts), at their old place in the country list.
 * Decks are still shuffled with them in; a retired flag's place is then
 * taken by the deck's last flag, so every day already played keeps its flags
 * (Taiwan's and Kosovo's days get one flag from the end of the deck instead).
 */
const RETIRED_FLAGS: ReadonlyArray<readonly [number, FlagItem]> = [
  [93, { id: 'tw', name: 'Taiwan', region: 'Asia', tags: ['asia', 'island_nations'] }],
  [122, { id: 'xk', name: 'Kosovo', region: 'Europe', tags: ['europe'] }],
];
const RETIRED_IDS = new Set(RETIRED_FLAGS.map(([, f]) => f.id));
let dailySourceList: FlagItem[] | null = null;
/** The country list as the daily schedule first knew it. */
function dailySource(): FlagItem[] {
  if (!dailySourceList) {
    const list = [...getAllFlags()];
    for (const [i, f] of RETIRED_FLAGS) list.splice(i, 0, f);
    dailySourceList = list;
  }
  return dailySourceList;
}

// Decks of every flag, one after another from DAILY_SCHEDULE_FROM. Each deck
// shuffles the first half of the one before among themselves, then the second
// half, so a flag dealt late in one deck is dealt late in the next too and
// never comes back within days.
/** A deck with each retired flag's place taken by the deck's last flag. */
function withoutRetired(deck: FlagItem[]): FlagItem[] {
  const out = [...deck];
  for (let i = 0; i < out.length;) {
    if (!RETIRED_IDS.has(out[i].id)) { i++; continue; }
    const last = out.pop()!;
    if (i < out.length) out[i] = last;
  }
  return out;
}

const dailyDecks: FlagItem[][] = [];
/**
 * Deck `c` as it is dealt. The first was shuffled with every flag the schedule
 * began with, retired ones then swapped for its last flags; each one after is
 * built from the deck dealt before it.
 */
function dailyDeck(c: number): FlagItem[] {
  if (dailyDecks.length === 0) dailyDecks.push(withoutRetired(seededShuffle(dailySource(), 0x5eed)));
  while (dailyDecks.length <= c) {
    const i = dailyDecks.length;
    const prev = dailyDecks[i - 1];
    const half = Math.ceil(prev.length / 2);
    dailyDecks.push([
      ...seededShuffle(prev.slice(0, half), Math.imul(i, 0x9e3779b1)),
      ...seededShuffle(prev.slice(half), Math.imul(i, 0x85ebca6b)),
    ]);
  }
  return dailyDecks[c];
}

/**
 * The day's flags. Every flag is dealt once before any comes back: the days
 * walk through decks of all flags, ten at a time. `keep` narrows what is
 * dealt (capitals need a known capital); flags it leaves out are skipped.
 */
export function getDailyFlags(dateStr: string, keep?: (f: FlagItem) => boolean): FlagItem[] {
  const all = getAllFlags();
  if (isLegacyDay(dateStr)) {
    const source = dailySource();
    return seededShuffle(keep ? source.filter(keep) : source, dateSeed(dateStr))
      .filter((f) => !RETIRED_IDS.has(f.id))
      .slice(0, DAILY_QUESTION_COUNT);
  }
  const picked: FlagItem[] = [];
  const seen = new Set<string>();
  let k = (dayNumber(dateStr) - dayNumber(DAILY_SCHEDULE_FROM)) * DAILY_QUESTION_COUNT;
  for (let tries = 0; picked.length < DAILY_QUESTION_COUNT && tries < all.length * 2; tries++, k++) {
    const f = dailyDeck(Math.floor(k / all.length))[k % all.length];
    if (seen.has(f.id) || (keep && !keep(f))) continue;
    seen.add(f.id);
    picked.push(f);
  }
  return picked;
}

/** Build the GameConfig for today's daily challenge. */
export function getDailyConfig(dateStr?: string): GameConfig {
  const date = dateStr || getTodayDateString();
  const variant = getDailyVariant(date);
  const config: GameConfig = {
    mode: 'daily',
    dailyDate: date,
    category: 'all',
    questionCount: DAILY_QUESTION_COUNT,
    displayMode: variant.displayMode,
    difficulty: variant.difficulty,
  };

  // For flagpuzzle/capitalconnection, pre-pick the day's flags so every
  // player gets the same flags on the same day.
  if (variant.gameType !== 'quiz') {
    // Capital connection needs flags with known capitals
    const keep = variant.gameType === 'capitalconnection' ? (f: FlagItem) => !!countryCapitals[f.id] : undefined;
    config.dailyFlagIds = getDailyFlags(date, keep).map((f) => f.id);
    if (variant.gameType === 'flagpuzzle') {
      config.timeLimit = 15;
    }
  }

  return config;
}

/**
 * Build the daily challenge's questions: a deterministic, date-seeded flag set
 * with distractors that prioritize look-alike "twin" flags. Everyone who plays a
 * given day gets the exact same flags and options.
 */
export function generateDailyQuestions(dateStr?: string): GameQuestion[] {
  const date = dateStr || getTodayDateString();
  const seed = dateSeed(date);
  const variant = getDailyVariant(date);
  const allFlags = getAllFlags();
  const selected = getDailyFlags(date);

  const optionSeed = seed + 1000;

  // Hard mode: no options (user types answer)
  if (variant.difficulty === 'hard') {
    return selected.map((flag) => ({ flag, options: [] }));
  }

  const choiceCount = variant.difficulty === 'easy' ? EASY_CHOICE_COUNT : STANDARD_CHOICE_COUNT;

  return selected.map((flag, qi) => {
    const otherFlags = allFlags.filter((f) => f.id !== flag.id);
    const twinNames = twinPairs[flag.name] || [];
    const twins = otherFlags.filter((f) => twinNames.includes(f.name));
    const nonTwins = otherFlags.filter((f) => !twinNames.includes(f.name));

    // Pick wrong answers, prioritizing twins (Fisher-Yates via seededShuffle)
    const wrongCount = choiceCount - 1;
    const shuffledTwins = seededShuffle(twins, optionSeed + qi * 3);
    const selectedTwins = shuffledTwins.slice(0, wrongCount);
    const remaining = wrongCount - selectedTwins.length;
    const shuffledOthers = seededShuffle(nonTwins, optionSeed + qi * 3 + 1);
    const selectedOthers = shuffledOthers.slice(0, remaining);

    const wrongOptions = [...selectedTwins, ...selectedOthers].map((f) => f.name);
    const allOptions = [flag.name, ...wrongOptions];
    // Deterministic shuffle of options (Fisher-Yates)
    const options = seededShuffle(allOptions, optionSeed + qi * 3 + 2);

    return { flag, options };
  });
}

export function generateDailyShareGrid(results: GameResult[]): string {
  const correct = results.filter((r) => r.correct).length;
  const grid = results.map((r) => (r.correct ? '\u2b1b' : '\u2b1c')).join('');
  // Split into rows of 5
  const row1 = grid.slice(0, SHARE_GRID_ROW_SIZE);
  const row2 = grid.slice(SHARE_GRID_ROW_SIZE, DAILY_QUESTION_COUNT);
  return `${t('results.shareTitle')}\n${t('results.shareScore', { correct })}\n\n${row1}\n${row2}`;
}

export function generateShareGrid(results: GameResult[], modeLabel: string): string {
  const correct = results.filter((r) => r.correct).length;
  const accuracy = calculateAccuracy(results);
  const grid = results.map((r) => (r.correct ? '\u2b1b' : '\u2b1c')).join('');
  // Split into rows of 5
  const rows: string[] = [];
  for (let i = 0; i < grid.length; i += SHARE_GRID_ROW_SIZE) {
    rows.push(grid.slice(i, i + SHARE_GRID_ROW_SIZE));
  }
  const gridStr = rows.join('\n');
  const perfectLine = accuracy === 100 ? `\n${t('results.perfectShareNote')}` : '';
  return `Flag That - ${modeLabel}\n${correct}/${results.length} (${accuracy}%)${perfectLine}\n\n${gridStr}\n\n${APP_DOMAIN}`;
}

/**
 * Build the question list for a standard game from its config. Honors a daily
 * variant's pre-selected flag ids when present; otherwise samples the category.
 */
export function generateQuestions(config: GameConfig): GameQuestion[] {
  const categoryFlags = getFlagsForCategory(config.category);

  if (categoryFlags.length === 0) return [];

  let selectedFlags: FlagItem[];
  if (config.dailyFlagIds) {
    // Daily variants with pre-selected flags (flagpuzzle, capitalconnection)
    const flagMap = new Map(categoryFlags.map((f) => [f.id, f]));
    selectedFlags = config.dailyFlagIds
      .map((id) => flagMap.get(id))
      .filter((f): f is FlagItem => f !== undefined);
  } else {
    selectedFlags = selectFlagsForGame(
      categoryFlags,
      config.questionCount,
      (f) => f.id,
    );
  }

  return selectedFlags.map((flag) => {
    const options = generateOptions(flag, categoryFlags, config.mode, config.difficulty);
    return { flag, options };
  });
}

/** Build a shuffled question list from an explicit set of flag ids (weak-flag practice). */
export function generatePracticeQuestions(flagIds: string[]): GameQuestion[] {
  const allFlags = getAllFlags();
  const flagMap = new Map(allFlags.map((f) => [f.id, f]));
  const practiceFlags = flagIds
    .map((id) => flagMap.get(id))
    .filter((f): f is FlagItem => f !== undefined);

  if (practiceFlags.length === 0) return [];

  const shuffled = shuffleArray(practiceFlags);
  return shuffled.map((flag) => {
    const options = generateOptions(flag, allFlags, 'medium');
    return { flag, options };
  });
}

/**
 * Pick wrong answers so the choice tests real knowledge.
 *   easy:   other regions only, no look-alikes (2 choices, should feel winnable)
 *   medium: look-alike twins first, then same region, then anywhere
 * Each tier is shuffled so the picks still vary game to game.
 */
export function pickDistractors(
  correct: FlagItem,
  pool: FlagItem[],
  count: number,
  difficulty: 'easy' | 'medium',
  twinNames: string[],
): FlagItem[] {
  const others = pool.filter((f) => f.id !== correct.id);
  const twins = others.filter((f) => twinNames.includes(f.name));
  const sameRegion = others.filter((f) => f.region === correct.region && !twinNames.includes(f.name));
  const otherRegion = others.filter((f) => f.region !== correct.region && !twinNames.includes(f.name));

  const tiers = difficulty === 'easy'
    ? [otherRegion, sameRegion, twins] // later tiers only as fallback for tiny pools
    : [twins, sameRegion, otherRegion];

  const picks: FlagItem[] = [];
  for (const tier of tiers) {
    if (picks.length >= count) break;
    picks.push(...shuffleArray(tier).slice(0, count - picks.length));
  }
  return picks;
}

function generateOptions(correctFlag: FlagItem, pool: FlagItem[], mode: GameMode, difficulty?: 'easy' | 'medium' | 'hard'): string[] {
  const effectiveDifficulty = difficulty || (mode === 'easy' ? 'easy' : mode === 'hard' ? 'hard' : 'medium');
  if (effectiveDifficulty === 'hard' || mode === 'flagpuzzle') return [];

  const choiceCount = effectiveDifficulty === 'easy' ? EASY_CHOICE_COUNT : STANDARD_CHOICE_COUNT;
  const twinNames = twinPairs[correctFlag.name] || [];
  const wrong = pickDistractors(correctFlag, pool, choiceCount - 1, effectiveDifficulty, twinNames);

  return shuffleArray([correctFlag.name, ...wrong.map((f) => f.name)]);
}

export function checkAnswer(userAnswer: string, correctName: string): boolean {
  const normalize = (s: string) =>
    s.toLowerCase()
      .trim()
      .replace(/['']/g, "'")
      .replace(/[-–—]/g, ' ')
      .replace(/\s+/g, ' ');

  const stripAccents = (s: string) =>
    s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const normalizedAnswer = normalize(userAnswer);
  const normalizedCorrect = normalize(correctName);

  // Exact match (after normalization). A set's name can carry a note that keeps
  // it apart from a country's, "Georgia (US)": "Georgia" is enough there
  if (normalizedAnswer === normalizedCorrect || normalizedAnswer === withoutNote(normalizedCorrect)) return true;

  // Accent-insensitive match (e.g. "Cote d'Ivoire" matches "Côte d'Ivoire")
  if (stripAccents(normalizedAnswer) === stripAccents(normalizedCorrect)) return true;

  // Check alias/typo map
  const alias = countryAliases[normalizedAnswer];
  if (alias && normalize(alias) === normalizedCorrect) return true;

  // Check against translated name (so non-English typed answers are accepted)
  const translated = translateName(correctName);
  if (translated !== correctName) {
    const normalizedTranslated = normalize(translated);
    if (normalizedAnswer === normalizedTranslated || normalizedAnswer === withoutNote(normalizedTranslated)) return true;
    if (stripAccents(normalizedAnswer) === stripAccents(normalizedTranslated)) return true;
  }

  // Forgive small spelling slips ("Swizerland", "Phillipines"), but never when
  // the answer is exactly another country (Austria is not a typo for Australia)
  const typed = stripAccents(normalizedAnswer);
  if (isOtherCountryName(typed, correctName)) return false;
  const targets = [normalizedCorrect, normalize(translated)].map(stripAccents);
  const slip = closestSlip(typed, targets);
  if (!slip || slip.distance > allowedSlips(slip.name)) return false;
  // Nor when it is a closer slip of another country: "Nigera" is Nigeria, not Niger
  return !isCloserToOtherCountry(typed, correctName, slip);
}

/** "georgia (us)" without its note: "georgia". */
function withoutNote(name: string): string {
  return name.replace(/\s*\([^)]*\)$/, '');
}

/** Every name a typed answer can be: the countries, then the sets beyond them (territories, states). */
function namedFlags(): FlagItem[] {
  return [...getAllFlags(), ...EXTRA_FLAGS];
}

interface Slip { distance: number; name: string }

/** The nearest of `names` to `typed`; on a tie the longer name, where one letter is the smaller slip. */
function closestSlip(typed: string, names: string[]): Slip | null {
  let best: Slip | null = null;
  for (const name of names) {
    const distance = editDistance(typed, name);
    if (!best || distance < best.distance || (distance === best.distance && name.length > best.name.length)) best = { distance, name };
  }
  return best;
}

/** True when `typed` sits nearer another country's name (English or the current language) than the answer's. */
function isCloserToOtherCountry(typed: string, correctName: string, slip: Slip): boolean {
  const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  return namedFlags().some((f) => {
    if (f.name === correctName) return false;
    const other = closestSlip(typed, [plain(f.name), plain(translateName(f.name))]);
    return !!other && (other.distance < slip.distance || (other.distance === slip.distance && other.name.length > slip.name.length));
  });
}

/**
 * A typed place, such as a capital: its English or local name, with the same
 * small slips forgiven as country names, but never another capital's name.
 */
export function checkPlaceAnswer(userAnswer: string, english: string): boolean {
  const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’.]/g, '').replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  const typed = plain(userAnswer);
  if (!typed) return false;
  const targets = [plain(english), plain(placeName(english))];
  if (targets.includes(typed)) return true;
  const isOther = Object.values(countryCapitals).some((c) => c !== english && (plain(c) === typed || plain(placeName(c)) === typed));
  if (isOther) return false;
  return targets.some((target) => editDistance(typed, target) <= allowedSlips(target));
}

/** How many letters can be off: none for short names, one from 5 letters, two from 9. */
function allowedSlips(name: string): number {
  if (name.length >= 9) return 2;
  if (name.length >= 5) return 1;
  return 0;
}

/** True when `typed` is the exact name of a country other than the answer, in English or the current language. */
function isOtherCountryName(typed: string, correctName: string): boolean {
  const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-–]/g, ' ').trim();
  return namedFlags().some((f) => f.name !== correctName
    && (plain(f.name) === typed || plain(translateName(f.name)) === typed));
}

/** Levenshtein distance, the number of single-letter edits between two strings. */
export function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3; // further than any slip we allow
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

export function calculateAccuracy(results: GameResult[]): number {
  if (results.length === 0) return 0;
  const correct = results.filter((r) => r.correct).length;
  return Math.round((correct / results.length) * 100);
}

export function getStreakFromResults(results: GameResult[]): number {
  let maxStreak = 0;
  let currentStreak = 0;

  for (const result of results) {
    if (result.correct) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  }

  return maxStreak;
}


export interface NameChoice {
  /** The English name, which is what answers are checked against. */
  english: string;
  /** The name in the player's language, which is what they see. */
  display: string;
}

/**
 * Type-ahead for country names: names that start with what was typed come
 * first, then names that contain it. Accents and case don't matter.
 */
export function suggestCountries(query: string, choices: NameChoice[], limit = 5): NameChoice[] {
  const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const q = plain(query.trim());
  if (!q) return [];
  // Only names that start with what was typed ("Ru": Russia, Rwanda), then names
  // with a later word that does ("Afri": South Africa). Never a match from the
  // middle of a word: "Ru" must not offer Belarus or Brunei.
  const starts: NameChoice[] = [];
  const wordStarts: NameChoice[] = [];
  for (const c of choices) {
    const names = [plain(c.display), plain(c.english)];
    if (names.some((n) => n.startsWith(q))) starts.push(c);
    else if (names.some((n) => n.includes(` ${q}`) || n.includes(`-${q}`))) wordStarts.push(c);
  }
  return [...starts, ...wordStarts].slice(0, limit);
}
