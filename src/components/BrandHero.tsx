import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import BrandMark from './BrandMark';
import { useTheme } from '../contexts/ThemeContext';
import { borderRadius, spacing, ThemeColors } from '../utils/theme';

const MARK = 140;      // the icon
const FRAME = 196;     // the corner brackets around it
const BRACKET = 28;    // length of each bracket arm
const BRACKET_WIDTH = 3;

/**
 * Home's picture: the app icon, big, inside corner brackets. Its flags catch
 * a little wind each time Home is shown.
 */
export default function BrandHero({ waveKey }: { waveKey: number }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.stage} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={styles.frame}>
        <View style={[styles.bracket, styles.tl]} />
        <View style={[styles.bracket, styles.tr]} />
        <View style={[styles.bracket, styles.bl]} />
        <View style={[styles.bracket, styles.br]} />
        <BrandMark size={MARK} waveKey={waveKey} />
      </View>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  stage: { alignItems: 'center', paddingVertical: spacing.sm },
  frame: { width: FRAME, height: FRAME, alignItems: 'center', justifyContent: 'center' },
  bracket: { position: 'absolute', width: BRACKET, height: BRACKET, borderColor: colors.accentMark },
  tl: { top: 0, left: 0, borderTopWidth: BRACKET_WIDTH, borderLeftWidth: BRACKET_WIDTH, borderTopLeftRadius: borderRadius.sm },
  tr: { top: 0, right: 0, borderTopWidth: BRACKET_WIDTH, borderRightWidth: BRACKET_WIDTH, borderTopRightRadius: borderRadius.sm },
  bl: { bottom: 0, left: 0, borderBottomWidth: BRACKET_WIDTH, borderLeftWidth: BRACKET_WIDTH, borderBottomLeftRadius: borderRadius.sm },
  br: { bottom: 0, right: 0, borderBottomWidth: BRACKET_WIDTH, borderRightWidth: BRACKET_WIDTH, borderBottomRightRadius: borderRadius.sm },
});
