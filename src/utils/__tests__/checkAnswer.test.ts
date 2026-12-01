import { checkAnswer, editDistance, suggestCountries } from '../gameEngine';
import { getAllFlags } from '../../data';

describe('checkAnswer forgives small spelling slips', () => {
  it.each([
    ['Swizerland', 'Switzerland'],
    ['Phillipines', 'Philippines'],
    ['Argentin', 'Argentina'],
    ['Venezuala', 'Venezuela'],
    ['Kazakstan', 'Kazakhstan'],
    ['Columbia', 'Colombia'],
  ])('accepts "%s" for %s', (typed, answer) => {
    expect(checkAnswer(typed, answer)).toBe(true);
  });

  it.each([
    ['Austria', 'Australia'],
    ['Niger', 'Nigeria'],
    ['Iran', 'Iraq'],
    ['Slovakia', 'Slovenia'],
    ['Guinea', 'Guyana'],
    ['Mali', 'Malawi'],
    ['Oman', 'Yemen'],
  ])('rejects "%s" for %s', (typed, answer) => {
    expect(checkAnswer(typed, answer)).toBe(false);
  });

  it('never accepts one real country as another', () => {
    const names = getAllFlags().map((f) => f.name);
    const wrongly: string[] = [];
    for (const typed of names) {
      for (const answer of names) {
        if (typed !== answer && checkAnswer(typed, answer)) wrongly.push(`${typed} -> ${answer}`);
      }
    }
    expect(wrongly).toEqual([]);
  });
});

describe('editDistance', () => {
  it('counts single-letter edits', () => {
    expect(editDistance('kitten', 'sitting')).toBe(3);
    expect(editDistance('flag', 'flag')).toBe(0);
    expect(editDistance('flag', 'flog')).toBe(1);
  });
});

describe('suggestCountries', () => {
  const choices = [
    { english: 'Austria', display: 'Autriche' },
    { english: 'Australia', display: 'Australie' },
    { english: 'Mauritius', display: 'Maurice' },
    { english: "Cote d'Ivoire", display: "Côte d'Ivoire" },
    { english: 'South Africa', display: 'Afrique du Sud' },
  ];
  it('puts names that start with the text first', () => {
    expect(suggestCountries('au', choices).map((c) => c.english)).toEqual(['Austria', 'Australia', 'Mauritius']);
  });
  it('ignores accents and matches either language', () => {
    expect(suggestCountries('cote', choices)[0].english).toBe("Cote d'Ivoire");
    expect(suggestCountries('afri', choices)[0].english).toBe('South Africa');
  });
  it('matches the start of a later word', () => {
    expect(suggestCountries('sud', choices)[0].english).toBe('South Africa');
  });
  it('returns nothing for empty input', () => {
    expect(suggestCountries('  ', choices)).toEqual([]);
  });
});
