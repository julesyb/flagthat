import { CategoryId, FlagItem, isFlagSet } from '../types';
import { countries } from './countries';
import { EXTRA_FLAGS } from './extraFlags';
import { twinPairs } from './countryAliases';

export function getFlagsForCategory(categoryId: CategoryId): FlagItem[] {
  if (categoryId === 'all') return countries;
  // A set beyond the 195 countries (territories, US states...)
  if (isFlagSet(categoryId)) return EXTRA_FLAGS.filter((flag) => flag.tags.includes(categoryId));
  return countries.filter((flag) => flag.tags.includes(categoryId));
}

export function getAllFlags(): FlagItem[] {
  return countries;
}

export function getCategoryCount(categoryId: CategoryId): number {
  return getFlagsForCategory(categoryId).length;
}

// Answers are names, so a pick from a set (territories, states) is looked up here
// too. Countries first; a set's names never repeat a country's (extraFlags.ts)
const flagByName = new Map<string, FlagItem>([...EXTRA_FLAGS, ...countries].map((c) => [c.name, c]));

const flagById = new Map<string, FlagItem>(countries.map((c) => [c.id, c]));

/** Countries only: the atlas, weak flags, challenges and Country pages are about the 195. */
export function getFlagById(id: string): FlagItem | undefined {
  return flagById.get(id.toLowerCase());
}

export function getFlagByName(name: string): FlagItem | undefined {
  return flagByName.get(name);
}

export { countries, twinPairs };
