import React, { useState, useCallback, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Animated, Easing } from 'react-native';
import PressableScale from '../components/PressableScale';
import IconTile from '../components/IconTile';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { ThemeColors, spacing, fontFamily, fontSize, borderRadius, typography, buildButtons } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { UserStats, CategoryId, BASELINE_REGIONS } from '../types';
import { getStats, getFlagStats, FlagStats, getDayStreakInfo, DayStreakInfo, getMissedFlagIds, getDayGameCounts, DayGameCounts, dateString, getChallengeHistory, ChallengeHistoryEntry, MASTERED_STREAK, getRegionScoreHistory, RegionScoreHistory, getPersistedLevel, persistLevel, getDailyLeaderboard, DailyLeaderboardEntry, DailyChallengeData, getDailyChallengeData, isDailyCompleteToday, getChallengeName, addDailyLeaderboardEntry, getPlayerId, getPendingChallengePlays, removePendingChallengePlay, getDailyLogScores } from '../utils/storage';
import { GOOD_ACCURACY_PCT, UNLIMITED_QUESTIONS, TIMEATTACK_DEFAULT_TIME, STATS_WEAK_FLAGS_LIMIT, DAILY_QUESTION_COUNT } from '../utils/config';
import { getAllFlags, getCategoryCount } from '../data';
import { modeLabelKey } from '../utils/gameEngine';

import { t } from '../utils/i18n';
import { FlagImageSmall } from '../components/FlagImage';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { computeLevelProgress, LevelProgress, getTierLabel, getLevelTier } from '../utils/levels';
import { ChevronRightIcon, UsersIcon } from '../components/Icons';
import StreakPill from '../components/StreakPill';
import { hapticTap } from '../utils/feedback';
import PageHeader from '../components/PageHeader';
import FriendsBoard from '../components/FriendsBoard';
import { ChallengeDetailModal, ChallengeDisplayRow, challengePlayers } from '../components/StatsModals';
import { fetchChallengeBoards, postChallengePlay, ChallengePlay } from '../utils/challengeServer';
import DailyLeaderboard, { formatTime } from '../components/DailyLeaderboard';
import { getDailyConfig, getDailyVariant, getTodayDateString } from '../utils/gameEngine';
import { NATIVE_DRIVER } from '../utils/motion';
import CountUpText from '../components/CountUpText';

const EMPTY_FLAG_STATS: FlagStats = {};
const toPct = (e: { correct: number; total: number } | undefined) =>
  e && e.total > 0 ? Math.round((e.correct / e.total) * 100) : null;
const TIME_ATTACK_CONFIG = { mode: 'timeattack' as const, category: 'all' as const, questionCount: UNLIMITED_QUESTIONS, timeLimit: TIMEATTACK_DEFAULT_TIME, displayMode: 'flag' as const };

// All async data the stats screen needs, loaded atomically.
interface StatsData {
  stats: UserStats;
  flagStats: FlagStats;
  dayStreakInfo: DayStreakInfo;
  weakFlagCount: number;
  dayGameCounts: DayGameCounts;
  challengeHistory: ChallengeHistoryEntry[];
  regionScoreHistory: RegionScoreHistory;
  persistedLevel: number;
  levelProgress: LevelProgress;
  dailyLeaderboard: Record<string, DailyLeaderboardEntry[]>;
  dailyCompleteToday: boolean;
  dailyChallengeData: DailyChallengeData | null;
}

async function loadStatsData(): Promise<StatsData> {
  const [stats, flagStats, dayStreakInfo, missed, dayGameCounts, challengeHistory, regionScoreHistory, persistedLevel, dailyLeaderboard, dailyCompleteToday, dailyChallengeData, challengeName] =
    await Promise.all([
      getStats(), getFlagStats(), getDayStreakInfo(),
      getMissedFlagIds(), getDayGameCounts(), getChallengeHistory(), getRegionScoreHistory(), getPersistedLevel(), getDailyLeaderboard(), isDailyCompleteToday(), getDailyChallengeData(), getChallengeName(),
    ]);
  const lp = computeLevelProgress({ stats, flagStats, dayStreakInfo }, persistedLevel);
  // Persist new high-water mark (fire-and-forget)
  persistLevel(lp.currentLevel);

  // Ensure user's own daily score appears in the leaderboard if they completed today
  const today = getTodayDateString();
  if (dailyCompleteToday && dailyChallengeData && dailyChallengeData.date === today) {
    const todayEntries = dailyLeaderboard[today] || [];
    const hasMyEntry = todayEntries.some((e) => e.isMe);
    if (!hasMyEntry) {
      const name = challengeName || t('challenge.you');
      const totalTimeMs = dailyChallengeData.results.reduce((sum, r) => sum + r.timeTaken, 0);
      const entry: DailyLeaderboardEntry = { name, score: dailyChallengeData.score, totalTimeMs, isMe: true };
      // Persist so it stays; use returned sorted array
      dailyLeaderboard[today] = await addDailyLeaderboardEntry(today, entry);
    }
  }

  // Days played before every Daily kept its own row: fill them in from the
  // log (score only, the time wasn't kept)
  const logScores = await getDailyLogScores();
  for (const [date, score] of Object.entries(logScores)) {
    if ((dailyLeaderboard[date] ?? []).some((e) => e.isMe)) continue;
    dailyLeaderboard[date] = await addDailyLeaderboardEntry(date, { name: challengeName || t('challenge.you'), score, totalTimeMs: 0, isMe: true });
  }

  return { stats, flagStats, dayStreakInfo, weakFlagCount: missed.length, dayGameCounts, challengeHistory, regionScoreHistory, persistedLevel, levelProgress: lp, dailyLeaderboard, dailyCompleteToday, dailyChallengeData };
}

