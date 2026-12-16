/**
 * Tests for the fact library: Fact of the Day, GeoFacts browse, and the quiz
 * rounds built from curated facts and data-built questions. The pool and its
 * translations are checked in factText.test.ts.
 */
import {
  freshGeoDrawers,
  generateSeededGeoQuiz,
  FACT_POOL,
  FACT_CATEGORIES,
  FACT_LEVELS,
  getFactContent,
  getGeoFacts,
  renderGeoFact,
  getQuizTakeaway,
  generateGeoQuiz,
  getGeoQuizBankSize,
  pickFreshFact,
  getFactCard,
  dealGeoRound,
  buildGeoRound,
  geoKeyOf,
  geoPicksFromKeys,
  allGeoQuestionIds,
} from '../facts';
import { GENERATED_QUESTIONS } from '../generatedQuestions';
import { countryCities } from '../countryCities';
import { countryNeighbors } from '../countryNeighbors';
import { getAllFlags } from '../index';
import { setLocale, type LocaleCode } from '../../utils/i18n';

const LOCALES: LocaleCode[] = ['en', 'fr', 'es', 'de', 'pt-BR', 'zh'];
const flagIds = new Set(getAllFlags().map((f) => f.id));

afterEach(() => setLocale('en'));

describe('getFactContent', () => {
  const fact = FACT_POOL.find((f) => f.c) ?? FACT_POOL[0];

  it('falls back to English for an unknown locale', () => {
    expect(getFactContent(fact, 'xx' as LocaleCode).question).toBe(fact.q);
  });

  it('names country options in the requested language', () => {
    const china = FACT_POOL.find((f) => f.id === 'pandas');
    expect(china).toBeDefined();
    expect(getFactContent(china!, 'en').options[0]).toBe('China');
    expect(getFactContent(china!, 'fr').options[0]).toBe('Chine');
  });
});

describe('GeoFacts browse', () => {
  const facts = getGeoFacts();

  it('has one card per curated fact, each with text and a known category', () => {
    expect(facts.length).toBe(FACT_POOL.length);
    for (const f of FACT_POOL) expect(FACT_LEVELS).toContain(f.level);
    for (const f of facts) {
      expect(FACT_CATEGORIES).toContain(f.category);
      expect(renderGeoFact(f).trim().length).toBeGreaterThan(0);
      if (f.flagId) expect(flagIds.has(f.flagId)).toBe(true);
    }
  });

  it('returns a stable reference', () => {
    expect(getGeoFacts()).toBe(facts);
  });
});

