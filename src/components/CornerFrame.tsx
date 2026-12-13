import { ReactNode, useMemo } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { borderRadius, ThemeColors } from '../utils/theme';

const BRACKET_WIDTH = 3;

/**
 * Amber corner brackets around whatever sits inside: the app icon on Home,
 * a GeoFacts question that has no flag. The frame takes its children's size.
 */
export default function CornerFrame({ children, arm = 28, weight = BRACKET_WIDTH, edged = false, style }: {
  children: ReactNode;
  arm?: number;
  /** Thickness of the marks. */
  weight?: number;
  /** A thin full edge joins the corners, so the frame reads as a closed card. */
  edged?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors, arm, weight, edged), [colors, arm, weight, edged]);
  return (
    <View style={[styles.frame, edged && styles.edged, style]}>
      <View pointerEvents="none" style={[styles.bracket, styles.tl]} />
      <View pointerEvents="none" style={[styles.bracket, styles.tr]} />
      <View pointerEvents="none" style={[styles.bracket, styles.bl]} />
      <View pointerEvents="none" style={[styles.bracket, styles.br]} />
      {children}
    </View>
  );
}

const createStyles = (colors: ThemeColors, arm: number, w: number, edged: boolean) => {
  // With an edge, the marks sit over it rather than inside it
  const o = edged ? -1 : 0;
  return StyleSheet.create({
    frame: { alignItems: 'center', justifyContent: 'center' },
    edged: { borderWidth: 1, borderColor: colors.lineControl, borderRadius: borderRadius.sm },
    bracket: { position: 'absolute', width: arm, height: arm, borderColor: colors.accentMark },
    tl: { top: o, left: o, borderTopWidth: w, borderLeftWidth: w, borderTopLeftRadius: borderRadius.sm },
    tr: { top: o, right: o, borderTopWidth: w, borderRightWidth: w, borderTopRightRadius: borderRadius.sm },
    bl: { bottom: o, left: o, borderBottomWidth: w, borderLeftWidth: w, borderBottomLeftRadius: borderRadius.sm },
    br: { bottom: o, right: o, borderBottomWidth: w, borderRightWidth: w, borderBottomRightRadius: borderRadius.sm },
  });
};