/** Send again every challenge play that failed to post; each one leaves the queue once the server has it. */
async function sendPendingPlays(playerId: string): Promise<void> {
  const pending = await getPendingChallengePlays();
  for (const p of pending) {
    try {
      await postChallengePlay(p.code, playerId, p.play);
      await removePendingChallengePlay(p.code);
    } catch {
      // Still offline: try again next time Stats opens
    }
  }
}

export default function StatsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'Stats'>>();
  const highlightChallenge = route.params?.highlightChallenge;
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Stats');
  const { colors } = useTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);

  const [data, setData] = useState<StatsData | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState<ChallengeDisplayRow | null>(null);
  // Everyone who played each server challenge, by code
  const [boards, setBoards] = useState<Map<string, ChallengePlay[]>>(new Map());

  // ── Animation values ──
  const hasAnimated = useRef(false);
  const heroFade = useRef(new Animated.Value(0)).current;
  const heroSlide = useRef(new Animated.Value(12)).current;
  const countAnim = useRef(new Animated.Value(0)).current;
  const progressFade = useRef(new Animated.Value(0)).current;
  const progressBarAnim = useRef(new Animated.Value(0)).current;
  const regionFade = useRef(new Animated.Value(0)).current;
  const restFade = useRef(new Animated.Value(0)).current;

  const flagNameMap = React.useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of getAllFlags()) map[f.id] = f.name;
    return map;
  }, []);


  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      const shouldAnimate = !hasAnimated.current;

      loadStatsData().then((loaded) => {
        if (cancelled) return;

        setData(loaded);

        const codes = loaded.challengeHistory.filter((h) => h.server).map((h) => h.shortCode);
        getPlayerId()
          .then(async (id) => {
            // Friends' plays that didn't reach the server go first, so the boards include them
            await sendPendingPlays(id);
            if (codes.length === 0) return;
            const b = await fetchChallengeBoards(codes, id);
            if (!cancelled) setBoards(b);
          })
          .catch(() => { /* offline: what this phone saved still shows */ });

        const acc = loaded.stats.totalAnswered > 0
          ? Math.round((loaded.stats.totalCorrect / loaded.stats.totalAnswered) * 100) : 0;
        const pct = loaded.levelProgress.target > 0 ? Math.min(loaded.levelProgress.progress / loaded.levelProgress.target, 1) : 0;

        if (shouldAnimate) {
          hasAnimated.current = true;
          heroFade.setValue(0);
          heroSlide.setValue(12);
          countAnim.setValue(0);
          progressFade.setValue(0);
          progressBarAnim.setValue(0);
          regionFade.setValue(0);
          restFade.setValue(0);

          Animated.parallel([
            Animated.timing(heroFade, { toValue: 1, duration: 300, useNativeDriver: NATIVE_DRIVER }),
            Animated.spring(heroSlide, { toValue: 0, friction: 8, tension: 80, useNativeDriver: NATIVE_DRIVER }),
          ]).start();

          Animated.timing(countAnim, {
            toValue: acc, duration: 1000, delay: 200,
            easing: Easing.out(Easing.cubic), useNativeDriver: false,
          }).start();

          const progressDelay = 500;
          Animated.timing(progressFade, {
            toValue: 1, duration: 300, delay: progressDelay, useNativeDriver: NATIVE_DRIVER,
          }).start();
          Animated.timing(progressBarAnim, {
            toValue: pct, duration: 800, delay: progressDelay + 100,
            easing: Easing.out(Easing.cubic), useNativeDriver: false,
          }).start();
          Animated.timing(regionFade, {
            toValue: 1, duration: 300, delay: progressDelay + 300, useNativeDriver: NATIVE_DRIVER,
          }).start();
          Animated.timing(restFade, {
            toValue: 1, duration: 400, delay: progressDelay + 500, useNativeDriver: NATIVE_DRIVER,
          }).start();
        } else {
          heroFade.setValue(1);
          heroSlide.setValue(0);
          countAnim.setValue(acc);
          progressFade.setValue(1);
          progressBarAnim.setValue(pct);
          regionFade.setValue(1);
          restFade.setValue(1);
        }
      }).catch(() => {});

      return () => {
        cancelled = true;
        heroFade.stopAnimation();
        heroSlide.stopAnimation();
        countAnim.stopAnimation();
        progressFade.stopAnimation();
        progressBarAnim.stopAnimation();
        regionFade.stopAnimation();
        restFade.stopAnimation();
      };
    }, []),
  );

  // Auto-open challenge detail when navigated with highlightChallenge param
  React.useEffect(() => {
    if (highlightChallenge && data) {
      const match = data.challengeHistory.find((ch) => ch.shortCode === highlightChallenge);
      if (match) {
        // Show the most recently added opponent (last in opponents array)
        const lastOpp = match.opponents && match.opponents.length > 0 ? match.opponents[match.opponents.length - 1] : null;
        setSelectedChallenge({
          ...match,
          displayOpponentName: lastOpp?.name ?? match.opponentName,
          displayOpponentScore: lastOpp?.score ?? match.opponentScore,
          displayOpponentResults: lastOpp?.results ?? match.opponentResults,
        });
        // Clear the param so re-navigation with a different code works
        navigation.setParams({ highlightChallenge: undefined });
      }
    }
  }, [highlightChallenge, data, navigation]);

  const flagStats = data?.flagStats ?? EMPTY_FLAG_STATS;

  const weakFlags = React.useMemo(() => {
    return Object.entries(flagStats)
      .filter(([, s]) => s.wrong > 0 && s.rightStreak < MASTERED_STREAK)
      .sort(([, a], [, b]) => {
        // Primary: most wrong answers first
        if (a.wrong !== b.wrong) return b.wrong - a.wrong;
        // Tiebreaker: slowest average wrong response time first (less confident)
        const avgA = a.totalTimeWrong && a.wrong > 0 ? a.totalTimeWrong / a.wrong : 0;
        const avgB = b.totalTimeWrong && b.wrong > 0 ? b.totalTimeWrong / b.wrong : 0;
        return avgB - avgA;
      })
      .slice(0, STATS_WEAK_FLAGS_LIMIT);
  }, [flagStats]);

  const levelProgress = data?.levelProgress ?? null;

  const today = getTodayDateString();
  const playDaily = () => {
    hapticTap();
    const config = getDailyConfig(today);
    const variant = getDailyVariant(today);
    if (variant.gameType === 'flagpuzzle') navigation.navigate('FlagPuzzle', { config });
    else if (variant.gameType === 'capitalconnection') navigation.navigate('CapitalConnection', { config });
    else navigation.navigate('Game', { config });
  };
  const reviewDaily = () => {
    if (!data?.dailyChallengeData) return;
    hapticTap();
    // Out of the Daily's ten, even if it was left early
    navigation.navigate('Results', { results: data.dailyChallengeData.results, config: getDailyConfig(data.dailyChallengeData.date), questionTotal: DAILY_QUESTION_COUNT, reviewOnly: true });
  };

  const dailyLeaderboardDates = React.useMemo(() => {
    if (!data) return [];
    return Object.keys(data.dailyLeaderboard)
      .filter((d) => data.dailyLeaderboard[d].length > 0)
      .sort()
      .reverse();
  }, [data]);

  const activityGrid = React.useMemo(() => {
    const counts = data?.dayGameCounts ?? {};
    const end = new Date();
    end.setHours(0, 0, 0, 0);

    // Four weeks ending today; the labels follow the real weekdays of the first row
    const start = new Date(end);
    start.setDate(start.getDate() - 27);
    // By getDay(): Sunday first
    const weekdays = [
      t('stats.daySun'), t('stats.dayMon'), t('stats.dayTue'), t('stats.dayWed'),
      t('stats.dayThu'), t('stats.dayFri'), t('stats.daySat'),
    ];
    const cells: { date: string; count: number; dayLabel: string }[] = [];
    let hasActivity = false;
    for (let i = 0; i < 28; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      const dateStr = dateString(d);
      const count = counts[dateStr] || 0;
      if (count > 0) hasActivity = true;
      cells.push({ date: dateStr, count, dayLabel: weekdays[d.getDay()] });
    }

    const maxCount = Math.max(...cells.map((c) => c.count), 1);
    return { cells, maxCount, hasActivity };
  }, [data]);

  // Expand multi-opponent sent challenges into separate 1v1 display rows.
  // Each opponent becomes its own row; sent challenges with no responses yet
  // fall through to the else branch and show a single "awaiting" row.
  const challengeHistory = data?.challengeHistory ?? [];
  const displayChallenges = useMemo(() => {
    const rows: ChallengeDisplayRow[] = [];
    for (const ch of challengeHistory) {
      // Server challenges are one row with everyone on it; the best other player leads
      const players = ch.server ? boards.get(ch.shortCode) : undefined;
      if (players) {
        const top = players.find((p) => !p.isMe);
        rows.push({ ...ch, players, displayOpponentName: top?.name ?? null, displayOpponentScore: top?.correct ?? null, displayOpponentResults: top?.results ?? undefined });
        continue;
      }
      const opps = ch.opponents && ch.opponents.length > 0 ? ch.opponents : [];
      if (ch.direction === 'sent' && opps.length > 0) {
        for (const opp of opps) {
          rows.push({ ...ch, displayOpponentName: opp.name, displayOpponentScore: opp.score, displayOpponentResults: opp.results });
        }
      } else {
        rows.push({ ...ch, displayOpponentName: ch.opponentName, displayOpponentScore: ch.opponentScore, displayOpponentResults: ch.opponentResults });
      }
    }
    return rows;
  }, [data, boards]);

  // ── Loading gate: single check, all hooks above ──
  if (!data) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.ink} />
          <Text style={styles.loadingText}>{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ── Destructure for render (data is guaranteed non-null below) ──
  const { stats, regionScoreHistory, dayStreakInfo } = data;

  // Region data - show all regions regardless of whether played
  const regionData = BASELINE_REGIONS.map((regionId) => {
    const scores = regionScoreHistory[regionId];
    return { id: regionId, scores };
  });

  const progressBarWidth = progressBarAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <SafeAreaView style={styles.container} {...tabSwipe}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenContainer>

        {/* ══════════════════════════════════════════════════════════
            HERO: 3-column stats card (games / accuracy / best in 60s)
            ══════════════════════════════════════════════════════════ */}
        <Animated.View style={[
          { opacity: heroFade, transform: [{ translateY: heroSlide }] },
        ]}>
          <View style={styles.headerRow}>
            <PageHeader title={t('stats.yourStats')} subtitle={t('stats.allTime')} />
            <StreakPill days={dayStreakInfo.current} />
          </View>
          {stats.totalGamesPlayed === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>{t('stats.emptyBody')}</Text>
              <PressableScale
                style={styles.emptyButton}
                onPress={() => navigation.navigate('Home', undefined, { pop: true })}
                accessibilityRole="button"
                accessibilityLabel={t('common.play')}
              >
                <Text style={styles.emptyButtonText}>{t('common.play')}</Text>
              </PressableScale>
            </View>
          )}
          <View style={styles.heroCard}>
            <View style={styles.heroStatItem}>
              <Text style={[styles.heroStatValue, { color: colors.text }]}>{stats.totalGamesPlayed}</Text>
              <Text style={styles.heroStatLabel}>{t('stats.gamesPlayedLabel')}</Text>
            </View>
            <View style={[styles.heroStatItem, styles.heroStatDivider]}>
              <CountUpText value={countAnim} style={[styles.heroStatValue, { color: colors.text }]} suffix="%" />
              <Text style={styles.heroStatLabel}>{t('stats.accuracy')}</Text>
            </View>
            <View style={[styles.heroStatItem, styles.heroStatDivider]}>
              {(stats.bestTimeAttackScore || 0) > 0 ? (
                <>
                  <Text style={styles.heroStatValue}>{stats.bestTimeAttackScore}</Text>
                  <Text style={styles.heroStatLabel}>{t('stats.bestIn60s')}</Text>
                </>
              ) : (
                <>
                  <Text style={[styles.heroStatValue, { color: colors.textTertiary }]}>-</Text>
                  <PressableScale
                    onPress={() => navigation.navigate('Game', { config: TIME_ATTACK_CONFIG })}
                  >
                    <Text style={[styles.heroStatLabel, { color: colors.accent, textDecorationLine: 'underline' }]}>{t('stats.tryNow')}</Text>
                  </PressableScale>
                </>
              )}
            </View>
          </View>
        </Animated.View>

        {/* ── LEVEL PROGRESS ── */}
        {levelProgress && (
        <Animated.View style={[styles.tileCompact, { opacity: progressFade }]}>
          <View style={styles.tileCompactRow}>
            <View>
              <Text style={styles.levelNumber}>{t('stats.level', { level: levelProgress.currentLevel })}</Text>
              <Text style={styles.levelTier}>{getTierLabel(getLevelTier(levelProgress.currentLevel || 1))}</Text>
            </View>
            {!levelProgress.isMaxLevel && (
              <Text style={styles.tileCompactVal}>{levelProgress.progress} / {levelProgress.target}</Text>
            )}
          </View>
          {!levelProgress.isMaxLevel && (
            <>
              <View style={styles.progressWrap}>
                <Animated.View style={[styles.progressFill, { width: progressBarWidth }]} />
              </View>
              <View style={styles.progressLabels}>
                <Text style={styles.progressLabelBold}>{t('stats.nextGoal')}</Text>
                <Text style={styles.progressLabelMuted}>{t('stats.percentComplete', { pct: levelProgress.pct })}</Text>
              </View>
              <Text style={styles.levelGoalDesc}>{levelProgress.description}</Text>
            </>
          )}
          {levelProgress.isMaxLevel && (
            <Text style={styles.levelGoalDesc}>{t('stats.levelMaxed')}</Text>
          )}
        </Animated.View>
        )}

        {/* ── FRIENDS: live games, head to head (only after playing live) ── */}
        <FriendsBoard />

        {/* ── ACTIVITY HEATMAP (last 28 days, 7x4 grid) ── */}
        {activityGrid.hasActivity && (
          <Animated.View style={{ opacity: progressFade }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('stats.activityTitle')}</Text>
              <Text style={styles.sectionMeta}>{t('stats.last28Days')}</Text>
            </View>
            <View style={styles.heatmapCard}>
              <View style={styles.heatmapDayRow}>
                {activityGrid.cells.slice(0, 7).map((cell) => (
                  <Text key={`lbl-${cell.date}`} style={styles.heatmapDayLabel}>{cell.dayLabel}</Text>
                ))}
              </View>
              <View style={styles.heatmapGrid}>
                {activityGrid.cells.map((cell) => {
                  const level = cell.count === 0 ? 0
                    : cell.count <= activityGrid.maxCount * 0.25 ? 1
                    : cell.count <= activityGrid.maxCount * 0.5 ? 2
                    : cell.count <= activityGrid.maxCount * 0.75 ? 3
                    : 4;
                  return (
                    <View
                      key={cell.date}
                      style={[
                        styles.heatmapDot,
                        level === 1 && styles.heatmapL1,
                        level === 2 && styles.heatmapL2,
                        level === 3 && styles.heatmapL3,
                        level === 4 && styles.heatmapL4,
                      ]}
                    />
                  );
                })}
              </View>
            </View>
          </Animated.View>
        )}

        {/* ══════════════════════════════════════════════════════════
            REGION SCORES: first / best / most recent per region
            ══════════════════════════════════════════════════════════ */}
        <Animated.View style={{ opacity: regionFade }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('categories.byRegion')}</Text>
          </View>

          <View style={styles.regionCards}>
            {regionData.map(({ id, scores }) => {
              const firstPct = toPct(scores?.first);
              const bestPct = toPct(scores?.best);
              const recentPct = toPct(scores?.mostRecent);
              const dash = t('stats.notPlayed');
              return (
                <View key={id} style={styles.regionScoreCard}>
                  <Text style={styles.regionScoreTitle}>{t(`categories.${id}`)}</Text>
                  <View style={styles.regionScoreRow}>
                    <View style={styles.regionScoreCol}>
                      <Text style={styles.regionScoreLabel}>{t('stats.firstScore')}</Text>
                      <Text style={[styles.regionScoreValue, firstPct === null && styles.regionScoreEmpty]}>{firstPct !== null ? `${firstPct}%` : dash}</Text>
                    </View>
                    <View style={[styles.regionScoreCol, styles.regionScoreColDivider]}>
                      <Text style={styles.regionScoreLabel}>{t('stats.bestScore')}</Text>
                      <Text style={[styles.regionScoreValue, bestPct !== null && bestPct >= GOOD_ACCURACY_PCT && { color: colors.successText }, bestPct === null && styles.regionScoreEmpty]}>{bestPct !== null ? `${bestPct}%` : dash}</Text>
                    </View>
                    <View style={[styles.regionScoreCol, styles.regionScoreColDivider]}>
                      <Text style={styles.regionScoreLabel}>{t('stats.recentScore')}</Text>
                      <Text style={[styles.regionScoreValue, recentPct === null && styles.regionScoreEmpty]}>{recentPct !== null ? `${recentPct}%` : dash}</Text>
                    </View>
                  </View>
                  <View style={styles.regionLinks}>
                    <PressableScale
                      onPress={() => navigation.navigate('Atlas', { region: id })}
                      style={styles.regionRetakeLink}
                      accessibilityRole="button"
                      accessibilityLabel={`${t('stats.seeMap')}: ${t(`categories.${id}`)}`}
                    >
                      <Text style={styles.regionRetakeLinkText}>{t('stats.seeMap')}</Text>
                      <ChevronRightIcon size={12} color={colors.accent} />
                    </PressableScale>
                    <PressableScale
                      onPress={() => navigation.navigate('Game', {
                        config: { mode: 'medium', category: id as CategoryId, questionCount: getCategoryCount(id as CategoryId), displayMode: 'flag' },
                      })}
                      style={styles.regionRetakeLink}
                      accessibilityRole="button"
                      accessibilityLabel={`${t('stats.takeTest')}: ${t(`categories.${id}`)}`}
                    >
                      <Text style={styles.regionRetakeLinkText}>{t('stats.takeTest')}</Text>
                      <ChevronRightIcon size={12} color={colors.accent} />
                    </PressableScale>
                  </View>
                </View>
              );
            })}
          </View>
        </Animated.View>

        {/* ── RECENT CHALLENGES (clickable for detail) ── */}
        {displayChallenges.length > 0 && (
          <Animated.View style={{ opacity: restFade }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('challenge.recentChallenges')}</Text>
              <Text style={styles.sectionMeta}>{t('challenge.last10')}</Text>
            </View>
            <View style={styles.challengeList}>
              {displayChallenges.map((ch, i) => {
                const hasOpponent = ch.displayOpponentName !== null && ch.displayOpponentScore !== null;
                const won = hasOpponent && ch.myScore > ch.displayOpponentScore!;
                const playerCount = ch.players ? ch.players.length : challengePlayers(ch).length;
                // Who it was against: one friend by name, more as a count, nobody yet as waiting
                const against = !hasOpponent ? t('challenge.waitingFriend')
                  : playerCount > 2 ? t('challenge.playedCount', { count: playerCount })
                  : `${t('common.vs')} ${ch.displayOpponentName}`;
                const dateStr = new Date(ch.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
                return (
                  <PressableScale
                    key={`${ch.shortCode}-${ch.direction}-${ch.displayOpponentName ?? 'awaiting'}-${i}`}
                    style={styles.challengeRow}
                    onPress={() => setSelectedChallenge(ch)}
                  >
                    <IconTile size="sm" muted={!won}>{(c, sz) => <UsersIcon size={sz} color={c} />}</IconTile>
                    <View style={styles.challengeContent}>
                      <View style={styles.challengeTopRow}>
                        <Text style={styles.challengeCode}>{t(modeLabelKey(ch.mode))}</Text>
                        <Text style={styles.challengeDate}>{dateStr}</Text>
                      </View>
                      <Text style={styles.challengeMode}>{against}</Text>
                      <View style={styles.challengeScoreRow}>
                        <Text style={styles.challengeScoreLabel}>{t('challenge.you')}:</Text>
                        <Text style={[styles.challengeScore, won && { color: colors.accentText }]}>
                          {ch.myScore}/{ch.totalFlags}
                        </Text>
                      </View>
                    </View>
                    <ChevronRightIcon size={14} color={colors.textTertiary} />
                  </PressableScale>
                );
              })}
            </View>
          </Animated.View>
        )}

        {/* ── WEAK FLAGS ── */}
        {weakFlags.length > 0 && (
          <Animated.View style={{ opacity: restFade }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('stats.weakFlags')}</Text>
              <PressableScale
                onPress={() => navigation.navigate('Game', {
                  config: { mode: 'practice', category: 'all', questionCount: data.weakFlagCount, displayMode: 'flag' },
                })}
                accessibilityRole="button"
                accessibilityLabel={t('stats.practiceThese')}
              >
                <Text style={[styles.sectionMeta, { color: colors.accent, textDecorationLine: 'underline' }]}>{t('stats.practiceThese')}</Text>
              </PressableScale>
            </View>
            {weakFlags.map(([id, fs], i) => {
              const totalSeen = fs.right + fs.wrong;
              return (
                <View key={id} style={styles.rankRow}>
                  <Text style={styles.rank}>{i + 1}</Text>
                  <FlagImageSmall countryCode={id} />
                  <Text style={styles.rankName}>{flagNameMap[id] || id}</Text>
                  <View style={styles.scoreBadge}>
                    <Text style={styles.scoreBadgeText}>{fs.right}/{totalSeen}</Text>
                  </View>
                </View>
              );
            })}
          </Animated.View>
        )}

        {/* ── Daily Challenge Leaderboard ── */}
        {data && dailyLeaderboardDates.length > 0 && (
          <Animated.View style={{ opacity: restFade }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('stats.dailyLeaderboards')}</Text>
            </View>
            {/* Today's round still to play */}
            {!data.dailyCompleteToday && (
              <PressableScale
                style={styles.dailyPlayBtn}
                onPress={playDaily}
                accessibilityRole="button"
                accessibilityLabel={t('stats.playDailyChallenge')}
              >
                <Text style={styles.dailyPlayBtnText}>{t('stats.playDailyChallenge')}</Text>
              </PressableScale>
            )}
            {/* One row per day played. A day a friend also played opens out into its leaderboard */}
            {dailyLeaderboardDates.map((date) => {
              const entries = data.dailyLeaderboard[date];
              const isToday = date === today;
              const label = isToday ? t('stats.dailyToday') : new Date(date + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
              const mine = entries.find((e) => e.isMe);
              const withFriends = entries.some((e) => !e.isMe);
              const canReview = isToday && data.dailyCompleteToday && !!data.dailyChallengeData && data.dailyChallengeData.results.length > 0;
              if (withFriends) {
                return (
                  <View key={date} style={styles.dailyDateGroup}>
                    <DailyLeaderboard entries={entries} title={label} />
                    {canReview && (
                      <PressableScale style={styles.dailyViewBtn} onPress={reviewDaily} accessibilityRole="button" accessibilityLabel={t('stats.viewDailyResults')}>
                        <Text style={styles.dailyViewBtnText}>{t('stats.viewDailyResults')}</Text>
                      </PressableScale>
                    )}
                  </View>
                );
              }
              if (!mine) return null;
              const score = `${mine.score}/${DAILY_QUESTION_COUNT}`;
              const time = formatTime(mine.totalTimeMs);
              const body = (
                <>
                  <Text style={styles.dailyDay}>{label}</Text>
                  <Text style={styles.dailyScore}>{score}</Text>
                  <Text style={styles.dailyTime}>{time}</Text>
                  {canReview && <ChevronRightIcon size={16} color={colors.textTertiary} />}
                </>
              );
              return canReview ? (
                <PressableScale
                  key={date}
                  style={styles.dailyRow}
                  onPress={reviewDaily}
                  accessibilityRole="button"
                  accessibilityLabel={`${label}, ${score}, ${time}`}
                  accessibilityHint={t('stats.viewDailyResults')}
                >
                  {body}
                </PressableScale>
              ) : (
                <View key={date} style={styles.dailyRow} accessibilityLabel={`${label}, ${score}, ${time}`}>
                  {body}
                </View>
              );
            })}
          </Animated.View>
        )}

        <Animated.View style={{ opacity: restFade }}>
          <PressableScale
            style={styles.settingsLink}
            onPress={() => navigation.navigate('Settings')}
            accessibilityRole="button"
            accessibilityLabel={t('app.settings')}
            accessibilityHint={t('app.settings')}
          >
            <Text style={styles.settingsLinkText}>{t('app.settings')}</Text>
            <ChevronRightIcon size={14} color={colors.textTertiary} />
          </PressableScale>
        </Animated.View>
        </ScreenContainer>
      </ScrollView>
      <BottomNav activeTab="Stats" onNavigate={onNavigate} />

      <ChallengeDetailModal
        challenge={selectedChallenge}
        onClose={() => setSelectedChallenge(null)}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  emptyCard: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line,
    borderRadius: borderRadius.lg, padding: spacing.md, gap: spacing.md, marginBottom: spacing.sm,
  },
  emptyText: { ...typography.body, color: colors.textSecondary },
  emptyButton: { ...btn.primary },
  emptyButtonText: { ...btn.primaryText },
  scrollView: { flex: 1 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { ...typography.body, color: colors.textSecondary },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },

  // ── Header row with streak badge
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  // ── Hero (3-column stats card)
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  heroStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  heroStatDivider: {
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  heroStatValue: {
    ...typography.statValue,
    color: colors.ink,
    marginBottom: spacing.xxs,
  },
  heroStatLabel: {
    ...typography.eyebrow,
    color: colors.textTertiary,
  },

  // ── Tiles
  tileCompact: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + spacing.xs,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  tileCompactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tileCompactVal: {
    ...typography.bodyBold,
    color: colors.ink,
  },
  levelNumber: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.title,
    color: colors.goldText,
    lineHeight: Math.round(fontSize.title * 1.1),
  },
  levelTier: {
    ...typography.micro,
    color: colors.textTertiary,
    letterSpacing: 0,
    marginTop: 1,
  },
  levelGoalDesc: {
    ...typography.micro,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },

  // ── Progress
  progressWrap: {
    height: 7,
    backgroundColor: colors.border,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginTop: spacing.sm + spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: borderRadius.full,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  progressLabelBold: {
    ...typography.microBold,
    color: colors.ink,
  },
  progressLabelMuted: {
    ...typography.micro,
    color: colors.textTertiary,
  },

  // ── Region Cards
  regionCards: {
    gap: spacing.sm,
  },

  // ── Section
  sectionTitle: {
    ...typography.eyebrow,
    color: colors.textTertiary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionMeta: {
    ...typography.micro,
    color: colors.textTertiary,
  },

  // ── Rank Rows
  rankRow: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + spacing.xs,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + spacing.xs,
  },
  rank: {
    ...typography.statValue,
    color: colors.textTertiary,
    minWidth: 20,
    textAlign: 'center',
  },
  rankName: {
    ...typography.label,
    color: colors.ink,
    flex: 1,
  },
  scoreBadge: {
    backgroundColor: colors.errorBg,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm + spacing.xs,
  },
  scoreBadgeText: {
    ...typography.tag,
    color: colors.errorText,
  },

  // ── Challenges
  challengeList: {
    gap: spacing.sm,
  },
  challengeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + spacing.xs,
    paddingHorizontal: spacing.md,
    gap: spacing.sm + spacing.xs,
  },
  challengeContent: {
    flex: 1,
  },
  challengeTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xxs,
  },
  challengeCode: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.sm,
    letterSpacing: 0,
    color: colors.ink,
  },
  challengeDate: {
    ...typography.micro,
    color: colors.textTertiary,
  },
  challengeMode: {
    ...typography.micro,
    color: colors.textTertiary,
    marginBottom: spacing.xs,
  },
  challengeScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  challengeScoreLabel: {
    ...typography.micro,
    color: colors.textSecondary,
  },
  challengeScore: {
    ...typography.microBold,
    color: colors.ink,
  },

  // ── Activity Heatmap (wider ovals, full-width)
  heatmapCard: {
    flexDirection: 'column',
    gap: spacing.xs,
    paddingVertical: spacing.xxs,
  },
  heatmapDayRow: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  heatmapDayLabel: {
    flex: 1,
    textAlign: 'center',
    ...typography.micro,
    fontFamily: fontFamily.uiLabel,
    lineHeight: 18,
    color: colors.textTertiary,
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  heatmapDot: {
    // ~14.28% minus gap share = approx 1/7th of row
    flexBasis: '12.5%',
    flexGrow: 1,
    height: 14,
    borderRadius: 5,
    backgroundColor: colors.surfaceSecondary,
  },
  heatmapL1: {
    backgroundColor: colors.goldBright + '40',
  },
  heatmapL2: {
    backgroundColor: colors.goldBright + '73',
  },
  heatmapL3: {
    backgroundColor: colors.goldBright + 'B3',
  },
  heatmapL4: {
    backgroundColor: colors.goldBright,
  },

  // ── Daily Leaderboard
  dailyDateGroup: {
    marginBottom: spacing.md,
  },
  dailyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 52,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: borderRadius.lg,
  },
  dailyDay: { ...typography.body, color: colors.text, flex: 1 },
  dailyScore: { ...typography.bodyBold, color: colors.text },
  dailyTime: { ...typography.caption, color: colors.textSecondary },
  dailyPlayBtn: { ...btn.primary, marginBottom: spacing.md },
  dailyPlayBtnText: { ...btn.primaryText },
  dailyViewBtn: {
    backgroundColor: colors.surfaceSecondary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  dailyViewBtnText: {
    ...typography.body,
    color: colors.textSecondary,
  },

  // ── Footer
  settingsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xl,
    padding: spacing.md,
  },
  settingsLinkText: {
    ...typography.label,
    color: colors.textTertiary,
  },

  // ── Region Score Cards
  regionLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regionScoreCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  regionScoreTitle: {
    ...typography.captionStrong,
    color: colors.ink,
    marginBottom: spacing.sm,
  },
  regionScoreRow: {
    flexDirection: 'row',
  },
  regionScoreCol: {
    flex: 1,
    alignItems: 'center',
  },
  regionScoreColDivider: {
    borderLeftWidth: 1,
    borderLeftColor: colors.border,
  },
  regionScoreLabel: {
    ...typography.micro,
    color: colors.textTertiary,
    marginBottom: spacing.xs,
  },
  regionScoreValue: {
    ...typography.statValue,
    color: colors.ink,
  },
  regionScoreEmpty: {
    color: colors.textTertiary,
  },
  regionRetakeLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  regionRetakeLinkText: {
    ...typography.captionStrong,
    color: colors.accent,
  },
}); };
