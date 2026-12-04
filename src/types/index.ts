export type GameMode = 'easy' | 'medium' | 'hard' | 'flagpuzzle' | 'timeattack' | 'neighbors' | 'impostor' | 'capitalconnection' | 'daily' | 'practice' | 'baseline' | 'geofacts' | 'list';

export type BaselineRegionId = 'africa' | 'asia' | 'europe' | 'americas' | 'oceania';

/** Canonical list of baseline regions — single source of truth. */
export const BASELINE_REGIONS: BaselineRegionId[] = ['africa', 'asia', 'europe', 'americas', 'oceania'];

export type DisplayMode = 'flag' | 'map';

export type CategoryType = 'region' | 'theme';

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
  | 'short_names';

export interface CategoryInfo {
  id: CategoryId;
  label: string;
  description: string;
  type: CategoryType;
  icon: string;
}

export interface FlagItem {
  id: string;
  name: string;
  emoji: string;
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
  difficulty?: 'easy' | 'medium' | 'hard'; // difficulty for modes that support it (timeattack, capitalconnection)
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
}

export interface UserStats {
  totalGamesPlayed: number;
  totalCorrect: number;
  totalAnswered: number;
  bestStreak: number;
  bestTimeAttackScore: number;
  totalCorrectTimeMs: number;  // cumulative time on correct answers (ms)
  totalCorrectCount: number;   // total correct answers with time tracked
  modeStats: Record<GameMode, { correct: number; total: number }>;
  categoryStats: Partial<Record<CategoryId, { correct: number; total: number }>>;
}

export const CATEGORIES: CategoryInfo[] = [
  // Region-based
  { id: 'africa', label: 'Africa', description: '54 countries', type: 'region', icon: 'AF' },
  { id: 'asia', label: 'Asia', description: '49 countries', type: 'region', icon: 'AS' },
  { id: 'europe', label: 'Europe', description: '45 countries', type: 'region', icon: 'EU' },
  { id: 'americas', label: 'Americas', description: '35 countries', type: 'region', icon: 'AM' },
  { id: 'oceania', label: 'Oceania', description: '14 countries', type: 'region', icon: 'OC' },

  // Theme-based
  { id: 'easy_flags', label: 'Famous Flags', description: 'The ones everyone knows', type: 'theme', icon: '*' },
  { id: 'tricky_twins', label: 'Tricky Twins', description: 'Look-alike flags', type: 'theme', icon: '~' },
  { id: 'island_nations', label: 'Island Nations', description: 'Surrounded by water', type: 'theme', icon: 'IS' },
  { id: 'top_travel', label: 'Top Destinations', description: 'Most visited countries', type: 'theme', icon: 'TD' },
  { id: 'short_names', label: 'Short Names', description: '5 letters or less', type: 'theme', icon: 'SN' },
];


/**
 * How a GeoFacts round is answered: Easy picks from two, Medium from four,
 * Hard types every answer, Mixed types about half of them.
 */
export type GeoDifficulty = 'easy' | 'medium' | 'hard' | 'mixed';
export const GEO_DIFFICULTIES: readonly GeoDifficulty[] = ['easy', 'medium', 'hard', 'mixed'];
