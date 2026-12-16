import { analyticsUrl } from '../analyticsUrl';
import { scoreBand } from '../analyticsEvents';

describe('analyticsUrl', () => {
  it('hides challenge codes, response codes, Daily shares and live PINs', () => {
    expect(analyticsUrl('https://flagthat.app/c/ABCDEF')).toBe('https://flagthat.app/c/[code]');
    expect(analyticsUrl('https://flagthat.app/r/xyz123')).toBe('https://flagthat.app/r/[code]');
    expect(analyticsUrl('https://flagthat.app/d/abc')).toBe('https://flagthat.app/d/[code]');
    expect(analyticsUrl('https://flagthat.app/l/K7Q2M')).toBe('https://flagthat.app/l/[pin]');
    expect(analyticsUrl('https://flagthat.app/L/k7q2m')).toBe('https://flagthat.app/L/[pin]');
  });

  it('leaves a host room with no PIN yet as it is', () => {
    expect(analyticsUrl('https://flagthat.app/l')).toBe('https://flagthat.app/l');
  });

  it('drops the query, which holds a round\'s settings', () => {
    expect(analyticsUrl('https://flagthat.app/Game?config=%7B%22mode%22%3A%22easy%22%7D')).toBe('https://flagthat.app/Game');
    expect(analyticsUrl('https://flagthat.app/games?withFriends=true#x')).toBe('https://flagthat.app/games');
  });

  it('keeps other pages and anything it cannot read', () => {
    expect(analyticsUrl('https://flagthat.app/stats')).toBe('https://flagthat.app/stats');
    expect(analyticsUrl('https://flagthat.app/')).toBe('https://flagthat.app/');
    expect(analyticsUrl('not a url')).toBe('not a url');
  });
});

describe('scoreBand', () => {
  it('rounds a score to the nearest ten percent', () => {
    expect(scoreBand(7, 10)).toBe(70);
    expect(scoreBand(2, 3)).toBe(70);
    expect(scoreBand(0, 0)).toBe(0);
    expect(scoreBand(10, 10)).toBe(100);
  });
});
