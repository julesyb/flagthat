import { COUNTRY_SHAPES, COUNTRY_DOTS, WORLD_VIEWBOX } from '../data/worldShapes';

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
export const MAX_ZOOM = 12;

/**
 * The view after zooming: `zoom` times closer than `base`, centred on (cx, cy),
 * with the centre kept inside `base` so the map can't be dragged off screen.
 */
export function zoomedView(base: Box, zoom: number, cx: number, cy: number): Box {
  const z = Math.min(MAX_ZOOM, Math.max(1, zoom));
  const w = base.w / z;
  const h = base.h / z;
  const x = Math.min(base.x + base.w - w, Math.max(base.x, cx - w / 2));
  const y = Math.min(base.y + base.h - h, Math.max(base.y, cy - h / 2));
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

/**
 * The country at a point on the map, or null for the sea. Countries too small
 * to draw are dots, picked when the point is within `dotReach` map units.
 */
export function countryAt(x: number, y: number, dotReach = 0): string | null {
  for (const id of Object.keys(COUNTRY_SHAPES)) {
    const b = boxOf(id);
    if (!b || x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) continue;
    if (inside(id, x, y)) return id;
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
