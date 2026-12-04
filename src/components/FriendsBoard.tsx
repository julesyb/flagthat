import { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, borderRadius, fontFamily, fontSize, ThemeColors } from '../utils/theme';
import { t } from '../utils/i18n';
import { getPlayerId } from '../utils/storage';
import { hasPlayedLive, fetchLiveSummary, fetchFriendsBoard, LiveSummary, FriendRow } from '../utils/liveStats';

const seconds = (ms: number | null) => (ms === null ? '-' : `${(ms / 1000).toFixed(1)}s`);
const pct = (v: number | null) => (v === null ? '-' : `${Math.round(v)}%`);

/**
 * Live games against friends: your record, then everyone you've played with
 * your head-to-head and their numbers. Hidden until you've played live, and
 * only then does Stats ask the server.
 */
export default function FriendsBoard() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [summary, setSummary] = useState<LiveSummary | null>(null);
  const [rows, setRows] = useState<FriendRow[]>([]);

  useFocusEffect(useCallback(() => {
    let alive = true;
    (async () => {
      if (!(await hasPlayedLive())) {
        // After Reset data, the old board goes too
        if (alive) { setSummary(null); setRows([]); }
        return;
      }
      const id = await getPlayerId();
      const [s, b] = await Promise.all([fetchLiveSummary(id), fetchFriendsBoard(id)]);
      if (!alive) return;
      setSummary(s);
      setRows(b);
    })().catch(() => {});
    return () => { alive = false; };
  }, []));

  if (!summary) return null;

  const tiles = [
    { value: String(summary.games), label: t('friends.games') },
    { value: summary.avgRank === null ? '-' : summary.avgRank.toFixed(1), label: t('friends.avgPlace') },
    { value: String(summary.wins), label: t('friends.wins') },
  ];
  const mine = [
    { value: pct(summary.rightPct), label: t('friends.right') },
    { value: seconds(summary.avgRightMs), label: t('friends.speedRight') },
    { value: seconds(summary.avgWrongMs), label: t('friends.speedWrong') },
  ];

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{t('friends.title')}</Text>

      <View style={styles.card}>
        <View style={styles.tiles}>
          {tiles.map((x) => (
            <View key={x.label} style={styles.tile}>
              <Text style={styles.tileValue}>{x.value}</Text>
              <Text style={styles.tileLabel}>{x.label}</Text>
            </View>
          ))}
        </View>
        <View style={[styles.tiles, styles.tilesSecond]}>
          {mine.map((x) => (
            <View key={x.label} style={styles.tile}>
              <Text style={styles.metricValue}>{x.value}</Text>
              <Text style={styles.tileLabel}>{x.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {rows.map((r) => {
        const ahead = r.myWins > r.theirWins;
        return (
          <View
            key={r.key}
            style={styles.row}
            accessible
            accessibilityLabel={t('friends.rowA11y', {
              name: r.name, mine: r.myWins, theirs: r.theirWins, right: pct(r.rightPct),
            })}
          >
            <View style={styles.rowTop}>
              <Text style={styles.name} numberOfLines={1}>{r.name}</Text>
              <Text style={[styles.record, ahead && styles.recordAhead]}>
                {t('friends.record', { mine: r.myWins, theirs: r.theirWins })}
              </Text>
            </View>
            <View style={styles.metrics}>
              <Metric label={t('friends.right')} value={pct(r.rightPct)} styles={styles} />
              <Metric label={t('friends.speedRight')} value={seconds(r.avgRightMs)} styles={styles} />
              <Metric label={t('friends.speedWrong')} value={seconds(r.avgWrongMs)} styles={styles} />
              <Metric label={t('friends.games')} value={String(r.games)} styles={styles} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Metric({ label, value, styles }: { label: string; value: string; styles: ReturnType<typeof createStyles> }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel} numberOfLines={2}>{label}</Text>
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  wrap: { gap: spacing.sm, marginBottom: spacing.lg },
  title: { ...typography.eyebrow, color: colors.textTertiary },
  card: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.lg,
    paddingVertical: spacing.md, paddingHorizontal: spacing.sm,
  },
  tiles: { flexDirection: 'row' },
  tilesSecond: { marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.line },
  tile: { flex: 1, alignItems: 'center', gap: spacing.xxs },
  tileValue: { fontFamily: fontFamily.display, fontSize: fontSize.title, color: colors.text, fontVariant: ['tabular-nums'] },
  tileLabel: { ...typography.caption, color: colors.textSecondary },
  row: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.lg,
    padding: spacing.md, gap: spacing.sm,
  },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  name: { ...typography.bodyBold, color: colors.text, flex: 1 },
  record: { ...typography.bodyBold, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
  recordAhead: { color: colors.accentText },
  metrics: { flexDirection: 'row' },
  metric: { flex: 1, gap: spacing.xxs },
  metricValue: { ...typography.bodyBold, color: colors.text, fontVariant: ['tabular-nums'] },
  metricLabel: { ...typography.micro, color: colors.textTertiary },
});
