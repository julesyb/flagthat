import type { Fact, FactCategory, FactLevel, FactSeed } from './types';
import { flagFacts } from './flags';
import { recordFacts } from './records';
import { natureFacts } from './nature';
import { geographyFacts } from './geography';
import { historyFacts } from './history';
import { cultureFacts } from './culture';
import { extraFacts } from './extra';
import { funFacts } from './fun';
import { isDisputed, mentionsDisputedPlace } from '../disputed';

// ─── The fact pool ───────────────────────────────────────────
// Every curated fact in the app, written in English, one file per category.
// To add a fact, add an entry to the right file and its translation to each
// file in ../factText. Rules for an entry:
//   - The question is short and has exactly one right answer.
//   - The correct option is first. The app shuffles the order on screen.
//   - Country options go in `c` as country codes, so their names are never
//     typed by hand. Anything else goes in `a`.
//   - `level` is how many players will know it: easy (most), medium (about
//     half), hard (few), expert (almost none).

export type { Fact, FactCategory, FactLevel, FactSeed, FactText } from './types';

export const FACT_CATEGORIES: FactCategory[] = ['flags', 'records', 'nature', 'geography', 'history', 'culture'];

export const FACT_LEVELS: FactLevel[] = ['easy', 'medium', 'hard', 'expert'];

const tag = (category: FactCategory, seeds: FactSeed[]): Fact[] => seeds.map((s) => ({ ...s, category }));

/** A fact about a disputed place: one is its flag or an option, or its text names one. These are never shown. */
export function isDisputedFact(f: FactSeed): boolean {
  return (!!f.flag && isDisputed(f.flag)) || (f.c ?? []).some(isDisputed) || mentionsDisputedPlace(f.q, f.fact, ...(f.a ?? []));
}

/** Every fact as authored, including those left out; translations cover all of them. */
export const AUTHORED_FACTS: Fact[] = [
  ...tag('flags', flagFacts),
  ...tag('records', recordFacts),
  ...tag('nature', natureFacts),
  ...tag('geography', geographyFacts),
  ...tag('history', historyFacts),
  ...tag('culture', cultureFacts),
  ...FACT_CATEGORIES.flatMap((category) => tag(category, extraFacts[category])),
  ...FACT_CATEGORIES.flatMap((category) => tag(category, funFacts[category])),
];

/** Every curated fact the app shows: none about a disputed place (see ../disputed.ts). */
export const FACT_POOL: Fact[] = AUTHORED_FACTS.filter((f) => !isDisputedFact(f));
