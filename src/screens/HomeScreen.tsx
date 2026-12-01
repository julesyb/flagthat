import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, StatusBar, Animated, ScrollView } from 'react-native';
import PressableScale from '../components/PressableScale';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { fontFamily, fontSize, spacing, borderRadius, typography } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors } from '../utils/theme';
import { getTotalFlagCount, getCategoryCount } from '../data';
import { initAudio, hapticTap, setSoundsEnabled, setHapticsEnabled } from '../utils/feedback';
import { getStats, getSettings, getMissedFlagIds, getBaselineData, isDailyCompleteToday, BaselineData, getFlagStats, getBadgeData, getDayStreakInfo, getPersistedLevel, persistLevel, getSkillLevel, getDefaultDifficulty } from '../utils/storage';
import { getDailyConfig, getDailyVariant } from '../utils/gameEngine';
import { RootStackParamList } from '../types/navigation';
import { GameMode, UserStats, CategoryId, BASELINE_REGIONS } from '../types';
import { PlayIcon, ChevronRightIcon, CheckIcon, LinkIcon, CalendarIcon, GlobeIcon, CrosshairIcon, FlagIcon } from '../components/Icons';
import Wordmark from '../components/Wordmark';
import IconTile from '../components/IconTile';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import FactOfDay from '../components/FactOfDay';
import StreakPill from '../components/StreakPill';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { useKeyShortcuts } from '../hooks/useKeyShortcuts';
import { computeLevelProgress } from '../utils/levels';
import { t } from '../utils/i18n';

// Quick play length. All modes and lengths live in the Modes tab.
const HOME_QUESTION_COUNT = 10;

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

// A single row in the "Game modes" list.
interface ModeItem {
  key: string;
  title: string;
  tag: string;
  icon: (color: string, size: number) => React.ReactNode;
  accent: string;
  onPress: () => void;
  titleColor?: string;
  disabled?: boolean;
  done?: boolean;
  a11yLabel: string;
  a11yHint?: string;
}

