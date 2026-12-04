/**
 * Structural rules for the country data behind generated questions: a quiz
 * must never have two right options, and a typed answer must be the only one.
 */
import { countryNeighbors } from '../countryNeighbors';
import { countryCapitals } from '../countryCapitals';
import { countryCities } from '../countryCities';
import { countryLargestCities } from '../countryLargestCities';
import { countries } from '../countries';
import { FLAG_SPECS } from '../flagSpecs';
import { GENERATED_QUESTIONS, HIDDEN_BORDERS, UNTYPED_CAPITALS, borderExclusions } from '../generatedQuestions';
import { factsForCountry, countriesNamedIn, FACT_EXCLUSIONS } from '../countryFacts';
import { setLocale } from '../../utils/i18n';

const byId = new Map(countries.map((c) => [c.id, c]));
const recipe = (id: string) => GENERATED_QUESTIONS.find((r) => r.id === id);
const REPEATS = 60;

beforeAll(() => setLocale('en'));

describe('neighbours', () => {
  it('every border is listed from both sides', () => {
    const missing: string[] = [];
    for (const [id, list] of Object.entries(countryNeighbors)) {
      for (const n of list) if (!(countryNeighbors[n] ?? []).includes(id)) missing.push(`${id}-${n}`);
    }
    expect(missing).toEqual([]);
  });

  it('lists only countries we know, never itself, no repeats', () => {
    for (const [id, list] of Object.entries(countryNeighbors)) {
      expect({ id, ok: byId.has(id) && list.every((n) => byId.has(n) && n !== id) && new Set(list).size === list.length }).toEqual({ id, ok: true });
    }
  });

  it('Morocco and Mauritania meet only through Western Sahara', () => {
    expect(countryNeighbors.ma).not.toContain('mr');
    expect(countryNeighbors.mr).not.toContain('ma');
  });

  it('hidden borders are never mistaken for no border', () => {
    for (const [a, b] of HIDDEN_BORDERS) {
      expect(borderExclusions(a).has(b)).toBe(true);
      expect(borderExclusions(b).has(a)).toBe(true);
    }
    for (let i = 0; i < REPEATS; i++) {
      for (const [a, b] of HIDDEN_BORDERS) {
        for (const [id, other] of [[a, b], [b, a]]) {
          const name = byId.get(other)!.name;
          const yes = recipe(`q-bord-${id}`)?.build();
          if (yes) expect(yes.options.slice(1)).not.toContain(name);
          const no = recipe(`q-nbord-${id}`)?.build();
          if (no) expect(no.options[0]).not.toBe(name);
        }
      }
    }
  });
});

describe('islands', () => {
  it('Papua New Guinea shares New Guinea, so it is not asked as an island country', () => {
    expect(countryNeighbors.pg).toEqual(['id']);
    expect(recipe('q-isl-pg')).toBeUndefined();
  });

  it('Britain and Ireland are island countries', () => {
    expect(byId.get('gb')!.tags).toContain('island_nations');
    expect(byId.get('ie')!.tags).toContain('island_nations');
  });
});

describe('capitals', () => {
  it('countries with more than one capital are never typed', () => {
    for (const id of UNTYPED_CAPITALS) {
      const r = recipe(`q-cap-${id}`);
      expect(r).toBeDefined();
      expect({ id, typed: r!.typed }).toEqual({ id, typed: undefined });
    }
  });

  it('Jerusalem is never a wrong answer for Palestine, nor Palestine for Israel', () => {
    for (let i = 0; i < REPEATS; i++) {
      expect(recipe('q-cap-ps')!.build().options).not.toContain('Jerusalem');
      expect(recipe('q-cap-il')!.build().options).not.toContain('Ramallah');
      expect(recipe('q-rcap-il')!.build().countries).not.toContain('ps');
      expect(recipe('q-rcap-ps')!.build().countries).not.toContain('il');
    }
  });

  it('Equatorial Guinea moved its capital to Ciudad de la Paz in 2026', () => {
    expect(countryCapitals.gq).toBe('Ciudad de la Paz');
  });
});

describe('cities', () => {
  it('shared city names are never asked', () => {
    for (const city of ['Hyderabad', 'Vancouver', 'Birmingham']) {
      const country = Object.keys(countryCities).find((c) => countryCities[c].includes(city))!;
      const index = countryCities[country].indexOf(city);
      expect(recipe(`q-city-${country}-${index}`)).toBeUndefined();
    }
  });

  it('use current names and one spelling', () => {
    const all = [...Object.values(countryCities).flat(), ...Object.values(countryLargestCities).flat()];
    for (const old of ['Port Elizabeth', 'Haiphong', 'Sumgait']) expect(all).not.toContain(old);
  });
});

describe('facts by country', () => {
  it('"North American" and the like are not the US', () => {
    expect(countriesNamedIn('the North American plate').has('us')).toBe(false);
    expect(countriesNamedIn('a Latin American dish').has('us')).toBe(false);
    expect(countriesNamedIn('an American city').has('us')).toBe(true);
  });

  it('a fact is never listed under a country it only mentions in passing', () => {
    for (const [factId, ids] of Object.entries(FACT_EXCLUSIONS)) {
      for (const id of ids) expect({ id, has: factsForCountry(id).some((f) => f.id === factId) }).toEqual({ id, has: false });
    }
  });
});

describe('Syria', () => {
  it('flies the green, white and black flag with three red stars', () => {
    const sy = FLAG_SPECS.find((s) => s.id === 'sy')!;
    expect(sy.field.colors).toEqual(['#007A3D', '#FFFFFF', '#000000']);
    const stars = sy.elements.filter((e) => e.kind === 'star');
    expect(stars).toHaveLength(3);
    expect(stars.every((s) => s.color === '#CE1126')).toBe(true);
  });
});
