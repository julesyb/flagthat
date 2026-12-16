import { countries } from '../data/countries';
import { countryNeighbors } from '../data/countryNeighbors';
import { LANDLOCKED } from '../data/generatedQuestions';
import { countryCapitals } from '../data/countryCapitals';
import { placeName } from '../data/placeNames';
import { getCountryName } from '../data/countryNames';
import { REGION_IDS, FlagItem } from '../types';
import { checkAnswer, editDistance } from './gameEngine';
import { getLocale, t } from './i18n';

/*
 * Name them all: one list ("countries starting with J", "every country that
 * borders Brazil"), typed from memory. Every list is built from country data,
 * so nothing here is hand-kept. A list has a code (a whole number) that a
 * challenge link carries, so a friend gets the same list.
 */

export type ListKind = 'letter' | 'borders' | 'landlocked' | 'islands' | 'neighbours' | 'capital' | 'language' | 'group';
export const LIST_KINDS: readonly ListKind[] = ['letter', 'capital', 'borders', 'neighbours', 'landlocked', 'islands', 'language', 'group'];

/**
 * Countries where a language is official (sole or shared). Only clear-cut
 * cases: a language with special or regional status elsewhere is left out.
 * New entries go at the end: a list's code is its place here.
 */
export const LIST_LANGUAGES: readonly { key: string; ids: readonly string[]; retired?: true }[] = [
  { key: 'spanish', ids: ['es', 'mx', 'gt', 'hn', 'sv', 'ni', 'cr', 'pa', 'cu', 'do', 'co', 've', 'ec', 'pe', 'bo', 'cl', 'ar', 'uy', 'py', 'gq'] },
  { key: 'portuguese', ids: ['pt', 'br', 'ao', 'mz', 'cv', 'gw', 'st', 'tl', 'gq'] },
  { key: 'arabic', ids: ['dz', 'bh', 'td', 'km', 'dj', 'eg', 'iq', 'jo', 'kw', 'lb', 'ly', 'mr', 'ma', 'om', 'ps', 'qa', 'sa', 'so', 'sd', 'sy', 'tn', 'ae', 'ye'] },
  { key: 'german', ids: ['de', 'at', 'ch', 'li', 'lu', 'be'] },
  { key: 'dutch', ids: ['nl', 'be', 'sr'] },
  { key: 'italian', ids: ['it', 'sm', 'ch', 'va'] },
  { key: 'russian', ids: ['ru', 'by', 'kz', 'kg'] },
  { key: 'swahili', ids: ['tz', 'ke', 'ug', 'rw'] },
  { key: 'malay', ids: ['my', 'bn', 'sg'] },
  // Too few to play since Taiwan left the game (see src/data/disputed.ts); kept so later codes keep their place
  { key: 'chinese', ids: ['cn', 'sg'], retired: true },
  { key: 'sotho', ids: ['ls', 'za', 'zw'] },
];

/**
 * Groups, alliances and shared currencies, as of 2026. New entries go at the
 * end: a list's code is its place here.
 */
