import { random } from '../utils/random';
import { getAllFlags } from './index';
import { countryCapitals } from './countryCapitals';
import { countryCities } from './countryCities';
import { countryNeighbors } from './countryNeighbors';
import { isDisputed, hasDisputedCapital, hasDisputedBorder } from './disputed';
import { countryNamesByLocale } from './countryNames';
import { placeName } from './placeNames';
import type { FactLevel } from './factPool';
import { t, getLocale } from '../utils/i18n';
import type { FlagItem } from '../types';

// ─── Questions built from the country data ───────────────────
// Capitals, borders, cities, regions, landlocked and island countries. The
// answers come from the app's own datasets, and the wording from a few
// templates in the locale files (geofacts.q*), so every question exists in
// every language.
//
// Each entry is a recipe: `build()` makes a fresh question in the current
// locale with newly drawn distractors, so the same question looks a little
// different each time it comes up.

export interface QuestionRecipe {
  id: string;
  level: FactLevel;
  /**
   * Set when the question has one clear answer that can be typed (Hard
   * GeoFacts): a country (the first of `countries`) or a place (`typedAnswer`).
   */
  typed?: 'country' | 'place';
  build: () => BuiltQuestion;
}

export interface BuiltQuestion {
  prompt: string;
  /** Four options, correct one first. Shuffle before showing. */
  options: string[];
  /** Country codes behind the options, when the options are countries. */
  countries?: string[];
  /** Flag to show beside the prompt. */
  flagId?: string;
  /** Takeaway shown after answering, when there is one. */
  fact?: string;
  /** The English name of a typed place answer (a capital). */
  typedAnswer?: string;
}

// No question about a disputed place, as the subject or an option (see disputed.ts)
const flags = getAllFlags().filter((f) => !isDisputed(f.id));
const byId = new Map<string, FlagItem>(flags.map((f) => [f.id, f]));

// Countries most players know. Their questions are a level easier.
const famous = new Set(
  flags.filter((f) => f.tags.includes('easy_flags') || f.tags.includes('top_travel')).map((f) => f.id),
);

// Countries that sit in two continents. Region questions skip them.
const TRANSCONTINENTAL = new Set(['ru', 'tr', 'kz', 'az', 'ge', 'am', 'cy', 'eg']);

// No official capital (see the curated fact `no_capital`).
const NO_CAPITAL = new Set(['nr']);

// Capitals already asked by a curated fact (australia_capital and others),
// so the same question does not come up twice.
const CURATED_CAPITAL = new Set(['au', 'ca', 'tr', 'br', 'ch', 'nz', 'mm', 'ng', 'kz']);

// Countries with more than one capital, or a capital people often name
// differently (South Africa has three; La Paz is Bolivia's seat of government;
// Colombo, Cotonou, Lobamba, East Jerusalem). Their capital questions stay
// multiple choice, where only the listed capital is offered, but are never typed.
export const UNTYPED_CAPITALS = new Set(['za', 'bo', 'lk', 'bj', 'sz', 'ps']);

// Both claim Jerusalem. Neither country is a wrong answer to the other's
// capital question, and neither capital to the other's.
const CONTESTED_CAPITALS: Record<string, string> = { il: 'ps', ps: 'il' };

// The usual list of landlocked countries (Caspian Sea coasts count as landlocked).
export const LANDLOCKED = new Set([
  'af', 'ad', 'am', 'at', 'az', 'by', 'bt', 'bo', 'bw', 'bf', 'bi', 'cf', 'td', 'cz', 'sz',
  'et', 'hu', 'kz', 'xk', 'kg', 'la', 'ls', 'li', 'lu', 'mw', 'ml', 'md', 'mn', 'np', 'ne',
  'mk', 'py', 'rw', 'sm', 'rs', 'sk', 'ss', 'ch', 'tj', 'tm', 'ug', 'uz', 'va', 'zm', 'zw',
]);

