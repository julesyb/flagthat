import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, StatusBar, Animated, ScrollView, AppState } from 'react-native';
import PressableScale from '../components/PressableScale';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { spacing, borderRadius, typography, buildButtons } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors } from '../utils/theme';
import { getTotalFlagCount, getCategoryCount } from '../data';
import { initAudio, hapticTap, setSoundsEnabled, setHapticsEnabled } from '../utils/feedback';
import { getStats, getSettings, getMissedFlagIds, getBaselineData, isDailyCompleteToday, BaselineData, getFlagStats, getBadgeData, getDayStreakInfo, getPersistedLevel, persistLevel, getSkillLevel, getDefaultDifficulty } from '../utils/storage';
import { getDailyConfig, getDailyVariant, generateQuestions, getTodayDateString } from '../utils/gameEngine';
import { computeAtlas, weakestRegion, Atlas } from '../utils/atlas';
import { translateName } from '../data/countryNames';
import FlagImage from '../components/FlagImage';
import { RootStackParamList } from '../types/navigation';
import { GameMode, CategoryId, GameQuestion, BASELINE_REGIONS } from '../types';
import { ChevronRightIcon, CheckIcon, LinkIcon, CalendarIcon, GlobeIcon, CrosshairIcon, FlagIcon } from '../components/Icons';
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
import { ROUND_QUESTION_COUNT } from '../utils/config';

// Quick play length. All modes and lengths live in the Modes tab.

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

/** The Home flag: from the player's weakest region, with as many answers as their level gets. */
function newOpening(atlas: Atlas, difficulty: GameMode): { question: GameQuestion; shownAt: number; category: CategoryId } | null {
  const category: CategoryId = weakestRegion(atlas) ?? 'all';
  const optionsMode: GameMode = difficulty === 'easy' ? 'easy' : 'medium';
  const question = generateQuestions({ mode: optionsMode, category, questionCount: 1, displayMode: 'flag' })[0];
  return question ? { question, shownAt: Date.now(), category } : null;
}

/**
 * One row in Home's lists (Daily, Learn, Challenge). Declared outside Home so
 * the rows stay mounted when Home redraws.
 */
function ModeRow({ m }: { m: ModeItem }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <PressableScale
      style={styles.modeCard}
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
      {/* Done is not right or wrong, so the tick stays neutral */}
      {m.done
        ? <CheckIcon size={16} color={colors.textSecondary} />
        : <ChevronRightIcon size={16} color={colors.textTertiary} />}
    </PressableScale>
  );
}

