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