export const LIST_GROUPS: readonly { key: string; ids: readonly string[] }[] = [
  { key: 'g7', ids: ['ca', 'fr', 'de', 'it', 'jp', 'gb', 'us'] },
  { key: 'g20', ids: ['ar', 'au', 'br', 'ca', 'cn', 'fr', 'de', 'in', 'id', 'it', 'jp', 'kr', 'mx', 'ru', 'sa', 'za', 'tr', 'gb', 'us'] },
  { key: 'unsc', ids: ['cn', 'fr', 'ru', 'gb', 'us'] },
  { key: 'nordic', ids: ['dk', 'fi', 'is', 'no', 'se'] },
  { key: 'euro', ids: ['at', 'be', 'bg', 'hr', 'cy', 'ee', 'fi', 'fr', 'de', 'gr', 'ie', 'it', 'lv', 'lt', 'lu', 'mt', 'nl', 'pt', 'sk', 'si', 'es'] },
  { key: 'cfa', ids: ['bj', 'bf', 'ci', 'gw', 'ml', 'ne', 'sn', 'tg', 'cm', 'cf', 'td', 'cg', 'gq', 'ga'] },
  { key: 'opec', ids: ['dz', 'cg', 'gq', 'ga', 'ir', 'iq', 'kw', 'ly', 'ng', 'sa', 'ae', 've'] },
  { key: 'brics', ids: ['br', 'ru', 'in', 'cn', 'za', 'eg', 'et', 'ir', 'ae', 'id'] },
  { key: 'asean', ids: ['bn', 'kh', 'id', 'la', 'my', 'mm', 'ph', 'sg', 'th', 'vn', 'tl'] },
  { key: 'gulf', ids: ['bh', 'kw', 'om', 'qa', 'sa', 'ae'] },
  { key: 'realms', ids: ['gb', 'ag', 'au', 'bs', 'bz', 'ca', 'gd', 'jm', 'nz', 'pg', 'kn', 'lc', 'vc', 'sb', 'tv'] },
  { key: 'olympics', ids: ['gr', 'fr', 'us', 'gb', 'se', 'be', 'nl', 'de', 'fi', 'au', 'it', 'jp', 'mx', 'ca', 'ru', 'kr', 'es', 'cn', 'br'] },
];

/** The smallest and largest list worth playing. */
export const LIST_MIN = 3;
export const LIST_MAX = 25;

export interface ListSpec {
  kind: ListKind;
  /** letter, capital: 0-25 (a-z); borders: the country's id as a number; landlocked/islands: region index; neighbours: the count; language, group: index in LIST_LANGUAGES / LIST_GROUPS */
  param: number;
}

export interface GameList {
  spec: ListSpec;
  code: number;
  prompt: string;
  /** Country ids, in a fixed order (alphabetical in the player's language, or the host's order in a challenge) */
  answers: string[];
}

const KIND_DIGIT: Record<ListKind, number> = { letter: 1, borders: 2, landlocked: 3, islands: 4, neighbours: 5, capital: 6, language: 7, group: 8 };
const DIGIT_KIND = new Map(Object.entries(KIND_DIGIT).map(([k, d]) => [d, k as ListKind]));

export const listCode = (spec: ListSpec): number => KIND_DIGIT[spec.kind] * 1000 + spec.param;

export function specFromCode(code: number): ListSpec | null {
  if (!Number.isInteger(code) || code < 0) return null;
  const kind = DIGIT_KIND.get(Math.floor(code / 1000));
  return kind ? { kind, param: code % 1000 } : null;
}

const byId = new Map(countries.map((c) => [c.id, c]));
const idToNum = (id: string) => (id.charCodeAt(0) - 97) * 26 + (id.charCodeAt(1) - 97);
const numToId = (n: number) => String.fromCharCode(97 + Math.floor(n / 26), 97 + (n % 26));

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’]/g, "'").replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim();
const nameOf = (c: FlagItem) => getCountryName(c.id, c.name);
const regionOf = (c: FlagItem) => REGION_IDS.find((r) => c.tags.includes(r));

/** Starting letters only make sense where names are written in letters. */
export const lettersAvailable = () => getLocale() !== 'zh';

