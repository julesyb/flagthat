/**
 * Tests for storage.ts day streak logic.
 * We test getDayStreakInfo and recordDayPlayed by calling the public API.
 */

// Mock react-native (handled by jest.config.js moduleNameMapper)

jest.mock('../config', () => ({
  MS_PER_DAY: 86400000,
  MASTERED_STREAK: 5,
  UNLOCK_THRESHOLD: 0.8,
  MAX_GAME_HISTORY: 50,
  MAX_CHALLENGE_HISTORY: 20,
  DAILY_LEADERBOARD_MAX_AGE_DAYS: 30,
}));

jest.mock('../../types', () => ({
  BASELINE_REGIONS: [],
}));

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getDayStreakInfo, trimDayGameCounts, getDayGameCounts, addGameHistoryEntry, addChallengeToHistory, getChallengeHistory,
  ChallengeHistoryEntry, addPendingChallengePlay, getPendingChallengePlays, removePendingChallengePlay,
  recordGameForProgression, saveSkillLevel, getSkillLevel, getDailyLogScores, sortLeaderboard,
} from '../storage';

const DAY_STREAK_KEY = '@flagsareus_day_streak';

// Helper to set stored streak data directly
async function setStreakData(data: { lastDate: string; streak: number; best?: number }) {
  await AsyncStorage.setItem(DAY_STREAK_KEY, JSON.stringify(data));
}

// We need to mock getTodayDate since it's a private function.
// The function reads new Date(), so we mock Date to control "today".
function mockToday(dateStr: string) {
  const fixedDate = new Date(dateStr + 'T12:00:00');
  const fakeDate = (...args: unknown[]): Date =>
    args.length === 0 ? fixedDate : Reflect.construct(OriginalDate, args);
  jest.spyOn(global, 'Date').mockImplementation(fakeDate as unknown as () => Date);
}

const OriginalDate = global.Date;

beforeEach(() => {
  // Clear the mock store between tests
  (AsyncStorage as unknown as { _clear: () => void })._clear();
  jest.restoreAllMocks();
});

afterAll(() => {
  jest.restoreAllMocks();
});

describe('getDayStreakInfo', () => {
  it('returns { current: 0, best: 0 } when no data stored', async () => {
    mockToday('2026-03-30');
    const info = await getDayStreakInfo();
    expect(info).toEqual({ current: 0, best: 0 });
  });

  it('returns current streak when lastDate is today', async () => {
    mockToday('2026-03-30');
    await setStreakData({ lastDate: '2026-03-30', streak: 5, best: 10 });
    const info = await getDayStreakInfo();
    expect(info.current).toBe(5);
    expect(info.best).toBe(10);
  });

  it('returns current streak when lastDate is yesterday (consecutive day)', async () => {
    mockToday('2026-03-30');
    await setStreakData({ lastDate: '2026-03-29', streak: 3, best: 7 });
    const info = await getDayStreakInfo();
    // diffDays = 1, so streak continues
    expect(info.current).toBe(3);
    expect(info.best).toBe(7);
  });

  it('resets current streak to 0 when lastDate is 2+ days ago', async () => {
    mockToday('2026-03-30');
    await setStreakData({ lastDate: '2026-03-28', streak: 5, best: 10 });
    const info = await getDayStreakInfo();
    // diffDays = 2, so streak resets
    expect(info.current).toBe(0);
    expect(info.best).toBe(10); // best is preserved
  });

  it('resets current streak when gap is large (e.g. a week)', async () => {
    mockToday('2026-03-30');
    await setStreakData({ lastDate: '2026-03-23', streak: 14, best: 14 });
    const info = await getDayStreakInfo();
    expect(info.current).toBe(0);
    expect(info.best).toBe(14);
  });

  it('handles month boundary correctly (March 1 after Feb 28)', async () => {
    mockToday('2026-03-01');
    await setStreakData({ lastDate: '2026-02-28', streak: 4, best: 4 });
    const info = await getDayStreakInfo();
    // Feb 28 -> Mar 1 = 1 day difference
    expect(info.current).toBe(4);
    expect(info.best).toBe(4);
  });

  it('handles year boundary correctly (Jan 1 after Dec 31)', async () => {
    mockToday('2027-01-01');
    await setStreakData({ lastDate: '2026-12-31', streak: 10, best: 10 });
    const info = await getDayStreakInfo();
    expect(info.current).toBe(10);
    expect(info.best).toBe(10);
  });

  it('falls back best to streak when best field missing (legacy data)', async () => {
    mockToday('2026-03-30');
    await setStreakData({ lastDate: '2026-03-30', streak: 3 });
    const info = await getDayStreakInfo();
    expect(info.current).toBe(3);
    expect(info.best).toBe(3); // best falls back to streak
  });

  it('handles diffDays calculation with DST-safe T00:00:00 parsing', async () => {
    // The code appends T00:00:00 to date strings to avoid DST issues
    mockToday('2026-03-09'); // Day after spring forward in US
    await setStreakData({ lastDate: '2026-03-08', streak: 2, best: 5 });
    const info = await getDayStreakInfo();
    // Even around DST, the T00:00:00 approach should give diffDays = 1
    expect(info.current).toBe(2);
  });
});

