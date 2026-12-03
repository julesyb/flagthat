import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, fontFamily, fontSize, ThemeColors } from '../utils/theme';

/** 3, 2, 1 before a timed start: an optional line above, then the big number. */
export default function CountIn({ seconds, note }: { seconds: number; note?: string }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.wrap}>
      {note ? <Text style={styles.note}>{note}</Text> : null}
      <Text style={styles.number} accessibilityLiveRegion="polite">{seconds}</Text>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  wrap: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  note: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
  number: { fontFamily: fontFamily.display, fontSize: fontSize.hero * 1.5, color: colors.text, textAlign: 'center' },
});
