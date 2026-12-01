import { contrast, ensureContrast, inkOn, hexToRgb, rgbToHex, alpha } from '../color';
import { darkColors, lightColors } from '../theme';

describe('color helpers', () => {
  it('round-trips hex', () => {
    expect(rgbToHex(hexToRgb('#eab308'))).toBe('#EAB308');
    expect(hexToRgb('#fff')).toEqual([255, 255, 255]);
  });
  it('computes WCAG contrast', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 0);
    expect(contrast('#0B0B0D', '#EAB308')).toBeGreaterThan(10);
  });
  it('ensureContrast reaches the target on light and dark grounds', () => {
    for (const c of ['#EAB308', '#DFDAFF', '#5B8CFF', '#FF7A1A', '#84E8C0']) {
      expect(contrast(ensureContrast(c, '#FFFFFF', 4.5), '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
      expect(contrast(ensureContrast(c, '#0B0B0D', 4.5), '#0B0B0D')).toBeGreaterThanOrEqual(4.5);
    }
  });
  it('picks readable ink for a fill', () => {
    expect(inkOn('#EAB308')).toBe('#0B0B0D');
    expect(inkOn('#1A1A80')).toBe('#FFFFFF');
  });
  it('builds rgba', () => {
    expect(alpha('#EAB308', 0.5)).toBe('rgba(234,179,8,0.5)');
  });
});

describe('derived theme stays accessible', () => {
  const pairs: Array<[string, string, string, number]> = [];
  for (const [name, c] of [['dark', darkColors], ['light', lightColors]] as const) {
    pairs.push(
      [`${name} text on background`, c.text, c.background, 4.5],
      [`${name} text2 on surface`, c.textSecondary, c.surface, 4.5],
      [`${name} text3 on surface`, c.textTertiary, c.surface, 4.5],
      [`${name} accentText on background`, c.accentText, c.background, 4.5],
      [`${name} accentText on surface`, c.accentText, c.surface, 4.5],
      [`${name} accentMark on surface`, c.accentMark, c.surface, 3],
      [`${name} accentInk on accentBlock`, c.accentInk, c.accentBlock, 4.5],
      [`${name} onButton on button`, c.onButton, c.button, 4.5],
      [`${name} button edge on background`, c.buttonEdge, c.background, 3],
      [`${name} button edge on surface`, c.buttonEdge, c.surface, 3],
      [`${name} onAccentSoft on accentSoft`, c.onAccentSoft, c.accentSoft, 4.5],
      [`${name} score outline on surface`, c.accentMark, c.surface, 3],
      [`${name} successText on successBg`, c.successText, c.successBg, 4.5],
      [`${name} errorText on errorBg`, c.errorText, c.errorBg, 4.5],
      [`${name} lineControl on surface`, c.lineControl, c.surface, 3],
      [`${name} track on background`, c.track, c.background, 3],
    );
  }
  it.each(pairs)('%s', (_label, fg, bg, min) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min);
  });
});
