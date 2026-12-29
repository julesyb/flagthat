import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';
import { getFlagsForCategory } from '../data';
import type { RegionId } from '../types';

/** A rectangle in the world map's coordinates (viewBox 0 0 1000 520). */
export type Box = { x: number; y: number; w: number; h: number };

export const WORLD_BOX: Box = { x: 0, y: 0, w: WORLD_VIEWBOX.width, h: WORLD_VIEWBOX.height };

const boxCache: Record<string, Box | null> = {};

/** Bounding box of one country's outline (or its dot, as a zero-size box). */
export function boxOf(id: string): Box | null {
  if (id in boxCache) return boxCache[id];
  const d = COUNTRY_SHAPES[id];
  let box: Box | null = null;
  if (!d) {
    const dot = COUNTRY_DOTS[id];
    box = dot ? { x: dot[0], y: dot[1], w: 0, h: 0 } : null;
  } else {
    const nums = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (let i = 0; i + 1 < nums.length; i += 2) {
      minX = Math.min(minX, nums[i]); maxX = Math.max(maxX, nums[i]);
      minY = Math.min(minY, nums[i + 1]); maxY = Math.max(maxY, nums[i + 1]);
    }
    box = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }
  boxCache[id] = box;
  return box;
}

/** How far from the picture so far a part may lie and still join it, as a share of the picture's longer side. */
const OUTLINE_REACH = 1;

export type Outline = { d: string; box: Box; fill: number; share: number };

const outlineCache: Record<string, Outline | null> = {};

/**
 * A country's outline as a picture on its own: its biggest part and whatever
 * lies near it, so lands an ocean away (French Guiana, the Caribbean
 * Netherlands) don't shrink the rest to nothing. `fill` is how much of the
 * picture's square the land covers (near zero for a scatter of tiny islands,
 * which nobody could read as a shape) and `share` how much of the country's
 * land the picture holds.
 */
export function outlineOf(id: string): Outline | null {
  if (id in outlineCache) return outlineCache[id];
  const d = COUNTRY_SHAPES[id];
  let out: Outline | null = null;
  if (d) {
    const parts = d.split('M').filter(Boolean).map((text) => {
      const nums = text.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
      let area = 0;
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i + 1 < nums.length; i += 2) {
        const j = (i + 2) % nums.length;
        area += nums[i] * nums[j + 1] - nums[j] * nums[i + 1];
        x0 = Math.min(x0, nums[i]); x1 = Math.max(x1, nums[i]);
        y0 = Math.min(y0, nums[i + 1]); y1 = Math.max(y1, nums[i + 1]);
      }
      return { text: `M${text}`, nums, area: Math.abs(area) / 2, x0, y0, x1, y1 };
    });
    const main = parts.reduce((a, b) => (b.area > a.area ? b : a));
    // Grow from the biggest part: anything within the picture's own length joins, until nothing more does.
    const kept = [main];
    const rest = parts.filter((p) => p !== main);
    let grown = { x0: main.x0, y0: main.y0, x1: main.x1, y1: main.y1 };
    for (let added = true; added;) {
      added = false;
      const reach = Math.max(grown.x1 - grown.x0, grown.y1 - grown.y0) * OUTLINE_REACH;
      for (let i = rest.length - 1; i >= 0; i--) {
        const p = rest[i];
        const gapX = Math.max(0, p.x0 - grown.x1, grown.x0 - p.x1);
        const gapY = Math.max(0, p.y0 - grown.y1, grown.y0 - p.y1);
        if (Math.max(gapX, gapY) > reach) continue;
        kept.push(p);
        rest.splice(i, 1);
        grown = { x0: Math.min(grown.x0, p.x0), y0: Math.min(grown.y0, p.y0), x1: Math.max(grown.x1, p.x1), y1: Math.max(grown.y1, p.y1) };
        added = true;
      }
    }
    const total = parts.reduce((sum, p) => sum + p.area, 0);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity, area = 0;
    for (const part of kept) {
      area += part.area;
      for (let i = 0; i + 1 < part.nums.length; i += 2) {
        minX = Math.min(minX, part.nums[i]); maxX = Math.max(maxX, part.nums[i]);
        minY = Math.min(minY, part.nums[i + 1]); maxY = Math.max(maxY, part.nums[i + 1]);
      }
    }
    const side = Math.max(maxX - minX, maxY - minY);
    out = {
      d: kept.map((p) => p.text).join(''),
      box: { x: minX, y: minY, w: maxX - minX, h: maxY - minY },
      fill: side > 0 ? area / (side * side) : 0,
      share: total > 0 ? area / total : 0,
    };
  }
  outlineCache[id] = out;
  return out;
}

