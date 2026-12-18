import { playerLabel } from '../utils/playerNames';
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
import { UserStats, CategoryId, REGION_IDS } from '../types';
import { getStats, getFlagStats, FlagStats, getDayStreakInfo, DayStreakInfo, getMissedFlagIds, getChallengeHistory, ChallengeHistoryEntry, MASTERED_STREAK, getRegionScoreHistory, RegionScoreHistory, getDailyLeaderboard, DailyLeaderboardEntry, DailyChallengeData, getDailyChallengeData, isDailyCompleteToday, getChallengeName, addDailyLeaderboardEntry, getPlayerId, getProgressLog, recordKnownToday, dateString } from '../utils/storage';
import { computeAtlas } from '../utils/atlas';
import { weeklyAccuracy, accuracyTrend, knownGain, WeekAccuracy, AccuracyTrend, KnownGain } from '../utils/progress';
import ProgressCard from '../components/ProgressCard';
import { GOOD_ACCURACY_PCT, UNLIMITED_QUESTIONS, TIMEATTACK_DEFAULT_TIME, STATS_WEAK_FLAGS_LIMIT, DAILY_QUESTION_COUNT } from '../utils/config';
import { getAllFlags, getCategoryCount } from '../data';
import { modeLabelKey } from '../utils/gameEngine';

import { t, getLocale } from '../utils/i18n';
import { FlagImageSmall } from '../components/FlagImage';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { ChevronRightIcon, TrophyIcon, UsersIcon } from '../components/Icons';
import StreakPill from '../components/StreakPill';
import { hapticTap } from '../utils/feedback';
import PageHeader from '../components/PageHeader';
import { ChallengeDetailModal, ChallengeDisplayRow, challengePlayers } from '../components/StatsModals';
import { fetchChallengeBoards, ChallengePlay } from '../utils/challengeServer';
import { getCachedChallengeBoards } from '../utils/boardCache';
import { syncPending, onSynced } from '../utils/offlineSync';
import DailyLeaderboard, { formatTime } from '../components/DailyLeaderboard';
import { getDailyConfig, getTodayDateString } from '../utils/gameEngine';
import { startDaily } from '../utils/dailyNav';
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
  challengeHistory: ChallengeHistoryEntry[];
  regionScoreHistory: RegionScoreHistory;
  dailyLeaderboard: Record<string, DailyLeaderboardEntry[]>;
  dailyCompleteToday: boolean;
  dailyChallengeData: DailyChallengeData | null;
  progress: { weeks: WeekAccuracy[]; trend: AccuracyTrend | null; known: KnownGain | null };
}

