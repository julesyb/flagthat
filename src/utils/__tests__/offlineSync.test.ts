const store = new Map<string, string>();
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(async (k: string) => store.get(k) ?? null),
  setItem: jest.fn(async (k: string, v: string) => { store.set(k, v); }),
  removeItem: jest.fn(async (k: string) => { store.delete(k); }),
  multiRemove: jest.fn(async (ks: string[]) => { ks.forEach((k) => store.delete(k)); }),
}));
const rpc = jest.fn();
jest.mock('../supabase', () => ({ supabase: () => ({ rpc }) }));
jest.mock('../i18n', () => ({ t: (k: string) => k, getLocale: () => 'en' }));

import { setOnline, isOnline, onOnlineChange } from '../connectivity';
import { callServer } from '../server';
import { syncPending, onSynced, upgradedCodeFor } from '../offlineSync';
import {
  addChallengeToHistory, getChallengeHistory, addPendingChallengePlay, getPendingChallengePlays,
  addPendingChallengeUpload, getPendingChallengeUploads, setPendingDailyPost, getPendingDailyPost,
  updateSentChallengeWithOpponent, ChallengeHistoryEntry,
} from '../storage';
import { getPostedDay, dayBefore, canStillPost } from '../dailyBoard';
import { getTodayDateString } from '../gameEngine';
import { saveChallengeBoards, getCachedChallengeBoards, saveDailyBoardCache, getCachedDailyBoard } from '../boardCache';
import { startPassPlay, addPassPlayer, passStandings, passChallenge, nextPassName } from '../passPlay';
import { boardAnimal, isBoardName } from '../boardNames';
import type { ChallengePlay } from '../challengeServer';

const play = { name: 'Ana', results: [{ correct: true, timeMs: 1000 }, { correct: false, timeMs: 2000 }] };

function sentEntry(shortCode: string): ChallengeHistoryEntry {
  return {
    shortCode, mode: 'medium', date: new Date().toISOString(), myName: 'Ana', myScore: 1, totalFlags: 2,
    opponentName: null, opponentScore: null, direction: 'sent', fullCode: 'LONGCODE', myResults: [true, false],
  };
}

beforeEach(() => {
  store.clear();
  rpc.mockReset();
  setOnline(true);
});

describe('connectivity', () => {
  it('tells listeners only about real changes', () => {
    const heard: boolean[] = [];
    const off = onOnlineChange((o) => heard.push(o));
    setOnline(true);
    setOnline(false);
    setOnline(false);
    setOnline(true);
    off();
    setOnline(false);
    expect(heard).toEqual([false, true]);
    expect(isOnline()).toBe(false);
  });

  it('makes server calls fail at once while offline, without calling out', async () => {
    setOnline(false);
    await expect(callServer('flagthat_challenge_get', { p_code: 'ABCDEF' })).rejects.toThrow('offline');
    expect(rpc).not.toHaveBeenCalled();
  });
});

describe('syncPending', () => {
  it('does nothing offline and keeps everything queued', async () => {
    setOnline(false);
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() });
    expect(await syncPending()).toBe(false);
    expect(rpc).not.toHaveBeenCalled();
    expect(await getPendingChallengePlays()).toHaveLength(1);
  });

  it('sends queued plays and keeps the ones the server refused', async () => {
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() });
    await addPendingChallengePlay({ code: 'GHJKLM', play, queuedAt: Date.now() });
    rpc.mockImplementation(async (_fn: string, args: { p_code: string }) =>
      (args.p_code === 'ABCDEF' ? { data: null, error: null } : { data: null, error: { message: 'down' } }));
    const heard = jest.fn();
    const off = onSynced(heard);
    expect(await syncPending()).toBe(true);
    off();
    expect((await getPendingChallengePlays()).map((p) => p.code)).toEqual(['GHJKLM']);
    expect(heard).toHaveBeenCalledTimes(1);
  });

  it('saves a challenge sent offline on the server and gives its entry the new code', async () => {
    await addChallengeToHistory(sentEntry('LOCAL1'));
    await addPendingChallengeUpload({ shortCode: 'LOCAL1', code: 'LONGCODE', play, queuedAt: Date.now() });
    rpc.mockResolvedValue({ data: 'SRVCDE', error: null });
    expect(await syncPending()).toBe(true);
    expect(rpc).toHaveBeenCalledWith('flagthat_challenge_create', expect.objectContaining({ p_payload: 'LONGCODE' }));
    const [entry] = await getChallengeHistory();
    expect(entry).toMatchObject({ shortCode: 'SRVCDE', server: true, localCode: 'LOCAL1' });
    expect(await getPendingChallengeUploads()).toEqual([]);
    expect(upgradedCodeFor('LOCAL1')).toBe('SRVCDE');
    // Results sent back on an old /r/ link still find it
    expect(await updateSentChallengeWithOpponent('LOCAL1', 'Bo', 2)).toBe(true);
  });

  it('drops an offline challenge that was sent again online in the meantime', async () => {
    await addChallengeToHistory({ ...sentEntry('LOCAL2'), server: true });
    await addPendingChallengeUpload({ shortCode: 'LOCAL2', code: 'LONGCODE', play, queuedAt: Date.now() });
    await syncPending();
    expect(rpc).not.toHaveBeenCalled();
    expect(await getPendingChallengeUploads()).toEqual([]);
  });

  it('posts a kept Daily score, and lets one the server would refuse go', async () => {
    const today = getTodayDateString();
    await setPendingDailyPost({ day: today, name: 'otter-42', correct: 8, timeMs: 30000 });
    rpc.mockResolvedValue({ data: null, error: null });
    expect(await syncPending()).toBe(true);
    expect(rpc).toHaveBeenCalledWith('flagthat_daily_post', expect.objectContaining({ p_day: today, p_name: 'otter-42' }));
    expect(await getPendingDailyPost()).toBeNull();
    expect(await getPostedDay()).toBe(today);

    rpc.mockClear();
    await setPendingDailyPost({ day: dayBefore(dayBefore(today)), name: 'otter-42', correct: 8, timeMs: 30000 });
    await syncPending();
    expect(rpc).not.toHaveBeenCalled();
    expect(await getPendingDailyPost()).toBeNull();
  });
});