describe('data-built questions', () => {
  it('have unique ids', () => {
    const ids = GENERATED_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(LOCALES)('build well formed questions in %s', (locale) => {
    setLocale(locale);
    for (const recipe of GENERATED_QUESTIONS) {
      const q = recipe.build();
      expect(q.prompt.trim().length).toBeGreaterThan(0);
      expect(q.prompt).not.toMatch(/\{\w+\}/); // every placeholder filled
      expect(q.prompt).not.toMatch(/^geofacts\./); // key resolved
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      if (q.countries) {
        expect(new Set(q.countries).size).toBe(4);
        for (const id of q.countries) expect(flagIds.has(id)).toBe(true);
      }
    }
  });

  it('only offer a neighbour as the right answer to "borders" questions', () => {
    for (const recipe of GENERATED_QUESTIONS.filter((r) => r.id.startsWith('q-bord-'))) {
      const country = recipe.id.slice('q-bord-'.length);
      const neighbours = new Set(countryNeighbors[country]);
      for (let i = 0; i < 5; i++) {
        const [right, ...wrong] = recipe.build().countries ?? [];
        expect(neighbours.has(right)).toBe(true);
        for (const id of wrong) expect(neighbours.has(id)).toBe(false);
      }
    }
  });

  it('never ask about a city that two countries share', () => {
    const owners = new Map<string, number>();
    for (const cities of Object.values(countryCities)) {
      for (const c of cities) owners.set(c, (owners.get(c) ?? 0) + 1);
    }
    for (const recipe of GENERATED_QUESTIONS.filter((r) => r.id.startsWith('q-city-'))) {
      const [, , country, index] = recipe.id.split('-');
      expect(owners.get(countryCities[country][Number(index)])).toBe(1);
    }
  });
});

describe('quiz rounds', () => {
  it('has a bank of over 2,000 questions', () => {
    expect(getGeoQuizBankSize()).toBeGreaterThanOrEqual(2000);
  });

  it('returns well formed rounds', () => {
    for (let round = 0; round < 3000; round++) {
      const quiz = generateGeoQuiz(10);
      expect(quiz).toHaveLength(10);
      expect(new Set(quiz.map((q) => q.id)).size).toBe(10);
      for (const q of quiz) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(4);
        if (q.optionFlags) {
          expect(q.optionFlags).toHaveLength(4);
          for (const code of q.optionFlags) expect(flagIds.has(code)).toBe(true);
          expect(q.flagId).toBeUndefined();
        }
      }
    }
  });

  it('puts the right answer in every position', () => {
    const positions = new Set<number>();
    for (let round = 0; round < 10; round++) generateGeoQuiz(10).forEach((q) => positions.add(q.answerIndex));
    expect(positions.size).toBe(4);
  });

  it('mixes curated facts with data-built questions', () => {
    let curated = 0;
    let total = 0;
    for (let round = 0; round < 50; round++) {
      for (const q of generateGeoQuiz(10)) {
        total++;
        if (q.id.startsWith('q-tr-')) curated++;
      }
    }
    expect(curated / total).toBeGreaterThan(0.4);
    expect(curated / total).toBeLessThan(0.8);
  });

  it('asks harder facts as Difficulty goes up, and opens Easy on an easy one', () => {
    const easyShare = (difficulty: 'easy' | 'medium' | 'hard') => {
      let easy = 0;
      let total = 0;
      for (let round = 0; round < 60; round++) {
        const quiz = generateGeoQuiz(10, undefined, difficulty);
        if (difficulty === 'easy') expect(quiz[0].level).toBe('easy');
        for (const q of quiz) { total++; if (q.level === 'easy') easy++; }
      }
      return easy / total;
    };
    const easy = easyShare('easy');
    const medium = easyShare('medium');
    const hard = easyShare('hard');
    expect(easy).toBeGreaterThan(0.45);
    expect(medium).toBeLessThan(0.2);
    expect(hard).toBeLessThan(medium);
  });

  it('does not repeat a curated fact until its level is used up', () => {
    // Fresh queues: earlier tests have used levels up and started them over
    const pools = freshGeoDrawers();
    const seen = new Set<string>();
    for (let round = 0; round < 6; round++) {
      for (const q of generateGeoQuiz(10, pools)) {
        if (!q.id.startsWith('q-tr-')) continue;
        expect(seen.has(q.id)).toBe(false);
        seen.add(q.id);
      }
    }
  });
});

describe('getQuizTakeaway', () => {
  it('returns the curated takeaway for a fact question', () => {
    expect(getQuizTakeaway(`q-tr-${FACT_POOL[0].id}`)).toBe(FACT_POOL[0].fact);
  });

  it('returns null for unknown ids and for data-built questions with no takeaway', () => {
    expect(getQuizTakeaway('q-tr-not_a_real_fact')).toBeNull();
    expect(getQuizTakeaway('q-cap-fr')).toBeNull();
  });
});

describe('seeded GeoFacts rounds', () => {
  it('the same seed makes the same questions, in the same order', () => {
    const a = generateSeededGeoQuiz(10, 4242);
    const b = generateSeededGeoQuiz(10, 4242);
    expect(a.map((q) => q.id + q.options.join('|'))).toEqual(b.map((q) => q.id + q.options.join('|')));
    expect(a).toHaveLength(10);
  });
});

describe('GeoFacts difficulty', () => {
  it('Easy gives two options with the answer among them', () => {
    for (let round = 0; round < 5; round++) {
      for (const q of generateGeoQuiz(10, undefined, 'easy')) {
        expect(q.options).toHaveLength(2);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(2);
        if (q.optionFlags) expect(q.optionFlags).toHaveLength(2);
        expect(q.typed).toBeUndefined();
      }
    }
  });

  it('Medium gives four options and types nothing', () => {
    for (const q of generateGeoQuiz(10, undefined, 'medium')) {
      expect(q.options).toHaveLength(4);
      expect(q.typed).toBeUndefined();
    }
  });

  it('Hard types every answer, and each has one clear answer', () => {
    for (let round = 0; round < 10; round++) {
      const quiz = generateGeoQuiz(10, undefined, 'hard');
      expect(quiz).toHaveLength(10);
      for (const q of quiz) {
        expect(q.typed).toBeDefined();
        expect(q.optionFlags).toBeUndefined();
        expect(q.prompt).not.toMatch(/\b(these|following|not)\b/i);
      }
    }
  });

  it('Mixed types about half, with no question twice', () => {
    const quiz = generateGeoQuiz(10, undefined, 'mixed');
    expect(quiz).toHaveLength(10);
    expect(quiz.filter((q) => q.typed)).toHaveLength(5);
    expect(new Set(quiz.map((q) => q.id)).size).toBe(10);
  });

  it('Hard has a big enough bank for long rounds', () => {
    expect(getGeoQuizBankSize('hard')).toBeGreaterThanOrEqual(500);
  });

  it('a seed makes the same round at every difficulty', () => {
    for (const d of ['easy', 'hard', 'mixed'] as const) {
      const a = generateSeededGeoQuiz(10, 99, d);
      const b = generateSeededGeoQuiz(10, 99, d);
      expect(a.map((q) => q.id + q.options.join('|') + (q.typed?.answer ?? ''))).toEqual(b.map((q) => q.id + q.options.join('|') + (q.typed?.answer ?? '')));
    }
  });
});

describe('Home fact', () => {
  it('never repeats a fact until every one has been shown', () => {
    const seen = new Set<string>();
    for (let i = 0; i < FACT_POOL.length; i++) {
      const f = pickFreshFact(seen);
      expect(seen.has(f.id)).toBe(false);
      seen.add(f.id);
    }
    expect(seen.size).toBe(FACT_POOL.length);
    expect(FACT_POOL.map((f) => f.id)).toContain(pickFreshFact(seen).id);
  });

  it('shows four options with the answer among them', () => {
    const card = getFactCard(FACT_POOL[0]);
    expect(card.options).toHaveLength(4);
    expect(card.options[card.answerIndex]).toBe(getFactContent(FACT_POOL[0]).options[0]);
  });
});

describe('GeoFacts rounds sent by their questions', () => {
  it('no two questions share a key', () => {
    const ids = allGeoQuestionIds();
    expect(new Set(ids.map(geoKeyOf)).size).toBe(ids.length);
  });

  it.each(['easy', 'medium', 'hard', 'mixed'] as const)('%s: a friend rebuilds the same round from its keys and seed', (difficulty) => {
    const round = dealGeoRound(12, difficulty, 'all', freshGeoDrawers());
    const typed = round.picks.map((p) => p.typed);
    const picks = geoPicksFromKeys(round.picks.map((p) => geoKeyOf(p.id)), difficulty, typed)!;
    expect(picks).toEqual(round.picks);
    const again = buildGeoRound(picks, round.seed, difficulty)!;
    expect(again.map((q) => [q.id, q.prompt, q.options, q.answerIndex, q.flagId, !!q.typed]))
      .toEqual(round.questions.map((q) => [q.id, q.prompt, q.options, q.answerIndex, q.flagId, !!q.typed]));
  });

  it('a question this build lacks (a newer app sent it) makes the round unplayable, not different', () => {
    const round = dealGeoRound(5, 'medium', 'all', freshGeoDrawers());
    const keys = round.picks.map((p) => geoKeyOf(p.id));
    const unknown = ['zzzzz', '00000'].find((k) => !allGeoQuestionIds().some((id) => geoKeyOf(id) === k))!;
    expect(geoPicksFromKeys([...keys, unknown])).toBeNull();
  });

  it('an Easy round opens on an easy question and shows every question it drew', () => {
    for (let i = 0; i < 20; i++) {
      const round = dealGeoRound(10, 'easy', 'all', freshGeoDrawers());
      expect(round.questions[0].level).toBe('easy');
      expect(round.questions).toHaveLength(10);
    }
  });
});
