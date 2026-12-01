// =====================
// DESIGN SYSTEM - Flag That (part of the "That" apps family)
//
// Look: strict. Near-black or near-white ground, three greys for hierarchy,
// thin borders instead of shadows, one accent (amber), and
// green/red reserved for right and wrong answers.
//
// Typography: two families only.
//   Big Shoulders - headings, big numbers, the wordmark (20px and up)
//   Atkinson Hyperlegible - everything else
//
// Rules:
// - No gradients, no drop shadows (one soft shadow under the game flag only).
// - No uppercase labels. Sentence case everywhere.
// - Green and red mean right and wrong only. Always paired with a mark and a word.
// - The accent shows as one block per screen at most, with near-black text on it.
// - No emoji. SVG icons from Icons.tsx. No em dashes in user-facing text.
// =====================

import brandConfig from '../../brand.json';
import { ensureContrast, inkOn, alpha, shift } from './color';

// Re-export config constants for backward compat
export { APP_DOMAIN, APP_URL } from './config';

// ---- Brand colour: the ONE place to change it is /brand.json ----
// Every accent value below (text, marks, edges, tints, ink) is derived from
// it and checked against WCAG, so a new colour stays accessible.

const ACCENT = brandConfig.accent;
const brand = {
  accent: ACCENT,                 // accent blocks and the app icon tile
  accentInk: inkOn(ACCENT),       // text and marks on accent blocks
  white: '#FFFFFF',
  black: '#000000',
};

// ---- Theme palettes. Every text pair below is checked to WCAG AA. ----
const darkPalette = {
  bg: '#0B0B0D',
  surface: '#141417',
  surface2: '#1B1B1F',        // key chips and quiet fills only; not for text3
  line: 'rgba(255,255,255,0.08)', // decorative hairlines
  lineControl: '#626267',     // edges of anything tappable (3:1)
  track: '#5D5D62',           // empty progress segments (3:1)
  text1: '#F2F3F5',
  text2: '#9A9CA5',
  text3: '#7E8086',
  button: ACCENT,                      // primary buttons: the full brand colour
  onButton: inkOn(ACCENT),
  buttonEdge: ensureContrast(ACCENT, '#0B0B0D', 3),
  accentSoft: shift(ACCENT, 0.55),     // pale amber: icon tiles, selected chips and tabs
  onAccentSoft: inkOn(shift(ACCENT, 0.55)),
  accentSoftEdge: shift(ACCENT, 0.55),
  accentText: ensureContrast(ACCENT, '#141417', 4.5),  // accent as text on bg/surface
  accentMark: ensureContrast(ACCENT, '#141417', 3),    // small marks (streak dot, tab marker)
  accentBorder: ensureContrast(ACCENT, '#0B0B0D', 3),  // accent block edge
  ok: '#22C55E',
  okText: '#4ADE80',
  okTint: '#0F2A19',
  no: '#EF4444',
  noText: '#F87171',
  noTint: '#2C1214',
  scrim: 'rgba(0,0,0,0.55)',
};

const lightPalette: typeof darkPalette = {
  bg: '#FBFBFA',
  surface: '#FFFFFF',
  surface2: '#F2F2F0',
  line: '#E6E6E3',
  lineControl: '#8B8D94',
  track: '#8F9198',
  text1: '#111114',
  text2: '#565962',
  text3: '#6B6E76',
  button: ACCENT,
  onButton: inkOn(ACCENT),
  buttonEdge: ensureContrast(ACCENT, '#FBFBFA', 3), // amber on a light ground needs a 3:1 edge
  accentSoft: shift(ACCENT, 0.55),
  onAccentSoft: inkOn(shift(ACCENT, 0.55)),
  accentSoftEdge: ensureContrast(ACCENT, '#FBFBFA', 3),
  accentText: ensureContrast(ACCENT, '#F2F2F0', 4.5),  // accent as text on bg/surface/surface2
  accentMark: ensureContrast(ACCENT, '#FFFFFF', 3),    // small marks
  accentBorder: ensureContrast(ACCENT, '#FFFFFF', 3),  // pale-ish blocks keep a visible edge
  ok: '#16A34A',
  okText: '#166534',
  okTint: '#ECF8F0',
  no: '#DC2626',
  noText: '#B91C1C',
  noTint: '#FDEEEE',
  scrim: 'rgba(0,0,0,0.30)',
};

