import { PLACE_NAMES } from '../placeNames';
import { countryCapitals } from '../countryCapitals';
import { countryCities } from '../countryCities';
import { countryLargestCities } from '../countryLargestCities';

const SOURCE_NAMES = new Set<string>([
  ...Object.values(countryCapitals),
  ...Object.values(countryCities).flat(),
  ...Object.values(countryLargestCities).flat(),
]);

const DASHES = /[–—]/;

describe('PLACE_NAMES', () => {
  const locales = Object.keys(PLACE_NAMES) as (keyof typeof PLACE_NAMES)[];

  it.each(locales)('%s keys are all real capital or city names', (locale) => {
    const unknown = Object.keys(PLACE_NAMES[locale]).filter((key) => !SOURCE_NAMES.has(key));
    expect(unknown).toEqual([]);
  });

  it.each(locales)('%s values are non-empty and free of em or en dashes', (locale) => {
    for (const [key, value] of Object.entries(PLACE_NAMES[locale])) {
      expect({ key, empty: value.trim().length === 0 }).toEqual({ key, empty: false });
      expect({ key, dash: DASHES.test(value) || DASHES.test(key) }).toEqual({ key, dash: false });
    }
  });

  it.each(['fr', 'es', 'de', 'pt-BR'] as const)('%s only lists names that differ from English', (locale) => {
    const same = Object.entries(PLACE_NAMES[locale])
      .filter(([key, value]) => key === value)
      .map(([key]) => key);
    expect(same).toEqual([]);
  });

  it('zh has an entry for every source name', () => {
    const missing = [...SOURCE_NAMES].filter((name) => !(name in PLACE_NAMES.zh));
    expect(missing).toEqual([]);
  });
});
