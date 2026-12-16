import { latLngToMap, mapToLatLng, kmBetween, nearestPointOf, countryAt, outlineOf } from '../worldMap';
import { COUNTRY_DOTS, COUNTRY_SHAPES } from '../../data/worldShapes';
import { countryCoordinates } from '../../data/countryCoordinates';
import { CITY_PLACES } from '../../data/cityPlaces';
import { countryCapitals } from '../../data/countryCapitals';
import { countryLargestCities } from '../../data/countryLargestCities';
import { getAllFlags } from '../../data';
import {
  cityPoints, tryPoints, getWherePool, dealWhereRound, whereId, citiesOf, missOf, landsOn, factsOf, roundKm, regionBox,
  WHERE_MAX_POINTS, WHERE_FULL_KM, WHERE_ZERO_KM,
} from '../whereAmI';

describe('places on the map', () => {
  it('puts a place where the map script put it', () => {
    // Dot countries were placed by the script from the same coordinates
    for (const [id, [x, y]] of Object.entries(COUNTRY_DOTS)) {
      const { lat, lng } = countryCoordinates[id];
      const p = latLngToMap(lat, lng);
      expect(Math.abs(p.x - x)).toBeLessThan(0.2);
      expect(Math.abs(p.y - y)).toBeLessThan(0.2);
    }
  });

  it('turns a point on the map back into the same place', () => {
    for (const [lat, lng] of [[0, 0], [51.5, -0.13], [-33.87, 151.21], [64.1, -21.9], [-54.8, -68.3], [35.7, 139.7]]) {
      const p = latLngToMap(lat, lng);
      const back = mapToLatLng(p.x, p.y);
      expect(back.lat).toBeCloseTo(lat, 3);
      expect(back.lng).toBeCloseTo(lng, 3);
    }
  });

  it('measures distance round the globe', () => {
    // London to Paris, about 344 km
    expect(Math.round(kmBetween({ lat: 51.51, lng: -0.13 }, { lat: 48.86, lng: 2.35 }) / 10)).toBe(34);
    expect(kmBetween({ lat: 10, lng: 20 }, { lat: 10, lng: 20 })).toBe(0);
  });

  it('places every city inside or beside its own country', () => {
    for (const [id, cities] of Object.entries(CITY_PLACES)) {
      for (const [name, lat, lng] of cities) {
        const p = latLngToMap(lat, lng);
        const near = nearestPointOf(id, p.x, p.y);
        expect(near).not.toBeNull();
        // Coarse outlines and islands leave a coastal city a little off the shape
        const gap = Math.hypot(near!.x - p.x, near!.y - p.y);
        if (gap > 12) throw new Error(`${name} (${id}) is ${gap.toFixed(1)} map units from its country`);
      }
    }
  });

  it('lists only cities the app already names', () => {
    for (const [id, cities] of Object.entries(CITY_PLACES)) {
      for (const [name] of cities) {
        expect([countryCapitals[id], ...(countryLargestCities[id] ?? [])]).toContain(name);
      }
    }
  });
});

describe('scoring', () => {
  it('gives fewer points for each try, then none', () => {
    expect([0, 1, 2, 3].map(tryPoints)).toEqual([100, 60, 30, 0]);
  });

  it('scores a pin by how far off it is', () => {
    expect(cityPoints(0)).toBe(WHERE_MAX_POINTS);
    expect(cityPoints(WHERE_FULL_KM)).toBe(WHERE_MAX_POINTS);
    expect(cityPoints(WHERE_ZERO_KM)).toBe(0);
    expect(cityPoints(9000)).toBe(0);
    expect(cityPoints(400)).toBeGreaterThan(cityPoints(800));
    expect(cityPoints(775)).toBe(50);
  });

  it('rounds long distances to the nearest ten', () => {
    expect(roundKm(42.4)).toBe(42);
    expect(roundKm(347)).toBe(350);
  });
});

