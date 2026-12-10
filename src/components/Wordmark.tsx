import { useMemo } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { BRAND_NAME } from '../utils/config';
import { useTheme } from '../contexts/ThemeContext';
import { fontFamily, spacing, borderRadius, ThemeColors } from '../utils/theme';

const MARK = require('../../assets/mark.png');

/**
 * The app wordmark: icon mark, then "flag" and a quieter "that".
 * The name is a brand mark, so it is the same in every language.
 */
export default function Wordmark({ size = 26, mark = true }: { size?: number; mark?: boolean }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors, size), [colors, size]);
  return (
    <View style={styles.row} accessible accessibilityRole="header" accessibilityLabel={BRAND_NAME}>
      {mark ? <Image source={MARK} style={styles.mark} /> : null}
      <Text style={styles.text}>
        flag<Text style={styles.that}>that</Text>
      </Text>
    </View>
  );
}

const createStyles = (colors: ThemeColors, size: number) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    mark: { width: Math.round(size * 0.85), height: Math.round(size * 0.85), borderRadius: borderRadius.xs },
    text: { fontFamily: fontFamily.display, fontSize: size, lineHeight: Math.round(size * 1.1), color: colors.text },
    that: { color: colors.textTertiary },
  });
