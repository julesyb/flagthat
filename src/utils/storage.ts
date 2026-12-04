import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserStats, GameMode, CategoryId, GameResult, BaselineRegionId, BASELINE_REGIONS } from '../types';
import { MS_PER_DAY, MASTERED_STREAK, UNLOCK_THRESHOLD, MAX_GAME_HISTORY, MAX_CHALLENGE_HISTORY, DAILY_LEADERBOARD_MAX_AGE_DAYS } from './config';

// Re-export for existing consumers
export { MASTERED_STREAK, UNLOCK_THRESHOLD };

const STATS_KEY = '@flagsareus_stats';
const FLAG_STATS_KEY = '@flagsareus_flag_stats';
const DAY_STREAK_KEY = '@flagsareus_day_streak';
const DAILY_CHALLENGE_KEY = '@flagsareus_daily_challenge';
const DAILY_LOG_KEY = '@flagsareus_daily_log';
const SETTINGS_KEY = '@flagsareus_settings';
// Badges were removed; Reset data still clears what older versions saved
const LEGACY_BADGE_DATA_KEY = '@flagsareus_badge_data';
const GAME_HISTORY_KEY = '@flagsareus_game_history';
const BASELINE_KEY = '@flagsareus_baseline';
const CHALLENGE_NAME_KEY = '@flagsareus_challenge_name';
const CHALLENGE_HISTORY_KEY = '@flagsareus_challenge_history';
const REGION_SCORES_KEY = '@flagsareus_region_scores';
const LEVEL_KEY = '@flagsareus_level';
const DAILY_LEADERBOARD_KEY = '@flagsareus_daily_leaderboard';
const SKILL_LEVEL_KEY = '@flagsareus_skill_level';
const PERFECT_STREAK_KEY = '@flagsareus_perfect_streak';
const FLAG_LAST_SHOWN_KEY = '@flagsareus_flag_last_shown';
const SEEN_FACTS_KEY = '@flagsareus_seen_facts';
const PLAYER_ID_KEY = '@flagsareus_player_id';
const DAY_GAME_COUNTS_KEY = '@flagsareus_day_game_counts';
const PENDING_CHALLENGE_PLAYS_KEY = '@flagsareus_pending_challenge_plays';

/** Days of games kept for the activity grid: well past the 28 it shows. */
const DAY_GAME_COUNTS_MAX_AGE_DAYS = 60;

// ─── Challenge Name ─────────────────────────────────────────
export async function getChallengeName(): Promise<string> {
  try {
    const val = await AsyncStorage.getItem(CHALLENGE_NAME_KEY);
    return val || '';
  } catch { return ''; }
}

export async function saveChallengeName(name: string): Promise<void> {
  try {
    await AsyncStorage.setItem(CHALLENGE_NAME_KEY, name);
  } catch { /* ignore */ }
}

// ─── Player id (live play) ─────────────────────────────────
/** A random id for this install, so a live room can tell players apart. Not tied to any person. */
export async function getPlayerId(): Promise<string> {
  try {
    const val = await AsyncStorage.getItem(PLAYER_ID_KEY);
    if (val) return val;
  } catch { /* fall through */ }
  const id = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  try { await AsyncStorage.setItem(PLAYER_ID_KEY, id); } catch { /* ignore */ }
  return id;
}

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
  totalCorrectTimeMs: 0,
  totalCorrectCount: 0,
  modeStats: {
    easy: { correct: 0, total: 0 },
    medium: { correct: 0, total: 0 },
    hard: { correct: 0, total: 0 },
    flagpuzzle: { correct: 0, total: 0 },
    timeattack: { correct: 0, total: 0 },
    neighbors: { correct: 0, total: 0 },
    impostor: { correct: 0, total: 0 },
    capitalconnection: { correct: 0, total: 0 },
    daily: { correct: 0, total: 0 },
    practice: { correct: 0, total: 0 },
    baseline: { correct: 0, total: 0 },
    geofacts: { correct: 0, total: 0 },
    list: { correct: 0, total: 0 },
  },
  categoryStats: {},
});