describe('daily days', () => {
  it('steps back over months and years', () => {
    expect(dayBefore('2026-03-01')).toBe('2026-02-28');
    expect(dayBefore('2027-01-01')).toBe('2026-12-31');
  });
  it('takes today and yesterday only', () => {
    expect(canStillPost('2026-12-10', '2026-12-10')).toBe(true);
    expect(canStillPost('2026-12-09', '2026-12-10')).toBe(true);
    expect(canStillPost('2026-12-08', '2026-12-10')).toBe(false);
  });
});

describe('board cache', () => {
  const row: ChallengePlay = { name: 'Bo', correct: 3, total: 5, timeMs: 9000, results: null, isMe: false, isHost: true };
  it('keeps the last fetch of each board, empty ones too', async () => {
    await saveChallengeBoards(new Map([['ABCDEF', [row]]]), ['ABCDEF', 'GHJKLM'], 1000);
    const cached = await getCachedChallengeBoards(['ABCDEF', 'GHJKLM', 'NOPQRS']);
    expect(cached?.savedAt).toBe(1000);
    expect(cached?.value.get('ABCDEF')).toEqual([row]);
    expect(cached?.value.get('GHJKLM')).toEqual([]);
    expect(cached?.value.has('NOPQRS')).toBe(false);
    expect(await getCachedChallengeBoards(['NOPQRS'])).toBeNull();
  });
  it('keeps one day of Today\'s board', async () => {
    const board = { rows: [], players: 0, me: null };
    await saveDailyBoardCache('2026-12-10', board, 5);
    expect(await getCachedDailyBoard('2026-12-10')).toEqual({ value: board, savedAt: 5 });
    expect(await getCachedDailyBoard('2026-12-11')).toBeNull();
  });
});

describe('pass and play', () => {
  it('ranks everyone who played, ties sharing a place', () => {
    const id = startPassPlay({ name: 'Ana', correct: 7, timeMs: 20000 });
    addPassPlayer(id, { name: 'Bo', correct: 9, timeMs: 30000 });
    addPassPlayer(id, { name: 'Cy', correct: 7, timeMs: 20000 });
    expect(passStandings(id).map((p) => [p.name, p.rank, p.turn])).toEqual([['Bo', 1, 1], ['Ana', 2, 0], ['Cy', 2, 2]]);
  });
  it('forgets an old game once a new one starts', () => {
    const old = startPassPlay({ name: 'Ana', correct: 1, timeMs: 1 });
    const id = startPassPlay({ name: 'Bo', correct: 1, timeMs: 1 });
    addPassPlayer(old, { name: 'Cy', correct: 1, timeMs: 1 });
    expect(passStandings(old)).toEqual([]);
    expect(passStandings(id)).toHaveLength(1);
  });
  it('never sends a pass-and-play round to the server', () => {
    const round = passChallenge({ hostName: 'Ana', mode: 'medium', timeLimit: 15, flagIds: ['fr'], hostResults: [{ correct: true, timeMs: 1 }], serverCode: 'ABCDEF' }, 'pass-9');
    expect(round.serverCode).toBeUndefined();
    expect(round.passPlay).toBe('pass-9');
  });
});

describe('pass and play names', () => {
  it('gives each next player a made-up name with an animal nobody in the game has', () => {
    const id = startPassPlay({ name: 'otter-4', correct: 5, timeMs: 1000 });
    const animals = new Set(['otter']);
    for (let i = 0; i < 10; i++) {
      const name = nextPassName(id);
      expect(isBoardName(name)).toBe(true);
      expect(animals.has(boardAnimal(name))).toBe(false);
      animals.add(boardAnimal(name));
      addPassPlayer(id, { name, correct: 1, timeMs: 1 });
    }
  });
});
