import { getBoardName } from './boardNames';
import { getFlagById } from '../data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserStats, GameConfig, GameMode, GameResult, RegionId } from '../types';
import type { ChallengeData } from './challengeCode';
import { MS_PER_DAY, MASTERED_STREAK, UNLOCK_THRESHOLD, MAX_CHALLENGE_HISTORY, DAILY_LEADERBOARD_MAX_AGE_DAYS } from './config';

// Re-export for existing consumers
export { MASTERED_STREAK, UNLOCK_THRESHOLD };

const STATS_KEY = '@flagsareus_stats';
const FLAG_STATS_KEY = '@flagsareus_flag_stats';
const DAY_STREAK_KEY = '@flagsareus_day_streak';
const DAILY_CHALLENGE_KEY = '@flagsareus_daily_challenge';
// No longer kept; Reset data still clears what older builds saved
const DAILY_LOG_KEY = '@flagsareus_daily_log';
const SETTINGS_KEY = '@flagsareus_settings';
// Badges were removed; Reset data still clears what older versions saved
const LEGACY_BADGE_DATA_KEY = '@flagsareus_badge_data';
// Neither is kept any more (game history, the old region tests); Reset data
// still clears what older builds saved
const GAME_HISTORY_KEY = '@flagsareus_game_history';
const BASELINE_KEY = '@flagsareus_baseline';
const CHALLENGE_NAME_KEY = '@flagsareus_challenge_name';
const CHALLENGE_HISTORY_KEY = '@flagsareus_challenge_history';
const REGION_SCORES_KEY = '@flagsareus_region_scores';
// Player levels are gone; the key stays so Reset data still clears what older builds saved
const LEVEL_KEY = '@flagsareus_level';
// Older builds set this after a live game; nothing reads it now
const LEGACY_PLAYED_LIVE_KEY = '@flagsareus_played_live';
const DAILY_LEADERBOARD_KEY = '@flagsareus_daily_leaderboard';
// Skill level is gone (difficulty is picked per game); the keys stay so Reset data clears them
const SKILL_LEVEL_KEY = '@flagsareus_skill_level';
const PERFECT_STREAK_KEY = '@flagsareus_perfect_streak';
const FLAG_LAST_SHOWN_KEY = '@flagsareus_flag_last_shown';
const FLAG_CYCLE_START_KEY = '@flagsareus_flag_cycle_start';
const SEEN_FACTS_KEY = '@flagsareus_seen_facts';
const ASKED_KEY = '@flagsareus_asked';
const PROGRESS_KEY = '@flagsareus_progress';
const PLAYER_ID_KEY = '@flagsareus_player_id';
// No longer kept (the activity grid is gone); Reset data still clears what older builds saved
const DAY_GAME_COUNTS_KEY = '@flagsareus_day_game_counts';
const PENDING_CHALLENGE_PLAYS_KEY = '@flagsareus_pending_challenge_plays';
const PENDING_CHALLENGE_UPLOADS_KEY = '@flagsareus_pending_challenge_uploads';
const PENDING_DAILY_POST_KEY = '@flagsareus_pending_daily_post';
const LATEST_RESULTS_REVIEW_KEY = '@flagsareus_latest_results_review';

export interface LatestResultsReview {
  results: GameResult[];
  config: GameConfig;
  questionTotal?: number;
  challenge?: ChallengeData;
  playerName?: string;
  notReached?: string[];
}

function isLatestResultsReview(value: unknown): value is LatestResultsReview {
  if (!value || typeof value !== 'object') return false;
  const review = value as Partial<LatestResultsReview>;
  const config = review.config;
  if (!Array.isArray(review.results) || review.results.length === 0 || !config || typeof config !== 'object') return false;
  if (typeof config.mode !== 'string' || typeof config.category !== 'string' || !Number.isFinite(config.questionCount)) return false;
  return review.results.every((result) => {
    if (!result || typeof result !== 'object') return false;
    const question = result.question;
    return typeof result.correct === 'boolean' && typeof result.userAnswer === 'string' && Number.isFinite(result.timeTaken)
      && !!question && typeof question === 'object' && !!question.flag
      && typeof question.flag.id === 'string' && typeof question.flag.name === 'string';
  });
}

export async function saveLatestResultsReview(review: LatestResultsReview): Promise<void> {
  try { await AsyncStorage.setItem(LATEST_RESULTS_REVIEW_KEY, JSON.stringify(review)); } catch { /* ignore */ }
}

export async function getLatestResultsReview(): Promise<LatestResultsReview | null> {
  try {
    const json = await AsyncStorage.getItem(LATEST_RESULTS_REVIEW_KEY);
    if (!json) return null;
    const value: unknown = JSON.parse(json);
    return isLatestResultsReview(value) ? value : null;
  } catch { return null; }
}

