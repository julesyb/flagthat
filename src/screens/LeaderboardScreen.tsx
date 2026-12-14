import { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, buildButtons, ThemeColors } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';
import { t } from '../utils/i18n';
import { hapticTap } from '../utils/feedback';
import { getTodayDateString } from '../utils/gameEngine';
import { dayBefore } from '../utils/dailyBoard';
import { startDaily } from '../utils/dailyNav';
import { getDailyChallengeData, getDailyLeaderboardForDate } from '../utils/storage';
import { LEADERBOARD_REFRESH_MS } from '../utils/config';
import BackBar from '../components/BackBar';
import DailyBoard from '../components/DailyBoard';
import PageHeader from '../components/PageHeader';
import PressableScale from '../components/PressableScale';
import ScreenContainer from '../components/ScreenContainer';
import SegBtn from '../components/SegBtn';

type Props = NativeStackScreenProps<RootStackParamList, 'Leaderboard'>;
type Score = { correct: number; timeMs: number };

/** What this phone scored on a day, from what it keeps: nothing is asked of the server. */
async function ownScore(day: string): Promise<Score | null> {
  const mine = (await getDailyLeaderboardForDate(day)).find((e) => e.isMe);
  if (mine) return { correct: mine.score, timeMs: mine.totalTimeMs };
  const daily = await getDailyChallengeData();
  if (!daily || !daily.completed || daily.date !== day) return null;
  return { correct: daily.score, timeMs: daily.results.reduce((sum, r) => sum + r.timeTaken, 0) };
}

/**
 * The Daily leaderboard as a page of its own: today's board or yesterday's,
 * open to everyone before they post. It keeps itself fresh while it is in
 * front, and pulling down asks again.
 */
export default function LeaderboardScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [today, setToday] = useState(getTodayDateString);
  const [which, setWhich] = useState<'today' | 'yesterday'>('today');
  const [scores, setScores] = useState<Record<string, Score | null> | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [pulling, setPulling] = useState(false);
  const day = which === 'today' ? today : dayBefore(today);

  // Coming back (from playing the Daily, say): the day, the scores and the board again
  useFocusEffect(useCallback(() => {
    const now = getTodayDateString();
    setToday(now);
    let live = true;
    Promise.all([ownScore(now), ownScore(dayBefore(now))])
      .then(([a, b]) => { if (live) setScores({ [now]: a, [dayBefore(now)]: b }); })
      .catch(() => { if (live) setScores({}); });
    setRefreshKey((k) => k + 1);
    const timer = setInterval(() => setRefreshKey((k) => k + 1), LEADERBOARD_REFRESH_MS);
    return () => { live = false; clearInterval(timer); };
  }, []));

  // A pull that never hears back (the screen changed day) still lets go
  useEffect(() => { setPulling(false); }, [day]);

  const btn = buildButtons(colors);
  const score = scores?.[day] ?? null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={(
          <RefreshControl
            refreshing={pulling}
            onRefresh={() => { setPulling(true); setRefreshKey((k) => k + 1); }}
            tintColor={colors.textSecondary}
          />
        )}
      >
        <ScreenContainer>
          <BackBar />
          <PageHeader title={t('daily.leaderboardTitle')} />
          <View style={styles.days} accessibilityRole="tablist">
            <SegBtn label={t('stats.dailyToday')} active={which === 'today'} onPress={() => setWhich('today')} />
            <SegBtn label={t('daily.yesterday')} active={which === 'yesterday'} onPress={() => setWhich('yesterday')} />
          </View>
          {/* Today's round still to play: the way onto the board */}
          {scores && which === 'today' && !score ? (
            <PressableScale
              style={styles.play}
              onPress={() => { hapticTap(); startDaily(navigation, today); }}
              accessibilityRole="button"
              accessibilityLabel={t('stats.playDailyChallenge')}
            >
              <Text style={btn.primaryText}>{t('stats.playDailyChallenge')}</Text>
            </PressableScale>
          ) : null}
          {scores ? (
            <DailyBoard
              key={day}
              day={day}
              score={score}
              listTitle={which === 'today' ? t('stats.dailyToday') : t('daily.yesterday')}
              refreshKey={refreshKey}
              onRefreshed={() => setPulling(false)}
              primaryPost
              share
            />
          ) : null}
        </ScreenContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.md, paddingBottom: spacing.xxl },
    days: { flexDirection: 'row', gap: spacing.sm },
    play: { ...btn.primary, marginTop: spacing.lg },
  });
};
