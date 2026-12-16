import { CategoryId, FlagItem, REGION_IDS, RegionId } from '../types';
import { getFlagsForCategory, getFlagById } from '../data';
import { COUNTRY_SHAPES } from '../data/worldShapes';
import { CITY_PLACES } from '../data/cityPlaces';
import { countryCapitals } from '../data/countryCapitals';
import { countryNeighbors } from '../data/countryNeighbors';
import { isDisputed, hasDisputedCapital, hasDisputedOutline, mentionsDisputedPlace } from '../data/disputed';
import { Box, WORLD_BOX, boxAround, kmBetween, latLngToMap, nearestPointOf, mapKm, outlineOf } from './worldMap';
import { freshFirst } from './random';

/**
 * Where am I?: find a place on the map.
 * Easy: a country's shape with facts about it, on a map with borders that opens on its continent.
 * Medium: only the shape, on a world map with no borders.
 * Hard: a city's name, one pin, scored by how far off it lands.
 */
export type WhereLevel = 'easy' | 'medium' | 'hard';

/** Easy and Medium: what finding the country is worth on the first, second and third try. */
export const WHERE_TRY_POINTS: readonly number[] = [100, 60, 30];
export const WHERE_TRIES = WHERE_TRY_POINTS.length;
/** The most one question is worth, at any level. */
export const WHERE_MAX_POINTS = WHERE_TRY_POINTS[0];
/** Hard: a pin this near the city gets every point (a finger is only so exact). */
export const WHERE_FULL_KM = 50;
/** Hard: a pin this far off gets none. */
export const WHERE_ZERO_KM = 1500;
/** Hard: a pin this near counts as right on Results. */
export const WHERE_RIGHT_KM = 300;
/** A round is short: each question takes a while with the map. */
export const WHERE_DEFAULT_QUESTIONS = 5;
/** A shape smaller than this on the map (in map units) is a speck: nothing to recognise, nothing to tap. */
const MIN_SHAPE_SIZE = 1.5;
/** And one that covers less of its picture than this is a scatter of specks (Micronesia, the Marshall Islands). */
const MIN_SHAPE_FILL = 0.015;
/** And a picture that holds less of the country than this (one island of many) would mislead. */
const MIN_SHAPE_SHARE = 0.6;
/** A second city this near the capital asks the same thing twice (small states). */
const SAME_PLACE_KM = 60;

export interface WhereCity {
  /** English name, as in countryCapitals.ts and countryLargestCities.ts (show it with `placeName`). */
  name: string;
  lat: number;
  lng: number;
  /** Where it sits on the map. */
  x: number;
  y: number;
}

export interface WhereQuestion {
  country: FlagItem;
  /** Hard only: the city to find. */
  city?: WhereCity;
}

/** The cities a country can be asked about on Hard: its capital and its largest other city. */
export function citiesOf(id: string): WhereCity[] {
  if (isDisputed(id)) return [];
  const out: WhereCity[] = [];
  for (const [name, lat, lng] of CITY_PLACES[id] ?? []) {
    // No question about a disputed capital or a city in a disputed place
    if (mentionsDisputedPlace(name)) continue;
    if (name === countryCapitals[id] && hasDisputedCapital(id)) continue;
    if (out.some((c) => kmBetween(c, { lat, lng }) < SAME_PLACE_KM)) continue;
    out.push({ name, lat, lng, ...latLngToMap(lat, lng) });
  }
  return out;
}

/** Whether a country's shape can be the question: it has an outline big enough to read, and nobody disputes it. */
export function hasAskableShape(id: string): boolean {
  if (!COUNTRY_SHAPES[id] || hasDisputedOutline(id)) return false;
  const outline = outlineOf(id);
  return !!outline && Math.max(outline.box.w, outline.box.h) >= MIN_SHAPE_SIZE && outline.fill >= MIN_SHAPE_FILL && outline.share >= MIN_SHAPE_SHARE;
}