// ─── Challenge Name ─────────────────────────────────────────
/** The name this phone plays under: always made up (an animal and a number), never typed. */
export function getChallengeName(): Promise<string> {
  return getBoardName();
}

// ─── Player id (live play) ─────────────────────────────────
/** A random id for this install, so a live room can tell players apart. Not tied to any person. */
export async function getPlayerId(): Promise<string> {
  let saved: string | null;
  try {
    saved = await AsyncStorage.getItem(PLAYER_ID_KEY);
  } catch {
    // Couldn't read it: an id for this session only, never saved over the real one
    return sessionPlayerId ??= newPlayerId();
  }
  if (saved) return saved;
  const id = newPlayerId();
  try { await AsyncStorage.setItem(PLAYER_ID_KEY, id); } catch { /* ignore */ }
  return id;
}

let sessionPlayerId: string | undefined;
const newPlayerId = () => `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

// ─── App Settings ──────────────────────────────────────────
export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppSettings {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  dailyReminderEnabled: boolean;
  reminderHour: number; // 0-23
  reminderMinute: number; // 0-59
  locale: string | null; // null = auto-detect from device
  themeMode: ThemeMode;
  missTips: boolean; // show the side-by-side Learn card after a wrong answer
  reminderAsked: boolean; // we've offered the daily reminder once after a good round
  postDaily: boolean; // a finished Daily Challenge goes on the leaderboard by itself
  postDailyTold: boolean; // the player has seen, once, that their Daily scores are posted
}

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  hapticsEnabled: true,
  dailyReminderEnabled: false,
  reminderHour: 9,
  reminderMinute: 0,
  locale: null,
  themeMode: 'system',
  missTips: true,
  reminderAsked: false,
  postDaily: true,
  postDailyTold: false,
};

export async function getSettings(): Promise<AppSettings> {
  try {
    const json = await AsyncStorage.getItem(SETTINGS_KEY);
    if (json) return { ...DEFAULT_SETTINGS, ...JSON.parse(json) };
    return { ...DEFAULT_SETTINGS };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Silently fail
  }
}

function getTodayDate(): string {
  return dateString(new Date());
}

/** A local day as YYYY-MM-DD. */
export function dateString(now: Date): string {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/** Fresh defaults each call, so nothing can change a shared copy. */
const defaultStats = (): UserStats => ({
  totalGamesPlayed: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  bestStreak: 0,
  bestTimeAttackScore: 0,
});

export async function getStats(): Promise<UserStats> {
  try {
    const json = await AsyncStorage.getItem(STATS_KEY);
    if (json) {
      return { ...defaultStats(), ...JSON.parse(json) };
    }
    return defaultStats();
  } catch {
    return defaultStats();
  }
}

export async function updateStats(
  correct: number,
  total: number,
  streak: number,
  mode: GameMode,
): Promise<void> {
  try {
    const stats = await getStats();
    stats.totalGamesPlayed += 1;
    stats.totalCorrect += correct;
    stats.totalAnswered += total;
    stats.bestStreak = Math.max(stats.bestStreak, streak);
    if (mode === 'timeattack') {
      stats.bestTimeAttackScore = Math.max(stats.bestTimeAttackScore || 0, correct);
    }

    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats));
    await recordProgressAnswers(correct, total);
    await recordDayPlayed();
  } catch {
    // Silently fail on storage errors
  }
}

export async function resetStats(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STATS_KEY);
    await AsyncStorage.removeItem(FLAG_STATS_KEY);
    await AsyncStorage.removeItem(DAY_STREAK_KEY);
    await AsyncStorage.removeItem(LEGACY_BADGE_DATA_KEY);
    await AsyncStorage.removeItem(DAILY_CHALLENGE_KEY);
    await AsyncStorage.removeItem(DAILY_LOG_KEY);
    await AsyncStorage.removeItem(GAME_HISTORY_KEY);
    await AsyncStorage.removeItem(BASELINE_KEY);
    await AsyncStorage.removeItem(CHALLENGE_HISTORY_KEY);
    await AsyncStorage.removeItem(REGION_SCORES_KEY);
    await AsyncStorage.removeItem(LEVEL_KEY);
    await AsyncStorage.removeItem(DAILY_LEADERBOARD_KEY);
    await AsyncStorage.removeItem(CHALLENGE_NAME_KEY);
    await AsyncStorage.removeItem(SKILL_LEVEL_KEY);
    await AsyncStorage.removeItem(PERFECT_STREAK_KEY);
    await AsyncStorage.removeItem(DAY_GAME_COUNTS_KEY);
    await AsyncStorage.removeItem(PENDING_CHALLENGE_PLAYS_KEY);
    await AsyncStorage.removeItem(PENDING_CHALLENGE_UPLOADS_KEY);
    await AsyncStorage.removeItem(PENDING_DAILY_POST_KEY);
    await AsyncStorage.removeItem(LATEST_RESULTS_REVIEW_KEY);
    await AsyncStorage.removeItem(LEGACY_PLAYED_LIVE_KEY);
    await AsyncStorage.removeItem(PROGRESS_KEY);
    // Kept: which flags were shown lately and today's answered fact, so a fresh
    // start carries on with new flags instead of the same opening questions
    cachedFlagStats = {};
  } catch {
    // Silently fail
  }
}

export interface DayStreakInfo {
  current: number;
  best: number;
}

export async function getDayStreakInfo(): Promise<DayStreakInfo> {
  try {
    const json = await AsyncStorage.getItem(DAY_STREAK_KEY);
    if (!json) return { current: 0, best: 0 };
    const { lastDate, streak, best } = JSON.parse(json);
    const bestStreak = best || streak || 0;
    const today = getTodayDate();
    if (lastDate === today) return { current: streak, best: bestStreak };
    const diffDays = Math.round(
      (new Date(today + 'T00:00:00').getTime() - new Date(lastDate + 'T00:00:00').getTime()) / MS_PER_DAY,
    );
    return { current: diffDays === 1 ? streak : 0, best: bestStreak };
  } catch {
    return { current: 0, best: 0 };
  }
}

async function recordDayPlayed(): Promise<number> {
  try {
    const today = getTodayDate();
    const json = await AsyncStorage.getItem(DAY_STREAK_KEY);
    let streak = 1;
    let best = 0;
    if (json) {
      const data = JSON.parse(json);
      best = data.best || data.streak || 0;
      if (data.lastDate === today) return data.streak;
      const diffDays = Math.round(
        (new Date(today + 'T00:00:00').getTime() - new Date(data.lastDate + 'T00:00:00').getTime()) / MS_PER_DAY,
      );
      if (diffDays === 1) streak = data.streak + 1;
    }
    best = Math.max(best, streak);
    await AsyncStorage.setItem(DAY_STREAK_KEY, JSON.stringify({ lastDate: today, streak, best }));
    return streak;
  } catch {
    return 0;
  }
}

// ─── Daily Challenge ───────────────────────────────────────
export interface DailyChallengeData {
  date: string;
  completed: boolean;
  results: GameResult[];
  score: number;
}

export async function isDailyCompleteToday(): Promise<boolean> {
  try {
    const json = await AsyncStorage.getItem(DAILY_CHALLENGE_KEY);
    if (!json) return false;
    const data: DailyChallengeData = JSON.parse(json);
    return data.completed && data.date === getTodayDate();
  } catch {
    return false;
  }
}

export async function getDailyChallengeData(): Promise<DailyChallengeData | null> {
  try {
    const json = await AsyncStorage.getItem(DAILY_CHALLENGE_KEY);
    if (!json) return null;
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export async function saveDailyChallenge(results: GameResult[], date?: string): Promise<void> {
  try {
    const score = results.filter((r) => r.correct).length;
    const today = date ?? getTodayDate();
    const data: DailyChallengeData = {
      date: today,
      completed: true,
      results,
      score,
    };
    await AsyncStorage.setItem(DAILY_CHALLENGE_KEY, JSON.stringify(data));
  } catch {
    // Silently fail
  }
}

// ─── Facts seen on Home ───────────────────────────────────
// Facts shown on Home, so the card never repeats one until it has shown them all.
// Kept through Reset data, so a reset doesn't bring back the same first facts.
export async function getSeenFacts(): Promise<string[]> {
  try {
    const json = await AsyncStorage.getItem(SEEN_FACTS_KEY);
    const data: unknown = json ? JSON.parse(json) : [];
    return Array.isArray(data) ? data.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export async function saveSeenFacts(ids: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(SEEN_FACTS_KEY, JSON.stringify(ids));
  } catch {
    // Silently fail
  }
}

// Per-flag stats: tracks wrong/right counts and consecutive-right streak.
// Once rightStreak reaches MASTERED_STREAK, the flag is considered "learned"
// and drops out of Practice More. Getting it wrong again resets the streak.
export interface FlagStats {
  /** lastRightAt: when it was last named correctly (ms). Knowing a flag fades without it. */
  [flagId: string]: { wrong: number; right: number; rightStreak: number; totalTimeWrong?: number; lastRightAt?: number };
}

let cachedFlagStats: FlagStats | null = null;

export async function getFlagStats(): Promise<FlagStats> {
  if (cachedFlagStats) return cachedFlagStats;
  try {
    const json = await AsyncStorage.getItem(FLAG_STATS_KEY);
    if (json) {
      const parsed = JSON.parse(json);
      // Backfill rightStreak for data saved before this field existed
      for (const id of Object.keys(parsed)) {
        if (parsed[id].rightStreak === undefined) {
          parsed[id].rightStreak = 0;
        }
        // Flags learned before fading existed start their 30 days from today
        if (parsed[id].lastRightAt === undefined && parsed[id].right > 0) {
          parsed[id].lastRightAt = Date.now();
        }
      }
      cachedFlagStats = parsed;
      return parsed;
    }
    cachedFlagStats = {};
    return {};
  } catch {
    cachedFlagStats = {};
    return {};
  }
}

/**
 * Synchronous accessor for the cached flag stats. Returns an empty object
 * if the cache hasn't been primed yet (caller should treat unknown flags
 * as "neutral"). Primed at app startup via primeFlagStatsCache.
 */
export function getFlagStatsSync(): FlagStats {
  return cachedFlagStats ?? {};
}

export async function primeFlagStatsCache(): Promise<void> {
  await getFlagStats();
}

export async function updateFlagResults(results: GameResult[]): Promise<void> {
  try {
    const stats = await getFlagStats();
    for (const r of results) {
      const id = r.question.flag.id;
      if (!stats[id]) {
        stats[id] = { wrong: 0, right: 0, rightStreak: 0 };
      }
      if (r.correct) {
        stats[id].right += 1;
        stats[id].rightStreak += 1;
        stats[id].lastRightAt = Date.now();
      } else {
        stats[id].wrong += 1;
        stats[id].rightStreak = 0;
        stats[id].totalTimeWrong = (stats[id].totalTimeWrong || 0) + r.timeTaken;
      }
    }
    cachedFlagStats = stats;
    await AsyncStorage.setItem(FLAG_STATS_KEY, JSON.stringify(stats));
  } catch {
    // Silently fail
  }
}

// ─── Flag Rotation (last-shown tracking) ───────────────────
// Tracks when each flag was last presented to the user as a question.
// Game screens use this to sort the flag pool so that the least-recently-shown
// flags surface first, cycling through the whole pool before repeats.
//
// Reads are served from an in-memory cache primed at app startup so that
// synchronous selection code (useMemo in game screens) can consult it without
// needing to await AsyncStorage on every render.

export type FlagLastShown = Record<string, number>;

let cachedLastShown: FlagLastShown | null = null;

export async function primeFlagLastShownCache(): Promise<void> {
  try {
    const json = await AsyncStorage.getItem(FLAG_LAST_SHOWN_KEY);
    cachedLastShown = json ? JSON.parse(json) : {};
  } catch {
    cachedLastShown = {};
  }
  try {
    const json = await AsyncStorage.getItem(FLAG_CYCLE_START_KEY);
    cachedCycleStarts = json ? JSON.parse(json) : {};
  } catch {
    cachedCycleStarts = {};
  }
}

export function getFlagLastShownSync(): FlagLastShown {
  return cachedLastShown ?? {};
}

export async function recordFlagsShown(flagIds: string[]): Promise<void> {
  if (flagIds.length === 0) return;
  try {
    if (!cachedLastShown) await primeFlagLastShownCache();
    const current = cachedLastShown!;
    const now = Date.now();
    for (const id of flagIds) current[id] = now;
    await AsyncStorage.setItem(FLAG_LAST_SHOWN_KEY, JSON.stringify(current));
  } catch {
    // Silently fail
  }
}

// When each pool of flags last began a new pass through the list, keyed by a
// fingerprint of the pool. A flag shown at or after that time has been seen in
// this pass; the rest are still to come, and selection picks among them at random.
let cachedCycleStarts: Record<string, number> | null = null;

export function getFlagCycleStartSync(poolKey: string): number {
  return cachedCycleStarts?.[poolKey] ?? 0;
}

export function startFlagCycle(poolKey: string, at: number): void {
  if (!cachedCycleStarts) cachedCycleStarts = {};
  cachedCycleStarts[poolKey] = at;
  AsyncStorage.setItem(FLAG_CYCLE_START_KEY, JSON.stringify(cachedCycleStarts)).catch(() => {
    // Silently fail
  });
}

// ─── Questions asked lately (games that don't deal flag rounds) ───
// For each game, the ids of what it has asked, oldest first, so the next round
// deals what hasn't come up for longest (`freshFirst` in random.ts). Kept on the
// phone across launches and through Reset data, like the flag rotation.

/** The games that keep their own list: GeoFacts, Name them all, Where am I? (shapes, cities) and Describe it. */
export type AskedGame = 'geofacts' | 'list' | 'whereShape' | 'whereCity' | 'describe';
/** Most ids kept per game: more than any game's bank, so a whole pass is remembered. */
const ASKED_KEEP = 3000;

let cachedAsked: Partial<Record<AskedGame, string[]>> | null = null;

export async function primeAskedCache(): Promise<void> {
  try {
    const json = await AsyncStorage.getItem(ASKED_KEY);
    const data: unknown = json ? JSON.parse(json) : {};
    const out: Partial<Record<AskedGame, string[]>> = {};
    if (data && typeof data === 'object') {
      for (const [game, ids] of Object.entries(data as Record<string, unknown>)) {
        if (Array.isArray(ids)) out[game as AskedGame] = ids.filter((x): x is string => typeof x === 'string');
      }
    }
    // Anything recorded while this was loading stays, as the newest
    if (cachedAsked) {
      for (const [game, ids] of Object.entries(cachedAsked) as [AskedGame, string[]][]) {
        const keep = new Set(ids);
        out[game] = [...(out[game] ?? []).filter((id) => !keep.has(id)), ...ids];
      }
    }
    cachedAsked = out;
  } catch {
    if (!cachedAsked) cachedAsked = {};
  }
}

/** What a game has asked, oldest first. */
export function getAskedSync(game: AskedGame): readonly string[] {
  return cachedAsked?.[game] ?? [];
}

/** Moves ids to the newest end of a game's list (at once in memory, saved in the background). */
export function recordAsked(game: AskedGame, ids: readonly string[]): void {
  if (ids.length === 0) return;
  if (!cachedAsked) cachedAsked = {};
  const fresh = new Set(ids);
  const list = [...(cachedAsked[game] ?? []).filter((id) => !fresh.has(id)), ...fresh];
  cachedAsked[game] = list.slice(-ASKED_KEEP);
  AsyncStorage.setItem(ASKED_KEY, JSON.stringify(cachedAsked)).catch(() => {
    // Silently fail
  });
}

// ─── Progress: answers and countries known, day by day ───
// Stats draws how the player is getting on from this (`src/utils/progress.ts`).
// On the phone only, cleared by Reset data.

/** One day: answers (`a`), right ones (`c`), and countries known at the day's last count (`k`). */
export interface ProgressDay {
  a: number;
  c: number;
  k?: number;
}
export type ProgressLog = Record<string, ProgressDay>;
/** Days kept: over a year, more than Stats ever looks back. */
const PROGRESS_KEEP_DAYS = 400;

export async function getProgressLog(): Promise<ProgressLog> {
  try {
    const json = await AsyncStorage.getItem(PROGRESS_KEY);
    const data: unknown = json ? JSON.parse(json) : {};
    return data && typeof data === 'object' ? (data as ProgressLog) : {};
  } catch {
    return {};
  }
}

async function updateProgressToday(change: (day: ProgressDay) => void): Promise<void> {
  try {
    const log = await getProgressLog();
    const today = getTodayDate();
    const day = log[today] ?? { a: 0, c: 0 };
    change(day);
    log[today] = day;
    const days = Object.keys(log).sort();
    for (const old of days.slice(0, Math.max(0, days.length - PROGRESS_KEEP_DAYS))) delete log[old];
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(log));
  } catch {
    // Silently fail
  }
}

function recordProgressAnswers(correct: number, total: number): Promise<void> {
  return updateProgressToday((day) => { day.a += total; day.c += correct; });
}

/** Today's count of countries known (it fades as well as grows, so the day's last count stands). */
export function recordKnownToday(known: number): Promise<void> {
  return updateProgressToday((day) => { day.k = known; });
}

export async function getMissedFlagIds(): Promise<string[]> {
  const stats = await getFlagStats();
  return Object.entries(stats)
    // Only flags still in the game (progress on Taiwan and Kosovo stays saved but unused)
    .filter(([id, s]) => s.wrong > 0 && s.rightStreak < MASTERED_STREAK && !!getFlagById(id))
    .sort(([, a], [, b]) => b.wrong - a.wrong)
    .map(([id]) => id);
}

// ─── Challenge History ────────────────────────────────────
export interface ChallengeOpponent {
  name: string;
  score: number;
  results?: boolean[];
}

export interface ChallengeHistoryEntry {
  shortCode: string;        // 6-char alphanumeric identifier
  mode: GameMode;
  date: string;             // ISO date string
  myName: string;
  myScore: number;
  totalFlags: number;
  opponentName: string | null;
  opponentScore: number | null;
  direction: 'sent' | 'received';
  fullCode: string;         // Full FT2: code for resharing
  myResults?: boolean[];    // Per-question correct/wrong for me
  opponentResults?: boolean[]; // Per-question correct/wrong for opponent
  opponents?: ChallengeOpponent[]; // All opponents who responded (multiplayer)
  server?: boolean;         // Saved on the server: shortCode is its code, and everyone who played is fetched from there
  localCode?: string;       // Sent offline, saved on the server later: the short code it had before, which old /r/ links still name
}

export async function getChallengeHistory(): Promise<ChallengeHistoryEntry[]> {
  try {
    const json = await AsyncStorage.getItem(CHALLENGE_HISTORY_KEY);
    if (json) return JSON.parse(json);
    return [];
  } catch {
    return [];
  }
}

/**
 * Save a challenge. `replaces`: the short code this same round was saved under
 * before (sent offline as a long link, then again once the server answered),
 * so one round is one entry.
 */
export async function addChallengeToHistory(entry: ChallengeHistoryEntry, replaces?: string): Promise<void> {
  try {
    let history = await getChallengeHistory();
    if (replaces && replaces !== entry.shortCode) {
      history = history.filter((h) => !(h.shortCode === replaces && h.direction === entry.direction));
    }
    // Check if this challenge already exists (by shortCode + direction)
    const existingIdx = history.findIndex(
      (h) => h.shortCode === entry.shortCode && h.direction === entry.direction,
    );
    if (existingIdx >= 0) {
      // Preserve accumulated opponents when re-saving a sent challenge
      const existing = history[existingIdx];
      if (existing.opponents && existing.opponents.length > 0 && !entry.opponents) {
        const lastOpp = existing.opponents[existing.opponents.length - 1];
        history[existingIdx] = {
          ...entry,
          opponents: existing.opponents,
          opponentName: lastOpp.name,
          opponentScore: lastOpp.score,
          opponentResults: lastOpp.results,
        };
      } else {
        history[existingIdx] = entry;
      }
    } else {
      history.unshift(entry); // newest first
    }
    const trimmed = history.slice(0, MAX_CHALLENGE_HISTORY);
    await AsyncStorage.setItem(CHALLENGE_HISTORY_KEY, JSON.stringify(trimmed));
  } catch {
    // Silently fail
  }
}

export async function updateSentChallengeWithOpponent(
  shortCode: string,
  opponentName: string,
  opponentScore: number,
  opponentResults?: boolean[],
): Promise<boolean> {
  try {
    const history = await getChallengeHistory();
    const idx = history.findIndex(
      (h) => (h.shortCode === shortCode || h.localCode === shortCode) && h.direction === 'sent',
    );
    if (idx < 0) return false;

    // Initialize opponents array from legacy single-opponent fields if needed
    if (!history[idx].opponents) {
      history[idx].opponents = [];
      if (history[idx].opponentName !== null && history[idx].opponentScore !== null) {
        history[idx].opponents.push({
          name: history[idx].opponentName!,
          score: history[idx].opponentScore!,
          results: history[idx].opponentResults,
        });
      }
    }

    // Check if this opponent already responded (by name) - update their score
    const existingOpp = history[idx].opponents!.findIndex(
      (o) => o.name.toLowerCase() === opponentName.toLowerCase(),
    );
    const oppEntry: ChallengeOpponent = {
      name: opponentName,
      score: opponentScore,
      results: opponentResults,
    };
    if (existingOpp >= 0) {
      history[idx].opponents![existingOpp] = oppEntry;
    } else {
      history[idx].opponents!.push(oppEntry);
    }

    // Keep legacy fields in sync with the most recent opponent for backward compat
    history[idx].opponentName = opponentName;
    history[idx].opponentScore = opponentScore;
    history[idx].opponentResults = opponentResults;

    await AsyncStorage.setItem(CHALLENGE_HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch {
    return false;
  }
}

// ─── Challenge plays waiting to reach the server ───────────
// A friend's play that couldn't be posted (offline, timeout) waits here and is
// sent again from Stats, so the sender's board still gets it.
export interface PendingChallengePlay {
  code: string;
  play: { name: string; results: { correct: boolean; timeMs: number }[] };
  /** When it was first queued (ms). Given up on after PENDING_PLAY_MAX_AGE_MS. */
  queuedAt: number;
}

/** A play the server still hasn't taken after two weeks is let go. */
const PENDING_PLAY_MAX_AGE_MS = 14 * MS_PER_DAY;

export async function getPendingChallengePlays(): Promise<PendingChallengePlay[]> {
  try {
    const json = await AsyncStorage.getItem(PENDING_CHALLENGE_PLAYS_KEY);
    const data: unknown = json ? JSON.parse(json) : [];
    if (!Array.isArray(data)) return [];
    const now = Date.now();
    return (data as PendingChallengePlay[]).filter((p) =>
      p && typeof p.code === 'string' && p.play && typeof p.queuedAt === 'number' && now - p.queuedAt < PENDING_PLAY_MAX_AGE_MS);
  } catch {
    return [];
  }
}

/** Queue a play to send later; one per challenge code. */
export async function addPendingChallengePlay(pending: PendingChallengePlay): Promise<void> {
  try {
    const list = (await getPendingChallengePlays()).filter((p) => p.code !== pending.code);
    list.push(pending);
    await AsyncStorage.setItem(PENDING_CHALLENGE_PLAYS_KEY, JSON.stringify(list.slice(-MAX_CHALLENGE_HISTORY)));
  } catch {
    // Silently fail
  }
}

export async function removePendingChallengePlay(code: string): Promise<void> {
  try {
    const list = await getPendingChallengePlays();
    await AsyncStorage.setItem(PENDING_CHALLENGE_PLAYS_KEY, JSON.stringify(list.filter((p) => p.code !== code)));
  } catch {
    // Silently fail
  }
}

// ─── Challenges sent offline, waiting to be saved on the server ───────────
// Sent with no connection, a challenge goes out as the long link. Once back
// online it is saved on the server too, so its history entry gets a six-letter
// code and a board, and sending it again from Stats sends the short link.
export interface PendingChallengeUpload {
  /** The short code its history entry has until then */
  shortCode: string;
  /** The round's encoded string */
  code: string;
  play: { name: string; results: { correct: boolean; timeMs: number }[] };
  queuedAt: number;
}

export async function getPendingChallengeUploads(): Promise<PendingChallengeUpload[]> {
  try {
    const json = await AsyncStorage.getItem(PENDING_CHALLENGE_UPLOADS_KEY);
    const data: unknown = json ? JSON.parse(json) : [];
    if (!Array.isArray(data)) return [];
    const now = Date.now();
    return (data as PendingChallengeUpload[]).filter((p) =>
      p && typeof p.shortCode === 'string' && typeof p.code === 'string' && p.play && typeof p.queuedAt === 'number'
      && now - p.queuedAt < PENDING_PLAY_MAX_AGE_MS);
  } catch {
    return [];
  }
}

/** Queue a challenge sent offline; one per round. */
export async function addPendingChallengeUpload(pending: PendingChallengeUpload): Promise<void> {
  try {
    const list = (await getPendingChallengeUploads()).filter((p) => p.shortCode !== pending.shortCode);
    list.push(pending);
    await AsyncStorage.setItem(PENDING_CHALLENGE_UPLOADS_KEY, JSON.stringify(list.slice(-MAX_CHALLENGE_HISTORY)));
  } catch {
    // Silently fail
  }
}

export async function removePendingChallengeUpload(shortCode: string): Promise<void> {
  try {
    const list = await getPendingChallengeUploads();
    await AsyncStorage.setItem(PENDING_CHALLENGE_UPLOADS_KEY, JSON.stringify(list.filter((p) => p.shortCode !== shortCode)));
  } catch {
    // Silently fail
  }
}

/** Whether a sent challenge is still in history and not yet on the server. */
export async function isSentOffline(shortCode: string): Promise<boolean> {
  const history = await getChallengeHistory();
  return history.some((h) => h.shortCode === shortCode && h.direction === 'sent' && !h.server);
}

/**
 * A challenge sent offline is now on the server: its entry takes the server's
 * code, keeping the old one so results sent back on an old /r/ link still land.
 */
export async function upgradeSentChallenge(localCode: string, serverCode: string): Promise<boolean> {
  try {
    const history = await getChallengeHistory();
    const idx = history.findIndex((h) => h.shortCode === localCode && h.direction === 'sent');
    if (idx < 0) return false;
    history[idx] = { ...history[idx], shortCode: serverCode, server: true, localCode };
    await AsyncStorage.setItem(CHALLENGE_HISTORY_KEY, JSON.stringify(history));
    return true;
  } catch {
    return false;
  }
}

// ─── A Daily score waiting to be posted to Today's board ───────────
// Post my score with no connection keeps the score here and posts it once
// back online. The server takes a day only around today, so an older one is let go.
export interface PendingDailyPost {
  day: string;
  name: string;
  correct: number;
  timeMs: number;
}

export async function getPendingDailyPost(): Promise<PendingDailyPost | null> {
  try {
    const json = await AsyncStorage.getItem(PENDING_DAILY_POST_KEY);
    const data = json ? (JSON.parse(json) as PendingDailyPost) : null;
    if (!data || typeof data.day !== 'string' || typeof data.name !== 'string' || typeof data.correct !== 'number') return null;
    return data;
  } catch {
    return null;
  }
}

export async function setPendingDailyPost(post: PendingDailyPost): Promise<void> {
  try { await AsyncStorage.setItem(PENDING_DAILY_POST_KEY, JSON.stringify(post)); } catch { /* ignore */ }
}

export async function clearPendingDailyPost(): Promise<void> {
  try { await AsyncStorage.removeItem(PENDING_DAILY_POST_KEY); } catch { /* ignore */ }
}

// ─── Region Score History ─────────────────────────────────
export interface RegionScoreEntry {
  correct: number;
  total: number;
  date: string;
}

export interface RegionScores {
  first: RegionScoreEntry;
  best: RegionScoreEntry;
  mostRecent: RegionScoreEntry;
}

export type RegionScoreHistory = Partial<Record<RegionId, RegionScores>>;

export async function getRegionScoreHistory(): Promise<RegionScoreHistory> {
  try {
    const json = await AsyncStorage.getItem(REGION_SCORES_KEY);
    if (json) return JSON.parse(json);
    return {};
  } catch {
    return {};
  }
}

export async function recordRegionScore(
  region: RegionId,
  correct: number,
  total: number,
): Promise<void> {
  try {
    const history = await getRegionScoreHistory();
    const date = getTodayDate();
    const entry: RegionScoreEntry = { correct, total, date };
    const pct = total > 0 ? correct / total : 0;

    const existing = history[region];
    if (!existing) {
      history[region] = { first: entry, best: entry, mostRecent: entry };
    } else {
      const bestPct = existing.best.total > 0 ? existing.best.correct / existing.best.total : 0;
      if (pct > bestPct || (pct === bestPct && correct > existing.best.correct)) {
        existing.best = entry;
      }
      existing.mostRecent = entry;
    }

    await AsyncStorage.setItem(REGION_SCORES_KEY, JSON.stringify(history));
  } catch {
    // Silently fail
  }
}

// ─── Daily Leaderboard ────────────────────────────────────
// Per-date leaderboard tracking friends who shared their daily challenge results.
// Each entry has: name, score (correct count), totalTimeMs (total completion time).
// Sorted by most correct first, then fastest time as tiebreaker.

export interface DailyLeaderboardEntry {
  name: string;
  score: number;
  totalTimeMs: number;
  isMe: boolean;
}

export type DailyLeaderboard = Record<string, DailyLeaderboardEntry[]>;

export async function getDailyLeaderboard(): Promise<DailyLeaderboard> {
  try {
    const json = await AsyncStorage.getItem(DAILY_LEADERBOARD_KEY);
    if (json) return JSON.parse(json);
    return {};
  } catch {
    return {};
  }
}

export async function getDailyLeaderboardForDate(date: string): Promise<DailyLeaderboardEntry[]> {
  const lb = await getDailyLeaderboard();
  return sortLeaderboard(lb[date] || []);
}

export function sortLeaderboard(entries: DailyLeaderboardEntry[]): DailyLeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // An unknown time (rows older builds filled in with no time) goes after known ones
    const time = (e: DailyLeaderboardEntry) => (e.totalTimeMs > 0 ? e.totalTimeMs : Infinity);
    return time(a) - time(b);
  });
}

export async function addDailyLeaderboardEntry(
  date: string,
  entry: DailyLeaderboardEntry,
): Promise<DailyLeaderboardEntry[]> {
  try {
    const lb = await getDailyLeaderboard();
    if (!lb[date]) lb[date] = [];

    // For "me" entries, replace any existing isMe entry (user may have changed name).
    // For friend entries, upsert by name (case-insensitive), but never overwrite isMe entry.
    const existingIdx = entry.isMe
      ? lb[date].findIndex((e) => e.isMe)
      : lb[date].findIndex((e) => !e.isMe && e.name.toLowerCase() === entry.name.toLowerCase());
    if (existingIdx >= 0) {
      lb[date][existingIdx] = entry;
    } else {
      lb[date].push(entry);
    }

    // Prune old dates
    const dates = Object.keys(lb).sort();
    while (dates.length > DAILY_LEADERBOARD_MAX_AGE_DAYS) {
      const oldest = dates.shift()!;
      delete lb[oldest];
    }

    await AsyncStorage.setItem(DAILY_LEADERBOARD_KEY, JSON.stringify(lb));
    return sortLeaderboard(lb[date]);
  } catch {
    return sortLeaderboard([entry]);
  }
}
