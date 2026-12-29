import { countryAt, isOnLand, framePointToMap, boxOf, latLngToMap, zoomedView, WORLD_BOX } from '../worldMap';
import { COUNTRY_DOTS } from '../../data/worldShapes';

const centreOf = (id: string) => {
  const b = boxOf(id)!;
  return { x: b.x + b.w / 2, y: b.y + b.h / 2 };
};

describe('isOnLand', () => {
  it('agrees with countryAt, except where simplified borders overlap and both countries hold the point', () => {
    for (const id of ['fr', 'br', 'tg', 'za', 'ls', 'my']) {
      const b = boxOf(id)!;
      for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
        const x = b.x + (b.w * i) / 10, y = b.y + (b.h * j) / 10;
        if (countryAt(x, y) === id) expect(isOnLand(id, x, y)).toBe(true);
        if (countryAt(x, y) === null) expect(isOnLand(id, x, y)).toBe(false);
      }
    }
  });
});

describe('countryAt', () => {
  it('finds a country from a point inside it', () => {
    // Middles of compact countries fall inside them
    for (const id of ['br', 'td', 'kz', 'au', 'mn', 'dz']) {
      const c = centreOf(id);
      expect(countryAt(c.x, c.y)).toBe(id);
    }
  });

  it('has Crimea in Ukraine, as the UN does', () => {
    // Simferopol, Dzhankoi and Kerch's side of the peninsula; Krasnodar stays Russian
    for (const [lat, lng] of [[44.95, 34.1], [45.7, 34.4], [45.25, 35.8]]) {
      const p = latLngToMap(lat, lng);
      expect(countryAt(p.x, p.y)).toBe('ua');
    }
    const krasnodar = latLngToMap(45.04, 38.98);
    expect(countryAt(krasnodar.x, krasnodar.y)).toBe('ru');
  });

  it('gives null for the open sea', () => {
    // Middle of the Pacific and the South Atlantic
    expect(countryAt(30, 300)).toBeNull();
    expect(countryAt(430, 380)).toBeNull();
  });

  it('picks a dot country within reach, and not beyond it', () => {
    const [id, [x, y]] = Object.entries(COUNTRY_DOTS)[0];
    expect(countryAt(x + 1, y, 3)).toBe(id);
    expect(countryAt(x + 10, y, 3)).not.toBe(id);
  });
});

describe('framePointToMap', () => {
  it('maps the frame centre to the view centre', () => {
    const v = { x: 100, y: 50, w: 400, h: 300 };
    expect(framePointToMap(200, 150, 400, 300, v)).toEqual({ x: 300, y: 200 });
  });

  it('allows for the bands when the view is wider than the frame', () => {
    // World (1000 x 520) in a 4:3 frame: drawn 400 wide, 208 tall, centred
    const p = framePointToMap(0, (300 - 208) / 2, 400, 300, WORLD_BOX);
    expect(p.x).toBeCloseTo(0);
    expect(p.y).toBeCloseTo(0);
  });
});

describe('zoomedView', () => {
  const region = { x: 400, y: 20, w: 180, h: 180 };

  it('keeps a view inside its base when nothing else is given', () => {
    const v = zoomedView(region, 1, 0, 0);
    expect(v).toEqual(region);
  });

  it('lets a region view move on across the world when bounds are given', () => {
    const v = zoomedView(region, 1, 0, 100, WORLD_BOX);
    expect(v.x).toBe(0);
    expect(v.w).toBe(region.w);
    const far = zoomedView(region, 1, 99999, 100, WORLD_BOX);
    expect(far.x + far.w).toBe(WORLD_BOX.x + WORLD_BOX.w);
  });

  it('still reaches the base when it sticks out past the bounds', () => {
    const tall = { x: 0, y: -50, w: 300, h: 400 };
    const v = zoomedView(tall, 1, 150, 150, { x: 0, y: 0, w: 300, h: 200 });
    expect(v).toEqual(tall);
  });
});