/** Every question a region can deal at a level. */
export function getWherePool(category: CategoryId, level: WhereLevel): WhereQuestion[] {
  const flags = getFlagsForCategory(category);
  if (level === 'hard') return flags.flatMap((country) => citiesOf(country.id).map((city) => ({ country, city })));
  return flags.filter((f) => hasAskableShape(f.id)).map((country) => ({ country }));
}

/** The id a question is remembered by: the country for a shape, the country and city for a city. */
export function whereId(q: WhereQuestion): string {
  return q.city ? `${q.country.id}:${q.city.name}` : q.country.id;
}

/** A round: `count` questions from the region, ones not asked lately first (`asked`, oldest first). */
export function dealWhereRound(category: CategoryId, level: WhereLevel, count: number, asked: readonly string[] = []): WhereQuestion[] {
  return freshFirst(getWherePool(category, level), whereId, asked).slice(0, Math.max(0, count));
}

/** Easy and Medium: points for finding the country on try `tryIndex` (0 is the first), none once the tries are gone. */
export function tryPoints(tryIndex: number): number {
  return WHERE_TRY_POINTS[tryIndex] ?? 0;
}

/** Hard: points for a pin `km` from the city. */
export function cityPoints(km: number): number {
  if (km <= WHERE_FULL_KM) return WHERE_MAX_POINTS;
  if (km >= WHERE_ZERO_KM) return 0;
  return Math.round(WHERE_MAX_POINTS * (1 - (km - WHERE_FULL_KM) / (WHERE_ZERO_KM - WHERE_FULL_KM)));
}

/** A distance for showing: to the nearest 10 km once it is far enough not to matter. */
export function roundKm(km: number): number {
  return km < 100 ? Math.round(km) : Math.round(km / 10) * 10;
}

/**
 * How far a point on the map is from a country, in km, and which way to go on
 * the map (degrees clockwise from straight up). Zero when the point is inside it.
 */
export function missOf(targetId: string, point: { x: number; y: number }): { km: number; angle: number } {
  const near = nearestPointOf(targetId, point.x, point.y);
  if (!near) return { km: 0, angle: 0 };
  const dx = near.x - point.x, dy = near.y - point.y;
  return { km: mapKm(point, near), angle: (Math.atan2(dx, -dy) * 180) / Math.PI };
}

/** Whether a point lands on a country, or within `reach` map units of it (a finger is only so exact). */
export function landsOn(targetId: string, point: { x: number; y: number }, reach: number): boolean {
  const near = nearestPointOf(targetId, point.x, point.y);
  return !!near && Math.hypot(near.x - point.x, near.y - point.y) <= reach;
}

/** The continent a country is in. */
export function regionOf(country: FlagItem): RegionId | undefined {
  return REGION_IDS.find((r) => country.tags.includes(r));
}

/** Room left round a region's countries in its view, in map units. */
const REGION_PAD = 8;

const regionBoxes: Partial<Record<RegionId, Box>> = {};

/**
 * The part of the map a region's questions open on: every country it can ask
 * is in view, so the answer is never off the edge. (Oceania lies on both
 * sides of the map's edge, so its view is nearly the whole world.)
 */
export function regionBox(region: RegionId): Box {
  const cached = regionBoxes[region];
  if (cached) return cached;
  const corners = getFlagsForCategory(region)
    .filter((f) => hasAskableShape(f.id))
    .flatMap((f) => {
      const box = outlineOf(f.id)?.box;
      return box ? [{ x: box.x, y: box.y }, { x: box.x + box.w, y: box.y + box.h }] : [];
    });
  const box = corners.length ? boxAround(corners, REGION_PAD, 0) : WORLD_BOX;
  regionBoxes[region] = box;
  return box;
}

/** Easy: what is told about the country besides its shape. */
export function factsOf(country: FlagItem): { region?: RegionId; capital?: string; neighbors: FlagItem[] } {
  return {
    region: regionOf(country),
    capital: hasDisputedCapital(country.id) ? undefined : countryCapitals[country.id],
    neighbors: (countryNeighbors[country.id] ?? [])
      .filter((id) => !isDisputed(id))
      .map((id) => getFlagById(id))
      .filter((f): f is FlagItem => !!f),
  };
}