export default function HomeScreen({ navigation }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Home');
  const totalFlags = getTotalFlagCount();
  const [mode, setMode] = useState<GameMode>('medium');
  const questionCount = HOME_QUESTION_COUNT;
  const [stats, setStats] = useState<UserStats | null>(null);
  const [weakFlagCount, setWeakFlagCount] = useState(0);
  const [dailyDone, setDailyDone] = useState(false);
  const dailyVariant = useMemo(() => getDailyVariant(), []);
  const dailyTagText = useMemo(() => {
    const diffLabel = t(`common.${dailyVariant.difficulty}`).toLowerCase();
    if (dailyVariant.gameType === 'flagpuzzle') {
      return t('home.dailyVariant', { mode: t('setup.flagPuzzle').toLowerCase() });
    }
    if (dailyVariant.gameType === 'capitalconnection') {
      return t('home.dailyVariant', { mode: `${t('setup.capitalQuiz').toLowerCase()} - ${diffLabel}` });
    }
    const modeStr = dailyVariant.displayMode === 'map'
      ? `${diffLabel} ${t('setup.displayMap').toLowerCase()}`
      : diffLabel;
    return t('home.dailyVariant', { mode: modeStr });
  }, [dailyVariant]);
  const autocomplete = false;
  const [baseline, setBaseline] = useState<BaselineData | null>(null);
  const [dayStreak, setDayStreak] = useState(0);

  useEffect(() => {
    initAudio();
    getSettings().then((s) => {
      setSoundsEnabled(s.soundEnabled);
      setHapticsEnabled(s.hapticsEnabled);
    }).catch(() => {});
  }, []);

  // Track known skill level so we only update difficulty on actual promotions
  const lastSkillRef = useRef<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      getStats().then(setStats).catch(() => {});
      getMissedFlagIds().then((ids) => setWeakFlagCount(ids.length)).catch(() => {});
      isDailyCompleteToday().then(setDailyDone).catch(() => {});
      getBaselineData().then(setBaseline).catch(() => {});
      // Sync difficulty when skill level changes (initial load or auto-promotion)
      getSkillLevel().then((skill) => {
        if (skill && skill !== lastSkillRef.current) {
          setMode(getDefaultDifficulty(skill));
          lastSkillRef.current = skill;
        }
      }).catch(() => {});
      Promise.all([getStats(), getFlagStats(), getBadgeData(), getDayStreakInfo(), getPersistedLevel()]).then(
        ([s, fs, bd, dsi, pl]) => {
          setStats(s);
          setDayStreak(dsi.current);
          const lp = computeLevelProgress({ stats: s, flagStats: fs, badgeData: bd, dayStreakInfo: dsi }, pl);
          persistLevel(lp.currentLevel);
        },
      ).catch(() => {});
    }, []),
  );

  const play = () => {
    hapticTap();
    navigation.navigate('Game', {
      config: { mode, category: 'all', questionCount, displayMode: 'flag', ...(mode === 'hard' && { autocomplete }) },
    });
  };

  // Web: Enter starts a round, same as Play
  useKeyShortcuts((key) => {
    if (key !== 'Enter') return false;
    play();
    return true;
  });

  const onboardingComplete = baseline ? baseline.completedAt !== null : true;
  const onboardingCount = baseline ? BASELINE_REGIONS.filter((r) => baseline.regions[r]).length : 0;
  const nextRegion = baseline ? BASELINE_REGIONS.find((r) => !baseline.regions[r]) ?? BASELINE_REGIONS[0] : BASELINE_REGIONS[0];

  // ── Game modes (data-driven, uniform cards) ──
  const modes: ModeItem[] = [
    {
      key: 'daily',
      title: t('home.daily'),
      tag: dailyDone ? t('home.comeBackTomorrow') : dailyTagText,
      icon: (c, s) => <CalendarIcon size={s} color={c} />,
      accent: colors.modeGold,
      titleColor: dailyDone ? colors.textTertiary : undefined,
      disabled: dailyDone,
      done: dailyDone,
      onPress: () => {
        hapticTap();
        const config = getDailyConfig();
        if (dailyVariant.gameType === 'flagpuzzle') {
          navigation.navigate('FlagPuzzle', { config });
        } else if (dailyVariant.gameType === 'capitalconnection') {
          navigation.navigate('CapitalConnection', { config });
        } else {
          navigation.navigate('Game', { config });
        }
      },
      a11yLabel: dailyDone ? t('home.comeBackTomorrow') : t('home.daily'),
      a11yHint: dailyDone ? undefined : t('a11y.opensMode'),
    },
    {
      key: 'geofacts',
      title: t('home.geoFacts'),
      tag: t('home.geoFactsDesc'),
      icon: (c, s) => <GlobeIcon size={s} color={c} />,
      accent: colors.modeBlue,
      onPress: () => {
        hapticTap();
        navigation.navigate('GeoFacts');
      },
      a11yLabel: t('a11y.playMode', { mode: t('home.geoFacts') }),
      a11yHint: t('a11y.opensMode'),
    },
    ...(weakFlagCount > 0 ? [{
      key: 'practiceWeak',
      title: t('home.practiceWeak'),
      tag: weakFlagCount === 1 ? t('home.flagsToReview', { count: weakFlagCount }) : t('home.flagsToReviewPlural', { count: weakFlagCount }),
      icon: (c, s) => <CrosshairIcon size={s} color={c} />,
      accent: colors.modeRed,
      onPress: () => {
        hapticTap();
        navigation.navigate('Game', {
          config: { mode: 'practice', category: 'all', questionCount: weakFlagCount, displayMode: 'flag' },
        });
      },
      a11yLabel: t('a11y.playMode', { mode: t('home.practiceWeak') }),
      a11yHint: t('a11y.opensPractice'),
    } as ModeItem] : []),
    {
      key: 'join',
      title: t('challenge.joinTitle'),
      tag: t('challenge.codeHint'),
      icon: (c, s) => <LinkIcon size={s} color={c} />,
      accent: colors.modeGold,
      onPress: () => {
        hapticTap();
        navigation.navigate('JoinChallenge');
      },
      a11yLabel: t('challenge.joinTitle'),
      a11yHint: t('challenge.codeHint'),
    },
  ];

  const dailyItem = modes.find((m) => m.key === 'daily');
  const joinItem = modes.find((m) => m.key === 'join');
  const browseItem: ModeItem = {
    key: 'browse',
    title: t('home.practiceDesc'),
    tag: `${totalFlags} ${t('home.countries')}`,
    icon: (c, sz) => <FlagIcon size={sz} color={c} />,
    accent: colors.modeGold,
    onPress: () => { hapticTap(); navigation.navigate('Browse'); },
    a11yLabel: t('home.practiceDesc'),
    a11yHint: t('a11y.opensMode'),
  };
  const learnItems = [
    ...modes.filter((m) => m.key === 'practiceWeak'),
    browseItem,
    ...modes.filter((m) => m.key === 'geofacts'),
  ];
  const playSummary = t('home.playSummary', {
    count: questionCount,
    difficulty: t(`common.${mode}`),
  });

  const ModeRow = ({ m }: { m: ModeItem }) => (
    <PressableScale
      style={[styles.modeCard, m.disabled && styles.modeCardDisabled]}
      disabled={m.disabled}
      onPress={m.onPress}
      accessibilityRole="button"
      accessibilityLabel={m.a11yLabel}
      accessibilityHint={m.a11yHint}
      accessibilityState={{ disabled: !!m.disabled }}
    >
      <IconTile muted={m.done}>{m.icon}</IconTile>
      <View style={styles.modeTextWrap}>
        <Text style={[styles.modeTitle, m.titleColor ? { color: m.titleColor } : null]} numberOfLines={1}>
          {m.title}
        </Text>
        <Text style={styles.modeTag} numberOfLines={1}>{m.tag}</Text>
      </View>
      {m.done
        ? <CheckIcon size={16} color={colors.success} />
        : <ChevronRightIcon size={16} color={colors.textTertiary} />}
    </PressableScale>
  );

  return (
    <SafeAreaView style={styles.container} {...tabSwipe}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <ScreenContainer>
        {/* ── HEADER ── */}
        <View style={styles.header}>
          <Wordmark />
          <StreakPill
            days={dayStreak}
            onPress={() => navigation.navigate('Stats')}
            accessibilityHint={t('a11y.opensStats')}
          />
        </View>

        {/* ── PLAY: one tap starts a game with the usual settings ── */}
        <View style={styles.playWrap}>
          <PressableScale
            style={styles.playBlock}
            onPress={play}
            scaleTo={0.98}
            accessibilityRole="button"
            accessibilityLabel={`${t('home.play')}, ${playSummary}`}
          >
            <Text style={styles.playEyebrow}>{t('home.quickPlay')}</Text>
            <View style={styles.playRow}>
              <Text style={styles.playWord}>{t('home.play')}</Text>
              <PlayIcon size={20} color={colors.accentInk} />
            </View>
            <View style={styles.playRow}>
              <Text style={styles.playSummary} numberOfLines={1}>{playSummary}</Text>
              <PressableScale
                onPress={() => navigation.navigate('GameSetup')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t('home.change')}
                accessibilityHint={t('common.seeAllModes')}
              >
                <Text style={styles.playChange}>{t('home.change')}</Text>
              </PressableScale>
            </View>
          </PressableScale>
        </View>

        {/* ── DAILY ── */}
        <View style={styles.sectionWrap}>
          {dailyItem && <ModeRow m={dailyItem} />}
        </View>

        {/* ── LEARN ── */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLbl}>{t('home.learn')}</Text>
          <View style={styles.modeList}>
            {learnItems.map((m) => <ModeRow key={m.key} m={m} />)}
          </View>
        </View>

        {/* ── PLAY A FRIEND'S CHALLENGE ── */}
        <View style={styles.sectionWrap}>
          {joinItem && <ModeRow m={joinItem} />}
        </View>

        {/* ── FACT OF THE DAY ── */}
        <View style={styles.sectionWrap}>
          <FactOfDay />
        </View>

        {/* ── ONBOARDING PROGRESS (at bottom until complete) ── */}
        {!onboardingComplete && (
          <View style={styles.onboardingWrap}>
            <View style={styles.onboardingTop}>
              <View style={styles.onboardingTopLeft}>
                <Text style={styles.onboardingTitle}>{t('onboarding.baselineProgress')}</Text>
                <Text style={styles.onboardingCount}>
                  {t('onboarding.regionsComplete', { count: onboardingCount, total: BASELINE_REGIONS.length })}
                </Text>
              </View>
              <PressableScale
                style={styles.onboardingCta}
                onPress={() => {
                  hapticTap();
                  const count = getCategoryCount(nextRegion as CategoryId);
                  navigation.navigate('Game', {
                    config: { mode: 'baseline', category: nextRegion as CategoryId, questionCount: count, displayMode: 'flag' },
                  });
                }}
                accessibilityRole="button"
                accessibilityLabel={t('a11y.startBaseline', { region: t(`categories.${nextRegion}`) })}
                accessibilityHint={t('a11y.beginsBaseline')}
              >
                <Text style={styles.onboardingCtaText}>{t(`categories.${nextRegion}`)}</Text>
                <ChevronRightIcon size={14} color={colors.playText} />
              </PressableScale>
            </View>
            <View style={styles.onboardingBarRow}>
              <View style={styles.onboardingBar}>
                <Animated.View
                  style={[
                    styles.onboardingBarFill,
                    { width: `${(onboardingCount / BASELINE_REGIONS.length) * 100}%` },
                  ]}
                />
              </View>
              <Text style={styles.onboardingMotivation}>{t('onboarding.baselineMotivation')}</Text>
            </View>
            {/* Region chips */}
            <View style={styles.onboardingChips}>
              {BASELINE_REGIONS.map((r) => {
                const result = baseline?.regions[r];
                const isDone = !!result;
                return (
                  <PressableScale
                    key={r}
                    style={[
                      styles.onboardingChip,
                      isDone ? styles.onboardingChipDone : styles.onboardingChipPending,
                    ]}
                    disabled={isDone}
                    onPress={() => {
                      hapticTap();
                      const count = getCategoryCount(r as CategoryId);
                      navigation.navigate('Game', {
                        config: { mode: 'baseline', category: r as CategoryId, questionCount: count, displayMode: 'flag' },
                      });
                    }}
                    accessibilityRole="button"
                    accessibilityLabel={isDone ? t('a11y.regionCompleted', { region: t(`categories.${r}`), accuracy: result!.accuracy }) : t('a11y.startBaseline', { region: t(`categories.${r}`) })}
                    accessibilityState={{ disabled: isDone }}
                  >
                    {isDone && <CheckIcon size={10} color={colors.success} />}
                    <Text style={[
                      styles.onboardingChipText,
                      isDone ? styles.onboardingChipTextDone : styles.onboardingChipTextPending,
                    ]}>
                      {t(`categories.${r}`)}
                    </Text>
                    {isDone && <Text style={styles.onboardingChipPct}>{result!.accuracy}%</Text>}
                  </PressableScale>
                );
              })}
            </View>
          </View>
        )}

        <View style={{ height: spacing.md }} />
        </ScreenContainer>
      </ScrollView>

      {/* ── BOTTOM NAV ── */}
      <BottomNav activeTab="Home" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────
const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.md,
  },

  // ── Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  // ── Onboarding progress
  onboardingWrap: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  onboardingTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  onboardingTopLeft: {
    flex: 1,
  },
  onboardingTitle: {
    ...typography.bodyBold,
    color: colors.ink,
    marginBottom: spacing.xxs,
  },
  onboardingCount: {
    ...typography.micro,
    color: colors.textTertiary,
  },
  onboardingCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.goldBright,
    borderRadius: borderRadius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm + spacing.xs,
  },
  onboardingCtaText: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.playText,
  },
  onboardingBarRow: {
    gap: spacing.xs,
  },
  onboardingBar: {
    height: 6,
    backgroundColor: colors.rule,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  onboardingBarFill: {
    height: 6,
    backgroundColor: colors.text,
    borderRadius: borderRadius.full,
  },
  onboardingMotivation: {
    ...typography.micro,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  onboardingChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  onboardingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.rule,
    borderRadius: borderRadius.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  onboardingChipDone: {
    backgroundColor: colors.successBg,
    borderColor: colors.success,
  },
  onboardingChipPending: {
    backgroundColor: colors.goldAlpha15,
    borderColor: colors.goldBright,
  },
  onboardingChipText: {
    ...typography.microMedium,
    color: colors.textTertiary,
  },
  onboardingChipTextDone: {
    color: colors.successText,
  },
  onboardingChipTextPending: {
    color: colors.goldText,
  },
  onboardingChipPct: {
    ...typography.tag,
    color: colors.successText,
  },

  // ── Play
  playWrap: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  // The screen's one accent block: one tap starts a game
  playBlock: {
    backgroundColor: colors.accentBlock,
    borderWidth: 1,
    borderColor: colors.accentBlockBorder,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.xxs,
  },
  playEyebrow: {
    ...typography.captionBold,
    color: colors.accentInk,
  },
  playRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  playWord: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.title,
    lineHeight: fontSize.title * 1.05,
    color: colors.accentInk,
  },
  playSummary: {
    ...typography.caption,
    color: colors.accentInk,
    flexShrink: 1,
  },
  playChange: {
    ...typography.captionBold,
    color: colors.accentInk,
    textDecorationLine: 'underline',
  },

  // ── Game modes
  sectionWrap: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  sectionLbl: {
    ...typography.heading,
    color: colors.ink,
  },
  modeList: {
    gap: spacing.sm,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  modeCardDisabled: {
    opacity: 0.6,
  },
  modeTextWrap: {
    flex: 1,
  },
  modeTitle: {
    ...typography.bodyBold,
    color: colors.ink,
  },
  modeTag: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },

});