describe('the questions', () => {
  const ids = new Set(getAllFlags().map((f) => f.id));

  it('asks only shapes that exist and nobody disputes', () => {
    const pool = getWherePool('all', 'medium');
    expect(pool.length).toBeGreaterThan(140);
    for (const q of pool) {
      expect(COUNTRY_SHAPES[q.country.id]).toBeTruthy();
      expect(ids.has(q.country.id)).toBe(true);
    }
    const asked = new Set(pool.map((q) => q.country.id));
    for (const id of ['ps', 'il', 'rs', 'ma', 'cy', 'so', 'ua', 'ru', 'in', 'pk', 'tv', 'mt', 'mc', 'mh', 'fm', 'ki']) expect(asked.has(id)).toBe(false);
  });

  it('asks no city in a disputed place', () => {
    const pool = getWherePool('all', 'hard');
    expect(pool.length).toBeGreaterThan(300);
    expect(pool.some((q) => q.city?.name === 'Jerusalem')).toBe(false);
    expect(pool.some((q) => q.country.id === 'ps')).toBe(false);
    expect(citiesOf('il').map((c) => c.name)).toEqual(['Tel Aviv']);
  });

  it('does not ask a small state the same spot twice', () => {
    expect(citiesOf('ad')).toHaveLength(1);
    expect(citiesOf('ke').map((c) => c.name)).toEqual(['Nairobi', 'Mombasa']);
  });

  it('deals a round from the region picked, with no repeats', () => {
    const round = dealWhereRound('africa', 'medium', 5);
    expect(round).toHaveLength(5);
    expect(new Set(round.map((q) => q.country.id)).size).toBe(5);
    for (const q of round) expect(q.country.tags).toContain('africa');
    expect(dealWhereRound('oceania', 'easy', 500).length).toBe(getWherePool('oceania', 'easy').length);
  });

  it('asks every place in the region before one comes back', () => {
    const pool = getWherePool('oceania', 'medium');
    let asked: string[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < Math.floor(pool.length / 3); i++) {
      const round = dealWhereRound('oceania', 'medium', 3, asked);
      for (const q of round) {
        expect(seen.has(whereId(q))).toBe(false);
        seen.add(whereId(q));
      }
      asked = [...asked, ...round.map(whereId)];
    }
    // The next round never brings back the round just played
    const last = new Set(asked.slice(-3));
    asked = pool.map(whereId).filter((id) => !last.has(id)).concat([...last]);
    for (let i = 0; i < 20; i++) {
      for (const q of dealWhereRound('oceania', 'medium', 3, asked)) expect(last.has(whereId(q))).toBe(false);
    }
  });

  it('remembers a city by its country and name', () => {
    const round = dealWhereRound('europe', 'hard', 3);
    for (const q of round) expect(whereId(q)).toBe(`${q.country.id}:${q.city!.name}`);
  });

  it('tells Easy the continent, the capital and the neighbours', () => {
    const kenya = getAllFlags().find((f) => f.id === 'ke')!;
    const facts = factsOf(kenya);
    expect(facts.region).toBe('africa');
    expect(facts.capital).toBe('Nairobi');
    expect(facts.neighbors.map((f) => f.id).sort()).toEqual(['et', 'so', 'ss', 'tz', 'ug']);
  });
});

describe('a guess on the map', () => {
  const nairobi = latLngToMap(-1.28, 36.82);
  const dodoma = latLngToMap(-6.17, 35.74);

  it('finds the country under a pin', () => {
    expect(countryAt(nairobi.x, nairobi.y)).toBe('ke');
    expect(landsOn('ke', nairobi, 0)).toBe(true);
    expect(landsOn('ke', dodoma, 1)).toBe(false);
  });

  it('says how far a miss was and which way to go', () => {
    expect(missOf('ke', nairobi).km).toBe(0);
    const miss = missOf('ke', dodoma);
    // Dodoma is a few hundred km south of Kenya's border
    expect(miss.km).toBeGreaterThan(200);
    expect(miss.km).toBeLessThan(600);
    // Kenya is up the map from Tanzania
    expect(Math.abs(miss.angle)).toBeLessThan(60);
  });
});

describe('the opening view', () => {
  it('holds every country a region can ask', () => {
    for (const region of ['africa', 'asia', 'europe', 'americas', 'oceania'] as const) {
      const view = regionBox(region);
      for (const q of getWherePool(region, 'easy')) {
        const box = outlineOf(q.country.id)!.box;
        expect(box.x).toBeGreaterThanOrEqual(view.x);
        expect(box.y).toBeGreaterThanOrEqual(view.y);
        expect(box.x + box.w).toBeLessThanOrEqual(view.x + view.w);
        expect(box.y + box.h).toBeLessThanOrEqual(view.y + view.h);
      }
    }
  });

  it('draws a country from its nearby parts only', () => {
    // France without French Guiana, the Netherlands without its Caribbean islands
    expect(outlineOf('fr')!.box.w).toBeLessThan(60);
    expect(outlineOf('nl')!.box.w).toBeLessThan(20);
    // Malaysia keeps both halves
    expect(outlineOf('my')!.share).toBeGreaterThan(0.99);
  });
});