function answersFor(spec: ListSpec): string[] {
  switch (spec.kind) {
    case 'letter': {
      const letter = String.fromCharCode(97 + spec.param);
      return countries.filter((c) => plain(nameOf(c)).startsWith(letter)).map((c) => c.id);
    }
    case 'borders':
      return (countryNeighbors[numToId(spec.param)] ?? []).filter((id) => byId.has(id));
    case 'landlocked': {
      const region = REGION_IDS[spec.param];
      return countries.filter((c) => LANDLOCKED.has(c.id) && regionOf(c) === region).map((c) => c.id);
    }
    case 'islands': {
      const region = REGION_IDS[spec.param];
      // Australia is a continent, not an island country
      return countries.filter((c) => c.tags.includes('island_nations') && c.id !== 'au' && regionOf(c) === region).map((c) => c.id);
    }
    case 'neighbours':
      return countries.filter((c) => (countryNeighbors[c.id]?.length ?? 0) >= spec.param).map((c) => c.id);
    case 'capital': {
      // The capital as the player reads it (München, not Munich), so the letter matches what they see
      const letter = String.fromCharCode(97 + spec.param);
      return countries.filter((c) => countryCapitals[c.id] && plain(placeName(countryCapitals[c.id])).startsWith(letter)).map((c) => c.id);
    }
    case 'language':
      return [...(LIST_LANGUAGES[spec.param]?.ids ?? [])];
    case 'group':
      return [...(LIST_GROUPS[spec.param]?.ids ?? [])];
  }
}

function promptFor(spec: ListSpec): string {
  switch (spec.kind) {
    case 'letter': return t('list.startsWith', { letter: String.fromCharCode(65 + spec.param) });
    case 'borders': {
      const c = byId.get(numToId(spec.param));
      return t('list.borders', { country: c ? nameOf(c) : '' });
    }
    case 'landlocked': return t('list.landlocked', { region: t(`categories.${REGION_IDS[spec.param]}`) });
    case 'islands': return t('list.islands', { region: t(`categories.${REGION_IDS[spec.param]}`) });
    case 'neighbours': return t('list.neighbours', { count: spec.param });
    case 'capital': return t('list.capitalStarts', { letter: String.fromCharCode(65 + spec.param) });
    case 'language': return t('list.language', { language: t(`list.lang.${LIST_LANGUAGES[spec.param].key}`) });
    case 'group': return t(`list.group.${LIST_GROUPS[spec.param].key}`);
  }
}

/** A list from its spec, with its answers in the player's alphabetical order. Null if it can't be played. */
export function buildList(spec: ListSpec, answers?: string[]): GameList | null {
  if (spec.kind === 'borders' && !byId.has(numToId(spec.param))) return null;
  if ((spec.kind === 'landlocked' || spec.kind === 'islands') && !REGION_IDS[spec.param]) return null;
  if ((spec.kind === 'letter' || spec.kind === 'capital') && spec.param > 25) return null;
  if (spec.kind === 'language' && !LIST_LANGUAGES[spec.param]) return null;
  if (spec.kind === 'group' && !LIST_GROUPS[spec.param]) return null;
  // A challenge brings its own answers, so a friend names exactly the same countries
  const ids = (answers ?? answersFor(spec)).filter((id) => byId.has(id));
  if (ids.length === 0) return null;
  // A challenge keeps the host's order, so each answer lines up with theirs
  const ordered = answers ? ids : [...ids].sort((a, b) => nameOf(byId.get(a)!).localeCompare(nameOf(byId.get(b)!)));
  return { spec, code: listCode(spec), prompt: promptFor(spec), answers: ordered };
}

/** Every list worth playing of the given kinds, in the player's language. */
export function allListSpecs(kinds: readonly ListKind[] = LIST_KINDS): ListSpec[] {
  const specs: ListSpec[] = [];
  for (const kind of kinds) {
    if (kind === 'letter' && lettersAvailable()) for (let i = 0; i < 26; i++) specs.push({ kind, param: i });
    if (kind === 'borders') for (const c of countries) if (countryNeighbors[c.id]) specs.push({ kind, param: idToNum(c.id) });
    if (kind === 'landlocked' || kind === 'islands') REGION_IDS.forEach((_, i) => specs.push({ kind, param: i }));
    if (kind === 'neighbours') for (let n = 4; n <= 10; n++) specs.push({ kind, param: n });
    if (kind === 'capital' && lettersAvailable()) for (let i = 0; i < 26; i++) specs.push({ kind, param: i });
    if (kind === 'language') LIST_LANGUAGES.forEach((_, i) => specs.push({ kind, param: i }));
    if (kind === 'group') LIST_GROUPS.forEach((_, i) => specs.push({ kind, param: i }));
  }
  return specs.filter((s) => {
    const n = answersFor(s).length;
    return n >= LIST_MIN && n <= LIST_MAX;
  });
}

