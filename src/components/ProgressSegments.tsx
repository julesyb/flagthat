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
  /**
   * Drawn on the amber ground, where green and red don't read: everything is the amber's ink.
   * Right is solid, wrong is hollow, the current one is half strength, the rest are faint.
   */
  onAccent?: boolean;
}

/**
 * One segment per question: empty, current, right or wrong. The counter text
 * next to it carries the meaning; this is the at-a-glance summary.
 */
export default function ProgressSegments({ total, current, answered, flush = false, onAccent = false }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  // Very long rounds collapse to a plain bar so segments never get too thin
  if (total > 30) {
    const pct = Math.min(1, answered.length / Math.max(1, total));
    return (
      <View style={[styles.bar, flush && styles.flush, onAccent && styles.inkBar]} importantForAccessibility="no-hide-descendants">
        <View style={[styles.fill, onAccent && styles.inkOk, { width: `${pct * 100}%` }]} />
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
              onAccent && styles.inkSeg,
              done && (answered[i] ? (onAccent ? styles.inkOk : styles.ok) : (onAccent ? styles.inkNo : styles.no)),
              !done && i === current && (onAccent ? styles.inkCurrent : styles.current),
            ]}
          />
        );
      })}
    </View>
  );
}

/** Segment height on amber: tall enough for a hollow (wrong) segment to show its middle. */
const SEG_ON_ACCENT = 5;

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
    // On amber: one ink, told apart by strength and by solid or hollow (the segment is taller so hollow shows)
    inkSeg: { height: SEG_ON_ACCENT, backgroundColor: colors.accentInk, opacity: 0.2 },
    inkCurrent: { opacity: 0.55 },
    inkOk: { backgroundColor: colors.accentInk, opacity: 1 },
    inkNo: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.accentInk, opacity: 1 },
    inkBar: { backgroundColor: colors.accentSoftEdge },
  });
