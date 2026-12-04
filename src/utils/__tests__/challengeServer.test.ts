jest.mock('../supabase', () => ({ supabase: () => { throw new Error('no server in tests'); } }));
import { placesOf } from '../challengeServer';

describe('placesOf', () => {
  it('ranks more right first, then the faster round', () => {
    expect(placesOf([{ correct: 8, timeMs: 40000 }, { correct: 8, timeMs: 30000 }, { correct: 5, timeMs: 1000 }])).toEqual([2, 1, 3]);
  });

  it('shares a place on a full tie, or when a time is missing', () => {
    expect(placesOf([{ correct: 2, timeMs: 2000 }, { correct: 2, timeMs: 2000 }])).toEqual([1, 1]);
    expect(placesOf([{ correct: 6 }, { correct: 6, timeMs: 100 }, { correct: 3 }])).toEqual([1, 1, 3]);
  });
});
