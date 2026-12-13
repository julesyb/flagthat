import { countryNeighbors } from './countryNeighbors';

/*
 * Disputed places. Players come from every background, so Flag That takes no
 * side: it follows the UN, and asks no question and shows no fact about a
 * place whose status, capital or borders are in dispute.
 *
 * The countries in the game are the UN's 193 members and 2 observer states
 * (Palestine, Vatican City). Taiwan and Kosovo were taken out: they stay here
 * so any fact naming them stays out too, and the daily schedule keeps their
 * old place (RETIRED_FLAGS in gameEngine.ts). Palestine's flag still comes up
 * in flag rounds, with no fact or question about it.
 */

/** Places whose status is disputed: Taiwan and Kosovo (not in the game) and Palestine. */
export const DISPUTED_COUNTRIES: ReadonlySet<string> = new Set(['tw', 'xk', 'ps']);

/** Countries whose capital is disputed: Israel and Palestine both claim Jerusalem, which the UN does not recognise as either's. */
export const DISPUTED_CAPITALS: ReadonlySet<string> = new Set(['il', 'ps']);

/**
 * Countries whose outline on a map depends on whose claim is drawn (Kashmir,
 * Crimea, Western Sahara, Kosovo, the north of Cyprus, Somaliland, the
 * occupied territories). Their shape is never a question (Where am I?).
 */
export const DISPUTED_OUTLINES: ReadonlySet<string> = new Set(['il', 'ps', 'rs', 'ma', 'cy', 'so', 'ua', 'ru', 'in', 'pk']);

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

/** The country's outline is itself in dispute, so its shape is never asked. */
export function hasDisputedOutline(id: string): boolean {
  return isDisputed(id) || DISPUTED_OUTLINES.has(id);
}

/** Whether some text names a disputed place. */
export function mentionsDisputedPlace(...texts: (string | undefined)[]): boolean {
  return texts.some((s) => !!s && PLACE_RE.test(s));
}