export async function getStats(): Promise<UserStats> {
  try {
    const json = await AsyncStorage.getItem(STATS_KEY);
    if (json) {
      const parsed = JSON.parse(json);
      const defaults = defaultStats();
      const mergedModeStats = { ...defaults.modeStats, ...(parsed.modeStats || {}) };

      return {
        ...defaults,
        ...parsed,
        modeStats: mergedModeStats,
        categoryStats: { ...parsed.categoryStats },
      };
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
  category: CategoryId,
  speedData?: { correctTimeMs: number; correctCount: number },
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

    // Speed tracking
    if (speedData && speedData.correctCount > 0) {
      stats.totalCorrectTimeMs = (stats.totalCorrectTimeMs || 0) + speedData.correctTimeMs;
      stats.totalCorrectCount = (stats.totalCorrectCount || 0) + speedData.correctCount;
    }

    stats.modeStats[mode].correct += correct;
    stats.modeStats[mode].total += total;

    if (!stats.categoryStats[category]) {
      stats.categoryStats[category] = { correct: 0, total: 0 };
    }
    stats.categoryStats[category]!.correct += correct;
    stats.categoryStats[category]!.total += total;

    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats));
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

export async function getDayStreak(): Promise<number> {
  return (await getDayStreakInfo()).current;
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
    await appendDailyLog(today, score, results);
  } catch {
    // Silently fail
  }
}

// ─── Fact of the Day ──────────────────────────────────────
// Records the player's answer to today's fact so the card stays revealed
// when they return to the home screen later in the day.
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

// ─── Daily Challenge Log ──────────────────────────────────
// Lightweight per-day record. Questions are regenerable from the date
// via generateDailyQuestions(date), so we only store outcomes.
export interface DailyLogAnswer {
  flagId: string;
  correct: boolean;
  userAnswer: string;
}

export interface DailyLogEntry {
  score: number;
  total: number;
  answers: DailyLogAnswer[];
}

export type DailyLog = Record<string, DailyLogEntry>;

async function getDailyLog(): Promise<DailyLog> {
  try {
    const json = await AsyncStorage.getItem(DAILY_LOG_KEY);
    if (json) return JSON.parse(json);
    return {};
  } catch {
    return {};
  }
}

/** Each day's own Daily score from the log, for days played before Stats kept a row for every one. */
export async function getDailyLogScores(): Promise<Record<string, number>> {
  const log = await getDailyLog();
  const out: Record<string, number> = {};
  for (const [date, e] of Object.entries(log)) if (typeof e?.score === 'number') out[date] = e.score;
  return out;
}

async function appendDailyLog(date: string, score: number, results: GameResult[]): Promise<void> {
  try {
    const log = await getDailyLog();
    log[date] = {
      score,
      total: results.length,
      answers: results.map((r) => ({
        flagId: r.question.flag.id,
        correct: r.correct,
        userAnswer: r.userAnswer,
      })),
    };
    await AsyncStorage.setItem(DAILY_LOG_KEY, JSON.stringify(log));
  } catch {
    // Silently fail
  }
}

