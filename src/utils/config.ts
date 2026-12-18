// ---- App configuration constants ----
export const BRAND_NAME = 'flagthat';
export const APP_DOMAIN = 'flagthat.app';
export const APP_URL = `https://${APP_DOMAIN}`;
/** The iOS app's App Store page. No country in the path, so each visitor lands in their own store */
export const APP_STORE_URL = 'https://apps.apple.com/app/flag-that-flag-quiz/id6825856540';
/** Opens the App Store straight on the form for writing a review */
export const APP_STORE_REVIEW_URL = `${APP_STORE_URL}?action=write-review`;

// Live play runs on Supabase Realtime (project knowthat.app, schema flagthat).
// The publishable key is meant to ship in apps; access is limited by the project's rules.
export const SUPABASE_URL = 'https://uhdnpoiyupiytqweuifp.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_eIpEyO337oxP5CZUkYT-qg_LscwSW-R';

// ---- Game constants ----
export const MS_PER_DAY = 86400000;
export const DAILY_QUESTION_COUNT = 10;
export const DAILY_LEADERBOARD_MAX_AGE_DAYS = 7;
export const SHARE_GRID_ROW_SIZE = 5;
export const EASY_CHOICE_COUNT = 2;
export const STANDARD_CHOICE_COUNT = 4;
export const MASTERED_STREAK = 3;
/** Each stretch this long without a right answer takes a flag down one level (3 known, 0 forgotten). */
export const FADE_STEP_MS = 14 * 24 * 60 * 60 * 1000;
export const UNLOCK_THRESHOLD = 3;
export const MAX_CHALLENGE_HISTORY = 10;

// ---- Challenge constants ----
// A fast Timed Quiz at the longest time limit stays well under this
export const MAX_CHALLENGE_FLAGS = 300;
/** Characters in a GeoFacts question's key in a challenge link: enough that no two questions share one (tested). */
export const GEO_KEY_LENGTH = 5;
export const MAX_CHALLENGE_NAME_LENGTH = 15;
/** The longest name the server keeps (challenge plays, live rooms). Kept in step with the migrations by serverLimits.test.ts */
export const SERVER_NAME_MAX = 20;
/** Give up on a server call after this long (challenges fall back to the long link) */
export const SERVER_TIMEOUT_MS = 6000;
/** A Daily score or challenge play faster than this per right answer is kept but shown only to its player. Kept in step with the migrations by serverLimits.test.ts */
export const MIN_MS_PER_RIGHT = 400;
/** How often the Leaderboard screen asks for the board again while it is in front. */
export const LEADERBOARD_REFRESH_MS = 60000;
export const MAX_HOSTNAME_LENGTH = 50;
export const SHORT_CODE_LENGTH = 6;

// ---- GameSetup screen presets ----
/** A standard round: Home's round and a new friend challenge. */
export const ROUND_QUESTION_COUNT = 10;
export const FLAGPUZZLE_TIMES = [15, 30, 60] as const;
export const TIMEATTACK_TIMES = [30, 60, 90, 120] as const;
/** Describe it: how long one player has the phone on their forehead, typed in seconds. */
export const DESCRIBE_DEFAULT_SECONDS = 30;
export const DESCRIBE_SECONDS_MIN = 5;
export const DESCRIBE_SECONDS_MAX = 300;
/** Describe it: how many teams share the phone (one is no teams), and how many turns each gets. */
export const DESCRIBE_TEAMS = [1, 2, 3, 4] as const;
export const DESCRIBE_ROUNDS = [1, 2, 3, 5] as const;
export const DEFAULT_GUESS_LIMIT = 3;
/** Most lives a player can type in the rules. */
export const MAX_LIVES = 99;

// ---- Timing and limits ----
/** 3, 2, 1 before a timed start (Timed Quiz, every live flag). */
export const COUNT_IN_SECONDS = 3;
export const UNLIMITED_QUESTIONS = 999; // sentinel: generate as many as the pool allows
export const TIMEATTACK_DEFAULT_TIME = 60;

// ---- UI thresholds ----
export const GOOD_ACCURACY_PCT = 70;
export const STATS_WEAK_FLAGS_LIMIT = 10;

// After "Got it" on a miss, the revealed answer stays up this long before the next flag
export const AFTER_LEARN_MS = 1500;