export default function HomeScreen({ navigation }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Home');
  const totalFlags = getTotalFlagCount();
  const [mode, setMode] = useState<GameMode>('medium');
  const questionCount = ROUND_QUESTION_COUNT;
  const [atlas, setAtlas] = useState<Atlas | null>(null);
  // The flag Home opens on: from the weakest region, regenerated on every visit
  const [opening, setOpening] = useState<{ question: GameQuestion; shownAt: number; category: CategoryId } | null>(null);
  const [weakFlagCount, setWeakFlagCount] = useState(0);
  const [dailyDone, setDailyDone] = useState(false);
  // Today's date drives the Daily; it moves on at midnight and when the app comes back
  const [today, setToday] = useState(getTodayDateString);
  const dailyVariant = useMemo(() => getDailyVariant(today), [today]);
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
  const autocomplete = true;
  const atlasRef = useRef<Atlas | null>(null);
  const [baseline, setBaseline] = useState<BaselineData | null>(null);
  const [dayStreak, setDayStreak] = useState(0);

  useEffect(() => {
    initAudio();
    getSettings().then((s) => {
      setSoundsEnabled(s.soundEnabled);
      setHapticsEnabled(s.hapticsEnabled);
    }).catch(() => {});
  }, []);

  // Coming back to the app: the date may have moved on, and the Home flag's clock restarts
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      setToday(getTodayDateString());
      isDailyCompleteToday().then(setDailyDone).catch(() => {});
      setOpening((current) => current && { ...current, shownAt: Date.now() });
    });
    return () => sub.remove();
  }, []);

  // Track known skill level so we only update difficulty on actual promotions
  const lastSkillRef = useRef<string | null>(null);

  useFocusEffect(
    useCallback(() => {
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
      setToday(getTodayDateString());
      Promise.all([getStats(), getFlagStats(), getBadgeData(), getDayStreakInfo(), getPersistedLevel(), getSkillLevel()]).then(
        ([s, fs, bd, dsi, pl, skill]) => {
          const a = computeAtlas(fs);
          setAtlas(a);
          atlasRef.current = a;
          const difficulty = skill ? getDefaultDifficulty(skill) : 'medium';
          // Keep the flag already showing; only pick one if there is none yet
          setOpening((current) => current
            ? { ...current, shownAt: Date.now() }
            : newOpening(a, difficulty));
          setDayStreak(dsi.current);
          const lp = computeLevelProgress({ stats: s, flagStats: fs, badgeData: bd, dayStreakInfo: dsi }, pl);
          persistLevel(lp.currentLevel);
        },
      ).catch(() => {});
    }, []),
  );

  const roundCategory: CategoryId = opening?.category ?? 'all';
  const roundConfig = {
    mode, category: roundCategory, questionCount, displayMode: 'flag' as const,
    ...(mode === 'hard' && { autocomplete }),
  };

  // A fresh Home flag, picked while the round is on screen so it never swaps in view
  const replaceOpening = () => {
    const a = atlasRef.current;
    if (a) setOpening(newOpening(a, mode));
  };

  const play = () => {
    hapticTap();
    navigation.navigate('Game', { config: roundConfig });
    replaceOpening();
  };

  // Answering the Home flag starts the round with that answer as question 1
  const pickOpening = (answer: string) => {
    if (!opening) return;
    navigation.navigate('Game', {
      config: roundConfig,
      opening: { question: opening.question, answer, shownAt: opening.shownAt },
    });
    replaceOpening();
  };

  // Web: Enter starts a round, same as Play
  useKeyShortcuts((key) => {
    if (key === 'Enter') { play(); return true; }
    // 1-4 answer the Home flag, the same keys as in a round
    const n = Number(key);
    if (opening && n >= 1 && n <= opening.question.options.length) {
      pickOpening(opening.question.options[n - 1]);
      return true;
    }
    return false;
  });

  // The region test card shows until it's done, unless the player chose to skip it
  const onboardingComplete = baseline ? baseline.completedAt !== null || !!baseline.skipped : true;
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
        const config = getDailyConfig(today);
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
      title: t('challenge.challengeFriend'),
      tag: t('challenge.startTag'),
      icon: (c, s) => <LinkIcon size={s} color={c} />,
      accent: colors.modeGold,
      onPress: () => {
        hapticTap();
        navigation.navigate('JoinChallenge');
      },
      a11yLabel: t('challenge.challengeFriend'),
      a11yHint: t('challenge.startTag'),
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
  const roundSummary = roundCategory === 'all'
    ? t('home.playSummary', { count: questionCount, difficulty: t(`common.${mode}`) })
    : t('home.roundSummary', { count: questionCount, difficulty: t(`common.${mode}`), region: t(`categories.${roundCategory}`) });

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

        {/* ── THE FLAG IS THE DOOR: answer it and the round carries on ── */}
        {opening && (
          <View style={styles.sectionWrap}>
            <Text style={styles.openingLbl}>{t('home.nameToStart')}</Text>
            <View style={styles.openingFrame}>
              <FlagImage countryCode={opening.question.flag.id} size="hero" style={styles.openingFlag} hideLabel />
            </View>
            <View style={styles.optsGrid}>
              {opening.question.options.map((opt) => (
                <PressableScale
                  key={opt}
                  haptic={false}
                  style={styles.optBtn}
                  onPress={() => pickOpening(opt)}
                  accessibilityRole="button"
                  accessibilityLabel={translateName(opt)}
                >
                  <Text style={styles.optText} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>
                    {translateName(opt)}
                  </Text>
                </PressableScale>
              ))}
            </View>
            <View style={styles.roundRow}>
              <Text style={styles.roundSummary} numberOfLines={1}>{roundSummary}</Text>
              <PressableScale
                onPress={() => navigation.navigate('GameSetup')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t('home.change')}
                accessibilityHint={t('common.seeAllModes')}
              >
                <Text style={styles.roundChange}>{t('home.change')}</Text>
              </PressableScale>
            </View>
          </View>
        )}

        {/* ── YOUR ATLAS: how much of the world you know ── */}
        {atlas && (
          <View style={styles.sectionWrap}>
            <PressableScale
              style={styles.atlasCard}
              onPress={() => navigation.navigate('Stats')}
              accessibilityRole="button"
              accessibilityLabel={`${t('home.atlas')}: ${atlas.overall}%`}
              accessibilityHint={t('a11y.opensStats')}
            >
              <View style={styles.atlasTop}>
                <Text style={styles.atlasLbl}>{t('home.atlas')}</Text>
                <Text style={styles.atlasPct}>{atlas.overall}%</Text>
              </View>
              {/* One bar for the whole world, 0 to 100% */}
              <View style={styles.atlasMainTrack}>
                <View style={[styles.atlasFill, { width: `${atlas.overall}%` }]} />
              </View>
              <Text style={styles.atlasCaption}>
                {!atlas.started
                  ? t('home.atlasEmpty')
                  : atlas.fading > 0
                    ? t('home.atlasFading', { count: atlas.fading })
                    : t('home.atlasHow')}
              </Text>
              <View style={styles.atlasRegions}>
                {atlas.regions.map((r) => (
                  <View key={r.id} style={styles.atlasRegion}>
                    <View style={styles.atlasTrack}>
                      <View style={[styles.atlasFill, { width: `${r.pct}%` }]} />
                    </View>
                    <Text style={styles.atlasRegionName} numberOfLines={1}>{t(`categories.${r.id}`)}</Text>
                    <Text style={styles.atlasRegionPct}>{r.pct}%</Text>
                  </View>
                ))}
              </View>
            </PressableScale>
          </View>
        )}

        {/* ── DAILY ── */}
        <View style={styles.sectionWrap}>
          <View style={styles.modeList}>
            {dailyItem && <ModeRow m={dailyItem} />}
            {joinItem && <ModeRow m={joinItem} />}
          </View>
        </View>

        {/* ── LEARN ── */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionLbl}>{t('home.learn')}</Text>
          <View style={styles.modeList}>
            {learnItems.map((m) => <ModeRow key={m.key} m={m} />)}
          </View>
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
                <ChevronRightIcon size={14} color={colors.onButton} />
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
const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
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
    borderWidth: 1,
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
    ...btn.primary,
    alignSelf: 'flex-start',
  },
  onboardingCtaText: {
    ...btn.primaryText,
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

  // ── Opening flag
  openingLbl: {
    ...typography.heading,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  openingFrame: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: borderRadius.lg,
    padding: spacing.sm + spacing.xs,
    alignItems: 'center',
  },
  openingFlag: {
    width: '100%',
  },
  optsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  optBtn: {
    flexBasis: '47%',
    flexGrow: 1,
    minHeight: 48,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.md,
  },
  optText: {
    ...typography.bodyBold,
    color: colors.text,
  },
  roundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginTop: spacing.sm + spacing.xs,
  },
  roundSummary: {
    ...typography.caption,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  roundChange: {
    ...typography.captionBold,
    color: colors.text,
    textDecorationLine: 'underline',
  },
  // ── Atlas
  atlasCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  atlasLbl: {
    ...typography.bodyBold,
    color: colors.text,
  },
  atlasTop: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  atlasPct: {
    ...typography.heading,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  atlasMainTrack: {
    height: 10,
    borderRadius: borderRadius.full,
    backgroundColor: colors.track,
    overflow: 'hidden',
  },
  atlasCaption: {
    ...typography.caption,
    color: colors.textSecondary,
    flexShrink: 1,
  },
  atlasRegions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  atlasRegion: {
    // Columns size to their names, so long ones (Amériques) are never cut
    flexGrow: 1,
    flexShrink: 0,
    alignItems: 'center',
    gap: spacing.xxs,
  },
  atlasTrack: {
    alignSelf: 'stretch',
    height: 6,
    borderRadius: borderRadius.full,
    backgroundColor: colors.track,
    overflow: 'hidden',
  },
  atlasFill: {
    height: '100%',
    backgroundColor: colors.accentMark,
  },
  atlasRegionName: {
    ...typography.micro,
    color: colors.textSecondary,
  },
  atlasRegionPct: {
    ...typography.captionBold,
    color: colors.text,
    fontVariant: ['tabular-nums'],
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

}); };
