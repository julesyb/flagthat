import { countryNeighbors } from './countryNeighbors';

/*
 * Disputed places. Players come from every background, so Flag That takes no
 * side: it follows the UN, and asks no question and shows no fact about a
 * place whose status, capital or borders are in dispute. Its flag can still
 * come up in a flag round.
 */

/** Places whose status is disputed: Taiwan, Kosovo and Palestine. */
export const DISPUTED_COUNTRIES: ReadonlySet<string> = new Set(['tw', 'xk', 'ps']);

/** Countries whose capital is disputed: Israel and Palestine both claim Jerusalem, which the UN does not recognise as either's. */
export const DISPUTED_CAPITALS: ReadonlySet<string> = new Set(['il', 'ps']);

/** Disputed places by name. A curated fact that mentions one is left out (English text; every language translates the same facts). */
export const DISPUTED_PLACE_NAMES: readonly string[] = [
  'Taiwan', 'Formosa', 'Kosovo', 'Palestine', 'Palestinian', 'Gaza', 'West Bank', 'Jerusalem', 'Golan',
  'Western Sahara', 'Sahrawi', 'Crimea', 'Donbas', 'Kashmir', 'Aksai Chin', 'Arunachal', 'Tibet',
  'Northern Cyprus', 'Falkland', 'Malvinas', 'Abkhazia', 'South Ossetia', 'Transnistria', 'Somaliland',
  'Nagorno', 'Karabakh', 'Artsakh', 'Spratly', 'Paracel', 'South China Sea', 'Senkaku', 'Diaoyu', 'Kuril',
  'Dokdo', 'Takeshima', 'Essequibo', 'Chagos',
];

const PLACE_RE = new RegExp(`\\b(${DISPUTED_PLACE_NAMES.join('|')})`, 'i');

export function isDisputed(id: string): boolean {
  return DISPUTED_COUNTRIES.has(id);
}

/** No capital question for these, and their capital is never a wrong answer. */
export function hasDisputedCapital(id: string): boolean {
  return isDisputed(id) || DISPUTED_CAPITALS.has(id);
}

/** A border question about this country would name a disputed place: it is one, or it borders one. */
export function hasDisputedBorder(id: string): boolean {
  return isDisputed(id) || (countryNeighbors[id] ?? []).some(isDisputed);
}

/** Whether some text names a disputed place. */
export function mentionsDisputedPlace(...texts: (string | undefined)[]): boolean {
  return texts.some((s) => !!s && PLACE_RE.test(s));
}