/** Grow a box to the given shape (width / height) around its centre, so nothing is stretched. */
export function fitAspect(b: Box, aspect: number): Box {
  let { x, y, w, h } = b;
  if (w / h > aspect) { const nh = w / aspect; y -= (nh - h) / 2; h = nh; }
  else { const nw = h * aspect; x -= (nw - w) / 2; w = nw; }
  return { x, y, w, h };
}

/** A view of `width` map units centred on a point, in the given shape. */
export function viewAround(cx: number, cy: number, width: number, aspect: number): Box {
  const h = width / aspect;
  return { x: cx - width / 2, y: cy - h / 2, w: width, h };
}

export const viewBoxString = (b: Box) => `${b.x} ${b.y} ${b.w} ${b.h}`;

/** How far in the atlas map can zoom past its starting view. */
export const MAX_ZOOM = 24;

/**
 * The view after zooming: `zoom` times closer than `base`, centred on (cx, cy),
 * with the view kept inside `base` (or, when given, inside `bounds` and `base`
 * together: a map that opens on a continent can still be moved on to the rest
 * of the world) so the map can't be dragged off screen.
 */
export function zoomedView(base: Box, zoom: number, cx: number, cy: number, bounds: Box = base): Box {
  const z = Math.min(MAX_ZOOM, Math.max(1, zoom));
  const w = base.w / z;
  const h = base.h / z;
  const left = Math.min(base.x, bounds.x);
  const top = Math.min(base.y, bounds.y);
  const right = Math.max(base.x + base.w, bounds.x + bounds.w);
  const bottom = Math.max(base.y + base.h, bounds.y + bounds.h);
  const x = Math.min(right - w, Math.max(left, cx - w / 2));
  const y = Math.min(bottom - h, Math.max(top, cy - h / 2));
  return { x, y, w, h };
}

/** Each country's outline as rings of points, read once from its path. */
const ringCache: Record<string, number[][]> = {};
function ringsOf(id: string): number[][] {
  if (ringCache[id]) return ringCache[id];
  const rings: number[][] = [];
  // Paths are only M, L and Z with absolute points
  for (const part of (COUNTRY_SHAPES[id] ?? '').split('M')) {
    const nums = part.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? [];
    if (nums.length >= 6) rings.push(nums);
  }
  ringCache[id] = rings;
  return rings;
}

/** Whether a point is inside a country's outline (even-odd across all its rings, so lakes are holes). */
function inside(id: string, x: number, y: number): boolean {
  let hit = false;
  for (const r of ringsOf(id)) {
    for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
    }
  }
  return hit;
}

/** Whether a point is on this one country's land. Far cheaper than `countryAt` when the country is known. */
export function isOnLand(id: string, x: number, y: number): boolean {
  const b = boxOf(id);
  return !!b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h && inside(id, x, y);
}

/**
 * The country at a point on the map, or null for the sea. Countries too small
 * to draw are dots, picked when the point is within `dotReach` map units.
 */
export function countryAt(x: number, y: number, dotReach = 0): string | null {
  for (const id of Object.keys(COUNTRY_SHAPES)) {
    if (isOnLand(id, x, y)) return id;
  }
  let best: string | null = null;
  let bestDist = dotReach;
  for (const [id, [dx, dy]] of Object.entries(COUNTRY_DOTS)) {
    const dist = Math.hypot(dx - x, dy - y);
    if (dist <= bestDist) { best = id; bestDist = dist; }
  }
  return best;
}

/**
 * A point in a frame of `frameW` x `frameH` pixels, as map coordinates of
 * `view` drawn into it centred and uncropped (preserveAspectRatio "xMidYMid meet").
 */
export function framePointToMap(px: number, py: number, frameW: number, frameH: number, view: Box): { x: number; y: number } {
  const scale = Math.min(frameW / view.w, frameH / view.h);
  const offX = (frameW - view.w * scale) / 2;
  const offY = (frameH - view.h * scale) / 2;
  return { x: view.x + (px - offX) / scale, y: view.y + (py - offY) / scale };
}

// ---- Places on the map ----
// The map is drawn in the Natural Earth 1 projection (scripts/build-world-map.mjs).
// These are that projection's scale and centre, so a point on the map can be
// turned back into a place on the globe, and a city put where it belongs.
const MAP_SCALE = 183.557065;
const MAP_CENTER = { x: 500, y: 292.857335 };
const RAD = Math.PI / 180;
const EARTH_KM = 6371;

/** How wide the map is at a latitude (radians), per radian of longitude. */
const widthAt = (phi: number) => {
  const p2 = phi * phi, p4 = p2 * p2;
  return 0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4));
};
/** How far up the map a latitude (radians) sits. */
const heightAt = (phi: number) => {
  const p2 = phi * phi, p4 = p2 * p2;
  return phi * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
};

