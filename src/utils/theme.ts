// =====================
// DESIGN SYSTEM - Flag That (part of the "That" apps family)
//
// Look: strict. Near-black or near-white ground, three greys for hierarchy,
// thin borders instead of shadows, one accent (amber), and
// green/red reserved for right and wrong answers.
//
// Typography: one family, Inter. Bold for titles and numbers, semibold for
// labels, regular and medium for reading.
//
// Rules:
// - No gradients, no drop shadows (one soft shadow under the game flag only).
// - No uppercase labels. Sentence case everywhere.
// - Green and red mean right and wrong only. Always paired with a mark and a word.
// - The accent shows as one block per screen at most, with near-black text on it.
// - No emoji. SVG icons from Icons.tsx. No em dashes in user-facing text.
// =====================

import brandConfig from '../../brand.json';
import { ensureContrast, inkOn, alpha, shift, contrast } from './color';

// Re-export config constants for backward compat
export { APP_DOMAIN, APP_URL } from './config';

// ---- Brand colour: the ONE place to change it is /brand.json ----
// Every accent value below (text, marks, edges, tints, ink) is derived from
// it and checked against WCAG, so a new colour stays accessible.

const ACCENT = brandConfig.accent;

/** The accent moved toward its ink until it reads as text on the accent itself (4.5:1). */
function quietOn(fill: string): string {
  const toward = inkOn(fill) === '#FFFFFF' ? 1 : -1;
  for (let i = 40; i <= 100; i += 2) {
    const c = shift(fill, toward * i / 100);
    if (contrast(c, fill) >= 4.5) return c;
  }
  return inkOn(fill);
}
const brand = {
  accent: ACCENT,                 // accent blocks and the app icon tile
  accentInk: inkOn(ACCENT),       // text and marks on accent blocks
  accentInkQuiet: quietOn(ACCENT), // the quieter second voice on an accent block (the wordmark's "that")
  white: '#FFFFFF',
};

// ---- Theme palettes. Every text pair below is checked to WCAG AA. ----
const darkPalette = {
  bg: '#0B0B0D',
  surface: '#141417',
  surface2: '#1B1B1F',        // key chips and quiet fills only; not for text3
  line: 'rgba(255,255,255,0.08)', // decorative hairlines
  lineControl: '#3C3C42',     // edges of anything tappable: quiet; rows always carry a label too
  track: '#646469',           // empty progress segments and bars (3:1 on bg and surface)
  text1: '#F2F3F5',
  text2: '#C2C4CB',           // secondary copy: easy to read, not shouting (9:1+)
  text3: '#A2A4AC',           // labels and meta (6.5:1+)
  button: ACCENT,                      // primary buttons: the full brand colour
  onButton: inkOn(ACCENT),
  buttonEdge: ensureContrast(ACCENT, '#0B0B0D', 3),
  // Soft amber in the dark is a deep amber tint with amber ink: it marks a
  // tile or a selection without glaring the way pale yellow does on black.
  accentSoft: shift(ACCENT, -0.74),
  onAccentSoft: ensureContrast(ACCENT, shift(ACCENT, -0.74), 4.5),
  accentSoftEdge: shift(ACCENT, -0.55),
  accentText: ensureContrast(ACCENT, '#141417', 4.5),  // accent as text on bg/surface
  accentMark: ensureContrast(ACCENT, '#141417', 3),    // small marks (streak dot, tab marker)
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
  accentMark: ensureContrast(ACCENT, '#FBFBFA', 3),    // small marks and outlines (3:1 on bg and surface)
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
    accentInk: brand.accentInk,
    accentInkQuiet: brand.accentInkQuiet,
    accentText: p.accentText,
    accentMark: p.accentMark,
    success: p.ok,
    successSoft: alpha(p.ok, 0.38),
    successText: p.okText,
    successBg: p.okTint,
    error: p.no,
    errorSoft: alpha(p.no, 0.38),
    errorText: p.noText,
    errorBg: p.noTint,
    overlay: p.scrim,
    white: brand.white,

    // ---- Role aliases kept so every screen maps onto the new system ----
    ink: p.text1,
    primaryLight: p.surface,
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
    warning: p.accentText,
    warningBg: accentAlpha(isDark ? 0.10 : 0.08),
    accentBg: accentAlpha(isDark ? 0.08 : 0.06),
    dim: p.track,
    navBg: p.bg,

    // Hairline round every flag, so a black or white stripe still has an edge on a ground of the same colour
    flagEdge: isDark ? '#3C3C42' : '#D9D9D6',
    // The mat round a framed flag: paper white in both themes, like a print on a wall
    flagMat: isDark ? p.text1 : brand.white,


    // Accent alpha (rare highlights)
    goldAlpha15: accentAlpha(isDark ? 0.15 : 0.12),

    // Mode list markers: neutral (no colour-coded bars)
    modeRed: p.text3,
    modeGold: p.text3,
    modeBlue: p.text3,
    modeGreen: p.text3,
    modePurple: p.text3,
  };
}

