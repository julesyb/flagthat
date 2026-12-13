import AsyncStorage from '@react-native-async-storage/async-storage';

const callServer = jest.fn();
jest.mock('../server', () => ({ callServer: (...args: unknown[]) => callServer(...args) }));

import { loadDailyBoard, postDailyScore } from '../dailyBoard';

const row = { rank: 1, name: 'otter-42', correct: 9, time_ms: 30000, players: 12 };

describe('looking at the Daily board', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    callServer.mockReset();
  });

  it('sends nothing about a phone that never posted', async () => {
    callServer.mockResolvedValue([row]);
    const getId = jest.fn(async () => 'me');
    const board = await loadDailyBoard('2026-12-13', getId);
    expect(callServer).toHaveBeenCalledWith('flagthat_daily_top', { p_day: '2026-12-13' });
    expect(getId).not.toHaveBeenCalled();
    expect(board).toEqual({
      rows: [{ rank: 1, name: 'otter-42', correct: 9, timeMs: 30000, isMe: false }],
      players: 12,
      me: null,
    });
  });

  it('asks as the player once the phone has posted, so its own row comes back', async () => {
    callServer.mockResolvedValue(null);
    await postDailyScore('2026-12-12', 'me', 'otter-42', 9, 30000);
    callServer.mockResolvedValue([{ ...row, is_me: true }]);
    const board = await loadDailyBoard('2026-12-13', async () => 'me');
    expect(callServer).toHaveBeenLastCalledWith('flagthat_daily_board', { p_day: '2026-12-13' }, 'me');
    expect(board.me?.rank).toBe(1);
  });

  it('reads a day nobody has posted as an empty board', async () => {
    callServer.mockResolvedValue([]);
    expect(await loadDailyBoard('2026-12-13', async () => 'me')).toEqual({ rows: [], players: 0, me: null });
  });
});
