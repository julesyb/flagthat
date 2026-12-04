const store = new Map<string, string>();
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(async (k: string) => store.get(k) ?? null),
  setItem: jest.fn(async (k: string, v: string) => { store.set(k, v); }),
  removeItem: jest.fn(async (k: string) => { store.delete(k); }),
  multiRemove: jest.fn(async (ks: string[]) => { ks.forEach((k) => store.delete(k)); }),
}));
const rpc = jest.fn();
jest.mock('../supabase', () => ({ supabase: () => ({ rpc }) }));
jest.mock('../i18n', () => ({ t: (k: string) => k }));

import { forgetLivePlayer, hasPlayedLive, recordLiveGame } from '../liveStats';

const PLAYED = '@flagsareus_played_live';

beforeEach(() => { store.clear(); rpc.mockReset(); });

describe('forgetLivePlayer', () => {
  it('keeps the flags when the server call fails, so the next Reset asks again', async () => {
    store.set(PLAYED, '1');
    rpc.mockResolvedValue({ data: null, error: { message: 'offline' } });
    await expect(forgetLivePlayer('p1')).rejects.toThrow('offline');
    expect(await hasPlayedLive()).toBe(true);
  });

  it('clears the flags once the server forgot, sending the secret', async () => {
    store.set(PLAYED, '1');
    rpc.mockResolvedValue({ data: null, error: null });
    await forgetLivePlayer('p1');
    expect(await hasPlayedLive()).toBe(false);
    expect(rpc).toHaveBeenCalledWith('flagthat_forget', expect.objectContaining({ p_player_id: 'p1', p_secret: expect.any(String) }));
  });
});

describe('recordLiveGame', () => {
  it('sends the device id and secret, and fails when the server refuses', async () => {
    rpc.mockResolvedValue({ data: null, error: { message: 'bad player' } });
    const row = { player: { id: 'dev1.abc', name: 'A', host: true }, points: 1, right: 1, answered: 1, avgRightMs: 1, avgWrongMs: null, rank: 1 };
    await expect(recordLiveGame('round1', 'ABCDE', 1, [row], 'dev1.abc')).rejects.toThrow('bad player');
    expect(rpc).toHaveBeenCalledWith('flagthat_record_game', expect.objectContaining({
      p_player_id: 'dev1', p_secret: expect.any(String),
      p_players: [expect.objectContaining({ player_id: 'dev1' })],
    }));
  });
});
