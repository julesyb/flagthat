import { formatPopulation } from '../population';
import { setLocale } from '../i18n';

describe('formatPopulation', () => {
  afterEach(() => setLocale('en'));

  it('says billions, millions and plain numbers in English', () => {
    expect(formatPopulation(1_451_000_000)).toBe('1.5 billion');
    expect(formatPopulation(66_500_000)).toBe('66.5 million');
    expect(formatPopulation(233_000_000)).toBe('233 million');
    expect(formatPopulation(870_000)).toBe('870,000');
    expect(formatPopulation(800)).toBe('800');
  });

  it('uses a decimal comma and keeps French units singular under two', () => {
    setLocale('fr');
    expect(formatPopulation(1_419_000_000, 'fr')).toBe('1,4 milliard');
    expect(formatPopulation(1_200_000, 'fr')).toBe('1,2 million');
    expect(formatPopulation(66_500_000, 'fr')).toBe('66,5 millions');
    expect(formatPopulation(1_960_000, 'fr')).toBe('2 millions');
  });

  it('counts in 亿 and 万 in Chinese', () => {
    setLocale('zh');
    expect(formatPopulation(1_419_000_000, 'zh')).toBe('14.2亿');
    expect(formatPopulation(66_500_000, 'zh')).toBe('6650万');
    expect(formatPopulation(9_600, 'zh')).toBe('9,600');
  });
});
