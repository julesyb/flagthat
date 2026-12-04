import { ReactNode, useMemo } from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { borderRadius, ThemeColors } from '../utils/theme';

const BRACKET_WIDTH = 3;

/**
 * Amber corner brackets around whatever sits inside: the app icon on Home,
 * a GeoFacts question that has no flag. The frame takes its children's size.
 */
export default function CornerFrame({ children, arm = 28, style }: { children: ReactNode; arm?: number; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors, arm), [colors, arm]);
  return (
    <View style={[styles.frame, style]}>
      <View pointerEvents="none" style={[styles.bracket, styles.tl]} />
      <View pointerEvents="none" style={[styles.bracket, styles.tr]} />
      <View pointerEvents="none" style={[styles.bracket, styles.bl]} />
      <View pointerEvents="none" style={[styles.bracket, styles.br]} />
      {children}
    </View>
  );
}

const createStyles = (colors: ThemeColors, arm: number) => StyleSheet.create({
  frame: { alignItems: 'center', justifyContent: 'center' },
  bracket: { position: 'absolute', width: arm, height: arm, borderColor: colors.accentMark },
  tl: { top: 0, left: 0, borderTopWidth: BRACKET_WIDTH, borderLeftWidth: BRACKET_WIDTH, borderTopLeftRadius: borderRadius.sm },
  tr: { top: 0, right: 0, borderTopWidth: BRACKET_WIDTH, borderRightWidth: BRACKET_WIDTH, borderTopRightRadius: borderRadius.sm },
  bl: { bottom: 0, left: 0, borderBottomWidth: BRACKET_WIDTH, borderLeftWidth: BRACKET_WIDTH, borderBottomLeftRadius: borderRadius.sm },
  br: { bottom: 0, right: 0, borderBottomWidth: BRACKET_WIDTH, borderRightWidth: BRACKET_WIDTH, borderBottomRightRadius: borderRadius.sm },
});
