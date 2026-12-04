import { FACT_POOL, type Fact } from './factPool';
import { countries } from './countries';
import { countryCapitals } from './countryCapitals';

// ─── Facts by country ────────────────────────────────────────
// Which curated facts are about a country, so its profile can list them.
// A fact belongs to a country when it shows that country's flag, when the
// country is its answer, or when its English text names the country or its
// capital. One fact can belong to several countries (Rome and Vatican City).

/** Other ways the English facts name a country. */
const ALIASES: Record<string, string[]> = {
  gb: ['Britain', 'British', 'England', 'Scotland', 'Wales', 'Northern Ireland'],
  us: ['the US', 'American'],
  nl: ['the Netherlands', 'Dutch'],
  cd: ['DR Congo', 'Democratic Republic of the Congo'],
  cz: ['Czech Republic'],
  ci: ['Ivory Coast'],
  mm: ['Burma'],
  sz: ['Swaziland'],
  va: ['the Vatican'],
};

/** Capitals that are also everyday words or other places. */
const AMBIGUOUS_CAPITALS = new Set(['Victoria', 'Kingston', 'Georgetown', 'San José', 'Santiago', 'Mexico City', 'Panama City', 'Kuwait City', 'Guatemala City', 'Djibouti', 'Luxembourg City', 'Singapore', 'Monaco', 'San Marino', 'Vatican City', 'Andorra la Vella']);

/** Phrases that contain a country's name or alias without being about it ("North American" is not the US). */
const NOT_A_COUNTRY = ['North American', 'South American', 'Central American', 'Latin American'];

/**
 * Countries a fact's text names without being about them: a comparison
 * ("bigger than Germany"), a place that is not the country ("the Vikings
 * sailed to Baghdad") or a negative ("the equator does not touch Australia").
 */
export const FACT_EXCLUSIONS: Record<string, readonly string[]> = {
  iceland_plates: ['us'],
  dutch_south_america: ['us'],
  equator_crosses: ['au'],
  vikings_home: ['iq'],
  largest_lake: ['de'],
  lake_victoria: ['ie'],
  swaziland: ['ch'],
  hawaiian_pizza: ['gr'],
  smallest_oceania: ['mc', 'va'],
  greenland_ice: ['is'],
};

/** Country names that are a part of a longer name (Niger in Nigeria) are matched longest first. */
function buildMatchers(): { text: string; id: string }[] {
  const out: { text: string; id: string }[] = [];
  for (const c of countries) {
    out.push({ text: c.name, id: c.id });
    for (const alias of ALIASES[c.id] ?? []) out.push({ text: alias, id: c.id });
    const capital = countryCapitals[c.id];
    if (capital && !AMBIGUOUS_CAPITALS.has(capital)) out.push({ text: capital, id: c.id });
  }
  return out.sort((a, b) => b.text.length - a.text.length);
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The countries a piece of English text names, longest names first so Niger never matches inside Nigeria. */
export function countriesNamedIn(text: string, matchers = MATCHERS): Set<string> {
  let rest = text;
  for (const phrase of NOT_A_COUNTRY) rest = rest.split(phrase).join(' ');
  const found = new Set<string>();
  for (const m of matchers) {
    const re = new RegExp(`(^|[^\\p{L}])${escape(m.text)}(?![\\p{L}])`, 'gu');
    if (re.test(rest)) {
      found.add(m.id);
      rest = rest.replace(re, '$1 ');
    }
  }
  return found;
}

const MATCHERS = buildMatchers();

function countriesOf(fact: Fact): Set<string> {
  const ids = countriesNamedIn(`${fact.q} ${fact.fact}`);
  if (fact.flag) ids.add(fact.flag);
  if (fact.c) ids.add(fact.c[0]);
  for (const id of FACT_EXCLUSIONS[fact.id] ?? []) ids.delete(id);
  return ids;
}

let byCountry: Map<string, Fact[]> | null = null;

/** Every curated fact about a country, easiest first. */
export function factsForCountry(id: string): Fact[] {
  if (!byCountry) {
    byCountry = new Map();
    for (const fact of FACT_POOL) {
      for (const cid of countriesOf(fact)) {
        const list = byCountry.get(cid) ?? [];
        list.push(fact);
        byCountry.set(cid, list);
      }
    }
  }
  return byCountry.get(id) ?? [];
}
