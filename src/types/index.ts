export type GameMode = 'easy' | 'medium' | 'hard' | 'flagpuzzle' | 'timeattack' | 'neighbors' | 'impostor' | 'capitalconnection' | 'daily' | 'practice' | 'geofacts' | 'list' | 'whereami';

export type RegionId = 'africa' | 'asia' | 'europe' | 'americas' | 'oceania';

/** The five regions, in the order they are shown. */
export const REGION_IDS: RegionId[] = ['africa', 'asia', 'europe', 'americas', 'oceania'];

export type DisplayMode = 'flag' | 'map';

/** Regions and themes are country lists; a set is flags beyond the 195 countries (territories, states). */
export type CategoryType = 'region' | 'theme' | 'set';

export type CategoryId =
  | 'all'
  | 'africa'
  | 'asia'
  | 'europe'
  | 'americas'
  | 'oceania'
  | 'easy_flags'
  | 'tricky_twins'
  | 'island_nations'
  | 'top_travel'
  | 'short_names'
  | 'territories'
  | 'us_states'
  | 'canada'
  | 'uk_nations'
  | 'australia'
  | 'germany'
  | 'switzerland'
  | 'cities';

/** Names come from the categories.* translations; counts are worked out from the flags. */
export interface CategoryInfo {
  id: CategoryId;
  type: CategoryType;
}

export interface FlagItem {
  id: string;
  name: string;
  region: string;
  tags: CategoryId[];
}

export interface GameConfig {
  mode: GameMode;
  category: CategoryId;
  questionCount: number;
  timeLimit?: number; // seconds, for Flash Flag
  displayMode?: DisplayMode; // flag (default) or map
  autocomplete?: boolean; // enable autocomplete suggestions in hard mode
  guessLimit?: number; // max wrong guesses before game over (omitted or 0 = unlimited)
  difficulty?: 'easy' | 'medium' | 'hard'; // difficulty for modes that support it (timeattack, capitalconnection, whereami)
  dailyFlagIds?: string[]; // pre-selected flag IDs for daily flagpuzzle/capitalconnection variants
  dailyDate?: string; // the day this Daily belongs to (YYYY-MM-DD), kept if the round runs past midnight
  hostChallenge?: boolean; // started from Challenge a friend: Results leads with Send challenge
  seed?: number; // Flag Impostor: makes the fake flags, so a friend can play the same round. Name them all: the list's code
  listKind?: import('../utils/listGame').ListKind | 'all'; // Name them all: which kind of list to deal
}

export interface GameQuestion {
  flag: FlagItem;
  options: string[];
  /** Flag Impostor: the fake that was the answer. `flag` is then one of the real flags on screen. */
  fake?: import('../utils/fakeFlags').FakeFlag;
}

export interface GameResult {
  question: GameQuestion;
  userAnswer: string;
  correct: boolean;
  timeTaken: number;
  /** Where am I?: what the answer scored, out of 100. */
  points?: number;
  /** Where am I? on Hard: the city asked for (English name), in the country `question.flag`. */
  place?: string;
  /** Where am I? on Hard: how far the pin landed from it. */
  km?: number;
}

export interface UserStats {
  totalGamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
  bestTimeAttackScore: number;
}

export const CATEGORIES: CategoryInfo[] = [
  // Region-based
  { id: 'africa', type: 'region' },
  { id: 'asia', type: 'region' },
  { id: 'europe', type: 'region' },
  { id: 'americas', type: 'region' },
  { id: 'oceania', type: 'region' },

  // Theme-based
  { id: 'easy_flags', type: 'theme' },
  { id: 'tricky_twins', type: 'theme' },
  { id: 'island_nations', type: 'theme' },
  { id: 'top_travel', type: 'theme' },
  { id: 'short_names', type: 'theme' },

  // Flags beyond the 195 countries (src/data/extraFlags.ts). Solo Classic Quiz and
  // Flag Puzzle only: no maps, capitals or neighbours, and no challenge links yet
  { id: 'territories', type: 'set' },
  { id: 'us_states', type: 'set' },
  { id: 'canada', type: 'set' },
  { id: 'uk_nations', type: 'set' },
  { id: 'australia', type: 'set' },
  { id: 'germany', type: 'set' },
  { id: 'switzerland', type: 'set' },
  { id: 'cities', type: 'set' },
];

/** True for a set of flags beyond the 195 countries. */
export function isFlagSet(id: string): boolean {
  return CATEGORIES.some((c) => c.id === id && c.type === 'set');
}


/**
 * How a GeoFacts round is answered: Easy picks from two, Medium from four,
 * Hard types every answer, Mixed types about half of them.
 */
export type GeoDifficulty = 'easy' | 'medium' | 'hard' | 'mixed';
export const GEO_DIFFICULTIES: readonly GeoDifficulty[] = ['easy', 'medium', 'hard', 'mixed'];
