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

/** Flatten a colour (hex or rgba) onto an opaque ground, so tints can be measured. */
function flatten(color: string, ground: string): string {
  const m = color.match(/rgba?\(([^)]+)\)/);
  if (!m) return color;
  const [r, g, b, a = '1'] = m[1].split(',').map((x) => x.trim());
  const [gr, gg, gb] = hexToRgb(ground);
  const mix = (c: number, base: number) => base + (c - base) * Number(a);
  return rgbToHex([mix(Number(r), gr), mix(Number(g), gg), mix(Number(b), gb)]);
}

describe('soft theme colors', () => {
  it('provides theme-specific success and error fills', () => {
    expect(darkColors.successSoft).toBe('rgba(34,197,94,0.38)');
    expect(darkColors.errorSoft).toBe('rgba(239,68,68,0.38)');
    expect(lightColors.successSoft).toBe('rgba(22,163,74,0.38)');
    expect(lightColors.errorSoft).toBe('rgba(220,38,38,0.38)');
  });
});

describe('derived theme stays accessible', () => {
  const pairs: Array<[string, string, string, number]> = [];
  for (const [name, c] of [['dark', darkColors], ['light', lightColors]] as const) {
    // Every text colour on every ground it is drawn on. 4.5:1 for text.
    const text: Record<string, [string, string[]]> = {
      text: [c.text, ['background', 'surface', 'surfaceSecondary', 'successBg', 'errorBg', 'warningBg', 'accentSoft']],
      textSecondary: [c.textSecondary, ['background', 'surface', 'surfaceSecondary', 'accentSoft']], // accentSoft: picked option cards
      textTertiary: [c.textTertiary, ['background', 'surface']], // never on surfaceSecondary
      accentText: [c.accentText, ['background', 'surface', 'surfaceSecondary', 'warningBg']],
      successText: [c.successText, ['background', 'surface', 'successBg']],
      errorText: [c.errorText, ['background', 'surface', 'errorBg']],
      onButton: [c.onButton, ['button']],
      onAccentSoft: [c.onAccentSoft, ['accentSoft']],
      accentInk: [c.accentInk, ['accentBlock']],
      accentInkQuiet: [c.accentInkQuiet, ['accentBlock']],
      accentBlock: [c.accentBlock, ['accentInk']], // the picked answer on Home's flag: accent on ink
    };
    const ground = (g: string) => {
      const value = (c as Record<string, string>)[g];
      return flatten(value, c.surface);
    };
    for (const [token, [fg, grounds]] of Object.entries(text)) {
      for (const g of grounds) pairs.push([`${name} ${token} on ${g}`, fg, ground(g), 4.5]);
    }
    // Marks that carry meaning on their own: 3:1 against what they sit on.
    const marks: Record<string, string> = {
      track: c.track, accentMark: c.accentMark, buttonEdge: c.buttonEdge, success: c.success, error: c.error,
    };
    for (const [token, fg] of Object.entries(marks)) {
      for (const g of ['background', 'surface']) pairs.push([`${name} ${token} on ${g}`, fg, ground(g), 3]);
    }
    // Outlines of rows, chips and tiles are kept quiet on purpose: every one
    // also carries its own text label, so the edge is a guide, not the only cue.
    // They must still be visible.
    for (const [token, fg] of Object.entries({ lineControl: c.lineControl, accentSoftEdge: c.accentSoftEdge })) {
      for (const g of ['background', 'surface']) pairs.push([`${name} ${token} on ${g}`, fg, ground(g), 1.5]);
    }
  }
  it.each(pairs)('%s', (_label, fg, bg, min) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(min);
  });
});