function buildColors(p: typeof darkPalette, isDark: boolean) {
  const accentAlpha = (a: number) => alpha(isDark ? ACCENT : p.accentText, a);
  return {
    // ---- Core tokens (use these in new code) ----
    background: p.bg,
    surface: p.surface,
    surfaceSecondary: p.surface2,
    line: p.line,
    lineControl: p.lineControl,
    track: p.track,
    text: p.text1,
    textSecondary: p.text2,
    textTertiary: p.text3,
    button: p.button,
    onButton: p.onButton,
    buttonEdge: p.buttonEdge,
    accentSoft: p.accentSoft,
    onAccentSoft: p.onAccentSoft,
    accentSoftEdge: p.accentSoftEdge,
    accentBlock: brand.accent,
    accentBlockBorder: p.accentBorder,
    accentInk: brand.accentInk,
    accentText: p.accentText,
    accentMark: p.accentMark,
    success: p.ok,
    successText: p.okText,
    successBg: p.okTint,
    error: p.no,
    errorText: p.noText,
    errorBg: p.noTint,
    overlay: p.scrim,
    white: brand.white,
    black: brand.black,

    // ---- Role aliases kept so every screen maps onto the new system ----
    ink: p.text1,
    primaryLight: p.surface,
    red: p.no,
    rule: p.line,
    ruleDark: p.line,
    border: p.line,
    borderLight: p.lineControl,
    // Old gold roles: fills and selected states become the neutral button,
    // gold text becomes accent text.
    gold: p.accentText,
    goldBright: p.accentSoft,   // selected chips, segments and tabs
    goldText: p.accentText,
    accent: p.accentText,
    playText: p.onAccentSoft,
    warning: p.accentText,
    warningBg: accentAlpha(isDark ? 0.10 : 0.08),
    accentBg: accentAlpha(isDark ? 0.08 : 0.06),
    dim: p.track,
    navBg: p.bg,

    // Difficulty: neutral. Green and red are reserved for right and wrong.
    diffEasy: p.button,
    diffMedium: p.button,
    diffHard: p.button,
    diffEasyBg: p.surface,
    diffEasyBorder: p.lineControl,
    diffMediumBg: p.surface,
    diffMediumBorder: p.lineControl,
    diffHardBg: p.surface,
    diffHardBorder: p.lineControl,

    // Badge tiers: medal colours are content, shown as small marks only
    tierBronze: '#C4884A',
    tierSilver: '#A0A0A0',
    tierGold: '#E9BA4C',  // medal gold, independent of the brand accent
    tierPlatinum: '#9AA4FF',

    // Map
    mapBackground: p.surface,
    mapZoomSurface: isDark ? 'rgba(20,20,23,0.92)' : 'rgba(255,255,255,0.92)',


    // Accent alpha (rare highlights)
    goldAlpha10: accentAlpha(isDark ? 0.10 : 0.08),
    goldAlpha15: accentAlpha(isDark ? 0.15 : 0.12),
    goldAlpha50: accentAlpha(isDark ? 0.5 : 0.4),

    // Mode list markers: neutral (no colour-coded bars)
    modeRed: p.text3,
    modeGold: p.text3,
    modeBlue: p.text3,
    modeGreen: p.text3,
    modePurple: p.text3,
  };
}

export const darkColors = buildColors(darkPalette, true);
export const lightColors = buildColors(lightPalette, false);

/** Color values type - use with useTheme() hook */
export type ThemeColors = typeof darkColors;

/** Theme mode preference */
export type ThemeMode = 'light' | 'dark' | 'system';

// Default export for backward compat (dark theme)
export const colors = darkColors;

/** Common flag colors used to generate impostor (fake) flags. */
export const IMPOSTOR_COLORS = [
  '#CE1126', // red
  '#003DA5', // blue
  '#009739', // green
  '#FFCD00', // yellow
  '#FFFFFF', // white
  '#000000', // black
  '#FF6600', // orange
  '#00A9E0', // sky blue
  '#7B3F00', // brown
  '#502379', // purple
  '#D21034', // crimson
  '#007A5E', // teal green
];

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  none: 0,
  xs: 4,   // key chips, thumbnails, progress segments
  sm: 6,   // flags inside cards
  md: 10,  // buttons, answer rows, game flag frame
  lg: 12,  // lists, cards
  xl: 20,  // bottom sheet top corners
  full: 999,
};

// Font family names - must match the keys loaded in App.tsx.
// Two families only:
//   Big Shoulders - headings and numbers, 20px and up
//   Atkinson Hyperlegible - everything else (400 regular, 700 bold)
export const fontFamily = {
  display: 'BigShoulders_800ExtraBold',
  displayItalic: 'BigShoulders_800ExtraBold',
  uiLabel: 'AtkinsonHyperlegible_700Bold',
  uiLabelMedium: 'AtkinsonHyperlegible_700Bold',
  body: 'AtkinsonHyperlegible_400Regular',
  bodyMedium: 'AtkinsonHyperlegible_400Regular',
  bodyBold: 'AtkinsonHyperlegible_700Bold',
};

