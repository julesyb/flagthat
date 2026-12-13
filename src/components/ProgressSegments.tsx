import { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing, borderRadius } from '../utils/theme';

interface Props {
  total: number;
  /** Index of the current question (0-based). */
  current: number;
  /** Result of each answered question, in order. */
  answered: boolean[];
  /** Sit flush inside a padded layout (live rounds) instead of at the screen's top edge. */
  flush?: boolean;
}

/**
 * One segment per question: empty, current, right or wrong. The counter text
 * next to it carries the meaning; this is the at-a-glance summary.
 */
export default function ProgressSegments({ total, current, answered, flush = false }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  // Very long rounds collapse to a plain bar so segments never get too thin
  if (total > 30) {
    const pct = Math.min(1, answered.length / Math.max(1, total));
    return (
      <View style={[styles.bar, flush && styles.flush]} importantForAccessibility="no-hide-descendants">
        <View style={[styles.fill, { width: `${pct * 100}%` }]} />
      </View>
    );
  }
  return (
    <View style={[styles.row, flush && styles.flush]} importantForAccessibility="no-hide-descendants">
      {Array.from({ length: total }).map((_, i) => {
        const done = i < answered.length;
        return (
          <View
            key={i}
            style={[
              styles.seg,
              done && (answered[i] ? styles.ok : styles.no),
              !done && i === current && styles.current,
            ]}
          />
        );
      })}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.xxs, paddingHorizontal: spacing.md, paddingTop: spacing.sm },
    flush: { paddingHorizontal: 0, paddingTop: 0, marginHorizontal: 0, marginTop: 0 },
    seg: { flex: 1, height: 3, borderRadius: borderRadius.xxs, backgroundColor: colors.track },
    ok: { backgroundColor: colors.success },
    no: { backgroundColor: colors.error },
    current: { backgroundColor: colors.text },
    bar: { height: 3, marginHorizontal: spacing.md, marginTop: spacing.sm, borderRadius: borderRadius.xxs, backgroundColor: colors.track, overflow: 'hidden' },
    fill: { height: '100%', backgroundColor: colors.text },
  });