describe('games per day', () => {
  it('drops days older than sixty', () => {
    const today = new OriginalDate('2026-12-04T12:00:00');
    expect(trimDayGameCounts({ '2026-12-04': 3, '2026-10-05': 1, '2026-10-04': 2, '2026-09-01': 9 }, today))
      .toEqual({ '2026-12-04': 3, '2026-10-05': 1 });
  });

  it('counts every game, past the history cap', async () => {
    for (let i = 0; i < 60; i++) await addGameHistoryEntry(100, 'easy');
    const counts = await getDayGameCounts();
    expect(Object.values(counts)).toEqual([60]);
  });

  it('starts from the game history the first time', async () => {
    await AsyncStorage.setItem('@flagsareus_game_history', JSON.stringify([{ accuracy: 50, mode: 'easy', date: '2099-01-01' }]));
    await addGameHistoryEntry(100, 'easy');
    const counts = await getDayGameCounts();
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(2);
  });
});

describe('challenge history', () => {
  const entry = (shortCode: string): ChallengeHistoryEntry => ({
    shortCode, mode: 'easy', date: '2026-12-04T10:00:00Z', myName: 'Sam', myScore: 3, totalFlags: 5,
    opponentName: null, opponentScore: null, direction: 'sent', fullCode: 'x',
  });

  it('a second send of the same round replaces the first', async () => {
    await addChallengeToHistory(entry('LOCALA'));
    await addChallengeToHistory({ ...entry('SERVER'), server: true }, 'LOCALA');
    const history = await getChallengeHistory();
    expect(history.map((h) => h.shortCode)).toEqual(['SERVER']);
  });

  it('keeps other rounds', async () => {
    await addChallengeToHistory(entry('OTHERS'));
    await addChallengeToHistory(entry('LOCALA'));
    await addChallengeToHistory(entry('SERVER'), 'LOCALA');
    expect((await getChallengeHistory()).map((h) => h.shortCode)).toEqual(['SERVER', 'OTHERS']);
  });
});

describe('pending challenge plays', () => {
  const play = { name: 'Sam', results: [{ correct: true, timeMs: 1000 }] };

  it('queues one per code and removes on success', async () => {
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() });
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() });
    await addPendingChallengePlay({ code: 'GHJKLM', play, queuedAt: Date.now() });
    expect((await getPendingChallengePlays()).map((p) => p.code)).toEqual(['ABCDEF', 'GHJKLM']);
    await removePendingChallengePlay('ABCDEF');
    expect((await getPendingChallengePlays()).map((p) => p.code)).toEqual(['GHJKLM']);
  });

  it('lets go of plays queued long ago', async () => {
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() - 30 * 86400000 });
    expect(await getPendingChallengePlays()).toEqual([]);
  });
});

describe('skill progression', () => {
  it('a round left early never counts as a perfect game', async () => {
    await saveSkillLevel('beginner');
    for (let i = 0; i < 12; i++) {
      expect(await recordGameForProgression(1, 1, 'easy', false)).toBeNull();
    }
    expect(await getSkillLevel()).toBe('beginner');
  });

  it('ten full perfect rounds promote', async () => {
    await saveSkillLevel('beginner');
    let up = null;
    for (let i = 0; i < 10; i++) up = await recordGameForProgression(10, 10, 'easy', true);
    expect(up).toBe('intermediate');
  });
});

describe('Daily rows filled in from the log', () => {
  it('reads each day\'s score from the log', async () => {
    await AsyncStorage.setItem('@flagsareus_daily_log', JSON.stringify({
      '2026-11-01': { score: 7, total: 10, answers: [] },
      '2026-11-02': { score: 4, total: 10, answers: [] },
    }));
    expect(await getDailyLogScores()).toEqual({ '2026-11-01': 7, '2026-11-02': 4 });
  });

  it('puts a row with no known time after rows with one', () => {
    const sorted = sortLeaderboard([
      { name: 'You', score: 7, totalTimeMs: 0, isMe: true },
      { name: 'Ana', score: 7, totalTimeMs: 50000, isMe: false },
      { name: 'Sam', score: 8, totalTimeMs: 90000, isMe: false },
    ]);
    expect(sorted.map((e) => e.name)).toEqual(['Sam', 'Ana', 'You']);
  });
});
