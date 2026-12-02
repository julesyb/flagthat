import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, StatusBar, ScrollView, AppState } from 'react-native';
import PressableScale from '../components/PressableScale';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { spacing, borderRadius, typography, buildButtons } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors } from '../utils/theme';
import { initAudio, hapticTap, setSoundsEnabled, setHapticsEnabled } from '../utils/feedback';
import { getStats, getSettings, isDailyCompleteToday, getFlagStats, getBadgeData, getDayStreakInfo, getPersistedLevel, persistLevel, getSkillLevel, getDefaultDifficulty } from '../utils/storage';
import { getDailyConfig, getDailyVariant, generateQuestions, getTodayDateString } from '../utils/gameEngine';
import { computeAtlas, weakestRegion, Atlas } from '../utils/atlas';
import { translateName } from '../data/countryNames';
import FlagImage from '../components/FlagImage';
import { RootStackParamList } from '../types/navigation';
import { GameMode, CategoryId, GameQuestion } from '../types';
import { LinkIcon, CalendarIcon, CheckIcon, MapIcon, ChevronRightIcon } from '../components/Icons';
import Wordmark from '../components/Wordmark';
import { ModeItem } from '../components/ModeRow';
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

/** The Home flag: from the player's weakest region, with as many answers as their level gets. */
function newOpening(atlas: Atlas, difficulty: GameMode): { question: GameQuestion; shownAt: number; category: CategoryId } | null {
  const category: CategoryId = weakestRegion(atlas) ?? 'all';
  const optionsMode: GameMode = difficulty === 'easy' ? 'easy' : 'medium';
  const question = generateQuestions({ mode: optionsMode, category, questionCount: 1, displayMode: 'flag' })[0];
  return question ? { question, shownAt: Date.now(), category } : null;
}

export default function HomeScreen({ navigation }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Home');
  const [mode, setMode] = useState<GameMode>('medium');
  const questionCount = ROUND_QUESTION_COUNT;
  const [atlas, setAtlas] = useState<Atlas | null>(null);
  // The flag Home opens on: from the weakest region, regenerated on every visit
  const [opening, setOpening] = useState<{ question: GameQuestion; shownAt: number; category: CategoryId } | null>(null);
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
      isDailyCompleteToday().then(setDailyDone).catch(() => {});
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

  // ── Game modes (data-driven, uniform cards) ──
  const modes: ModeItem[] = [
    {
      key: 'daily',
      title: t('home.daily'),
      tag: dailyDone ? t('home.comeBackTomorrow') : dailyTagText,
      icon: (c, s) => <CalendarIcon size={s} color={c} />,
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
      key: 'join',
      title: t('challenge.challengeFriend'),
      tag: t('challenge.startTag'),
      icon: (c, s) => <LinkIcon size={s} color={c} />,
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

        {/* ── DAILY ── */}
        <View style={styles.sectionWrap}>
          {/* Two full amber buttons side by side: icon and name, nothing more */}
          <View style={styles.actionRow}>
            {[dailyItem, joinItem].filter((m): m is ModeItem => !!m).map((m) => {
              const ink = m.done ? colors.textSecondary : colors.onButton;
              return (
                <PressableScale
                  key={m.key}
                  style={[styles.actionBtn, m.done && styles.actionBtnDone]}
                  disabled={m.disabled}
                  onPress={m.onPress}
                  accessibilityRole="button"
                  accessibilityLabel={m.a11yLabel}
                  accessibilityHint={m.a11yHint}
                  accessibilityState={{ disabled: !!m.disabled }}
                >
                  {m.done ? <CheckIcon size={22} color={ink} /> : m.icon(ink, 22)}
                  <Text style={[styles.actionText, { color: ink }]} numberOfLines={2}>{m.title}</Text>
                </PressableScale>
              );
            })}
          </View>
        </View>

        {/* ── FACT OF THE DAY ── */}
        <View style={styles.sectionWrap}>
          <FactOfDay onMore={() => navigation.navigate('GeoFacts', { tab: 'quiz' })} />
        </View>

        {/* ── YOUR ATLAS: how much of the world you know ── */}
        {atlas && (
          <View style={styles.sectionWrap}>
            <PressableScale
              style={styles.atlasCard}
              onPress={() => navigation.navigate('Atlas')}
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
              {!atlas.started && <Text style={styles.atlasCaption}>{t('home.atlasEmpty')}</Text>}
              {/* One row per region: name, bar, percent */}
              <View style={styles.atlasRegions}>
                {atlas.regions.map((r) => (
                  <View key={r.id} style={styles.atlasRegion}>
                    <Text style={styles.atlasRegionName} numberOfLines={1}>{t(`categories.${r.id}`)}</Text>
                    <View style={styles.atlasTrack}>
                      <View style={[styles.atlasFill, { width: `${r.pct}%` }]} />
                    </View>
                    <Text style={styles.atlasRegionPct}>{r.pct}%</Text>
                  </View>
                ))}
              </View>
              {/* Says the card opens the map */}
              <View style={styles.atlasLink}>
                <MapIcon size={18} color={colors.accentText} />
                <Text style={styles.atlasLinkText}>{t('stats.seeMap')}</Text>
                <ChevronRightIcon size={16} color={colors.accentText} />
              </View>
            </PressableScale>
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
    height: 16,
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
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  atlasRegion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  atlasRegionName: {
    ...typography.caption,
    color: colors.textSecondary,
    width: 96,
  },
  atlasTrack: {
    flex: 1,
    height: 6,
    borderRadius: borderRadius.full,
    backgroundColor: colors.track,
    overflow: 'hidden',
  },
  atlasFill: {
    height: '100%',
    backgroundColor: colors.accentMark,
  },
  atlasRegionPct: {
    ...typography.captionBold,
    color: colors.text,
    fontVariant: ['tabular-nums'],
    width: 40,
    textAlign: 'right',
  },
  atlasLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  atlasLinkText: {
    ...typography.bodyBold,
    color: colors.accentText,
    flex: 1,
  },

  // ── Game modes
  sectionWrap: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionBtn: {
    ...btn.primary,
    flex: 1,
    flexDirection: 'column',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.lg,
  },
  actionBtnDone: {
    ...btn.disabled,
  },
  actionText: {
    ...btn.primaryText,
    textAlign: 'center',
  },

}); };