/**
 * A list to play, of one kind or any. `recent` is the codes played before,
 * oldest first: a list not played yet if there is one, else one from the
 * older half of those played, so the last lists never come straight back.
 */
export function pickList(kind: ListKind | 'all', recent: readonly number[] = [], rand: () => number = Math.random): GameList | null {
  const specs = allListSpecs(kind === 'all' ? LIST_KINDS : [kind]);
  if (specs.length === 0) return null;
  const age = new Map(recent.map((code, i) => [code, i]));
  const fresh = specs.filter((s) => !age.has(listCode(s)));
  const byAge = [...specs].sort((a, b) => age.get(listCode(a))! - age.get(listCode(b))!);
  const pool = fresh.length > 0 ? fresh : byAge.slice(0, Math.ceil(byAge.length / 2));
  // Any kind: pick the kind first, so 84 borders lists don't drown out 5 landlocked ones
  const kinds = [...new Set(pool.map((s) => s.kind))];
  const k = kinds[Math.floor(rand() * kinds.length)];
  const ofKind = pool.filter((s) => s.kind === k);
  return buildList(ofKind[Math.floor(rand() * ofKind.length)]);
}

export type GuessOutcome =
  | { status: 'found'; id: string }
  | { status: 'already'; id: string }
  | { status: 'notOnList' };

/** The country a typed name means, if any: an exact name first, then a small slip. */
function countryFor(text: string, exactOnly: boolean): FlagItem | null {
  const typed = plain(text);
  if (!typed) return null;
  const exact = countries.find((c) => plain(c.name) === typed || plain(nameOf(c)) === typed);
  if (exactOnly) {
    // "Niger" waits for Enter: it may still become "Nigeria"
    const longer = countries.some((c) => [c.name, nameOf(c)].some((n) => { const p = plain(n); return p !== typed && p.startsWith(typed); }));
    return exact && !longer ? exact : null;
  }
  if (exact) return exact;
  // Of the names it could be a slip of, the nearest ("Nigera" is Nigeria, not Niger)
  const distanceTo = (c: FlagItem) => Math.min(editDistance(typed, plain(c.name)), editDistance(typed, plain(nameOf(c))));
  let best: FlagItem | null = null;
  let bestDistance = Infinity;
  for (const c of countries) {
    if (!checkAnswer(text, c.name)) continue;
    const d = distanceTo(c);
    if (d < bestDistance) { best = c; bestDistance = d; }
  }
  return best;
}

/**
 * Checks a typed name against the list. `exactOnly` is for checking while
 * typing: the name counts as soon as it is spelled out, without a slip.
 */
export function guessList(list: GameList, found: ReadonlySet<string>, text: string, exactOnly = false): GuessOutcome | null {
  const c = countryFor(text, exactOnly);
  if (!c) return exactOnly ? null : { status: 'notOnList' };
  if (!list.answers.includes(c.id)) return exactOnly ? null : { status: 'notOnList' };
  return found.has(c.id) ? (exactOnly ? null : { status: 'already', id: c.id }) : { status: 'found', id: c.id };
}

/**
 * Each name's time as the gap since the one named before it (the first since
 * the start), so a round's times add up to when its last name was found. That
 * total is the round's time, and settles a tie on names in a challenge.
 */
export function listGaps(foundAt: ReadonlyMap<string, number>, startedAt: number): Map<string, number> {
  const gaps = new Map<string, number>();
  let prev = startedAt;
  for (const [id, at] of [...foundAt].sort((a, b) => a[1] - b[1])) {
    gaps.set(id, Math.max(0, at - prev));
    prev = at;
  }
  return gaps;
}