// Island countries that share no land border (Haiti, Indonesia, Papua New
// Guinea and others share their islands, Australia is a continent).
const ISLANDS = new Set(
  flags
    .filter((f) => f.tags.includes('island_nations') && (countryNeighbors[f.id]?.length ?? 0) === 0 && f.id !== 'au')
    .map((f) => f.id),
);
// Never offered as the wrong answer to "which is an island country": all of
// these are on islands too.
const ISLAND_LIKE = new Set([
  ...flags.filter((f) => f.tags.includes('island_nations')).map((f) => f.id),
  'gb', 'ie', 'my', 'bn',
]);

// City names that belong to more than one country, are not cities, or were
// renamed. Skipped so every city question has exactly one right answer.
const AMBIGUOUS_CITIES = new Set([
  'Bali', 'Hong Kong', 'Valencia', 'Tripoli', 'Santa Cruz', 'Santa Ana', 'San Miguel', 'León',
  'David', 'Salto', 'Córdoba', 'Cartagena', 'Cuenca', 'Trujillo', 'San Lorenzo', 'Colón',
  'Hamilton', 'San Fernando', 'Lalitpur', 'Bergen', 'Queenstown', 'Rosario',
  'Concepción', 'Limón', 'Santiago de Veraguas',
  // Shared with a big city in another country: Hyderabad (Pakistan),
  // Vancouver (Washington), Birmingham (Alabama)
  'Hyderabad', 'Vancouver', 'Birmingham',
]);

const cityEntries: { city: string; country: string; index: number }[] = [];
const cityCount = new Map<string, number>();
for (const [country, cities] of Object.entries(countryCities)) {
  for (const city of cities) cityCount.set(city, (cityCount.get(city) ?? 0) + 1);
  cities.forEach((city, index) => cityEntries.push({ city, country, index }));
}
const usableCity = (city: string) => !AMBIGUOUS_CITIES.has(city) && cityCount.get(city) === 1;

// ─── Helpers ─────────────────────────────────────────────────

