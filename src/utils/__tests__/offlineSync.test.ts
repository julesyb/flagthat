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
import { callServer, isLastingRefusal, ServerRefusal } from '../server';
import { syncPending, onSynced, upgradedCodeFor } from '../offlineSync';
import {
  addChallengeToHistory, getChallengeHistory, addPendingChallengePlay, getPendingChallengePlays,
  addPendingChallengeUpload, getPendingChallengeUploads, setPendingDailyPost, getPendingDailyPost,
  updateSentChallengeWithOpponent, ChallengeHistoryEntry,
} from '../storage';
import { getPostedDay, dayBefore, canStillPost } from '../dailyBoard';
import { getTodayDateString } from '../gameEngine';
import { saveChallengeBoards, getCachedChallengeBoards, saveDailyBoardCache, getCachedDailyBoard } from '../boardCache';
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

  it('tells a lasting refusal from a lost connection or a busy server', async () => {
    expect(isLastingRefusal({ code: 'P0001', message: 'no such challenge' })).toBe(true);
    expect(isLastingRefusal({ code: 'P0001', message: 'bad player' })).toBe(true);
    expect(isLastingRefusal({ code: '23514', message: 'check' })).toBe(true);
    expect(isLastingRefusal({ code: 'P0001', message: 'too many challenges today' })).toBe(false);
    expect(isLastingRefusal({ code: '', message: 'FetchError: Network request failed' })).toBe(false);
    expect(isLastingRefusal({ code: 'PGRST301', message: 'down' })).toBe(false);
    rpc.mockResolvedValueOnce({ data: null, error: { code: 'P0001', message: 'bad total' } });
    await expect(callServer('flagthat_challenge_get', { p_code: 'ABCDEF' })).rejects.toBeInstanceOf(ServerRefusal);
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

  it('drops a play the server refuses for good, and keeps one it may take later', async () => {
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() });
    await addPendingChallengePlay({ code: 'GHJKLM', play, queuedAt: Date.now() });
    rpc.mockImplementation(async (_fn: string, args: { p_code: string }) => ({
      data: null,
      error: args.p_code === 'ABCDEF' ? { code: 'P0001', message: 'no such challenge' } : { code: '', message: 'FetchError: offline' },
    }));
    expect(await syncPending()).toBe(false);
    expect((await getPendingChallengePlays()).map((p) => p.code)).toEqual(['GHJKLM']);
  });

  it('sends a made-up name, never a typed or empty one', async () => {
    await addPendingChallengePlay({ code: 'ABCDEF', play, queuedAt: Date.now() });
    await addPendingChallengePlay({ code: 'GHJKLM', play: { ...play, name: 'otter-42' }, queuedAt: Date.now() });
    rpc.mockResolvedValue({ data: null, error: null });
    await syncPending();
    const names = rpc.mock.calls.map(([, args]) => (args as { p_name: string }).p_name);
    expect(names[0]).toMatch(/^[a-z]+-[0-9]+$/);
    expect(names[0]).not.toBe('Ana');
    expect(names[1]).toBe('otter-42');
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
    // Today and yesterday are kept; a third day pushes the oldest out
    await saveDailyBoardCache('2026-12-11', board, 6);
    expect(await getCachedDailyBoard('2026-12-10')).toEqual({ value: board, savedAt: 5 });
    await saveDailyBoardCache('2026-12-12', board, 7);
    expect(await getCachedDailyBoard('2026-12-10')).toBeNull();
    expect(await getCachedDailyBoard('2026-12-11')).toEqual({ value: board, savedAt: 6 });
  });
});
