import { CategoryId } from '../types';
import { getFlagsForCategory } from '../data';
import { countryNeighbors } from '../data/countryNeighbors';

/** A region or theme needs at least this many countries to make a Neighbours round. */
export const MIN_NEIGHBOR_POOL = 5;

/** Countries in a region or theme with at least two neighbours we have flags for. */
export function getNeighborPool(category: CategoryId): string[] {
  const all = getFlagsForCategory('all');
  const known = new Set(all.map((f) => f.id));
  return getFlagsForCategory(category)
    .map((f) => f.id)
    .filter((id) => (countryNeighbors[id] ?? []).filter((n) => known.has(n)).length >= 2);
}
