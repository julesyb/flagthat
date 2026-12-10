import * as fs from 'fs';
import * as path from 'path';
jest.mock('../supabase', () => ({ supabase: jest.fn() }));
import { BOARD_ANIMALS, SKIPPED_NUMBERS, boardNameLabel, isBoardName, makeBoardName, seededBoardName } from '../dailyBoard';
import { isNameBlocked } from '../nameFilter';
import en from '../../locales/en';
import fr from '../../locales/fr';
import es from '../../locales/es';
import de from '../../locales/de';
import ptBR from '../../locales/pt-BR';
import zh from '../../locales/zh';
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
    for (const bad of ['otter', 'otter-0', 'otter-100', 'Otter-4', 'dragon-4', 'otter-4 ', '', 'otter-69', 'otter-88', 'otter-14', 'beaver-4', 'seal-4', 'llama-4']) expect(isBoardName(bad)).toBe(false);
  });

  it('read as a word and a number', () => {
    expect(boardNameLabel('otter-42')).toBe('Otter 42');
  });

  it('never deal a number with a rude or hateful meaning', () => {
    const rand = mulberry32(5);
    for (let i = 0; i < 5000; i++) {
      expect(SKIPPED_NUMBERS).not.toContain(Number(makeBoardName(rand).split('-')[1]));
    }
    for (const n of [2, 13, 14, 18, 28, 38, 69, 88]) expect(SKIPPED_NUMBERS).toContain(n);
  });

  it('leave out animals that are rude or an insult in some language', () => {
    for (const a of ['beaver', 'seal', 'orca', 'walrus', 'camel', 'badger', 'owl', 'fox', 'llama']) {
      expect(BOARD_ANIMALS as readonly string[]).not.toContain(a);
    }
  });

  it('pass the name filter in every language', () => {
    for (const locale of [en, fr, es, de, ptBR, zh]) {
      const animals = locale.animals as Record<string, string>;
      expect(Object.keys(animals).sort()).toEqual([...BOARD_ANIMALS].sort());
      for (const word of Object.values(animals)) expect(isNameBlocked(word)).toBe(false);
    }
  });

  it('read anything else as a made-up name, never as sent', () => {
    for (const sent of ['seal-4', 'Sam Smith', 'otter-69']) {
      expect(boardNameLabel(sent)).not.toContain(sent);
      expect(isBoardName(seededBoardName(sent))).toBe(true);
      expect(seededBoardName(sent)).toBe(seededBoardName(sent));
    }
  });

  it('match the list the server accepts', () => {
    const dir = path.join(__dirname, '..', '..', '..', 'supabase', 'migrations');
    // The newest migration that sets the list is the one the server runs
    const files = fs.readdirSync(dir).filter((f) => /daily_board|board_names/.test(f)).sort();
    const sql = fs.readFileSync(path.join(dir, files[files.length - 1]), 'utf8');
    const list = /any \(array\[([\s\S]*?)\]\)/.exec(sql)?.[1] ?? '';
    const server = [...list.matchAll(/'([a-z]+)'/g)].map((m) => m[1]);
    expect(server).toEqual([...BOARD_ANIMALS]);
    // Challenge plays take the same names as the board
    const lists = [...sql.matchAll(/any \(array\[([\s\S]*?)\]\)/g)].map((m) => [...m[1].matchAll(/'([a-z]+)'/g)].map((x) => x[1]));
    for (const each of lists) expect(each).toEqual([...BOARD_ANIMALS]);
    const numbers = [...sql.matchAll(/<> all \(array\[([^\]]*)\]\)/g)].map((m) => [...m[1].matchAll(/'(\d+)'/g)].map((x) => Number(x[1])));
    expect(numbers.length).toBeGreaterThan(0);
    for (const each of numbers) expect(each).toEqual([...SKIPPED_NUMBERS]);
  });
});
