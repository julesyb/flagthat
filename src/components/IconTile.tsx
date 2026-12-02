import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, borderRadius } from '../utils/theme';

type Size = 'sm' | 'md' | 'lg' | 'xl';
const SIZES: Record<Size, { box: number; glyph: number }> = {
  sm: { box: 32, glyph: 16 },
  md: { box: 40, glyph: 20 },
  lg: { box: 56, glyph: 26 },
  // The picture above a question that has no flag
  xl: { box: 96, glyph: 44 },
};

interface Props {
  /** Draw the glyph with the colour and size the tile hands you. */
  children: (color: string, size: number) => React.ReactNode;
  size?: Size;
  /** Quiet version for done or unavailable items: grey tile, grey glyph. */
  muted?: boolean;
}

/**
 * The family icon tile: pale amber with a near-black glyph. The full amber
 * is kept for buttons. Colours come from brand.json via the theme.
 */
export default function IconTile({ children, size = 'md', muted = false }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const s = SIZES[size];
  return (
    <View
      style={[styles.tile, { width: s.box, height: s.box }, muted && styles.muted]}
      importantForAccessibility="no-hide-descendants"
    >
      {children(muted ? colors.textTertiary : colors.onAccentSoft, s.glyph)}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    tile: {
      borderRadius: borderRadius.md,
      backgroundColor: colors.accentSoft,
      borderWidth: 1,
      borderColor: colors.accentSoftEdge,
      alignItems: 'center',
      justifyContent: 'center',
    },
    muted: {
      backgroundColor: colors.surfaceSecondary,
      borderColor: colors.line,
    },
  });
