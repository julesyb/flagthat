import { countries } from '../countries';
import { countryCapitals } from '../countryCapitals';
import { countryLargestCities } from '../countryLargestCities';
import { countryPopulation } from '../countryPopulation';
import { countriesNamedIn, factsForCountry } from '../countryFacts';
import { FACT_POOL } from '../factPool';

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

describe('facts by country', () => {
  it('matches the longest name, so Niger never matches inside Nigeria', () => {
    expect([...countriesNamedIn('Nigeria and Papua New Guinea')].sort()).toEqual(['ng', 'pg']);
    expect([...countriesNamedIn('Niger and South Sudan')].sort()).toEqual(['ne', 'ss']);
  });

  it('one fact can belong to several countries', () => {
    const rome = FACT_POOL.find((f) => f.id === 'rome_country_inside')!;
    expect(factsForCountry('it')).toContain(rome);
    expect(factsForCountry('va')).toContain(rome);
  });

  it('a fact belongs to the country it shows and the country that answers it', () => {
    for (const f of FACT_POOL) {
      if (f.flag) expect(factsForCountry(f.flag)).toContain(f);
      if (f.c) expect(factsForCountry(f.c[0])).toContain(f);
    }
  });
});
