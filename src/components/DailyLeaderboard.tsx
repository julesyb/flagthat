import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, fontSize, borderRadius, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { DailyLeaderboardEntry, sortLeaderboard } from '../utils/storage';
import { DAILY_QUESTION_COUNT } from '../utils/config';
import { t } from '../utils/i18n';
import { TrophyIcon } from './Icons';

interface Props {
  /** With `rank` set the rows are already in order (today's board); without, they are sorted here. */
  entries: (DailyLeaderboardEntry & { rank?: number })[];
  title?: string;
  /** How many played, when there are more than the rows shown */
  count?: number;
  /** Questions in the round (the Daily Challenge's ten unless given) */
  total?: number;
}

/** A round's time: 57.9s (57.9秒 in Chinese), or 1:05 past a minute. A day from before times were kept shows "-". */
export function formatTime(ms: number): string {
  if (!(ms > 0)) return '-';
  const totalSeconds = ms / 1000;
  if (totalSeconds < 60) {
    return `${Math.round(totalSeconds * 10) / 10}${t('common.secondsAbbr')}`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.round(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export default function DailyLeaderboard({ entries, title, count, total: questions = DAILY_QUESTION_COUNT }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const ranked = entries.some((e) => e.rank !== undefined);
  const sorted: Props['entries'] = useMemo(() => (ranked ? entries : sortLeaderboard(entries)), [entries, ranked]);
  const total = count ?? sorted.length;

  if (sorted.length === 0) return null;

  return (
    <View style={styles.container} accessibilityRole="list">
      <View style={styles.header}>
        <Text style={styles.title} accessibilityRole="header">{title ?? t('daily.leaderboard')}</Text>
        <Text style={styles.meta}>
          {total === 1
            ? t('daily.leaderboardCountSingle', { count: 1 })
            : t('daily.leaderboardCount', { count: total })}
        </Text>
      </View>
      {sorted.map((entry, index) => {
        const rank = entry.rank ?? index + 1;
        const isTopThree = rank <= 3;
        return (
          <View
            key={`${rank}-${entry.name}-${entry.isMe ? 'me' : 'other'}`}
            style={[
              styles.row,
              entry.isMe && styles.rowMe,
            ]}
            accessibilityLabel={t('daily.leaderboardEntry', { rank, name: entry.name, score: entry.score, total: questions, time: formatTime(entry.totalTimeMs) })}
          >
            <View style={[styles.rankBadge, isTopThree && styles.rankBadgeTop]}>
              {rank === 1 ? (
                <TrophyIcon size={14} color={colors.goldText} />
              ) : (
                <Text style={[styles.rankText, isTopThree && styles.rankTextTop]}>
                  {rank}
                </Text>
              )}
            </View>
            <View style={styles.nameContainer}>
              <Text
                style={[styles.name, entry.isMe && styles.nameMe]}
                numberOfLines={1}
              >
                {entry.name}
                {entry.isMe && entry.name !== t('challenge.you') ? ` (${t('challenge.you')})` : ''}
              </Text>
            </View>
            <View style={styles.statsContainer}>
              <Text style={styles.score}>
                {entry.score}/{questions}
              </Text>
              <Text style={styles.time}>
                {formatTime(entry.totalTimeMs)}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.eyebrow,
    color: colors.textTertiary,
  },
  meta: {
    ...typography.micro,
    color: colors.textTertiary,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  rowMe: {
    borderColor: colors.accentMark,
    borderWidth: 1,
  },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rankBadgeTop: {
    backgroundColor: colors.goldAlpha15,
  },
  rankText: {
    ...typography.captionStrong,
    color: colors.textTertiary,
  },
  rankTextTop: {
    color: colors.goldText,
  },
  nameContainer: {
    flex: 1,
  },
  name: {
    ...typography.bodyBold,
    color: colors.text,
  },
  nameMe: {
    color: colors.goldText,
  },
  statsContainer: {
    alignItems: 'flex-end',
  },
  score: {
    ...typography.statValue,
    fontSize: fontSize.body,
    color: colors.text,
  },
  time: {
    ...typography.micro,
    color: colors.textTertiary,
  },
});