/** A place on the globe as a point on the map. */
export function latLngToMap(lat: number, lng: number): { x: number; y: number } {
  const phi = lat * RAD;
  return { x: MAP_CENTER.x + MAP_SCALE * lng * RAD * widthAt(phi), y: MAP_CENTER.y - MAP_SCALE * heightAt(phi) };
}

/** A point on the map as a place on the globe (kept on the globe when the point is off the map). */
export function mapToLatLng(x: number, y: number): { lat: number; lng: number } {
  const target = (MAP_CENTER.y - y) / MAP_SCALE;
  // Height rises steadily with latitude, so halving the range finds it
  let lo = -Math.PI / 2, hi = Math.PI / 2;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (heightAt(mid) < target) lo = mid; else hi = mid;
  }
  const phi = (lo + hi) / 2;
  const lng = (x - MAP_CENTER.x) / MAP_SCALE / widthAt(phi) / RAD;
  return { lat: phi / RAD, lng: Math.max(-180, Math.min(180, lng)) };
}

/** Kilometres between two places, the short way round the globe. */
export function kmBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dLat = (b.lat - a.lat) * RAD, dLng = (b.lng - a.lng) * RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Kilometres between two points on the map. */
export function mapKm(a: { x: number; y: number }, b: { x: number; y: number }): number {
  return kmBetween(mapToLatLng(a.x, a.y), mapToLatLng(b.x, b.y));
}

/**
 * The point of a country nearest to a point on the map: the point itself when
 * it is inside, else the closest spot on its outline (or its dot).
 */
export function nearestPointOf(id: string, x: number, y: number): { x: number; y: number } | null {
  const dot = COUNTRY_DOTS[id];
  if (!COUNTRY_SHAPES[id]) return dot ? { x: dot[0], y: dot[1] } : null;
  if (inside(id, x, y)) return { x, y };
  let best: { x: number; y: number } | null = null;
  let bestDist = Infinity;
  for (const r of ringsOf(id)) {
    for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      const ax = r[j], ay = r[j + 1], dx = r[i] - ax, dy = r[i + 1] - ay;
      const len = dx * dx + dy * dy;
      const u = len === 0 ? 0 : Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len));
      const px = ax + u * dx, py = ay + u * dy;
      const dist = Math.hypot(px - x, py - y);
      if (dist < bestDist) { bestDist = dist; best = { x: px, y: py }; }
    }
  }
  return best;
}

/** The middle of a country on the map. */
export function centreOf(id: string): { x: number; y: number } | null {
  const b = boxOf(id);
  return b ? { x: b.x + b.w / 2, y: b.y + b.h / 2 } : null;
}

/** Room round far-apart points, as a share of the gap between them. */
const SPREAD_PAD = 0.2;

/** A box that takes in every point given, with room around it and never smaller than `minWidth`. */
export function boxAround(points: { x: number; y: number }[], pad: number, minWidth: number): Box {
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  // Room round the points grows with how far apart they are, so a far pin isn't cut by the edge
  const room = Math.max(pad, Math.max(x1 - x0, y1 - y0) * SPREAD_PAD);
  const w = Math.max(minWidth, x1 - x0 + room * 2), h = Math.max(minWidth, y1 - y0 + room * 2);
  return { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w, h };
}

/**
 * The view for a region: the middle of its countries' centres (trimmed so a
 * far-flung country such as Russia or an island chain doesn't flatten the
 * zoom), padded, kept to the frame's shape (width / height).
 */
export function regionView(region: RegionId | 'all', aspect: number): Box {
  if (region === 'all') return fitAspect(WORLD_BOX, aspect);
  const centres = getFlagsForCategory(region)
    .map((f) => boxOf(f.id))
    .filter((b): b is Box => !!b)
    .map((b) => [b.x + b.w / 2, b.y + b.h / 2] as const);
  if (centres.length === 0) return WORLD_BOX;
  const xs = centres.map((c) => c[0]).sort((a, b) => a - b);
  const ys = centres.map((c) => c[1]).sort((a, b) => a - b);
  const pick = (arr: number[], q: number) => arr[Math.min(arr.length - 1, Math.max(0, Math.round(q * (arr.length - 1))))];
  // Trim the outer 10% so Russia's far east or a distant island doesn't widen the view
  const x0 = pick(xs, 0.1), x1 = pick(xs, 0.9), y0 = pick(ys, 0.05), y1 = pick(ys, 0.95);
  const pad = 30;
  return fitAspect({ x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2 }, aspect);
}
