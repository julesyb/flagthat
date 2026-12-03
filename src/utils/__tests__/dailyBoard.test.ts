import * as fs from 'fs';
import * as path from 'path';
jest.mock('../supabase', () => ({ supabase: jest.fn() }));
import { BOARD_ANIMALS, boardNameLabel, isBoardName, makeBoardName } from '../dailyBoard';
import { mulberry32 } from '../fakeFlags';

describe('board names', () => {
  it('are an animal from the list and a number from 1 to 99', () => {
    const rand = mulberry32(3);
    for (let i = 0; i < 2000; i++) {
      const key = makeBoardName(rand);
      expect(isBoardName(key)).toBe(true);
      const n = Number(key.split('-')[1]);
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(99);
    }
  });

  it('never repeat the one being replaced', () => {
    const rand = mulberry32(9);
    for (let i = 0; i < 200; i++) expect(makeBoardName(rand, 'otter-42')).not.toBe('otter-42');
  });

  it('reject anything typed by hand', () => {
    for (const bad of ['otter', 'otter-0', 'otter-100', 'Otter-4', 'dragon-4', 'otter-4 ', '', 'otter-69', 'beaver-4']) expect(isBoardName(bad)).toBe(false);
  });

  it('read as a word and a number', () => {
    expect(boardNameLabel('otter-42')).toBe('Otter 42');
  });

  it('match the list the server accepts', () => {
    const dir = path.join(__dirname, '..', '..', '..', 'supabase', 'migrations');
    // The newest migration that sets the list is the one the server runs
    const files = fs.readdirSync(dir).filter((f) => /daily_board|board_names/.test(f)).sort();
    const sql = fs.readFileSync(path.join(dir, files[files.length - 1]), 'utf8');
    const list = /any \(array\[([\s\S]*?)\]\)/.exec(sql)?.[1] ?? '';
    const server = [...list.matchAll(/'([a-z]+)'/g)].map((m) => m[1]);
    expect(server).toEqual([...BOARD_ANIMALS]);
  });
});
