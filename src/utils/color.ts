// Small colour helpers used to derive the whole palette from one brand colour.
// Pure functions, no dependencies, unit tested.

export type RGB = [number, number, number];

export function hexToRgb(hex: string): RGB {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h.slice(0, 6);
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: RGB): string {
  const to = (v: number) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`.toUpperCase();
}

function channel(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG contrast ratio between two colours (1 to 21). */
export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Mix a colour toward black (amount < 0) or white (amount > 0), 0..1. */
export function shift(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  const target = amount < 0 ? 0 : 255;
  const t = Math.abs(amount);
  return rgbToHex([r + (target - r) * t, g + (target - g) * t, b + (target - b) * t]);
}

/**
 * The closest version of `hex` that reaches `ratio` contrast against
 * `ground`, moving toward black on light grounds and toward white on dark.
 */
export function ensureContrast(hex: string, ground: string, ratio: number): string {
  if (contrast(hex, ground) >= ratio) return rgbToHex(hexToRgb(hex));
  const darker = luminance(ground) > 0.5;
  for (let i = 1; i <= 100; i++) {
    const c = shift(hex, (darker ? -1 : 1) * i / 100);
    if (contrast(c, ground) >= ratio) return c;
  }
  return darker ? '#000000' : '#FFFFFF';
}

/** Ink (near-black or white) that reads best on a fill. */
export function inkOn(fill: string, dark = '#0B0B0D', light = '#FFFFFF'): string {
  return contrast(dark, fill) >= contrast(light, fill) ? dark : light;
}

/** rgba() string from a hex and an alpha. */
export function alpha(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
