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

import { forgetLivePlayer, hasPlayedLive } from '../liveStats';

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
