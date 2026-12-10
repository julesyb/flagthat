import AsyncStorage from '@react-native-async-storage/async-storage';
import { t } from './i18n';
import { mulberry32 } from './fakeFlags';

/*
 * Made-up player names: an animal and a number, stored as a key ("otter-42")
 * and shown in each phone's language. Used on Today's board and in live rooms,
 * so nobody types a name: nothing personal to keep and nothing rude to moderate.
 * Each phone shows the name in its own language, and classmates come from
 * everywhere, so every animal and number is checked in every language we ship
 * and the big ones we don't: no slang, insult, body shaming or hate code.
 *
 * Left out on purpose (don't add back): beaver (English slang), seal (French
 * "phoque" sounds rude, Spanish/Portuguese "foca" is a fat insult), orca and
 * walrus (fat insults), camel (German "Kamel" means idiot, Spanish "camello" a
 * dealer), badger (French "blaireau" is an insult), owl (Hindi/Urdu "ullu"
 * means fool), fox (Spanish "zorra", Chinese "狐狸精"), llama (the Chinese word
 * carries a well-known vulgar pun).
 */

/** Keep in step with the list in the flagthat_daily_board migration. */
export const BOARD_ANIMALS = [
  'otter', 'panda', 'koala', 'tiger', 'falcon', 'dolphin', 'penguin', 'lynx', 'heron',
  'bison', 'eagle', 'gecko', 'jaguar', 'kiwi', 'lemur', 'moose',
  'puffin', 'raven', 'swan', 'toucan', 'yak', 'zebra',
] as const;

/**
 * Numbers with a rude or hateful meaning somewhere. Never dealt (the server
 * refuses them too): 69; 14, 18, 28 and 88 (neo-Nazi codes); 2, 13 and 38
 * (insults in Chinese).
 */
export const SKIPPED_NUMBERS: readonly number[] = [2, 13, 14, 18, 28, 38, 69, 88];

/** A fresh name key, e.g. "otter-42", with an animal from `animals` (all of them by default). Never the same as `not`. */
export function makeBoardName(rand: () => number = Math.random, not?: string, animals: readonly string[] = BOARD_ANIMALS): string {
  for (;;) {
    const animal = animals[Math.floor(rand() * animals.length)];
    const n = 1 + Math.floor(rand() * 99);
    const key = `${animal}-${n}`;
    if (key !== not && !SKIPPED_NUMBERS.includes(n)) return key;
  }
}

const NAME_RE = /^([a-z]{2,12})-([1-9][0-9]?)$/;

export function isBoardName(key: string): boolean {
  const m = NAME_RE.exec(key);
  return !!m && (BOARD_ANIMALS as readonly string[]).includes(m[1]) && !SKIPPED_NUMBERS.includes(Number(m[2]));
}

/** A made-up name that is always the same for the same text (a player id, or a name from an older build). */
export function seededBoardName(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return makeBoardName(mulberry32(h));
}

/**
 * "otter-42" as the player reads it: "Otter 42", "Loutre 42", "水獭 42".
 * Anything else (an animal taken off the list, a typed name) reads as a
 * made-up name instead, never as it was sent.
 */
export function boardNameLabel(key: string): string {
  const m = NAME_RE.exec(isBoardName(key) ? key : seededBoardName(key));
  if (!m) return '';
  return `${t(`animals.${m[1]}`)} ${m[2]}`;
}

/** The animal in a name key: "otter" for "otter-42". */
export function boardAnimal(key: string): string {
  return key.split('-')[0];
}

/**
 * Any player name as it is shown: a made-up name in this phone's language.
 * Names typed in older builds (in links, on the server, in saved history) never
 * show as typed: your own reads as "You", anyone else's as a made-up name.
 */
export function playerLabel(name: string | null | undefined, isMe = false): string {
  if (name && isBoardName(name)) return boardNameLabel(name);
  if (isMe) return t('challenge.you');
  return boardNameLabel(name ?? '');
}

export const BOARD_NAME_KEY = '@flagsareus_board_name';
const NAME_KEY = BOARD_NAME_KEY;

/** This phone's made-up name, made on first ask. The one name for live rooms, challenges and the board. */
export async function getBoardName(): Promise<string> {
  try {
    const saved = await AsyncStorage.getItem(NAME_KEY);
    if (saved && isBoardName(saved)) return saved;
  } catch { /* fall through */ }
  const fresh = makeBoardName();
  await saveBoardName(fresh);
  return fresh;
}

export async function saveBoardName(key: string): Promise<void> {
  try { await AsyncStorage.setItem(NAME_KEY, key); } catch { /* ignore */ }
}
