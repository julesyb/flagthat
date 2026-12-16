import { random, withSeed, freshFirst } from '../utils/random';
import { getAskedSync, recordAsked } from '../utils/storage';
import { GEO_KEY_LENGTH } from '../utils/config';
import { getAllFlags } from './index';
import { countryNamesByLocale } from './countryNames';
import { GENERATED_QUESTIONS, type QuestionRecipe } from './generatedQuestions';
import { FACT_POOL, FACT_CATEGORIES, FACT_LEVELS } from './factPool';
import type { Fact, FactCategory, FactLevel } from './factPool';
import { FACT_TEXT } from './factText';
import { getLocale, type LocaleCode } from '../utils/i18n';
import type { FlagItem, GeoDifficulty } from '../types';

// ─── Fact library ────────────────────────────────────────────
// Everything the app does with the curated fact pool (./factPool, translated
// in ./factText):
//
//   1. Fact of the Day - one fact per day, chosen from the date so every
//      player sees the same one (mirrors the daily challenge).
//   2. GeoFacts browse - the whole pool as a feed, filtered by category.
//   3. GeoFacts quiz - rounds drawn by Difficulty (Easy mostly easy, Medium
//      one easy a round then mostly hard, Hard mostly hard and expert), mixing curated
//      facts with data-built questions (./generatedQuestions).
//
// Facts are authored with the correct option first. Every surface here
// shuffles the options before showing them.

export { FACT_POOL, FACT_CATEGORIES, FACT_LEVELS };
export type { Fact, FactCategory, FactLevel };

const factsById = new Map<string, Fact>(FACT_POOL.map((f) => [f.id, f]));
const flagsById = new Map<string, FlagItem>(getAllFlags().map((f) => [f.id, f]));

// ─── Localized content ───────────────────────────────────────

export interface FactContent {
  question: string;
  /** Four options, correct one first. Shuffle before showing. */
  options: string[];
  /** The takeaway shown once the player has answered. */
  fact: string;
}

function countryNameIn(id: string, locale: LocaleCode): string {
  const english = flagsById.get(id)?.name ?? id;
  if (locale === 'en') return english;
  return countryNamesByLocale[locale]?.[id] ?? english;
}

/** A fact's words in a locale, falling back to English. */
export function getFactContent(fact: Fact, locale?: LocaleCode): FactContent {
  const loc = locale || getLocale();
  const translated = loc === 'en' ? undefined : FACT_TEXT[loc]?.[fact.id];
  const text = translated ?? fact;
  const textLocale: LocaleCode = translated ? loc : 'en';
  const options = fact.c
    ? fact.c.map((id) => countryNameIn(id, textLocale))
    : text.a ?? fact.a ?? [];
  return { question: text.q, options, fact: text.fact };
}

/**
 * The flag to show beside a question, or undefined when it would give the
 * answer away: flag-design questions, and questions whose answer is that
 * country. Browse always shows the flag, since nothing is being asked there.
 */
function promptFlag(fact: Fact): string | undefined {
  if (!fact.flag || fact.category === 'flags') return undefined;
  if (fact.c && fact.c[0] === fact.flag) return undefined;
  return fact.flag;
}

// ─── Fact of the Day ─────────────────────────────────────────

type LevelWeights = Record<FactLevel, number>;

// Share of questions served at each level. Home's fact is for everyone.
const LEVEL_WEIGHTS: LevelWeights = { easy: 0.3, medium: 0.4, hard: 0.2, expert: 0.1 };

/**
 * Quiz rounds by Difficulty: Easy is mostly easy facts, Medium about one easy
 * question a round and the rest mostly hard, Hard mostly hard and expert. Difficulty sets what is asked, not
 * just how many options there are.
 */
const QUIZ_WEIGHTS: Record<GeoDifficulty, LevelWeights> = {
  easy: { easy: 0.6, medium: 0.3, hard: 0.1, expert: 0 },
  // About one easy question a round, the rest mostly hard
  medium: { easy: 0.1, medium: 0.3, hard: 0.4, expert: 0.2 },
  mixed: { easy: 0.1, medium: 0.3, hard: 0.4, expert: 0.2 },
  hard: { easy: 0, medium: 0.15, hard: 0.45, expert: 0.4 },
};

const factsByLevel: Record<FactLevel, Fact[]> = { easy: [], medium: [], hard: [], expert: [] };
for (const f of FACT_POOL) factsByLevel[f.level].push(f);

