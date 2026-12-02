import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import PressableScale from '../components/PressableScale';
import IconTile from '../components/IconTile';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { spacing, typography, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import {
  GameMode,
  DisplayMode,
  CategoryId,
  CategoryType,
  CATEGORIES,
  GameConfig,
} from '../types';
import { getCategoryCount } from '../data';
import { getNeighborPool, MIN_NEIGHBOR_POOL } from '../utils/neighborPool';
import { RootStackParamList } from '../types/navigation';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { t } from '../utils/i18n';
import { hapticSelect } from '../utils/feedback';
import SegBtn from '../components/SegBtn';
import ConfigRow, { ConfigCard } from '../components/ConfigRow';
import {
  FlagIcon,
  GlobeIcon,
  PuzzleIcon,
  ClockIcon,
  UsersIcon,
  UserIcon,
  LinkIcon,
  CrosshairIcon,
  ChevronRightIcon,
  InfinityIcon,
  MapIcon,
} from '../components/Icons';
import {
  SETUP_QUESTION_COUNTS,
  FLAGPUZZLE_TIMES,
  TIMEATTACK_TIMES,
  DEFAULT_GUESS_LIMIT,
  GUESS_LIMIT_OPTIONS,
  UNLIMITED_QUESTIONS,
} from '../utils/config';

type Props = NativeStackScreenProps<RootStackParamList, 'GameSetup'>;

type SetupMode = 'quiz' | 'facts' | 'flagpuzzle' | 'timeattack' | 'neighbors' | 'capitalconnection' | 'impostor';
type QuizDifficulty = 'easy' | 'medium' | 'hard';

const SETUP_MODES: { key: SetupMode; labelKey: string; descKey: string; icon: (color: string, size: number, active: boolean) => React.ReactNode }[] = [
  { key: 'quiz', labelKey: 'setup.quiz', descKey: 'setup.quizDesc', icon: (c, s, a) => <FlagIcon size={s} color={c} filled={a} /> },
  { key: 'facts', labelKey: 'setup.geoFacts', descKey: 'setup.geoFactsDesc', icon: (c, s) => <GlobeIcon size={s} color={c} /> },
  { key: 'flagpuzzle', labelKey: 'setup.flagPuzzle', descKey: 'setup.flagPuzzleDesc', icon: (c, s) => <PuzzleIcon size={s} color={c} /> },
  { key: 'timeattack', labelKey: 'setup.timedQuiz', descKey: 'setup.timedQuizDesc', icon: (c, s) => <ClockIcon size={s} color={c} /> },
  { key: 'neighbors', labelKey: 'setup.neighbors', descKey: 'setup.neighborsDesc', icon: (c, s) => <MapIcon size={s} color={c} /> },
  { key: 'impostor', labelKey: 'setup.flagImpostor', descKey: 'setup.flagImpostorDesc', icon: (c, s) => <CrosshairIcon size={s} color={c} /> },
  { key: 'capitalconnection', labelKey: 'setup.capitalQuiz', descKey: 'setup.capitalQuizDesc', icon: (c, s, a) => <LinkIcon size={s} color={c} strokeWidth={a ? 2 : 1.5} /> },
];

/** Games a friend can play from a challenge link. */
const FRIEND_MODES = new Set<SetupMode>(['quiz', 'flagpuzzle', 'timeattack', 'neighbors', 'capitalconnection']);
/** Games that can be played live, everyone at once. */
const LIVE_MODES = new Set<SetupMode>(['quiz']);

const DIFFICULTIES: { key: QuizDifficulty; labelKey: string }[] = [
  { key: 'easy', labelKey: 'common.easy' },
  { key: 'medium', labelKey: 'common.medium' },
  { key: 'hard', labelKey: 'common.hard' },
];



export default function GameSetupScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  // Swipe or arrow keys move to the neighbouring tab
  const tabSwipe = useTabGestures('Modes');
  const initialMode = route.params?.initialMode;

  const [displayMode, setDisplayMode] = useState<DisplayMode>('flag');
  // Playing with friends is playing on your own, then sending the same round to them
  const [withFriends, setWithFriends] = useState(!!route.params?.withFriends);
  // With friends: everyone at once (live), or the same round sent to play later
  const [live, setLive] = useState(true);
  useEffect(() => {
    if (route.params?.withFriends !== undefined) setWithFriends(route.params.withFriends);
  }, [route.params?.withFriends]);
  const [setupMode, setSetupMode] = useState<SetupMode>(() => {
    switch (initialMode) {
      case 'easy': case 'medium': case 'hard': return 'quiz';
      case 'flagpuzzle': return 'flagpuzzle';
      case 'timeattack': return 'timeattack';
      case 'neighbors': return 'neighbors';
      case 'capitalconnection': return 'capitalconnection';
      case 'impostor': return 'impostor';
      default: return 'quiz';
    }
  });
  // Start from the difficulty asked for (challenge back keeps the round's), else medium
  const [difficulty, setDifficulty] = useState<QuizDifficulty>(() => {
    const asked = route.params?.initialDifficulty;
    if (asked) return asked;
    return initialMode === 'easy' || initialMode === 'hard' ? initialMode : 'medium';
  });
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  // Default is always 10 cards.
  const [questionCount, setQuestionCount] = useState(10);
  const [questionCountAll, setQuestionCountAll] = useState(false);
  const [timeLimit, setTimeLimit] = useState(60);
  const [filterType, setFilterType] = useState<CategoryType | null>(null);
  const [guessLimit, setGuessLimit] = useState(DEFAULT_GUESS_LIMIT);
  // Type-ahead hints are on unless the player turns them off
  const [autocomplete, setAutocomplete] = useState(true);

  const isFacts = setupMode === 'facts';
  const isFlagPuzzle = setupMode === 'flagpuzzle';
  const isTimeAttack = setupMode === 'timeattack';
  const hasTimeLimit = isFlagPuzzle || isTimeAttack;
  const isQuiz = setupMode === 'quiz';

  // Resolve the actual GameMode from setup selections
  const resolvedMode: GameMode = isQuiz ? difficulty : (setupMode as GameMode);

  const showGuessLimit = setupMode !== 'timeattack' && setupMode !== 'flagpuzzle' && !isFacts;
  const isCapitalConnection = setupMode === 'capitalconnection';
  // Impostor draws from every flag, so it has no region or theme filter
  const isImpostor = setupMode === 'impostor';
  const showDifficulty = isQuiz || isTimeAttack || isCapitalConnection;
  const showMapToggle = isQuiz;

  // Set sensible defaults when mode changes
  useEffect(() => {
    if (setupMode === 'flagpuzzle') {
      setTimeLimit(15);
      setDisplayMode('flag');
    } else if (setupMode === 'timeattack') {
      setTimeLimit(60);
      setDisplayMode('flag');
    } else if (setupMode === 'neighbors' || setupMode === 'capitalconnection') {
      setDisplayMode('flag');
    }
  }, [setupMode]);

  const handleFilterTypeSelect = (type: CategoryType) => {
    if (filterType === type) {
      setFilterType(null);
      setSelectedCategory('all');
    } else {
      setFilterType(type);
      setSelectedCategory('all');
      if (type === 'theme') {
        setQuestionCountAll(true);
      }
    }
  };

  const handleCategorySelect = (catId: CategoryId) => {
    setSelectedCategory(selectedCategory === catId ? 'all' : catId);
  };

  const startGame = () => {
    if (isLive) {
      navigation.navigate('Live', { host: true, config: { mode: difficulty, category: 'all' } });
      return;
    }
    if (isFacts) {
      navigation.navigate('GeoFacts');
      return;
    }
    const effectiveQuestionCount = questionCountAll
      ? getCategoryCount(selectedCategory)
      : questionCount;

    const config: GameConfig = {
      mode: resolvedMode,
      category: selectedCategory,
      questionCount: isTimeAttack ? UNLIMITED_QUESTIONS : effectiveQuestionCount,
      ...(showMapToggle && { displayMode }),
      ...(hasTimeLimit && { timeLimit }),
      ...(difficulty === 'hard' && isQuiz && { autocomplete }),
      ...(showGuessLimit && guessLimit > 0 && { guessLimit }),
      ...((isTimeAttack || isCapitalConnection) && { difficulty }),
      // Results then leads with Send challenge
      ...(friends && { hostChallenge: true }),
    };

    if (isTimeAttack) {
      navigation.navigate('Game', { config });
    } else if (isFlagPuzzle) {
      navigation.navigate('FlagPuzzle', { config });
    } else if (setupMode === 'neighbors') {
      navigation.navigate('Neighbors', { config });
    } else if (setupMode === 'capitalconnection') {
      navigation.navigate('CapitalConnection', { config });
    } else if (isImpostor) {
      navigation.navigate('FlagImpostor', { config });
    } else {
      navigation.navigate('Game', { config });
    }
  };

  const filteredCategories = filterType
    ? CATEGORIES.filter((c) => c.type === filterType && (!isNeighbors || poolCount(c.id) >= MIN_NEIGHBOR_POOL))
    : [];

  const getTimeLimitOptions = () => {
    if (isFlagPuzzle) return FLAGPUZZLE_TIMES;
    return TIMEATTACK_TIMES; // Used for both Flash Flag and Timed Quiz
  };

  // Neighbours can only use countries with neighbours, so it counts and offers those
  const isNeighbors = setupMode === 'neighbors';
  const poolCount = (id: CategoryId) => (isNeighbors ? getNeighborPool(id).length : getCategoryCount(id));

  // Only offer counts the chosen region or theme can fill; "All" covers the rest
  const availableFlags = poolCount(selectedCategory);
  useEffect(() => {
    // A region kept from another mode may have too few countries with neighbours
    if (isNeighbors && selectedCategory !== 'all' && getNeighborPool(selectedCategory).length < MIN_NEIGHBOR_POOL) {
      setSelectedCategory('all');
    }
  }, [isNeighbors, selectedCategory]);
  const questionCountOptions = SETUP_QUESTION_COUNTS.filter((n) => n < availableFlags);
  useEffect(() => {
    if (!questionCountAll && questionCount >= availableFlags) setQuestionCountAll(true);
  }, [availableFlags, questionCount, questionCountAll]);

  // The same questions every time: game, who, how, rules. Where you came from only preselects.
  const canPlayFriends = FRIEND_MODES.has(setupMode);
  const canPlayLive = LIVE_MODES.has(setupMode);
  const friends = withFriends && canPlayFriends;
  const isLive = friends && live && canPlayLive;
  const showQuestionCount = !isTimeAttack && !isFlagPuzzle && !isFacts && filterType !== 'theme';

  const modeLabel = t(SETUP_MODES.find((m) => m.key === setupMode)?.labelKey ?? 'setup.quiz');
  const startButtonLabel = isLive
    ? t('live.create')
    : friends
    ? t('challenge.startChallenge')
    : isQuiz
      ? t('setup.startQuiz')
      : t('setup.startMode', { mode: modeLabel });

  return (
    <SafeAreaView style={styles.container} {...tabSwipe}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenContainer>
        {/* Screen title */}
        <Text style={styles.screenTitle}>{t('setup.chooseYourGame')}</Text>

        {/* 1. Game (the title asks it): always the full grid */}
        <View style={styles.modeGrid}>
          {SETUP_MODES.map((m) => {
            const isActive = setupMode === m.key;
            return (
              <PressableScale
                key={m.key}
                style={[styles.modeCard, isActive && styles.modeCardActive]}
                haptic={false}
                onPress={() => { hapticSelect(); setSetupMode(m.key); }}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={`${t(m.labelKey)}: ${t(m.descKey)}`}
              >
                <View style={styles.modeIconBadge}>
                  <IconTile>{(c, size) => m.icon(c, size, isActive)}</IconTile>
                </View>
                <Text style={styles.modeLabel}>
                  {t(m.labelKey)}
                </Text>
                <Text style={styles.modeDesc}>
                  {t(m.descKey)}
                </Text>
              </PressableScale>
            );
          })}
        </View>

        {/* 2. Play with: on your own, or friends (games a friend can play) */}
        {canPlayFriends && (
          <>
            <Text style={styles.stepLabel}>{t('setup.stepWho')}</Text>
            <View style={styles.whoRow}>
              <SegBtn
                label={t('setup.onYourOwn')}
                active={!friends}
                onPress={() => setWithFriends(false)}
                trailing={(c) => <UserIcon size={18} color={c} />}
              />
              <SegBtn
                label={t('setup.withFriends')}
                active={friends}
                onPress={() => setWithFriends(true)}
                trailing={(c) => <UsersIcon size={18} color={c} />}
              />
            </View>
          </>
        )}

        {/* 3. How: everyone at once, or the same round played in turn */}
        {friends && (
          <>
            <View style={styles.stepRow}>
              <Text style={[styles.stepLabel, styles.stepLabelInRow]}>{t('setup.stepHow')}</Text>
              <PressableScale
                onPress={() => navigation.navigate('JoinChallenge')}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t('challenge.haveCode')}
              >
                <Text style={styles.friendsLink}>{t('challenge.haveCode')}</Text>
              </PressableScale>
            </View>
            <View style={styles.whoRow}>
              {canPlayLive && (
                <SegBtn label={t('setup.live')} active={isLive} onPress={() => setLive(true)} />
              )}
              <SegBtn label={t('setup.takeTurns')} active={!isLive} onPress={() => setLive(false)} />
            </View>
          </>
        )}

        {/* 4. Rules */}
        {!isFacts && <Text style={styles.stepLabel}>{t('setup.stepRules')}</Text>}


        {/* Difficulty hero section */}
        {showDifficulty && (
          <View style={styles.diffSection}>
            <Text style={styles.diffLabel}>{t('home.difficulty')}</Text>
            <View style={styles.diffGrid}>
              {DIFFICULTIES.map((d) => (
                <SegBtn
                  key={d.key}
                  label={t(d.labelKey)}
                  active={difficulty === d.key}
                  onPress={() => setDifficulty(d.key)}
                />
              ))}
            </View>
          </View>
        )}

        {/* Options card */}
        {!isFacts && !isLive && (
        <>
        {!showDifficulty && <View style={styles.configCardSpacing} />}
        <ConfigCard>

          {/* Autocomplete (only for Hard quiz - first row, no divider above) */}
          {isQuiz && difficulty === 'hard' && (
            <ConfigRow label={t('home.hints')}>
              <SegBtn label={t('common.off')} active={!autocomplete} onPress={() => setAutocomplete(false)} accessibilityLabel={`${t('home.hints')}: ${t('common.off')}`} />
              <SegBtn label={t('common.on')} active={autocomplete} onPress={() => setAutocomplete(true)} accessibilityLabel={`${t('home.hints')}: ${t('common.on')}`} />
            </ConfigRow>
          )}

          {/* Display Mode (flag or map) */}
          {showMapToggle && (
            <ConfigRow label={t('setup.display')}>
              <SegBtn label={t('setup.displayFlag')} icon={(c, sz) => <FlagIcon size={sz} color={c} />} active={displayMode === 'flag'} onPress={() => setDisplayMode('flag')} accessibilityLabel={`${t('setup.display')}: ${t('setup.displayFlag')}`} />
              <SegBtn label={t('setup.displayMap')} icon={(c, sz) => <MapIcon size={sz} color={c} />} active={displayMode === 'map'} onPress={() => setDisplayMode('map')} accessibilityLabel={`${t('setup.display')}: ${t('setup.displayMap')}`} />
            </ConfigRow>
          )}

          {/* Guess Limit (only for standard quiz modes) */}
          {showGuessLimit && (
            <ConfigRow label={t('setup.lives')}>
              {GUESS_LIMIT_OPTIONS.map((v) => (
                <SegBtn
                  key={v}
                  label={v === 0 ? t('setup.unlimited') : String(v)}
                  icon={v === 0 ? (c, sz) => <InfinityIcon size={sz} color={c} /> : undefined}
                  active={guessLimit === v}
                  onPress={() => setGuessLimit(v)}
                  accessibilityLabel={v === 0 ? `${t('setup.lives')}: ${t('setup.unlimited')}` : `${t('setup.lives')}: ${v}`}
                />
              ))}
            </ConfigRow>
          )}

          {/* Time Limit (only for Flash Flag/FlagPuzzle/TimeAttack) */}
          {hasTimeLimit && (
            <ConfigRow label={t('setup.timeLimit')}>
              {getTimeLimitOptions().map((seconds) => (
                <SegBtn
                  key={seconds}
                  label={t('setup.timeSuffix', { t: seconds })}
                  active={timeLimit === seconds}
                  onPress={() => setTimeLimit(seconds)}
                  accessibilityLabel={t('a11y.timeLimitSeconds', { label: t('setup.timeLimit'), seconds })}
                />
              ))}
            </ConfigRow>
          )}

          {/* Question count: never more than the chosen region or theme has */}
          {(showQuestionCount || (hasTimeLimit && isFlagPuzzle)) && (
            <ConfigRow label={t('setup.questions')}>
              {questionCountOptions.map((count) => (
                <SegBtn
                  key={count}
                  label={String(count)}
                  active={!questionCountAll && questionCount === count}
                  onPress={() => { setQuestionCount(count); setQuestionCountAll(false); }}
                  accessibilityLabel={t('common.nQuestions', { n: count })}
                />
              ))}
              <SegBtn
                label={String(availableFlags)}
                active={questionCountAll}
                onPress={() => setQuestionCountAll(true)}
                accessibilityLabel={t('common.allQuestions')}
              />
            </ConfigRow>
          )}
        </ConfigCard>

        {/* Filter */}
        {!isImpostor && (<>
        <Text style={styles.sectionLabel}>{t('setup.filter')}</Text>

        <View style={styles.filterTypeRow}>
          {(['region', 'theme'] as CategoryType[]).map((type) => {
            const isActive = filterType === type;
            return (
              <SegBtn
                key={type}
                label={type === 'region' ? t('setup.byRegion') : t('setup.byTheme')}
                active={isActive}
                onPress={() => handleFilterTypeSelect(type)}
                trailing={(c) => (
                  <View style={isActive ? styles.chevronDown : undefined}>
                    <ChevronRightIcon size={14} color={c} />
                  </View>
                )}
              />
            );
          })}
        </View>

        {filterType && (
          <View style={styles.categoryRow}>
            {filteredCategories.map((cat) => (
              <SegBtn
                key={cat.id}
                variant="chip"
                label={t(`categories.${cat.id}`)}
                sublabel={t('browse.flagCountPlural', { count: poolCount(cat.id) })}
                active={selectedCategory === cat.id}
                onPress={() => handleCategorySelect(cat.id)}
              />
            ))}
          </View>
        )}
        </>)}

        </>
        )}

        {/* Bottom spacing for scroll */}
        <View style={{ height: spacing.md }} />
        </ScreenContainer>
      </ScrollView>

      {/* Pinned start button */}
      <View style={styles.startButtonWrap}>
        <ScreenContainer>
          <PressableScale
            style={styles.startButton}
            onPress={startGame}
            accessibilityRole="button"
            accessibilityLabel={startButtonLabel}
          >
            <Text style={styles.startButtonText}>{startButtonLabel}</Text>
          </PressableScale>
        </ScreenContainer>
      </View>

      <BottomNav activeTab="Modes" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },

  // Screen title - prominent heading for the page
  screenTitle: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.md,
  },
  whoRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stepLabel: {
    ...typography.heading,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  stepLabelInRow: {
    marginTop: 0,
    marginBottom: 0,
  },
  friendsLink: {
    ...typography.captionBold,
    color: colors.text,
    textDecorationLine: 'underline',
  },

  // Spacing for options card when difficulty section is hidden
  configCardSpacing: {
    marginTop: spacing.lg,
  },

  // Difficulty hero section
  diffSection: {
    marginBottom: spacing.md,
  },
  diffLabel: {
    ...typography.eyebrow,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
  },
  diffGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },

  // Section labels - small eyebrow style for form sections
  sectionLabel: {
    ...typography.eyebrow,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },


  // Mode grid - 2 column, hero element
  modeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  modeCard: {
    ...btn.card,
    width: '48%',
    flexGrow: 1,
    padding: spacing.md,
    alignItems: 'center',
  },
  modeCardActive: {
    ...btn.cardOn,
  },
  modeIconBadge: {
    marginBottom: spacing.sm,
  },
  modeLabel: {
    ...typography.bodyBold,
    color: colors.text,
  },
  modeDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xxs,
    textAlign: 'center',
  },

  // Filter section
  filterTypeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chevronDown: {
    transform: [{ rotate: '90deg' }],
  },

  // Category chips - clean, no icon badges
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },

  // Pinned start button
  startButtonWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.rule,
    backgroundColor: colors.background,
  },
  startButton: {
    ...btn.primary,
  },
  startButtonText: {
    ...btn.primaryText,
  },
}); };
