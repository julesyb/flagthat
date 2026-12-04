import { countries } from '../countries';
import { countryCapitals } from '../countryCapitals';
import { countryLargestCities } from '../countryLargestCities';
import { countryPopulation } from '../countryPopulation';

const ids = countries.map((c) => c.id);

describe('country profiles', () => {
  it('every country has its largest cities, one to five, no repeats', () => {
    for (const id of ids) {
      const cities = countryLargestCities[id] ?? [];
      expect({ id, ok: cities.length >= 1 && cities.length <= 5 && new Set(cities).size === cities.length }).toEqual({ id, ok: true });
    }
    expect(Object.keys(countryLargestCities).filter((id) => !ids.includes(id))).toEqual([]);
  });

  it('a country with one city lists its capital', () => {
    const lone = ids.filter((id) => countryLargestCities[id].length === 1 && countryLargestCities[id][0] !== countryCapitals[id]);
    expect(lone).toEqual([]);
  });

  it('every country has a population, rounded to three figures', () => {
    for (const id of ids) {
      const n = countryPopulation[id];
      expect({ id, ok: n > 0 && Number(n.toPrecision(3)) === n }).toEqual({ id, ok: true });
    }
  });

  it('India has more people than China, as the facts say', () => {
    expect(countryPopulation.in).toBeGreaterThan(countryPopulation.cn);
  });
});