function shuffle<T>(array: T[], rand: () => number = random): T[] {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A level drawn by weight from the levels that still have something to give. */
function pickLevel(available: FactLevel[], random: () => number, weights: LevelWeights = LEVEL_WEIGHTS): FactLevel {
  // A level with no weight only comes up once nothing else is left
  const live = available.filter((l) => weights[l] > 0);
  if (live.length === 0) return available[0];
  const total = live.reduce((sum, l) => sum + weights[l], 0);
  let roll = random() * total;
  for (const level of live) {
    roll -= weights[level];
    if (roll < 0) return level;
  }
  return live[live.length - 1];
}

export interface FactCardView {
  id: string;
  flagId?: string;
  level: FactLevel;
  question: string;
  /** Options in the order to show them. */
  options: string[];
  answerIndex: number;
  fact: string;
}

/** A fact as the Home card shows it, options in a fresh order. */
export function getFactCard(fact: Fact): FactCardView {
  const content = getFactContent(fact);
  const order = shuffle([0, 1, 2, 3]);
  return {
    id: fact.id,
    flagId: promptFlag(fact),
    level: fact.level,
    question: content.question,
    options: order.map((i) => content.options[i]),
    answerIndex: order.indexOf(0),
    fact: content.fact,
  };
}

/**
 * The next fact for Home: one not shown yet, a mix of levels, the odd hard
 * one, until every fact has been shown; then they all come round again.
 */
export function pickFreshFact(seen: ReadonlySet<string>): Fact {
  const unseen = (level: FactLevel) => factsByLevel[level].filter((f) => !seen.has(f.id));
  const fresh = FACT_LEVELS.filter((l) => unseen(l).length > 0);
  const levels = fresh.length > 0 ? fresh : FACT_LEVELS.filter((l) => factsByLevel[l].length > 0);
  const level = pickLevel(levels, random);
  const pool = fresh.length > 0 ? unseen(level) : factsByLevel[level];
  return pool[Math.floor(random() * pool.length)];
}

// ─── GeoFacts browse ─────────────────────────────────────────

export interface GeoFact {
  id: string;
  /** Country code for the flag shown beside the fact (empty = no flag). */
  flagId: string;
  /** Topic tag used for filtering and the card label. */
  category: FactCategory;
  /** Id of the pool fact behind this card. */
  triviaId: string;
}

const geoFacts: GeoFact[] = FACT_POOL.map((f) => ({
  id: `trivia-${f.id}`,
  flagId: f.flag ?? '',
  category: f.category,
  triviaId: f.id,
}));

export function getGeoFacts(): GeoFact[] {
  return geoFacts;
}

/** The takeaway sentence for a fact card in the current locale. */
export function renderGeoFact(fact: GeoFact): string {
  const source = factsById.get(fact.triviaId);
  return source ? getFactContent(source).fact : '';
}

// ─── GeoFacts quiz ───────────────────────────────────────────

/** A typed answer: a country (checked like a typed flag answer) or a place such as a capital. */
export interface TypedAnswer {
  kind: 'country' | 'place';
  /** The English name; the player may type it in English or their language. */
  answer: string;
}

export interface GeoQuizQuestion {
  id: string;
  flagId?: string;
  /** What the question is about; drawn as an icon when there's no flag to show. */
  category: FactCategory;
  /** How many players will know it. */
  level: FactLevel;
  prompt: string;
  options: string[];
  /**
   * When set, the four options are countries and should be answered by their
   * flag rather than their name. Parallel to `options` (so `optionFlags[i]` is
   * the flag for the country named in `options[i]`). The player must know both
   * the fact and the flag. Absent for plain name-answer questions.
   */
  optionFlags?: string[];
  /**
   * Country codes parallel to `options` when the options are countries, so
   * each name can carry its flag (the player learns the fact and the flag).
   */
  optionCountries?: string[];
  /** The country the fact is about, shown with the takeaway once answered. */
  laterFlagId?: string;
  /** Index of the correct option within `options`. */
  answerIndex: number;
  /** Set when this question is typed rather than picked. The options stay, to show the answer. */
  typed?: TypedAnswer;
}

// A curated fact can be typed when its answer is a country and the question
// names it alone. "Which of these..." and "...does not..." need their options.
const NEEDS_OPTIONS = /\b(these|following|not)\b/i;
function factTyped(fact: Fact): TypedAnswer | undefined {
  const name = fact.c && !NEEDS_OPTIONS.test(fact.q) ? flagsById.get(fact.c[0])?.name : undefined;
  return name ? { kind: 'country', answer: name } : undefined;
}

const TRIVIA_PREFIX = 'q-tr-';

/**
 * The takeaway behind a quiz question, or null when it has none (most
 * data-built questions). Shown once the player answers.
 */
export function getQuizTakeaway(questionId: string): string | null {
  if (!questionId.startsWith(TRIVIA_PREFIX)) return builtFacts.get(questionId) ?? null;
  const fact = factsById.get(questionId.slice(TRIVIA_PREFIX.length));
  return fact ? getFactContent(fact).fact : null;
}

/** A curated fact as a quiz question, options shuffled. */
function factQuestion(fact: Fact): GeoQuizQuestion {
  const content = getFactContent(fact);
  const order = shuffle([0, 1, 2, 3]);
  // Country options can be shown as flags. Not for flag-design questions,
  // where seeing the flags would answer the question.
  const flagAnswerable = fact.c !== undefined && fact.category !== 'flags';
  return {
    id: `${TRIVIA_PREFIX}${fact.id}`,
    flagId: promptFlag(fact),
    category: fact.category,
    level: fact.level,
    prompt: content.question,
    options: order.map((i) => content.options[i]),
    optionFlags: flagAnswerable && fact.c ? order.map((i) => fact.c![i]) : undefined,
    optionCountries: fact.c ? order.map((i) => fact.c![i]) : undefined,
    laterFlagId: fact.flag ?? fact.c?.[0],
    answerIndex: order.indexOf(0),
    typed: factTyped(fact),
  };
}

/** A data-built question, options shuffled. */
function recipeQuestion(recipe: QuestionRecipe): GeoQuizQuestion {
  const built = recipe.build();
  const order = shuffle([0, 1, 2, 3]);
  if (built.fact) builtFacts.set(recipe.id, built.fact);
  const country = recipe.typed === 'country' && built.countries ? flagsById.get(built.countries[0])?.name : undefined;
  const typed: TypedAnswer | undefined = country ? { kind: 'country', answer: country }
    : recipe.typed === 'place' && built.typedAnswer ? { kind: 'place', answer: built.typedAnswer } : undefined;
  return {
    id: recipe.id,
    flagId: built.flagId,
    category: 'geography',
    level: recipe.level,
    prompt: built.prompt,
    options: order.map((i) => built.options[i]),
    optionFlags: built.countries ? order.map((i) => built.countries![i]) : undefined,
    optionCountries: built.countries ? order.map((i) => built.countries![i]) : undefined,
    laterFlagId: built.flagId ?? built.countries?.[0],
    answerIndex: order.indexOf(0),
    typed,
  };
}

// Takeaways of data-built questions, kept from the moment they were built.
const builtFacts = new Map<string, string>();

/** A GeoFacts round's topic: one fact category, or all of them. */
export type GeoTopic = FactCategory | 'all';

/**
 * The questions a topic can ask, and the ones of those that can be typed.
 * Data-built questions (capitals, borders, cities) are geography.
 */
function topicBank(topic: GeoTopic) {
  const facts = topic === 'all' ? FACT_POOL : FACT_POOL.filter((f) => f.category === topic);
  const recipes = topic === 'all' || topic === 'geography' ? GENERATED_QUESTIONS : [];
  return { facts, recipes, typedFacts: facts.filter((f) => factTyped(f)), typedRecipes: recipes.filter((r) => r.typed) };
}

/** Every question the quiz can ask at a difficulty and topic: Hard only has the ones that can be typed. */
export function getGeoQuizBankSize(difficulty: GeoDifficulty = 'medium', topic: GeoTopic = 'all'): number {
  const b = topicBank(topic);
  if (difficulty === 'hard') return b.typedFacts.length + b.typedRecipes.length;
  return b.facts.length + b.recipes.length;
}

// Share of a round given to curated facts. The rest is data-built questions.
const CURATED_RATIO = 0.6;

// Share of flag-answerable questions shown as flags rather than names. A mix
// keeps some questions purely about the fact while others also test the flag.
const FLAG_ANSWER_RATIO = 0.35;

interface Drawable {
  id: string;
  level: FactLevel;
}

/** What a set of drawers has asked, oldest first, and how to add to it. */
interface AskHistory {
  asked(): readonly string[];
  record(ids: string[]): void;
}

/** A history that lives only as long as its drawers (challenge rounds and tests start clean). */
function localHistory(): AskHistory {
  let list: string[] = [];
  return {
    asked: () => list,
    record: (ids) => { const fresh = new Set(ids); list = [...list.filter((id) => !fresh.has(id)), ...ids]; },
  };
}

/** The phone's own history: solo rounds never repeat a question until the rest have come up, across launches. */
const savedHistory: AskHistory = {
  asked: () => getAskedSync('geofacts'),
  record: (ids) => recordAsked('geofacts', ids),
};

/**
 * Draws up to `count` items by level weight, never asked first, then the ones
 * asked longest ago (`freshFirst`), so a question only repeats once
 * everything else the difficulty can ask has been asked.
 */
function makeDrawer<T extends Drawable>(items: T[], history: AskHistory) {
  const byLevel: Record<FactLevel, T[]> = { easy: [], medium: [], hard: [], expert: [] };
  for (const item of items) byLevel[item.level].push(item);

  // `only` draws from one level (an easy opener), from the same queue
  return (count: number, weights: LevelWeights, only?: FactLevel): T[] => {
    const asked = history.asked();
    const askedSet = new Set(asked);
    const queues = {} as Record<FactLevel, T[]>;
    // How many at the front of each queue were never asked
    const unseen = {} as Record<FactLevel, number>;
    for (const level of FACT_LEVELS) {
      queues[level] = freshFirst(byLevel[level], (x) => x.id, asked, random);
      unseen[level] = byLevel[level].filter((x) => !askedSet.has(x.id)).length;
    }
    const drawn: T[] = [];
    while (drawn.length < count) {
      const available = (only ? [only] : FACT_LEVELS).filter((l) => queues[l].length > 0);
      if (available.length === 0) break;
      // A level with questions never asked goes first: nothing repeats while another level still has new ones
      const fresh = available.filter((l) => unseen[l] > 0);
      const level = pickLevel(fresh.length > 0 ? fresh : available, random, weights);
      const item = queues[level].shift();
      if (!item) break;
      if (unseen[level] > 0) unseen[level]--;
      drawn.push(item);
    }
    history.record(drawn.map((x) => x.id));
    return drawn;
  };
}

function makePool(facts: Fact[], recipes: QuestionRecipe[], history: AskHistory) {
  const drawFacts = makeDrawer(facts, history);
  return {
    drawFacts,
    // Used only when a round happens to draw no easy question to open on.
    // Same queue as drawFacts, so it never brings back a fact already asked.
    drawEasyFact: (count: number) => drawFacts(count, QUIZ_WEIGHTS.easy, 'easy'),
    drawRecipes: makeDrawer(recipes, history),
  };
}
type Pool = ReturnType<typeof makePool>;

/** A topic's questions, and the ones that can be typed (Hard and Mixed), sharing one history. */
function makeDrawers(topic: GeoTopic = 'all', history: AskHistory = localHistory()) {
  const b = topicBank(topic);
  return { all: makePool(b.facts, b.recipes, history), typed: makePool(b.typedFacts, b.typedRecipes, history) };
}
type Drawers = ReturnType<typeof makeDrawers>;

/** Fresh question queues for a topic, nothing asked yet (tests start from a clean slate). */
export function freshGeoDrawers(topic: GeoTopic = 'all'): Drawers {
  return makeDrawers(topic);
}
// Solo rounds draw from the phone's saved history, shared by every topic and difficulty
const soloDrawers = new Map<GeoTopic, Drawers>();
function soloDrawersFor(topic: GeoTopic): Drawers {
  let d = soloDrawers.get(topic);
  if (!d) { d = makeDrawers(topic, savedHistory); soloDrawers.set(topic, d); }
  return d;
}

/** One question of a round: its id, and whether it is typed. Enough to build it again on any phone. */
export interface GeoPick {
  id: string;
  typed: boolean;
}

/** A dealt round: what it asks, the seed every phone builds it with, and the questions as this phone shows them. */
export interface GeoRound {
  picks: GeoPick[];
  seed: number;
  questions: GeoQuizQuestion[];
}

/** Counts a round dealt elsewhere (a friend's challenge) as asked, so solo rounds don't bring it straight back. */
export function markGeoQuizAsked(questions: readonly GeoQuizQuestion[]): void {
  savedHistory.record(questions.map((q) => (q.id.startsWith(TRIVIA_PREFIX) ? q.id.slice(TRIVIA_PREFIX.length) : q.id)));
}

/** Puts an easy question first, so a round opens gently. */
function openEasy<T extends { level: FactLevel }>(items: T[]): T[] {
  const opener = items.findIndex((q) => q.level === 'easy');
  if (opener > 0) [items[0], items[opener]] = [items[opener], items[0]];
  return items;
}

const asDrawn = (f: Fact): Drawable => ({ id: `${TRIVIA_PREFIX}${f.id}`, level: f.level });

/**
 * Draws one round's questions from a pool: about three in five curated facts,
 * the rest data-built (capitals, borders, cities and so on). An Easy round
 * opens on an easy fact, drawn first so nothing drawn goes unshown.
 */
function drawRound(size: number, pool: Pool, difficulty: GeoDifficulty): Drawable[] {
  const { drawFacts, drawEasyFact, drawRecipes } = pool;
  const weights = QUIZ_WEIGHTS[difficulty];
  const opener = difficulty === 'easy' && size > 0 ? drawEasyFact(1).map(asDrawn) : [];
  const rest = size - opener.length;
  const facts = drawFacts(Math.max(0, Math.round(size * CURATED_RATIO) - opener.length), weights);
  const recipes = drawRecipes(rest - facts.length, weights);
  // Top up with curated facts if the data-built ones run short.
  const extra = drawFacts(rest - facts.length - recipes.length, weights);

  const body = shuffle([...facts, ...extra].map(asDrawn).concat(recipes.map((r) => ({ id: r.id, level: r.level }))));
  // No easy fact to open on (a topic with none): an easy data-built one, if any
  if (difficulty === 'easy' && opener.length === 0) openEasy(body);
  return [...opener, ...body];
}

/** What a round asks, in order, by Difficulty: Hard all typed, Mixed about half. */
function pickGeoRound(count: number, drawers: Drawers, difficulty: GeoDifficulty, topic: GeoTopic): GeoPick[] {
  const size = Math.min(count, getGeoQuizBankSize(difficulty, topic));
  const as = (typed: boolean) => (d: Drawable): GeoPick => ({ id: d.id, typed });
  if (difficulty === 'hard') return drawRound(size, drawers.typed, difficulty).map(as(true));
  if (difficulty === 'mixed') {
    const typed = drawRound(Math.ceil(size / 2), drawers.typed, difficulty).map(as(true));
    // Both pools share one history, so the rest never repeats a typed one; draw only what is needed
    const ids = new Set(typed.map((p) => p.id));
    const picked = drawRound(size - typed.length, drawers.all, difficulty).filter((d) => !ids.has(d.id)).map(as(false));
    return shuffle([...typed, ...picked]);
  }
  return drawRound(size, drawers.all, difficulty).map(as(false));
}

/** The right answer and one other, in random order (Easy). */
function twoOptions(q: GeoQuizQuestion): GeoQuizQuestion {
  const wrong = q.options.map((_, i) => i).filter((i) => i !== q.answerIndex);
  const other = wrong[Math.floor(random() * wrong.length)];
  const keep = random() < 0.5 ? [q.answerIndex, other] : [other, q.answerIndex];
  const take = <T>(arr: T[] | undefined) => arr && keep.map((i) => arr[i]);
  return {
    ...q,
    options: keep.map((i) => q.options[i]),
    optionFlags: take(q.optionFlags),
    optionCountries: take(q.optionCountries),
    answerIndex: keep.indexOf(q.answerIndex),
  };
}

const recipesById = new Map<string, QuestionRecipe>(GENERATED_QUESTIONS.map((r) => [r.id, r]));

/** Each question's own seed, so it comes out the same on every phone, wherever it sits in the round. */
function questionSeed(seed: number, index: number): number {
  return (seed + Math.imul(index + 1, 0x9e3779b1)) >>> 0;
}

/**
 * One question as every phone shows it, from its id, the round's seed and its
 * place: option order, flags or names, and two options on Easy. Null when this
 * build doesn't have the question (sent from another version of the app).
 * Picked questions about countries are randomly split: some show the
 * countries as flags (you must know the fact and the flag), the rest as names.
 */
export function buildGeoQuestion(pick: GeoPick, seed: number, index: number, difficulty: GeoDifficulty = 'medium'): GeoQuizQuestion | null {
  return withSeed(questionSeed(seed, index), () => {
    let q: GeoQuizQuestion | null = null;
    if (pick.id.startsWith(TRIVIA_PREFIX)) {
      const fact = factsById.get(pick.id.slice(TRIVIA_PREFIX.length));
      if (fact) q = factQuestion(fact);
    } else {
      const recipe = recipesById.get(pick.id);
      if (recipe) q = recipeQuestion(recipe);
    }
    if (!q) return null;
    if (pick.typed && q.typed) return { ...q, optionFlags: undefined };
    const plain = { ...q, typed: undefined };
    // Roll per question: flag-answer (hide any prompt flag) or name-answer.
    const rolled = !plain.optionFlags ? plain
      : random() < FLAG_ANSWER_RATIO ? { ...plain, flagId: undefined } : { ...plain, optionFlags: undefined };
    return difficulty === 'easy' ? twoOptions(rolled) : rolled;
  });
}

/** A whole round from its picks and seed, or null if this build is missing any of them. */
export function buildGeoRound(picks: readonly GeoPick[], seed: number, difficulty: GeoDifficulty = 'medium'): GeoQuizQuestion[] | null {
  const out: GeoQuizQuestion[] = [];
  for (let i = 0; i < picks.length; i++) {
    const q = buildGeoQuestion(picks[i], seed, i, difficulty);
    if (!q) return null;
    out.push(q);
  }
  return out;
}

/**
 * A fresh round, drawn by Difficulty (`QUIZ_WEIGHTS`) from the phone's own
 * history (or `pools`). An Easy round opens on an easy question.
 *
 * Easy cuts every question to two options. Hard draws only questions with one
 * clear answer to type (a country or a capital). Mixed types about half.
 */
export function dealGeoRound(count = 10, difficulty: GeoDifficulty = 'medium', topic: GeoTopic = 'all', pools?: Drawers): GeoRound {
  const picks = pickGeoRound(count, pools ?? soloDrawersFor(topic), difficulty, topic);
  const seed = Math.floor(random() * 2 ** 31);
  return { picks, seed, questions: buildGeoRound(picks, seed, difficulty) ?? [] };
}

/** A fresh set of quiz questions for one round (see `dealGeoRound`). */
export function generateGeoQuiz(count = 10, pools?: Drawers, difficulty: GeoDifficulty = 'medium', topic: GeoTopic = 'all'): GeoQuizQuestion[] {
  return dealGeoRound(count, difficulty, topic, pools).questions;
}

/**
 * The round an older challenge link or live room holds as a seed alone: the
 * same on every phone only when they run the same build. Newer links carry
 * the questions themselves (`geoKeyOf`).
 */
export function generateSeededGeoQuiz(count: number, seed: number, difficulty: GeoDifficulty = 'medium', topic: GeoTopic = 'all'): GeoQuizQuestion[] {
  const picks = withSeed(seed, () => pickGeoRound(count, makeDrawers(topic), difficulty, topic));
  return buildGeoRound(picks, seed, difficulty) ?? [];
}

/** A short, stable key for a question id, for challenge links (FNV-1a, base 36). */
export function geoKeyOf(id: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return (h % 36 ** GEO_KEY_LENGTH).toString(36).padStart(GEO_KEY_LENGTH, '0');
}

/** Every question id this build can ask. */
export function allGeoQuestionIds(): string[] {
  return [...FACT_POOL.map((f) => `${TRIVIA_PREFIX}${f.id}`), ...GENERATED_QUESTIONS.map((r) => r.id)];
}

let idsByKey: Map<string, string> | null = null;

/**
 * A challenge's questions from their keys: Hard all typed, Mixed as `typed`
 * says. Null if this build doesn't know one of them (sent from a newer app).
 */
export function geoPicksFromKeys(keys: readonly string[], difficulty: GeoDifficulty = 'medium', typed?: readonly boolean[]): GeoPick[] | null {
  if (!idsByKey) idsByKey = new Map(allGeoQuestionIds().map((id) => [geoKeyOf(id), id]));
  const picks: GeoPick[] = [];
  for (let i = 0; i < keys.length; i++) {
    const id = idsByKey.get(keys[i]);
    if (!id) return null;
    picks.push({ id, typed: difficulty === 'hard' || (difficulty === 'mixed' && !!typed?.[i]) });
  }
  return picks;
}
