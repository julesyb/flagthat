// Only the pure key mapping is tested here; the hooks it sits beside need navigation
jest.mock('../useKeyShortcuts', () => ({ useKeyShortcuts: () => {} }));
jest.mock('../useSwipe', () => ({ useSwipe: () => ({}) }));
jest.mock('../../utils/feedback', () => ({ hapticTap: () => {} }));

import { pickIndexFromKey } from '../useGameControls';

describe('pickIndexFromKey', () => {
  it('picks 1-9 and A-I for up to nine answers', () => {
    expect(pickIndexFromKey('1', 4)).toBe(0);
    expect(pickIndexFromKey('d', 4)).toBe(3);
    expect(pickIndexFromKey('e', 4)).toBeNull();
  });

  it('reaches every answer past nine with letters', () => {
    expect(pickIndexFromKey('j', 12)).toBe(9);
    expect(pickIndexFromKey('L', 12)).toBe(11);
    expect(pickIndexFromKey('m', 12)).toBeNull();
    expect(pickIndexFromKey('9', 12)).toBe(8);
  });
});
