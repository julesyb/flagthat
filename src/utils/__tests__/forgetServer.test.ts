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

import { forgetServerData } from '../forgetServer';
import { hasUsedChallengeServer } from '../challengeServer';

const USED = '@flagsareus_challenge_server';

beforeEach(() => { store.clear(); rpc.mockReset(); });

describe('forgetServerData', () => {
  it('asks nothing of the server when this phone never used it', async () => {
    await forgetServerData('p1');
    expect(rpc).not.toHaveBeenCalled();
  });

  it('keeps the flags when the server call fails, so the next Reset asks again', async () => {
    store.set(USED, '1');
    rpc.mockResolvedValue({ data: null, error: { message: 'offline' } });
    await expect(forgetServerData('p1')).rejects.toThrow('offline');
    expect(await hasUsedChallengeServer()).toBe(true);
  });

  it('clears the flags once the server forgot, sending the secret', async () => {
    store.set(USED, '1');
    rpc.mockResolvedValue({ data: null, error: null });
    await forgetServerData('p1');
    expect(await hasUsedChallengeServer()).toBe(false);
    expect(rpc).toHaveBeenCalledWith('flagthat_forget', expect.objectContaining({ p_player_id: 'p1', p_secret: expect.any(String) }));
  });
});
