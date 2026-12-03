import { random, withSeed } from '../utils/random';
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

// Numeric seed from a string like "2026-06-19".
function seedFrom(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return hash;
}

// Small seeded generator (mulberry32) for anything that must repeat per day.
function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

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

function todayDateString(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/** The fact for a given day. Same date, same fact, for everyone. */
export function getFactForDate(dateStr?: string): Fact {
  const random = seededRandom(seedFrom(dateStr || todayDateString()));
  const level = pickLevel(FACT_LEVELS.filter((l) => factsByLevel[l].length > 0), random);
  const pool = factsByLevel[level];
  return pool[Math.floor(random() * pool.length)];
}

export interface DailyFactView {
  id: string;
  flagId?: string;
  level: FactLevel;
  question: string;
  /** Options in the order to show them. The order is fixed for the day. */
  options: string[];
  answerIndex: number;
  fact: string;
}

/** Today's fact, ready to show. The option order depends only on the date. */
export function getDailyFact(dateStr?: string): DailyFactView {
  const date = dateStr || todayDateString();
  const fact = getFactForDate(date);
  const content = getFactContent(fact);
  const order = shuffle([0, 1, 2, 3], seededRandom(seedFrom(`${date}:${fact.id}`)));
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

/** A fact as the Home card shows it, options in a fresh order. */
export function getFactCard(fact: Fact): DailyFactView {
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
  /** Canonical English region of the country, '' when not tied to one. */
  region: string;
  /** Topic tag used for filtering and the card label. */
  category: FactCategory;
  level: FactLevel;
  /** Id of the pool fact behind this card. */
  triviaId: string;
}

const geoFacts: GeoFact[] = FACT_POOL.map((f) => ({
  id: `trivia-${f.id}`,
  flagId: f.flag ?? '',
  region: (f.flag && flagsById.get(f.flag)?.region) || '',
  category: f.category,
  level: f.level,
  triviaId: f.id,
}));

export function getGeoFacts(): GeoFact[] {
  return geoFacts;
}

export function getGeoFactCount(): number {
  return geoFacts.length;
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

/**
 * Draws up to `count` items by level weight, unseen ones first. `asked`
 * remembers what came up since the app started, so a question only repeats
 * once everything at its level has been asked.
 */
function makeDrawer<T extends Drawable>(items: T[]) {
  const byLevel: Record<FactLevel, T[]> = { easy: [], medium: [], hard: [], expert: [] };
  for (const item of items) byLevel[item.level].push(item);
  const asked = new Set<string>();

  // `only` draws from one level (an easy opener), from the same unseen queue
  return (count: number, weights: LevelWeights, only?: FactLevel): T[] => {
    const queues = {} as Record<FactLevel, T[]>;
    for (const level of FACT_LEVELS) {
      const pool = byLevel[level];
      if (pool.length > 0 && pool.every((x) => asked.has(x.id))) pool.forEach((x) => asked.delete(x.id));
      queues[level] = [
        ...shuffle(pool.filter((x) => !asked.has(x.id))),
        ...shuffle(pool.filter((x) => asked.has(x.id))),
      ];
    }
    const drawn: T[] = [];
    while (drawn.length < count) {
      const available = (only ? [only] : FACT_LEVELS).filter((l) => queues[l].length > 0);
      if (available.length === 0) break;
      const item = queues[pickLevel(available, random, weights)].shift();
      if (!item) break;
      asked.add(item.id);
      drawn.push(item);
    }
    return drawn;
  };
}

function makePool(facts: Fact[], recipes: QuestionRecipe[]) {
  const drawFacts = makeDrawer(facts);
  return {
    drawFacts,
    // Used only when a round happens to draw no easy question to open on.
    // Same queue as drawFacts, so it never brings back a fact already asked.
    drawEasyFact: (count: number) => drawFacts(count, QUIZ_WEIGHTS.easy, 'easy'),
    drawRecipes: makeDrawer(recipes),
  };
}
type Pool = ReturnType<typeof makePool>;

/** A topic's questions, and the ones that can be typed (Hard and Mixed). */
function makeDrawers(topic: GeoTopic = 'all') {
  const b = topicBank(topic);
  return { all: makePool(b.facts, b.recipes), typed: makePool(b.typedFacts, b.typedRecipes) };
}
type Drawers = ReturnType<typeof makeDrawers>;

/** Fresh question queues for a topic, nothing asked yet (tests start from a clean slate). */
export function freshGeoDrawers(topic: GeoTopic = 'all'): Drawers {
  return makeDrawers(topic);
}
// Solo rounds share these per topic, so questions don't repeat until a level is used up
const soloDrawers = new Map<GeoTopic, Drawers>();
function soloDrawersFor(topic: GeoTopic): Drawers {
  let d = soloDrawers.get(topic);
  if (!d) { d = makeDrawers(topic); soloDrawers.set(topic, d); }
  return d;
}

/**
 * The same round on every phone for a given seed (GeoFacts challenges): fresh
 * draws, every random choice from the seed. Needs the same app version.
 */
export function generateSeededGeoQuiz(count: number, seed: number, difficulty: GeoDifficulty = 'medium', topic: GeoTopic = 'all'): GeoQuizQuestion[] {
  return withSeed(seed, () => generateGeoQuiz(count, makeDrawers(topic), difficulty, topic));
}

/** Puts an easy question first, so a round opens gently. */
function openEasy(questions: GeoQuizQuestion[]): GeoQuizQuestion[] {
  const opener = questions.findIndex((q) => q.level === 'easy');
  if (opener > 0) [questions[0], questions[opener]] = [questions[opener], questions[0]];
  return questions;
}

/**
 * Draws one round's questions from a pool: about three in five curated facts,
 * the rest data-built (capitals, borders, cities and so on). An Easy round
 * opens on an easy one.
 */
function drawRound(size: number, pool: Pool, difficulty: GeoDifficulty): GeoQuizQuestion[] {
  const { drawFacts, drawEasyFact, drawRecipes } = pool;
  const weights = QUIZ_WEIGHTS[difficulty];
  const facts = drawFacts(Math.round(size * CURATED_RATIO), weights);
  const recipes = drawRecipes(size - facts.length, weights);
  // Top up with curated facts if the data-built ones run short.
  const extra = drawFacts(size - facts.length - recipes.length, weights);

  const questions = shuffle([...facts, ...extra].map(factQuestion).concat(recipes.map(recipeQuestion)));
  if (difficulty !== 'easy') return questions;
  openEasy(questions);
  if (questions.length > 0 && questions[0].level !== 'easy') {
    const easy = drawEasyFact(1)[0];
    if (easy && !questions.some((q) => q.id === `${TRIVIA_PREFIX}${easy.id}`)) questions[0] = factQuestion(easy);
  }
  return questions;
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

/**
 * A fresh set of quiz questions for one round, drawn by Difficulty
 * (`QUIZ_WEIGHTS`). An Easy round opens on an easy question.
 *
 * Easy cuts every question to two options. Hard draws only questions with one
 * clear answer to type (a country or a capital). Mixed types about half.
 * Picked questions about countries are randomly split: some show the
 * countries as flags (you must know the fact and the flag), the rest as names.
 */
export function generateGeoQuiz(count = 10, pools?: Drawers, difficulty: GeoDifficulty = 'medium', topic: GeoTopic = 'all'): GeoQuizQuestion[] {
  const drawers = pools ?? soloDrawersFor(topic);
  const size = Math.min(count, getGeoQuizBankSize(difficulty, topic));
  let typed: GeoQuizQuestion[] = [];
  let picked: GeoQuizQuestion[] = [];
  if (difficulty === 'hard') {
    typed = drawRound(size, drawers.typed, difficulty);
  } else if (difficulty === 'mixed') {
    typed = drawRound(Math.ceil(size / 2), drawers.typed, difficulty);
    const ids = new Set(typed.map((q) => q.id));
    picked = drawRound(size, drawers.all, difficulty).filter((q) => !ids.has(q.id)).slice(0, size - typed.length);
  } else {
    picked = drawRound(size, drawers.all, difficulty);
  }

  const asTyped = typed.map((q) => ({ ...q, optionFlags: undefined }));
  const asPicked = picked.map((q): GeoQuizQuestion => {
    const plain = { ...q, typed: undefined };
    // Roll per question: flag-answer (hide any prompt flag) or name-answer.
    const rolled = !plain.optionFlags ? plain
      : random() < FLAG_ANSWER_RATIO ? { ...plain, flagId: undefined } : { ...plain, optionFlags: undefined };
    return difficulty === 'easy' ? twoOptions(rolled) : rolled;
  });
  return difficulty === 'mixed' ? shuffle([...asTyped, ...asPicked]) : [...asTyped, ...asPicked];
}
