// Shapes for the curated fact pool. See ./index.ts for how the pool is built.

export type FactLevel = 'easy' | 'medium' | 'hard' | 'expert';

export type FactCategory = 'flags' | 'records' | 'nature' | 'geography' | 'history' | 'culture';

/** The words of one fact in one language. */
export interface FactText {
  /** The question. Short enough to read at a glance. */
  q: string;
  /**
   * Four written options, correct one first. Left out when the options are
   * countries (`c` on the seed), whose names come from countryNames.ts.
   */
  a?: string[];
  /** The takeaway shown after answering, and the text of the Browse card. */
  fact: string;
}

/** One fact as authored in English. The category comes from the file it is in. */
export interface FactSeed extends FactText {
  id: string;
  level: FactLevel;
  /** Country code of the flag shown beside the fact. */
  flag?: string;
  /** Four country codes, correct one first. Use this or `a`, never both. */
  c?: string[];
}

export interface Fact extends FactSeed {
  category: FactCategory;
}