// ---- Type scale - single source of truth for every font size ----
// Text sizes (Atkinson) stay small and calm; display sizes (Big Shoulders,
// a condensed face) run larger so they read at the same visual weight.
export const fontSize = {
  xs: 12,         // labels, tab bar, chips
  sm: 13,         // captions, meta, segment buttons
  body: 16,       // body text, options, row titles
  lg: 20,         // buttons labels are 16; this is section titles and stat values
  title: 28,      // screen titles: quiet, the content is the hero
  display: 40,    // big stat numbers
  hero: 64,       // feature numbers (challenge code, countdown feedback)
  countdown: 96,  // the results score and full-screen countdown
};

export const typography = {
  // Screen titles (Big Shoulders 28). Hierarchy comes from weight and
  // space, not size: titles stay modest so flags and numbers lead.
  title: {
    fontSize: fontSize.title,
    lineHeight: Math.round(fontSize.title * 1.1),
    fontFamily: fontFamily.display,
    letterSpacing: 0,
  },
  // Section headings (Atkinson Bold 20)
  heading: {
    fontSize: fontSize.lg,
    fontFamily: fontFamily.uiLabel,
    letterSpacing: -0.2,
  },
  headingUpper: {
    fontSize: fontSize.lg,
    fontFamily: fontFamily.uiLabel,
    letterSpacing: -0.2,
  },
  body: {
    fontSize: fontSize.body,
    fontFamily: fontFamily.body,
  },
  bodyBold: {
    fontSize: fontSize.body,
    fontFamily: fontFamily.bodyBold,
  },
  caption: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.body,
  },
  captionBold: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.uiLabelMedium,
  },
  label: {
    fontSize: fontSize.body,
    fontFamily: fontFamily.bodyMedium,
  },
  // Eyebrow labels: small, sentence case, quiet
  eyebrow: {
    fontSize: fontSize.xs,
    fontFamily: fontFamily.uiLabel,
    letterSpacing: 0.1,
  },
  micro: {
    fontSize: fontSize.xs,
    fontFamily: fontFamily.body,
  },
  microMedium: {
    fontSize: fontSize.xs,
    fontFamily: fontFamily.bodyMedium,
  },
  microBold: {
    fontSize: fontSize.xs,
    fontFamily: fontFamily.bodyBold,
  },
  captionStrong: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.bodyBold,
  },
  tag: {
    fontSize: fontSize.xs,
    fontFamily: fontFamily.uiLabel,
  },
  // Button and action labels: sentence case
  actionLabel: {
    fontSize: fontSize.sm,
    fontFamily: fontFamily.uiLabel,
    letterSpacing: 0,
  },
  // Numbers (Big Shoulders)
  statValue: {
    fontSize: fontSize.lg + 8,
    fontFamily: fontFamily.display,
    letterSpacing: 0,
    fontVariant: ['tabular-nums' as const],
  },
  displayValue: {
    fontSize: fontSize.display,
    fontFamily: fontFamily.display,
    letterSpacing: 0,
    fontVariant: ['tabular-nums' as const],
  },
};

export function buildButtons(c: ThemeColors) {
  return {
    primary: {
      backgroundColor: c.button,
      borderWidth: 1,
      borderColor: c.buttonEdge,
      minHeight: 48,
      paddingVertical: 14,
      paddingHorizontal: 24,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderRadius: borderRadius.md,
    },
    primaryText: {
      fontFamily: fontFamily.uiLabel,
      fontSize: fontSize.body,
      color: c.onButton,
    },
    secondary: {
      backgroundColor: c.surface,
      minHeight: 48,
      paddingVertical: 14,
      paddingHorizontal: 24,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderWidth: 1,
      borderColor: c.lineControl,
      borderRadius: borderRadius.md,
    },
    secondaryText: {
      fontFamily: fontFamily.uiLabel,
      fontSize: fontSize.body,
      color: c.text,
    },
    // The screen's one accent moment (Play, Give it a try). At most one per screen.
    accent: {
      backgroundColor: c.accentBlock,
      minHeight: 56,
      paddingHorizontal: 24,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      flexDirection: 'row' as const,
      gap: 8,
      borderWidth: 1,
      borderColor: c.accentBlockBorder,
      borderRadius: borderRadius.md,
    },
    accentText: {
      fontFamily: fontFamily.display,
      fontSize: fontSize.lg + 4,
      color: c.accentInk,
    },
  };
}

export function buildNav(c: ThemeColors) {
  return {
    backButton: {
      padding: 8,
      width: 60,
    },
    backText: {
      fontSize: fontSize.sm,
      fontFamily: fontFamily.bodyMedium,
      color: c.textSecondary,
    },
  };
}

// ---- Responsive layout ----
export const layout = {
  maxContentWidth: 600,
  maxGameWidth: 600,
  maxFlagWidth: 420,
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
};

// No drop shadows in the system. `flag` is the single soft shadow under the
// big game flag; the others are kept as no-ops so older styles stay flat.
const none = { shadowColor: '#000', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0, shadowRadius: 0, elevation: 0 };
export const shadows = {
  small: none,
  medium: none,
  large: none,
  gold: none,
  accent: none,
  flag: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 6,
  },
};