function shuffle<T>(array: T[]): T[] {
  const out = [...array];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pick<T>(from: T[], n: number): T[] {
  return shuffle(from).slice(0, n);
}

function name(id: string): string {
  const english = byId.get(id)?.name ?? id;
  const locale = getLocale();
  if (locale === 'en') return english;
  return countryNamesByLocale[locale]?.[id] ?? english;
}

function regionName(region: string): string {
  return t(`categories.${region.toLowerCase()}`);
}

function listOf(names: string[]): string {
  return names.join(t('geofacts.listSep'));
}

/** Countries in the same region first, so wrong answers are near the right one. */
function nearby(id: string, exclude: Set<string>, n: number, filter: (f: FlagItem) => boolean = () => true): string[] {
  const region = byId.get(id)?.region;
  const ok = (f: FlagItem) => f.id !== id && !exclude.has(f.id) && filter(f);
  const same = pick(flags.filter((f) => f.region === region && ok(f)), n).map((f) => f.id);
  if (same.length >= n) return same;
  const others = pick(flags.filter((f) => f.region !== region && ok(f)), n - same.length).map((f) => f.id);
  return [...same, ...others];
}

/**
 * The right place and three wrong ones, in the current language. Compared
 * after translation, since two places can share a local name (Kingston and
 * Kingstown are both 金斯敦 in Chinese).
 */
function distinctPlaces(right: string, candidates: string[]): string[] {
  const options = [placeName(right)];
  for (const c of candidates) {
    if (options.length === 4) break;
    const local = placeName(c);
    if (!options.includes(local)) options.push(local);
  }
  return options;
}

const countryQuestion = (prompt: string, ids: string[], extra: Partial<BuiltQuestion> = {}): BuiltQuestion => ({
  prompt,
  options: ids.map(name),
  countries: ids,
  ...extra,
});

const tier = (id: string, easy: FactLevel, other: FactLevel): FactLevel => (famous.has(id) ? easy : other);

// ─── Families ────────────────────────────────────────────────

function capitals(): QuestionRecipe[] {
  const withCapital = flags.filter((f) => countryCapitals[f.id] && !NO_CAPITAL.has(f.id) && !hasDisputedCapital(f.id));
  const allCapitals = withCapital.map((f) => countryCapitals[f.id]);
  const out: QuestionRecipe[] = [];
  for (const f of withCapital) {
    const capital = countryCapitals[f.id];
    const small = f.tags.includes('island_nations') && !famous.has(f.id);
    const level: FactLevel = famous.has(f.id) ? 'easy' : small ? 'hard' : 'medium';
    const rival = CONTESTED_CAPITALS[f.id];
    const skip = new Set(rival ? [...NO_CAPITAL, rival] : NO_CAPITAL);
    const rivalCapital = rival ? countryCapitals[rival] : undefined;
    if (!CURATED_CAPITAL.has(f.id)) out.push({
      id: `q-cap-${f.id}`,
      level,
      ...(UNTYPED_CAPITALS.has(f.id) ? {} : { typed: 'place' as const }),
      build: () => {
        // Wrong answers: capitals of nearby countries, so the region gives nothing away.
        const near = nearby(f.id, skip, 3, (x) => Boolean(countryCapitals[x.id]) && !hasDisputedCapital(x.id)).map((id) => countryCapitals[id]);
        const rest = shuffle(allCapitals).filter((c) => c !== rivalCapital);
        return {
          prompt: t('geofacts.qCapital', { country: name(f.id) }),
          options: distinctPlaces(capital, [...near, ...rest]),
          flagId: f.id,
          typedAnswer: capital,
        };
      },
    });
    out.push({
      id: `q-rcap-${f.id}`,
      level,
      typed: 'country',
      build: () => countryQuestion(
        t('geofacts.qReverseCapital', { capital: placeName(capital) }),
        [f.id, ...nearby(f.id, rival ? new Set([rival]) : new Set<string>(), 3)],
      ),
    });
  }
  return out;
}

function regions(): QuestionRecipe[] {
  const out: QuestionRecipe[] = [];
  const regionList = Array.from(new Set(flags.map((f) => f.region)));
  for (const f of flags) {
    if (TRANSCONTINENTAL.has(f.id)) continue;
    out.push({
      id: `q-reg-${f.id}`,
      // Picking a continent is easy whatever the country: only ever the easy slot
      level: 'easy',
      build: () => ({
        prompt: t('geofacts.qRegion', { country: name(f.id) }),
        options: [f.region, ...pick(regionList.filter((r) => r !== f.region), 3)].map(regionName),
        flagId: f.id,
      }),
    });
    out.push({
      id: `q-inreg-${f.id}`,
      level: 'easy',
      build: () => {
        const others = pick(flags.filter((x) => x.region !== f.region && !TRANSCONTINENTAL.has(x.id)), 3).map((x) => x.id);
        return countryQuestion(t(`geofacts.qInRegion.${f.region.toLowerCase()}`), [f.id, ...others]);
      },
    });
  }
  return out;
}

// Pairs that touch only through an overseas territory, an enclave or a
// disputed territory, which the land border map leaves out. Neither is ever
// offered as a wrong answer about the other ("Which doesn't border France?"
// must not be the Netherlands, which meets it on Saint Martin).
export const HIDDEN_BORDERS: ReadonlyArray<readonly [string, string]> = [
  ['fr', 'nl'], // Saint Martin
  ['fr', 'br'], // French Guiana
  ['fr', 'sr'], // French Guiana
  ['es', 'ma'], // Ceuta, Melilla
  ['es', 'gb'], // Gibraltar
  ['gb', 'cy'], // Akrotiri and Dhekelia
  ['dk', 'ca'], // Hans Island (Greenland)
  ['ma', 'mr'], // Western Sahara
];

/** Countries a border question about `id` must not use as a wrong answer. */
export function borderExclusions(id: string): Set<string> {
  const out = new Set(countryNeighbors[id] ?? []);
  for (const [a, b] of HIDDEN_BORDERS) {
    if (a === id) out.add(b);
    if (b === id) out.add(a);
  }
  return out;
}

function borders(): QuestionRecipe[] {
  const out: QuestionRecipe[] = [];
  for (const [id, neighbours] of Object.entries(countryNeighbors)) {
    if (!byId.has(id) || neighbours.length === 0 || hasDisputedBorder(id)) continue;
    const touching = borderExclusions(id);
    const fact = () => t('geofacts.tNeighbours', { country: name(id), list: listOf(neighbours.map(name)) });
    out.push({
      id: `q-bord-${id}`,
      level: tier(id, 'medium', 'hard'),
      build: () => countryQuestion(
        t('geofacts.qBorders', { country: name(id) }),
        [pick(neighbours, 1)[0], ...nearby(id, touching, 3)],
        { fact: fact() },
      ),
    });
    if (neighbours.length >= 3) {
      out.push({
        id: `q-nbord-${id}`,
        level: tier(id, 'medium', 'hard'),
        build: () => countryQuestion(
          t('geofacts.qNotBorders', { country: name(id) }),
          [...nearby(id, touching, 1), ...pick(neighbours, 3)],
          { fact: fact() },
        ),
      });
    }
  }
  return out;
}

function cities(): QuestionRecipe[] {
  const out: QuestionRecipe[] = [];
  for (const { city, country, index } of cityEntries) {
    if (!usableCity(city) || !byId.has(country)) continue;
    const level: FactLevel = famous.has(country) ? (index === 0 ? 'easy' : 'medium') : index === 0 ? 'medium' : 'hard';
    out.push({
      id: `q-city-${country}-${index}`,
      level,
      typed: 'country',
      build: () => countryQuestion(t('geofacts.qCityCountry', { city: placeName(city) }), [country, ...nearby(country, new Set(), 3)]),
    });
  }
  for (const country of Object.keys(countryCities)) {
    const own = countryCities[country].filter(usableCity);
    if (own.length === 0 || !byId.has(country)) continue;
    out.push({
      id: `q-ccity-${country}`,
      level: tier(country, 'easy', 'medium'),
      build: () => {
        const region = byId.get(country)?.region;
        const pool = cityEntries.filter((e) => e.country !== country && usableCity(e.city) && byId.get(e.country)?.region === region);
        return {
          prompt: t('geofacts.qCountryCity', { country: name(country) }),
          options: distinctPlaces(pick(own, 1)[0], shuffle(pool).map((e) => e.city)),
          flagId: country,
        };
      },
    });
  }
  return out;
}

function landlocked(): QuestionRecipe[] {
  return Array.from(LANDLOCKED).filter((id) => byId.has(id)).map((id) => ({
    id: `q-land-${id}`,
    level: tier(id, 'medium', 'hard'),
    build: () => countryQuestion(
      t('geofacts.qLandlocked'),
      [id, ...nearby(id, LANDLOCKED, 3)],
      { fact: t('geofacts.tLandlocked', { country: name(id) }) },
    ),
  }));
}

function islands(): QuestionRecipe[] {
  return Array.from(ISLANDS).map((id) => ({
    id: `q-isl-${id}`,
    level: tier(id, 'easy', 'medium'),
    build: () => countryQuestion(
      t('geofacts.qIsland'),
      [id, ...nearby(id, ISLAND_LIKE, 3)],
    ),
  }));
}

/** Every data-built question, as recipes. */
export const GENERATED_QUESTIONS: QuestionRecipe[] = [
  ...capitals(),
  ...regions(),
  ...borders(),
  ...cities(),
  ...landlocked(),
  ...islands(),
];