export const darkColors = buildColors(darkPalette, true);

/**
 * One colour per neighbour on the Neighbours map, so each name in the list can
 * be found on it. No amber (the country itself), green or red (right and wrong).
 */
export const MAP_SERIES = {
  light: ['#2563EB', '#DB2777', '#0D9488', '#7C3AED', '#475569', '#0891B2', '#8B5E3C', '#EA580C'],
  dark: ['#60A5FA', '#F472B6', '#2DD4BF', '#A78BFA', '#E2E8F0', '#38BDF8', '#C08457', '#FB923C'],
};
export const lightColors = buildColors(lightPalette, false);

/** Color values type - use with useTheme() hook */
export type ThemeColors = typeof darkColors;

/** Theme mode preference */
export type ThemeMode = 'light' | 'dark' | 'system';

// Default export for backward compat (dark theme)
export const colors = darkColors;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  // Off the 4px grid on purpose: keeps primary and secondary buttons at their current height.
  buttonY: 14,
};

export const borderRadius = {
  none: 0,
  xxs: 2,   // thin bars
  xs: 4,   // key chips, thumbnails, progress segments
  sm: 6,   // flags inside cards
  md: 10,  // buttons, answer rows, game flag frame
  lg: 12,  // lists, cards
  xl: 20,  // bottom sheet top corners
  full: 999,
};

export const statusDotStyles = {
  compact: { width: 6, height: 6, borderRadius: borderRadius.full },
  small: { width: 8, height: 8, borderRadius: borderRadius.xs },
  timeline: { width: 16, height: 16, borderRadius: borderRadius.xs },
} as const;

// Font family names - must match the keys loaded in App.tsx.
// One family, Inter (the face Linear uses): bold for titles and numbers,
// semibold for labels, regular and medium for reading.
export const fontFamily = {
  display: 'Inter_700Bold',
  displayItalic: 'Inter_700Bold',
  uiLabel: 'Inter_600SemiBold',
  uiLabelMedium: 'Inter_500Medium',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodyBold: 'Inter_600SemiBold',
  // The one serif line: the prompt over Home's hanging flag
  serifItalic: 'InstrumentSerif_400Regular_Italic',
};

