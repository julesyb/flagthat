/**
 * Guards the fact pool and its translations: every fact is well formed in
 * English, and every other locale carries the same facts with the same shape.
 */
import { FACT_POOL, AUTHORED_FACTS, FACT_CATEGORIES, FACT_LEVELS } from '../factPool';
import type { FactText } from '../factPool';
import { FACT_TEXT } from '../factText';
import { getAllFlags } from '../index';

const flagIds = new Set(getAllFlags().map((f) => f.id));
const DASH = /[—–]/; // em dash / en dash
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const DIGITS = /^\d+$/;

function expectCleanText(text: string) {
  expect(text.trim()).toBe(text);
  expect(text.length).toBeGreaterThan(0);
  expect(text).not.toMatch(DASH);
  expect(text).not.toMatch(EMOJI);
}

function expectFourOptions(options: string[]) {
  expect(options).toHaveLength(4);
  expect(new Set(options).size).toBe(4);
  options.forEach(expectCleanText);
}

describe('fact pool [en]', () => {
  it('has unique ids', () => {
    const ids = FACT_POOL.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('is a large pool with every level and category in use', () => {
    expect(FACT_POOL.length).toBeGreaterThanOrEqual(300);
    for (const level of FACT_LEVELS) {
      expect(FACT_POOL.some((f) => f.level === level)).toBe(true);
    }
    for (const category of FACT_CATEGORIES) {
      expect(FACT_POOL.some((f) => f.category === category)).toBe(true);
    }
  });

  it.each(FACT_POOL.map((f) => [f.id, f] as const))('"%s" is well formed', (_id, fact) => {
    expectCleanText(fact.q);
    expectCleanText(fact.fact);
    expect(FACT_LEVELS).toContain(fact.level);
    if (fact.flag) expect(flagIds.has(fact.flag)).toBe(true);

    // Exactly one kind of options: country codes or written answers.
    expect(Boolean(fact.c) !== Boolean(fact.a)).toBe(true);
    if (fact.c) {
      expect(fact.c).toHaveLength(4);
      expect(new Set(fact.c).size).toBe(4);
      for (const code of fact.c) expect(flagIds.has(code)).toBe(true);
    }
    if (fact.a) expectFourOptions(fact.a);
  });
});

describe.each(Object.entries(FACT_TEXT))('fact translations [%s]', (_locale, table: Record<string, FactText>) => {
  it('has the same ids as the pool, no more and no fewer', () => {
    // Facts left out (disputed places) keep their translations, so ids match the authored list
    const poolIds = AUTHORED_FACTS.map((f) => f.id).sort();
    expect(Object.keys(table).sort()).toEqual(poolIds);
  });

  it('matches the shape of every English fact', () => {
    for (const fact of FACT_POOL) {
      const text = table[fact.id];
      if (!text) continue; // reported by the id test above
      expectCleanText(text.q);
      expectCleanText(text.fact);
      if (fact.a) {
        expect(text.a).toBeDefined();
        expectFourOptions(text.a ?? []);
        // Plain numbers stay in the same slot in every language.
        fact.a.forEach((opt, i) => {
          if (DIGITS.test(opt)) expect(text.a?.[i]).toBe(opt);
        });
      } else {
        // Country options are named by countryNames.ts, never by hand.
        expect(text.a).toBeUndefined();
      }
    }
  });
});

describe('fact translations [zh] punctuation', () => {
  // Chinese uses full-width punctuation and curly quotes, and no exclamation marks.
  it('uses “” quotes and full-width brackets and colons', () => {
    const bad: string[] = [];
    for (const [id, text] of Object.entries(FACT_TEXT.zh)) {
      for (const s of [text.q, text.fact, ...(text.a ?? [])]) {
        if (/[「」()!！:]/.test(s)) bad.push(`${id}: ${s}`);
      }
    }
    expect(bad).toEqual([]);
  });
});
