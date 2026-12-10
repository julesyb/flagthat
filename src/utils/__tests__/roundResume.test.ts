import type { GameQuestion, GameResult } from '../../types';
import { saveRound, loadRound, clearRound, resumePoint, canResumeRounds, newRoundId } from '../roundResume';

const data = new Map<string, string>();
const sessionStorage = {
  getItem: (k: string) => data.get(k) ?? null,
  setItem: (k: string, v: string) => { data.set(k, v); },
  removeItem: (k: string) => { data.delete(k); },
};

const question = (id: string): GameQuestion => ({
  flag: { id, name: id.toUpperCase(), region: 'europe', tags: [] },
  options: [id.toUpperCase(), 'X', 'Y', 'Z'],
});
const answer = (q: GameQuestion, correct: boolean): GameResult => ({
  question: q, userAnswer: correct ? q.flag.name : 'X', correct, timeTaken: 1000,
});

const questions = ['fr', 'de', 'it', 'es'].map(question);

describe('round resume', () => {
  const g = globalThis as { sessionStorage?: typeof sessionStorage };
  beforeEach(() => { data.clear(); g.sessionStorage = sessionStorage; });
  afterAll(() => { delete g.sessionStorage; });

  it('does nothing where there is no sessionStorage', () => {
    delete g.sessionStorage;
    expect(canResumeRounds()).toBe(false);
    saveRound({ id: 'a', questions, results: [] });
    expect(loadRound('a')).toBeNull();
  });

  it('brings back the same flags, options and answers', () => {
    const results = [answer(questions[0], false)];
    saveRound({ id: 'abc', questions, results });
    const round = loadRound('abc');
    expect(round?.questions).toEqual(questions);
    expect(round?.results).toEqual(results);
  });

  it('only brings back the round with that id', () => {
    saveRound({ id: 'abc', questions, results: [] });
    expect(loadRound('other')).toBeNull();
    saveRound({ id: 'new', questions, results: [] });
    expect(loadRound('abc')).toBeNull();
  });

  it('forgets a finished round', () => {
    saveRound({ id: 'abc', questions, results: [] });
    clearRound();
    expect(loadRound('abc')).toBeNull();
  });

  it('ignores anything broken', () => {
    data.set('flagthat.round', '{not json');
    expect(loadRound('abc')).toBeNull();
    data.set('flagthat.round', JSON.stringify({ id: 'abc', questions: [], results: [] }));
    expect(loadRound('abc')).toBeNull();
    data.set('flagthat.round', JSON.stringify({ id: 'abc', questions: [{ flag: null }], results: [] }));
    expect(loadRound('abc')).toBeNull();
  });

  it('makes a different id each round', () => {
    expect(newRoundId()).toMatch(/^[a-z0-9]+$/);
    expect(newRoundId()).not.toBe(newRoundId());
  });

  it('picks up after the last answer, with lives and streak', () => {
    const results = [answer(questions[0], false), answer(questions[1], true), answer(questions[2], true)];
    expect(resumePoint(results, 4, 3)).toEqual({ index: 3, wrongCount: 1, streak: 2, over: false, outOfLives: false });
    expect(resumePoint([], 4, 3)).toEqual({ index: 0, wrongCount: 0, streak: 0, over: false, outOfLives: false });
  });

  it('ends a round that was already over', () => {
    const all = questions.map((q) => answer(q, true));
    expect(resumePoint(all, 4, 0).over).toBe(true);
    const out = [answer(questions[0], false), answer(questions[1], false)];
    expect(resumePoint(out, 4, 2)).toMatchObject({ over: true, outOfLives: true });
    expect(resumePoint(out, 4, 0).over).toBe(false);
  });
});