// Per-flag stats: tracks wrong/right counts and consecutive-right streak.
// Once rightStreak reaches MASTERED_STREAK, the flag is considered "learned"
// and drops out of Practice More. Getting it wrong again resets the streak.
export interface FlagStats {
  /** lastRightAt: when it was last named correctly (ms). Knowing a flag fades without it. */
  [flagId: string]: { wrong: number; right: number; rightStreak: number; totalTimeRight?: number; totalTimeWrong?: number; lastRightAt?: number };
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
        stats[id].totalTimeRight = (stats[id].totalTimeRight || 0) + r.timeTaken;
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

export async function getMissedFlagIds(): Promise<string[]> {
  const stats = await getFlagStats();
  return Object.entries(stats)
    .filter(([, s]) => s.wrong > 0 && s.rightStreak < MASTERED_STREAK)
    .sort(([, a], [, b]) => b.wrong - a.wrong)
    .map(([id]) => id);
}

// ─── Game History (last 50 games for score distribution) ─────
export interface GameHistoryEntry {
  accuracy: number; // 0-100
  mode: GameMode;
  date: string;
}

export async function getGameHistory(): Promise<GameHistoryEntry[]> {
  try {
    const json = await AsyncStorage.getItem(GAME_HISTORY_KEY);
    if (json) return JSON.parse(json);
    return [];
  } catch {
    return [];
  }
}

export async function addGameHistoryEntry(accuracy: number, mode: GameMode): Promise<void> {
  try {
    const history = await getGameHistory();
    history.push({ accuracy, mode, date: getTodayDate() });
    // Keep only the most recent entries
    const trimmed = history.slice(-MAX_GAME_HISTORY);
    await AsyncStorage.setItem(GAME_HISTORY_KEY, JSON.stringify(trimmed));
    await recordDayGame(history.slice(0, -1));
  } catch {
    // Silently fail
  }
}

// ─── Games per day (activity grid) ─────────────────────────
// How many games were played each day, kept by age rather than by count, so a
// busy week never pushes the days before it off the grid.
export type DayGameCounts = Record<string, number>;

/** Drop days older than the grid ever looks back. */
export function trimDayGameCounts(counts: DayGameCounts, today: Date = new Date()): DayGameCounts {
  const cutoff = new Date(today);
  cutoff.setHours(0, 0, 0, 0);
  cutoff.setDate(cutoff.getDate() - DAY_GAME_COUNTS_MAX_AGE_DAYS);
  const from = dateString(cutoff);
  const out: DayGameCounts = {};
  for (const [day, n] of Object.entries(counts)) {
    if (day >= from && n > 0) out[day] = n;
  }
  return out;
}

function countsFromHistory(history: GameHistoryEntry[]): DayGameCounts {
  const counts: DayGameCounts = {};
  for (const e of history) counts[e.date] = (counts[e.date] || 0) + 1;
  return counts;
}

/** Games per day. Before this was kept, the recent game history stands in. */
export async function getDayGameCounts(): Promise<DayGameCounts> {
  try {
    const json = await AsyncStorage.getItem(DAY_GAME_COUNTS_KEY);
    if (json) return trimDayGameCounts(JSON.parse(json));
    return trimDayGameCounts(countsFromHistory(await getGameHistory()));
  } catch {
    return {};
  }
}

/** One more game today. `earlier` seeds the counts the first time. */
async function recordDayGame(earlier: GameHistoryEntry[]): Promise<void> {
  try {
    const json = await AsyncStorage.getItem(DAY_GAME_COUNTS_KEY);
    const counts: DayGameCounts = json ? JSON.parse(json) : countsFromHistory(earlier);
    const today = getTodayDate();
    counts[today] = (counts[today] || 0) + 1;
    await AsyncStorage.setItem(DAY_GAME_COUNTS_KEY, JSON.stringify(trimDayGameCounts(counts)));
  } catch {
    // Silently fail
  }
}

// ─── Baseline Data ────────────────────────────────────────
export interface BaselineRegionResult {
  accuracy: number;
  correct: number;
  total: number;
  completedAt: string;
}

export interface BaselineData {
  regions: Partial<Record<BaselineRegionId, BaselineRegionResult>>;
  startedAt: string;
  completedAt: string | null;
  skipped?: boolean;
}

// Use the canonical BASELINE_REGIONS from types

export async function getBaselineData(): Promise<BaselineData | null> {
  try {
    const json = await AsyncStorage.getItem(BASELINE_KEY);
    if (json) return JSON.parse(json);
    return null;
  } catch {
    return null;
  }
}

export async function saveBaselineResult(
  region: BaselineRegionId,
  results: GameResult[],
  regionTotal?: number,
): Promise<BaselineData> {
  const existing = await getBaselineData();
  const correct = results.filter((r) => r.correct).length;
  const total = regionTotal ?? results.length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  const data: BaselineData = existing ?? {
    regions: {},
    startedAt: new Date().toISOString(),
    completedAt: null,
  };

  data.regions[region] = {
    accuracy,
    correct,
    total,
    completedAt: new Date().toISOString(),
  };

  // Check if all 5 regions are done
  const allDone = BASELINE_REGIONS.every((r) => data.regions[r]);
  if (allDone && !data.completedAt) {
    data.completedAt = new Date().toISOString();
  }

  await AsyncStorage.setItem(BASELINE_KEY, JSON.stringify(data));
  return data;
}

// ─── Challenge History ────────────────────────────────────
export interface ChallengeOpponent {
  name: string;
  score: number;
  results?: boolean[];
  date: string;             // ISO date when this opponent responded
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
      (h) => h.shortCode === shortCode && h.direction === 'sent',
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
          date: history[idx].date,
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
      date: new Date().toISOString(),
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

export type RegionScoreHistory = Partial<Record<BaselineRegionId, RegionScores>>;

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
  region: BaselineRegionId,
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

// ─── Level Progress (one-way door) ────────────────────────────
// Persists the highest completed level. Levels never regress.
export async function getPersistedLevel(): Promise<number> {
  try {
    const val = await AsyncStorage.getItem(LEVEL_KEY);
    return val ? parseInt(val, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

export async function persistLevel(level: number): Promise<void> {
  try {
    const current = await getPersistedLevel();
    if (level > current) {
      await AsyncStorage.setItem(LEVEL_KEY, String(level));
    }
  } catch {
    // Silently fail
  }
}

// ─── Skill Level ─────────────────────────────────────────
// User's self-assessed skill level from onboarding, with auto-progression.
// Starts at whatever the user picks, then progresses when they consistently ace games.

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export const SKILL_LEVELS: readonly SkillLevel[] = ['beginner', 'intermediate', 'advanced', 'expert'];

export const SKILL_TAG_KEYS: Record<SkillLevel, string> = {
  beginner: 'onboarding.skillBeginnerTag',
  intermediate: 'onboarding.skillIntermediateTag',
  advanced: 'onboarding.skillAdvancedTag',
  expert: 'onboarding.skillExpertTag',
};

/** Number of consecutive 100% games needed to auto-promote difficulty */
const PERFECT_GAMES_TO_PROMOTE = 10;

const SKILL_TO_DIFFICULTY: Record<SkillLevel, 'easy' | 'medium' | 'hard'> = {
  beginner: 'easy',
  intermediate: 'medium',
  advanced: 'hard',
  expert: 'hard',
};

const SKILL_PROGRESSION: Record<SkillLevel, SkillLevel | null> = {
  beginner: 'intermediate',
  intermediate: 'advanced',
  advanced: 'expert',
  expert: null,
};

export async function getSkillLevel(): Promise<SkillLevel | null> {
  try {
    const val = await AsyncStorage.getItem(SKILL_LEVEL_KEY);
    if (val && ['beginner', 'intermediate', 'advanced', 'expert'].includes(val)) {
      return val as SkillLevel;
    }
    return null;
  } catch {
    return null;
  }
}

export async function saveSkillLevel(level: SkillLevel): Promise<void> {
  try {
    await AsyncStorage.setItem(SKILL_LEVEL_KEY, level);
  } catch { /* ignore */ }
}

export function getDefaultDifficulty(skill: SkillLevel): 'easy' | 'medium' | 'hard' {
  return SKILL_TO_DIFFICULTY[skill];
}

/** Returns the current consecutive-perfect-game count for the active skill level */
async function getPerfectStreak(): Promise<{ level: SkillLevel; count: number }> {
  try {
    const json = await AsyncStorage.getItem(PERFECT_STREAK_KEY);
    if (json) return JSON.parse(json);
    return { level: 'beginner', count: 0 };
  } catch {
    return { level: 'beginner', count: 0 };
  }
}

/** Core quiz modes that count toward skill progression */
const PROGRESSION_MODES = new Set(['easy', 'medium', 'hard', 'daily', 'timeattack']);

/**
 * Called after each quiz game. If the user got 100%, increment their perfect streak.
 * After PERFECT_GAMES_TO_PROMOTE consecutive perfect games, auto-promote their skill level.
 * Only core quiz modes count — special modes (flash flag, impostor, etc.) are ignored,
 * and only rounds played to their full length (`playedFully`).
 * Returns the new skill level if promoted, null otherwise.
 */
export async function recordGameForProgression(
  correct: number,
  total: number,
  mode: string,
  playedFully = true,
): Promise<SkillLevel | null> {
  try {
    if (!PROGRESSION_MODES.has(mode)) return null;
    // A round left early proves nothing either way: 1 of 1 is not a perfect game
    if (!playedFully) return null;

    const skill = await getSkillLevel();
    if (!skill) return null;

    const nextSkill = SKILL_PROGRESSION[skill];
    if (!nextSkill) return null; // already at max

    const isPerfect = total > 0 && correct === total;
    const streak = await getPerfectStreak();

    // Reset streak if skill level changed externally
    if (streak.level !== skill) {
      streak.level = skill;
      streak.count = 0;
    }

    if (isPerfect) {
      streak.count += 1;
    } else {
      streak.count = 0;
    }

    await AsyncStorage.setItem(PERFECT_STREAK_KEY, JSON.stringify(streak));

    if (streak.count >= PERFECT_GAMES_TO_PROMOTE) {
      await saveSkillLevel(nextSkill);
      // Reset streak for new level
      await AsyncStorage.setItem(PERFECT_STREAK_KEY, JSON.stringify({ level: nextSkill, count: 0 }));
      return nextSkill;
    }

    return null;
  } catch {
    return null;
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
    // An unknown time (a day filled in from the log) goes after known ones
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