// ---- Type scale - single source of truth for every font size ----
// Text sizes stay calm but never tiny (13 is the smallest); only the numbers a
// screen is about go big.
export const fontSize = {
  xs: 13,         // labels, tab bar, chips
  sm: 14,         // captions, meta, segment buttons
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
  // Section headings (Inter semibold 20)
  heading: {
    fontSize: fontSize.lg,
    fontFamily: fontFamily.uiLabel,
  },
  headingUpper: {
    fontSize: fontSize.lg,
    fontFamily: fontFamily.uiLabel,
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
  // A line tall enough for Inter's capitals: any shorter and iOS clips their tops
  statValue: {
    fontSize: fontSize.lg + 8,
    lineHeight: Math.round((fontSize.lg + 8) * 1.2),
    fontFamily: fontFamily.display,
    letterSpacing: 0,
    fontVariant: ['tabular-nums' as const],
  },
  displayValue: {
    fontSize: fontSize.display,
    lineHeight: Math.round(fontSize.display * 1.2),
    fontFamily: fontFamily.display,
    letterSpacing: 0,
    fontVariant: ['tabular-nums' as const],
  },
};

export function buildButtons(c: ThemeColors) {
  return {
    primary: {
      flexDirection: 'row' as const,
      gap: spacing.sm,
      backgroundColor: c.button,
      borderWidth: 1,
      borderColor: c.buttonEdge,
      minHeight: layout.touchTarget,
      paddingVertical: spacing.buttonY,
      paddingHorizontal: spacing.lg,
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
      flexDirection: 'row' as const,
      gap: spacing.sm,
      backgroundColor: c.surface,
      minHeight: layout.touchTarget,
      paddingVertical: spacing.buttonY,
      paddingHorizontal: spacing.lg,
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
    // A button that can't be pressed yet. Same shape, quiet fill, still readable.
    disabled: {
      backgroundColor: c.surfaceSecondary,
      borderColor: c.line,
    },
    disabledText: {
      color: c.textSecondary,
    },

    // ---- Selectable controls: one look for every choice in the app ----
    // Small controls (segments, chips, filter pills) fill with pale amber when selected.
    choice: {
      minHeight: 44,
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.lineControl,
      borderRadius: borderRadius.md,
    },
    choiceOn: {
      backgroundColor: c.accentSoft,
      borderColor: c.accentSoftEdge,
    },
    choiceText: {
      ...typography.label,
      color: c.textSecondary,
    },
    choiceTextOn: {
      color: c.onAccentSoft,
    },
    // Small segments inside one thin track (settings rows): no edge of their own
    choiceCompact: {
      minHeight: 30,
      paddingVertical: spacing.xxs,
      paddingHorizontal: spacing.sm,
      borderColor: 'transparent',
      borderRadius: borderRadius.sm,
    },
    choiceCompactText: {
      ...typography.captionBold,
    },
    track: {
      flexDirection: 'row' as const,
      gap: spacing.xxs,
      padding: spacing.xxs,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.lineControl,
      borderRadius: borderRadius.md,
    },
    // Larger option cards (game modes, answers picked in a live round) fill with soft amber
    // and take an amber edge, so a pick reads at a glance in both themes.
    card: {
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.lineControl,
      borderRadius: borderRadius.md,
    },
    cardOn: {
      backgroundColor: c.accentSoft,
      borderColor: c.accentMark,
    },
    // Answers on an accent block (Home's flag): an ink outline, filled with ink once it is the answer
    onAccent: {
      minHeight: layout.touchTarget,
      paddingHorizontal: spacing.md,
      flexDirection: 'row' as const,
      gap: spacing.xs,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderWidth: 1,
      borderColor: c.accentInk,
      borderRadius: borderRadius.full,
    },
    onAccentText: {
      fontFamily: fontFamily.bodyMedium,
      fontSize: fontSize.body,
      color: c.accentInk,
    },
    onAccentOn: {
      backgroundColor: c.accentInk,
    },
    onAccentOnText: {
      color: c.accentBlock,
    },
  };
}

export function buildNav(c: ThemeColors) {
  return {
    backButton: {
      padding: spacing.sm,
      width: layout.backButtonWidth,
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
  /** Minimum height of anything tappable: buttons, list rows, menu items. */
  touchTarget: 48,
  /** Width of the back/exit button, and of the slot that balances it on the other side of a top bar. */
  backButtonWidth: 60,
  /** Bottom padding that keeps scroll content clear of the bottom nav. */
  navClearance: 120,
  breakpoints: {
    tablet: 768,
    desktop: 1024,
  },
};
