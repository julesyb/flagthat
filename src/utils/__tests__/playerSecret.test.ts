const store = new Map<string, string>();
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(async (k: string) => store.get(k) ?? null),
  setItem: jest.fn(async (k: string, v: string) => { store.set(k, v); }),
}));

import { makePlayerSecret, isPlayerSecret, getPlayerSecret } from '../playerSecret';

describe('player secret', () => {
  it('is long, plain letters and digits, and different each time', () => {
    const a = makePlayerSecret();
    const b = makePlayerSecret();
    expect(a).toMatch(/^[A-Za-z0-9]{40}$/);
    expect(isPlayerSecret(a)).toBe(true);
    expect(a).not.toBe(b);
  });

  it('skips bytes that would bias the letters', () => {
    let n = 0;
    const s = makePlayerSecret((bytes) => { for (let i = 0; i < bytes.length; i++) bytes[i] = n++ % 2 ? 255 : 0; });
    expect(s).toBe('A'.repeat(40));
  });

  it('rejects anything short or odd', () => {
    expect(isPlayerSecret('abc')).toBe(false);
    expect(isPlayerSecret(null)).toBe(false);
    expect(isPlayerSecret('a'.repeat(31) + '!')).toBe(false);
  });

  it('is made once and kept', async () => {
    const first = await getPlayerSecret();
    expect(store.get('@flagsareus_player_secret')).toBe(first);
    expect(await getPlayerSecret()).toBe(first);
  });
});
