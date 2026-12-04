import { checkAnswer, checkPlaceAnswer, editDistance, suggestCountries } from '../gameEngine';
import { setLocale } from '../i18n';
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

describe('checkAnswer picks the nearer country for a slip', () => {
  it('takes a slip of a longer name as that name, not a shorter one', () => {
    expect(checkAnswer('Nigera', 'Niger')).toBe(false);
    expect(checkAnswer('Nigera', 'Nigeria')).toBe(true);
  });

  it('still forgives ordinary slips and aliases', () => {
    expect(checkAnswer('Nigeer', 'Niger')).toBe(true);
    expect(checkAnswer('Swizerland', 'Switzerland')).toBe(true);
    expect(checkAnswer('Columbia', 'Colombia')).toBe(true);
    expect(checkAnswer('usa', 'United States')).toBe(true);
    expect(checkAnswer('Holland', 'Netherlands')).toBe(true);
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
    expect(suggestCountries('au', choices).map((c) => c.english)).toEqual(['Austria', 'Australia']);
  });
  it('ignores accents and matches either language', () => {
    expect(suggestCountries('cote', choices)[0].english).toBe("Cote d'Ivoire");
    expect(suggestCountries('afri', choices)[0].english).toBe('South Africa');
  });

  it('only offers names that start with what was typed, never a match mid-word', () => {
    const all = getAllFlags().map((f) => ({ english: f.name, display: f.name }));
    const ru = suggestCountries('ru', all).map((c) => c.english);
    expect(ru).toEqual(['Russia']);
    expect(suggestCountries('ma', all).map((c) => c.english).every((n) => n.startsWith('Ma'))).toBe(true);
  });
  it('matches the start of a later word', () => {
    expect(suggestCountries('sud', choices)[0].english).toBe('South Africa');
  });
  it('returns nothing for empty input', () => {
    expect(suggestCountries('  ', choices)).toEqual([]);
  });
});

describe('checkPlaceAnswer', () => {
  afterEach(() => setLocale('en'));
  it('takes the capital, with small slips and any case or accents', () => {
    expect(checkPlaceAnswer('Canberra', 'Canberra')).toBe(true);
    expect(checkPlaceAnswer('canbera', 'Canberra')).toBe(true);
    expect(checkPlaceAnswer('bogota', 'Bogotá')).toBe(true);
  });
  it('never takes another capital or an empty box', () => {
    expect(checkPlaceAnswer('Sydney', 'Canberra')).toBe(false);
    expect(checkPlaceAnswer('Vienna', 'Vilnius')).toBe(false);
    expect(checkPlaceAnswer('  ', 'Paris')).toBe(false);
  });
  it('takes the local name too', () => {
    setLocale('de');
    expect(checkPlaceAnswer('Wien', 'Vienna')).toBe(true);
    expect(checkPlaceAnswer('Vienna', 'Vienna')).toBe(true);
  });
});
