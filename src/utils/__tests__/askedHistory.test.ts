/**
 * Questions asked lately: every game that doesn't deal flag rounds keeps what
 * it asked on the phone, so the next rounds (after a restart too) bring what
 * hasn't come up for longest.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { freshFirst } from '../random';

const id = (x: string) => x;

/** A fresh launch: nothing in memory, the phone's storage as it was. */
async function relaunch(): Promise<void> {
  await new Promise((r) => setTimeout(r, 0));
  const { default: before } = await import('@react-native-async-storage/async-storage');
  const keys = await before.getAllKeys();
  const saved = await Promise.all(keys.map(async (k) => [k, await before.getItem(k)] as const));
  jest.resetModules();
  const { default: after } = await import('@react-native-async-storage/async-storage');
  for (const [k, v] of saved) if (v !== null) await after.setItem(k, v);
}

describe('freshFirst', () => {
  it('deals what was never asked first', () => {
    const order = freshFirst(['a', 'b', 'c', 'd'], id, ['a', 'c']);
    expect(order.slice(0, 2).sort()).toEqual(['b', 'd']);
  });

  it('keeps the newest half of what was asked at the back, newest last', () => {
    const asked = ['a', 'b', 'c', 'd', 'e', 'f'];
    for (let i = 0; i < 20; i++) {
      const order = freshFirst(asked, id, asked);
      expect(order.slice(0, 3).sort()).toEqual(['a', 'b', 'c']);
      expect(order.slice(3)).toEqual(['d', 'e', 'f']);
    }
  });

  it('keeps everything in the pool and nothing else', () => {
    expect(freshFirst(['x', 'y'], id, ['z', 'y']).sort()).toEqual(['x', 'y']);
  });
});

describe('saved across launches', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.resetModules();
  });

  it('records what a game asked and reads it back after a restart', async () => {
    const storage = await import('../storage');
    storage.recordAsked('list', ['3', '7']);
    storage.recordAsked('list', ['3']);
    expect(storage.getAskedSync('list')).toEqual(['7', '3']);
    await relaunch();
    const restarted = await import('../storage');
    expect(restarted.getAskedSync('list')).toEqual([]);
    await restarted.primeAskedCache();
    expect(restarted.getAskedSync('list')).toEqual(['7', '3']);
    expect(restarted.getAskedSync('describe')).toEqual([]);
  });

  it('GeoFacts never repeats a question until the bank has gone round, even after a restart', async () => {
    const first = await import('../../data/facts');
    const bank = first.getGeoQuizBankSize('hard', 'history');
    const rounds = Math.floor(bank / 5) - 1;
    const seen = new Set<string>();
    const half = Math.max(1, Math.floor(rounds / 2));
    for (let i = 0; i < half; i++) {
      for (const q of first.generateGeoQuiz(5, undefined, 'hard', 'history')) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
      }
    }
    await relaunch();
    const storage = await import('../storage');
    await storage.primeAskedCache();
    const facts = await import('../../data/facts');
    for (let i = half; i < rounds; i++) {
      for (const q of facts.generateGeoQuiz(5, undefined, 'hard', 'history')) {
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
      }
    }
  });

  it('Mixed draws only what it shows, so nothing is skipped unseen', async () => {
    const storage = await import('../storage');
    const facts = await import('../../data/facts');
    const round = facts.generateGeoQuiz(10, undefined, 'mixed', 'history');
    expect(storage.getAskedSync('geofacts')).toHaveLength(round.length);
  });

  it("a friend's challenge counts as seen for the next solo round", async () => {
    const storage = await import('../storage');
    const facts = await import('../../data/facts');
    const bank = facts.getGeoQuizBankSize('medium', 'history');
    const challenge = facts.generateSeededGeoQuiz(10, 12345, 'medium', 'history');
    facts.markGeoQuizAsked(challenge);
    expect(storage.getAskedSync('geofacts')).toHaveLength(challenge.length);
    const ids = new Set(challenge.map((q) => q.id));
    const solo = facts.generateGeoQuiz(Math.min(10, bank - challenge.length), undefined, 'medium', 'history');
    for (const q of solo) expect(ids.has(q.id)).toBe(false);
  });
});