async function loadStatsData(): Promise<StatsData> {
  const [stats, flagStats, dayStreakInfo, missed, challengeHistory, regionScoreHistory, dailyLeaderboard, dailyCompleteToday, dailyChallengeData, challengeName] =
    await Promise.all([
      getStats(), getFlagStats(), getDayStreakInfo(),
      getMissedFlagIds(), getChallengeHistory(), getRegionScoreHistory(), getDailyLeaderboard(), isDailyCompleteToday(), getDailyChallengeData(), getChallengeName(),
    ]);
  // Countries known fade with time, so today's count is taken here too, not only after a round
  const knownNow = computeAtlas(flagStats).mastered;
  const now = new Date();
  const log = await getProgressLog();
  const todayKey = dateString(now);
  if (log[todayKey]?.k !== knownNow && (Object.keys(log).length > 0 || knownNow > 0)) {
    log[todayKey] = { ...(log[todayKey] ?? { a: 0, c: 0 }), k: knownNow };
    recordKnownToday(knownNow).catch(() => {});
  }
  const weeks = weeklyAccuracy(log, now);
  const progress = { weeks, trend: accuracyTrend(weeks), known: knownGain(log, now) };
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

  return { stats, flagStats, dayStreakInfo, weakFlagCount: missed.length, challengeHistory, regionScoreHistory, dailyLeaderboard, dailyCompleteToday, dailyChallengeData, progress };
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

        const serverCodes = (history: ChallengeHistoryEntry[]) => history.filter((h) => h.server).map((h) => h.shortCode);
        // The boards as last fetched show straight away, and stay up offline
        getCachedChallengeBoards(serverCodes(loaded.challengeHistory))
          .then((cached) => { if (!cancelled && cached) setBoards((b) => (b.size ? b : cached.value)); })
          .catch(() => {});
        (async () => {
          // Whatever was saved offline goes first, so the boards include it.
          // When something was sent, onSynced (below) refetches history and boards
          if (await syncPending()) return;
          const codes = serverCodes(loaded.challengeHistory);
          if (codes.length === 0) return;
          const b = await fetchChallengeBoards(codes, await getPlayerId());
          if (!cancelled) setBoards(b);
        })().catch(() => { /* offline: what this phone saved still shows */ });

        const acc = loaded.stats.totalAnswered > 0
          ? Math.round((loaded.stats.totalCorrect / loaded.stats.totalAnswered) * 100) : 0;

        if (shouldAnimate) {
          hasAnimated.current = true;
          heroFade.setValue(0);
          heroSlide.setValue(12);
          countAnim.setValue(0);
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
          regionFade.setValue(1);
          restFade.setValue(1);
        }
      }).catch(() => {});

      return () => {
        cancelled = true;
        heroFade.stopAnimation();
        heroSlide.stopAnimation();
        countAnim.stopAnimation();
        regionFade.stopAnimation();
        restFade.stopAnimation();
      };
    }, []),
  );

  // Sent in the background (back online, app to the front): show the new codes and boards
  React.useEffect(() => onSynced(() => {
    (async () => {
      const history = await getChallengeHistory();
      setData((d) => (d ? { ...d, challengeHistory: history } : d));
      const codes = history.filter((h) => h.server).map((h) => h.shortCode);
      if (codes.length) setBoards(await fetchChallengeBoards(codes, await getPlayerId()));
    })().catch(() => {});
  }), []);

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
      .filter(([id, s]) => s.wrong > 0 && s.rightStreak < MASTERED_STREAK && !!flagNameMap[id])
      .sort(([, a], [, b]) => {
        // Primary: most wrong answers first
        if (a.wrong !== b.wrong) return b.wrong - a.wrong;
        // Tiebreaker: slowest average wrong response time first (less confident)
        const avgA = a.totalTimeWrong && a.wrong > 0 ? a.totalTimeWrong / a.wrong : 0;
        const avgB = b.totalTimeWrong && b.wrong > 0 ? b.totalTimeWrong / b.wrong : 0;
        return avgB - avgA;
      })
      .slice(0, STATS_WEAK_FLAGS_LIMIT);
  }, [flagStats, flagNameMap]);


  const today = getTodayDateString();
  const playDaily = () => {
    hapticTap();
    startDaily(navigation, today);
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
  const regionData = REGION_IDS.map((regionId) => {
    const scores = regionScoreHistory[regionId];
    return { id: regionId, scores };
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
            <PageHeader title={t('stats.yourStats')} />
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
                    accessibilityRole="button"
                    accessibilityLabel={t('stats.tryNow')}
                  >
                    <Text style={[styles.heroStatLabel, { color: colors.accent, textDecorationLine: 'underline' }]}>{t('stats.tryNow')}</Text>
                  </PressableScale>
                </>
              )}
            </View>
          </View>
        </Animated.View>

        {/* Progress: accuracy week by week, and countries known, once anything is answered */}
        {data.progress.weeks.some((w) => w.pct !== null) && (
          <Animated.View style={{ opacity: regionFade }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('stats.progress')}</Text>
            </View>
            <ProgressCard weeks={data.progress.weeks} trend={data.progress.trend} known={data.progress.known} />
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
                  : `${t('common.vs')} ${playerLabel(ch.displayOpponentName)}`;
                const dateStr = new Date(ch.date).toLocaleDateString(getLocale(), { month: 'short', day: 'numeric' });
                return (
                  <PressableScale
                    key={`${ch.shortCode}-${ch.direction}-${ch.displayOpponentName ?? 'awaiting'}-${i}`}
                    style={styles.challengeRow}
                    onPress={() => setSelectedChallenge(ch)}
                    accessibilityRole="button"
                    accessibilityLabel={[t(modeLabelKey(ch.mode)), dateStr, against, `${t('challenge.you')} ${ch.myScore}/${ch.totalFlags}`].join(', ')}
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
        {data && (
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
            {/* Everyone's scores: today's board and yesterday's */}
            <PressableScale
              style={styles.dailyRow}
              onPress={() => { hapticTap(); navigation.navigate('Leaderboard'); }}
              accessibilityRole="button"
              accessibilityLabel={t('daily.leaderboardShort')}
            >
              <TrophyIcon size={18} color={colors.accentText} />
              <Text style={styles.dailyDay}>{t('daily.leaderboardShort')}</Text>
              <ChevronRightIcon size={16} color={colors.textTertiary} />
            </PressableScale>
            {/* One row per day played. A day a friend also played opens out into its leaderboard */}
            {dailyLeaderboardDates.map((date) => {
              const entries = data.dailyLeaderboard[date];
              const isToday = date === today;
              const label = isToday ? t('stats.dailyToday') : new Date(date + 'T00:00:00').toLocaleDateString(getLocale(), { month: 'short', day: 'numeric' });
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
