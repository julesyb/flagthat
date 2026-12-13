import AsyncStorage from '@react-native-async-storage/async-storage';
import { getBoardName, isBoardName, BOARD_NAME_KEY } from '../boardNames';

describe('getBoardName', () => {
  beforeEach(async () => { await AsyncStorage.clear(); });

  it('gives every screen that asks at once the same new name', async () => {
    // A phone with no name yet: Live, Daily and Stats asking together used to make three
    const names = await Promise.all([getBoardName(), getBoardName(), getBoardName()]);
    expect(isBoardName(names[0])).toBe(true);
    expect(new Set(names).size).toBe(1);
    expect(await AsyncStorage.getItem(BOARD_NAME_KEY)).toBe(names[0]);
  });

  it('keeps the saved name on later asks', async () => {
    const first = await getBoardName();
    expect(await getBoardName()).toBe(first);
  });
});
