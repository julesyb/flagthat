/**
 * Tests for gameHelpers utility functions.
 */
import { asksCapital, capitalAnswer, countCorrect, countWrong, calculateProgress, formatClock } from '../gameHelpers';
import { getFlagById } from '../../data';
import { GameResult } from '../../types';

function makeResult(correct: boolean): GameResult {
  return {
    question: {
      flag: { id: 'US', name: 'United States', category: 'north-america' } as never,
      options: ['United States', 'Canada', 'Mexico', 'Brazil'],
    },
    userAnswer: correct ? 'United States' : 'Canada',
    correct,
    timeTaken: 2000,
  };
}

describe('capital questions in the review', () => {
  const flag = (id: string) => getFlagById(id)!;

  it('knows a capital question from its options', () => {
    expect(asksCapital({ flag: flag('dm'), options: ['Roseau', 'Malé'] })).toBe(true);
    expect(asksCapital({ flag: flag('ni'), options: ['Chinandega', 'Managua', 'León', 'Masaya'] })).toBe(true);
  });

  it('leaves flag questions alone, even where country and capital share a name', () => {
    expect(asksCapital({ flag: flag('dm'), options: ['Dominica', 'Grenada'] })).toBe(false);
    expect(asksCapital({ flag: flag('sg'), options: ['Singapore', 'Monaco', 'Luxembourg', 'Djibouti'] })).toBe(false);
    expect(asksCapital({ flag: flag('dm'), options: [] })).toBe(false); // typed
  });

  it('names the capital, once where it is also the country', () => {
    expect(capitalAnswer(flag('dm'))).toBe('Roseau, Dominica');
    expect(capitalAnswer(flag('sg'))).toBe('Singapore');
  });
});

describe('countCorrect', () => {
  it('returns 0 for empty array', () => {
    expect(countCorrect([])).toBe(0);
  });

  it('counts all correct', () => {
    const results = [makeResult(true), makeResult(true), makeResult(true)];
    expect(countCorrect(results)).toBe(3);
  });

  it('counts none correct', () => {
    const results = [makeResult(false), makeResult(false)];
    expect(countCorrect(results)).toBe(0);
  });

  it('counts mixed results', () => {
    const results = [makeResult(true), makeResult(false), makeResult(true), makeResult(false), makeResult(true)];
    expect(countCorrect(results)).toBe(3);
  });
});

describe('countWrong', () => {
  it('returns 0 for empty array', () => {
    expect(countWrong([])).toBe(0);
  });

  it('counts all wrong', () => {
    const results = [makeResult(false), makeResult(false), makeResult(false)];
    expect(countWrong(results)).toBe(3);
  });

  it('counts none wrong', () => {
    const results = [makeResult(true), makeResult(true)];
    expect(countWrong(results)).toBe(0);
  });

  it('counts mixed results', () => {
    const results = [makeResult(true), makeResult(false), makeResult(true), makeResult(false)];
    expect(countWrong(results)).toBe(2);
  });

  it('countCorrect + countWrong equals total', () => {
    const results = [makeResult(true), makeResult(false), makeResult(true)];
    expect(countCorrect(results) + countWrong(results)).toBe(results.length);
  });
});

describe('calculateProgress', () => {
  it('returns 0 when total is 0', () => {
    expect(calculateProgress(0, 0)).toBe(0);
  });

  it('returns correct fraction for first question', () => {
    expect(calculateProgress(0, 10)).toBeCloseTo(0.1);
  });

  it('returns correct fraction for middle question', () => {
    expect(calculateProgress(4, 10)).toBeCloseTo(0.5);
  });

  it('returns 1 for last question', () => {
    expect(calculateProgress(9, 10)).toBeCloseTo(1.0);
  });

  it('returns correct fraction for single question', () => {
    expect(calculateProgress(0, 1)).toBeCloseTo(1.0);
  });
});

describe('formatClock', () => {
  it('shows minutes and seconds, and hours past an hour', () => {
    expect(formatClock(0)).toBe('0:00');
    expect(formatClock(9_999)).toBe('0:09');
    expect(formatClock(65_000)).toBe('1:05');
    expect(formatClock(3_725_000)).toBe('1:02:05');
    expect(formatClock(-5)).toBe('0:00');
  });
});
