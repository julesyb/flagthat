import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing, borderRadius, typography } from '../utils/theme';
import { t, getLocale } from '../utils/i18n';
import { WeekAccuracy, AccuracyTrend, KnownGain } from '../utils/progress';

/** Height of a week at 100%. */
const CHART_HEIGHT = spacing.xxl * 2;

const shortDate = (d: Date) => d.toLocaleDateString(getLocale(), { month: 'short', day: 'numeric' });

/**
 * How the player is getting on: accuracy week by week (this week in amber),
 * whether it is going up, and how many more countries they know than a
 * month ago. Everything comes from the phone (`src/utils/progress.ts`).
 */
export default function ProgressCard({ weeks, trend, known }: {
  weeks: readonly WeekAccuracy[];
  trend: AccuracyTrend | null;
  known: KnownGain | null;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const trendText = !trend ? null
    : trend.direction === 'steady' ? t('stats.progressSteady', { pct: trend.to })
    : t(trend.direction === 'up' ? 'stats.progressUp' : 'stats.progressDown', { from: trend.from, to: trend.to, date: shortDate(trend.since) });
  const knownText = !known || known.now === 0 ? null
    : known.gain > 0 ? t('stats.knownGain', { count: known.now, gain: known.gain, date: shortDate(known.since) })
    : t('stats.knownNow', { count: known.now });

  return (
    <View style={styles.card}>
      <View style={styles.bars} accessibilityRole="image" accessibilityLabel={weeks.map((w, i) => {
        const when = i === weeks.length - 1 ? t('stats.thisWeek') : shortDate(w.from);
        return w.pct === null ? t('stats.weekNotPlayed', { date: when }) : t('stats.weekAccuracy', { date: when, pct: w.pct });
      }).join(', ')}>
        {weeks.map((w, i) => {
          const current = i === weeks.length - 1;
          return (
            <View key={w.from.getTime()} style={styles.barSlot}>
              {w.pct === null ? (
                <View style={styles.empty} />
              ) : (
                <View style={[styles.bar, current && styles.barNow, { height: Math.max(spacing.xxs, (w.pct / 100) * CHART_HEIGHT) }]} />
              )}
            </View>
          );
        })}
      </View>
      <View style={styles.axis}>
        <Text style={styles.axisText}>{weeks.length > 0 ? shortDate(weeks[0].from) : ''}</Text>
        <Text style={styles.axisText}>{t('stats.thisWeek')}</Text>
      </View>
      {!!trendText && <Text style={styles.line}>{trendText}</Text>}
      {!!knownText && <Text style={styles.meta}>{knownText}</Text>}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.md,
    gap: spacing.sm,
  },
  bars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
    height: CHART_HEIGHT,
  },
  barSlot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bar: {
    backgroundColor: colors.accentSoft,
    borderWidth: 1,
    borderColor: colors.accentSoftEdge,
    borderTopLeftRadius: borderRadius.sm,
    borderTopRightRadius: borderRadius.sm,
  },
  barNow: {
    backgroundColor: colors.accentMark,
    borderColor: colors.accentMark,
  },
  // A week with no answers: just the baseline
  empty: {
    height: 1,
    backgroundColor: colors.track,
  },
  axis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  axisText: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  line: {
    ...typography.bodyBold,
    color: colors.text,
  },
  meta: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
