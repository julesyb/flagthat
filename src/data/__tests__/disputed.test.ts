jest.mock('../../utils/supabase', () => ({ supabase: jest.fn() }));
import { FACT_POOL } from '../factPool';
import { getAllFlags } from '..';
import { getDailyFlags } from '../../utils/gameEngine';
import { GENERATED_QUESTIONS } from '../generatedQuestions';
import { getNeighborPool } from '../../utils/neighborPool';
import { DISPUTED_COUNTRIES, hasDisputedBorder, hasDisputedCapital, isDisputed, mentionsDisputedPlace } from '../disputed';

// No question or fact about a disputed place, anywhere (see ../disputed.ts)
describe('disputed places', () => {
  it('no curated fact names one, shows its flag or offers it', () => {
    for (const f of FACT_POOL) {
      expect(mentionsDisputedPlace(f.q, f.fact, ...(f.a ?? []))).toBe(false);
      expect(f.flag && isDisputed(f.flag)).toBeFalsy();
      expect((f.c ?? []).some(isDisputed)).toBe(false);
    }
  });

  it('no built question is about one or offers one', () => {
    for (const recipe of GENERATED_QUESTIONS) {
      for (const id of DISPUTED_COUNTRIES) expect(recipe.id.endsWith(`-${id}`)).toBe(false);
      for (let i = 0; i < 3; i++) {
        const q = recipe.build();
        expect(mentionsDisputedPlace(q.prompt, q.fact, ...q.options)).toBe(false);
        expect((q.countries ?? []).some(isDisputed)).toBe(false);
        expect(q.flagId && isDisputed(q.flagId)).toBeFalsy();
      }
    }
  });

  it('no capital question for a disputed capital, no border round next to a disputed place', () => {
    expect(GENERATED_QUESTIONS.some((r) => r.id === 'q-cap-il')).toBe(false);
    expect(hasDisputedCapital('il')).toBe(true);
    for (const id of ['il', 'eg', 'jo']) expect(hasDisputedBorder(id)).toBe(true);
    expect(getNeighborPool('all').some(hasDisputedBorder)).toBe(false);
  });

  it('spots disputed names as words', () => {
    expect(mentionsDisputedPlace('The Spratly Islands lie in the South China Sea')).toBe(true);
    expect(mentionsDisputedPlace('Canberra was built as a new capital')).toBe(false);
  });
});

// The UN's members and observer states only: Taiwan and Kosovo are not in the game
describe('countries in the game', () => {
  it('leaves out Taiwan and Kosovo', () => {
    const ids = getAllFlags().map((f) => f.id);
    expect(ids).not.toContain('tw');
    expect(ids).not.toContain('xk');
    expect(ids).toHaveLength(195);
  });
  it('keeps every daily already played, a removed flag swapped for one other', () => {
    expect(getDailyFlags('2026-12-07').map((f) => f.id)).toEqual(['ht', 'mn', 'fr', 'cd', 'rs', 'mz', 'fi', 'af', 'co', 'ao']);
    expect(getDailyFlags('2026-12-09').map((f) => f.id)).toEqual(['pk', 'se', 'rw', 'ph', 'az', 'fm', 'us', 'sm', 'va', 'er']);
    expect(getDailyFlags('2026-12-10').map((f) => f.id)).toEqual(['ne', 'ga', 'sg', 'lc', 'kn', 'bg', 'tm', 'cl', 'ug', 'cm']);
  });
});
