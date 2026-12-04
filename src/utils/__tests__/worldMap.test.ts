import { countryAt, framePointToMap, boxOf, WORLD_BOX } from '../worldMap';
import { COUNTRY_DOTS } from '../../data/worldShapes';

const centreOf = (id: string) => {
  const b = boxOf(id)!;
  return { x: b.x + b.w / 2, y: b.y + b.h / 2 };
};

describe('countryAt', () => {
  it('finds a country from a point inside it', () => {
    // Middles of compact countries fall inside them
    for (const id of ['br', 'td', 'kz', 'au', 'mn', 'dz']) {
      const c = centreOf(id);
      expect(countryAt(c.x, c.y)).toBe(id);
    }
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
