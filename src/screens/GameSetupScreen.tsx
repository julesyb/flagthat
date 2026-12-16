import React, { useState, useEffect, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, StyleProp, ViewStyle } from 'react-native';
import PressableScale from '../components/PressableScale';
import GamePicture from '../components/GamePicture';
import GameHero from '../components/GameHero';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePreventRemove } from '@react-navigation/native';
import { spacing, typography, fontSize, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import {
  GameMode,
  DisplayMode,
  CategoryId,
  CategoryType,
  CATEGORIES,
  GameConfig,
  GeoDifficulty,
  GEO_DIFFICULTIES,
} from '../types';
import { getCategoryCount } from '../data';
import { getGeoQuizBankSize, FACT_CATEGORIES, GeoTopic, FactCategory } from '../data/facts';
import { getNeighborPool, MIN_NEIGHBOR_POOL } from '../utils/neighborPool';
import { RootStackParamList } from '../types/navigation';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import { useNavTabs, useTabGestures } from '../hooks/useNavTabs';
import { t } from '../utils/i18n';
import { hapticSelect } from '../utils/feedback';
import { useOnline } from '../utils/connectivity';
import SegBtn, { SegTrack } from '../components/SegBtn';
import Dropdown from '../components/Dropdown';
import ConfigRow, { ConfigCard } from '../components/ConfigRow';
import {
  FlagIcon,
  ChevronLeftIcon,
  InfinityIcon,
  MapIcon,
  ChevronDownIcon,
  HashIcon,
  ClockIcon,
} from '../components/Icons';
import {
  FLAGPUZZLE_TIMES,
  TIMEATTACK_TIMES,
  DESCRIBE_DEFAULT_SECONDS,
  DESCRIBE_SECONDS_MIN,
  DESCRIBE_SECONDS_MAX,
  DESCRIBE_TEAMS,
  DESCRIBE_ROUNDS,
  DEFAULT_GUESS_LIMIT,
  MAX_LIVES,
  UNLIMITED_QUESTIONS,
  MAX_CHALLENGE_FLAGS,
} from '../utils/config';
import { LIVE_ROUND_SIZE, LIVE_SECONDS_MIN, LIVE_SECONDS_MAX, LIVE_QUESTION_MS, parseLiveSeconds, parseWholeNumber } from '../utils/live';
import NumberBox from '../components/NumberBox';
import { getWherePool, WHERE_DEFAULT_QUESTIONS } from '../utils/whereAmI';
import { trackEvent, AnalyticsGame } from '../utils/analytics';
import { LIST_KINDS, LIST_MAX, ListKind, allListSpecs, lettersAvailable } from '../utils/listGame';

type Props = NativeStackScreenProps<RootStackParamList, 'GameSetup'>;

type SetupMode = 'quiz' | 'facts' | 'flagpuzzle' | 'neighbors' | 'capitalconnection' | 'impostor' | 'list' | 'whereami' | 'describe';
type QuizDifficulty = 'easy' | 'medium' | 'hard';

const SETUP_MODES: { key: SetupMode; labelKey: string; descKey: string }[] = [
  { key: 'quiz', labelKey: 'setup.quiz', descKey: 'setup.quizDesc' },
  { key: 'facts', labelKey: 'setup.geoFacts', descKey: 'setup.geoFactsDesc' },
  { key: 'flagpuzzle', labelKey: 'setup.flagPuzzle', descKey: 'setup.flagPuzzleDesc' },
  { key: 'neighbors', labelKey: 'setup.neighbors', descKey: 'setup.neighborsDesc' },
  { key: 'impostor', labelKey: 'setup.flagImpostor', descKey: 'setup.flagImpostorDesc' },
  { key: 'capitalconnection', labelKey: 'setup.capitalQuiz', descKey: 'setup.capitalQuizDesc' },
  { key: 'list', labelKey: 'setup.listGame', descKey: 'setup.listGameDesc' },
  { key: 'whereami', labelKey: 'setup.whereAmI', descKey: 'setup.whereAmIDesc' },
  { key: 'describe', labelKey: 'setup.describe', descKey: 'setup.describeDesc' },
];

/** Classic Quiz is played to a number of questions, or against the clock. */
const QUIZ_WAYS: { key: string; timed: boolean; labelKey: string; icon: (color: string, size: number) => React.ReactNode }[] = [
  { key: 'questions', timed: false, labelKey: 'setup.byQuestions', icon: (c, s) => <HashIcon size={s} color={c} /> },
  { key: 'time', timed: true, labelKey: 'setup.byTime', icon: (c, s) => <ClockIcon size={s} color={c} /> },
];

/** Games that can be played live, everyone at once (Name them all and Where am I? are not, yet). */
const LIVE_MODES = new Set<SetupMode>(['quiz', 'facts', 'flagpuzzle', 'neighbors', 'capitalconnection', 'impostor']);

const GEO_TOPIC_LABELS: Record<FactCategory, string> = {
  flags: 'geofacts.catFlags', records: 'geofacts.catRecords', nature: 'geofacts.catNature',
  geography: 'geofacts.catGeography', history: 'geofacts.catHistory', culture: 'geofacts.catCulture',
};

const GEO_DIFFICULTY_LABELS: Record<GeoDifficulty, string> = {
  easy: 'common.easy', medium: 'common.medium', hard: 'common.hard', mixed: 'common.mixed',
};

const LIST_KIND_LABELS: Record<ListKind, string> = {
  letter: 'list.kindLetter', borders: 'list.kindBorders', landlocked: 'list.kindLandlocked',
  islands: 'list.kindIslands', neighbours: 'list.kindNeighbours',
  capital: 'list.kindCapital', language: 'list.kindLanguage', group: 'list.kindGroup',
};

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
  // Live needs a connection; everything else plays offline
  const online = useOnline();
  // Playing with friends is playing on your own, then sending the same round to them
  const [withFriends, setWithFriends] = useState(!!route.params?.withFriends);
  // With friends: everyone at once (live), or the same round sent to play later
  const [live, setLive] = useState(true);
  useEffect(() => {
    if (route.params?.withFriends !== undefined) setWithFriends(route.params.withFriends);
  }, [route.params?.withFriends]);
  // Two screens: pick the game, then who, how and the rules. Coming in with a
  // game already chosen (challenge back) starts on the second.
  const [step, setStep] = useState<'game' | 'setup'>(initialMode ? 'setup' : 'game');
  useEffect(() => { if (initialMode) setStep('setup'); }, [initialMode]);
  useEffect(() => { if (route.params?.withFriends) setStep('game'); }, [route.params?.withFriends]);
  // Back (arrow, gesture or system) from the second screen returns to the game list
  usePreventRemove(step === 'setup', ({ data }) => {
    if (data.action.type === 'GO_BACK' || data.action.type === 'POP') { setStep('game'); return; }
    // Anything else (a tab, a game starting) carries on
    navigation.dispatch(data.action);
  });
  const [setupMode, setSetupMode] = useState<SetupMode>(() => {
    switch (initialMode) {
      case 'easy': case 'medium': case 'hard': return 'quiz';
      case 'flagpuzzle': return 'flagpuzzle';
      // Timed Quiz is Classic Quiz against the clock
      case 'timeattack': return 'quiz';
      case 'neighbors': return 'neighbors';
      case 'capitalconnection': return 'capitalconnection';
      case 'impostor': return 'impostor';
      case 'list': return 'list';
      case 'whereami': return 'whereami';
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
  // Typed like the live rules: questions start at 10, lives at 3 (or none with the ∞ button)
  const [questionText, setQuestionText] = useState('10');
  // GeoFacts: two options, four, typed, or half typed
  const [geoDifficulty, setGeoDifficulty] = useState<GeoDifficulty>('medium');
  const [geoTopic, setGeoTopic] = useState<GeoTopic>('all');
  // Live: how many questions, typed; 10 to start
  const [liveCountText, setLiveCountText] = useState(String(LIVE_ROUND_SIZE));
  // Live: seconds per question, typed; 15 to start
  const [liveSecondsText, setLiveSecondsText] = useState(String(LIVE_QUESTION_MS / 1000));
  const [timeLimit, setTimeLimit] = useState(60);
  // Describe it: seconds with the phone, typed; 30 to start
  const [describeSecondsText, setDescribeSecondsText] = useState(String(DESCRIBE_DEFAULT_SECONDS));
  // Classic Quiz against the clock: as many as you can before time runs out
  const [timed, setTimed] = useState(initialMode === 'timeattack');
  // Region or theme, read from the one chosen
  const filterType: CategoryType | null = selectedCategory === 'all'
    ? null
    : CATEGORIES.find((c) => c.id === selectedCategory)?.type ?? null;
  const [livesText, setLivesText] = useState(String(DEFAULT_GUESS_LIMIT));
  const [livesUnlimited, setLivesUnlimited] = useState(false);
  // All: every question the filter has, so nobody needs to know it is 14
  const [questionsAll, setQuestionsAll] = useState(false);
  const [liveQuestionsAll, setLiveQuestionsAll] = useState(false);
  // Name them all: one kind of list, or any
  const [listKind, setListKind] = useState<ListKind | 'all'>('all');
  // Type-ahead hints are on unless the player turns them off
  const [autocomplete, setAutocomplete] = useState(true);
  const lastMode = useRef<SetupMode | null>(null);
  // Describe it: the country's name under the flag, for a team that doesn't know the flag
  const [showName, setShowName] = useState(true);
  // Describe it: teams pass the phone and take turns; one team is a single round with no score to keep
  const [teams, setTeams] = useState(2);
  const [teamRounds, setTeamRounds] = useState(2);
  // Rules start folded: the defaults are good, Start is right there
  const [rulesOpen, setRulesOpen] = useState(false);

  const isFacts = setupMode === 'facts';
  const isFlagPuzzle = setupMode === 'flagpuzzle';
  const isQuiz = setupMode === 'quiz';
  // The clock is for solo and challenge rounds; live has its own time per question
  const isTimeAttack = isQuiz && timed && !(withFriends && live);
  // Describe it: one phone passed around a room, a flag to describe without naming the country
  const isDescribe = setupMode === 'describe';
  const hasTimeLimit = isFlagPuzzle || isTimeAttack;
  const describeSeconds = parseWholeNumber(describeSecondsText, DESCRIBE_SECONDS_MIN, DESCRIBE_SECONDS_MAX);

  // Resolve the actual GameMode from setup selections
  const resolvedMode: GameMode = isTimeAttack ? 'timeattack' : isQuiz ? difficulty : (setupMode as GameMode);

  const isList = setupMode === 'list';
  // Where am I? is scored in points: no lives, and Easy, Medium and Hard ask different things
  const isWhereAmI = setupMode === 'whereami';
  const showGuessLimit = !isTimeAttack && setupMode !== 'flagpuzzle' && !isFacts && !isList && !isWhereAmI && !isDescribe;
  const isCapitalConnection = setupMode === 'capitalconnection';
  // Impostor draws from every flag, so it has no region or theme filter
  const isImpostor = setupMode === 'impostor';
  const showDifficulty = isQuiz || isCapitalConnection || isWhereAmI;
  // Sets beyond the 195 countries (territories, US states) have no map shapes
  const showMapToggle = isQuiz && !isTimeAttack && filterType !== 'set';
  // Those sets are flags only: solo Classic Quiz and Flag Puzzle (live phones
  // and challenge links deal countries)
  const offersSets = (isQuiz || isFlagPuzzle || isDescribe) && !(withFriends && live && LIVE_MODES.has(setupMode));

  // Set sensible defaults when mode changes
  useEffect(() => {
    if (setupMode === 'flagpuzzle') {
      setTimeLimit(15);
      setDisplayMode('flag');
    } else if (setupMode === 'describe') {
      setDescribeSecondsText(String(DESCRIBE_DEFAULT_SECONDS));
    } else if (setupMode === 'quiz') {
      setTimeLimit(60);
    } else if (setupMode === 'neighbors' || setupMode === 'capitalconnection') {
      setDisplayMode('flag');
    }
    // Where am I? is a short round: each question takes a while on the map
    if (setupMode === 'whereami') { setQuestionText(String(WHERE_DEFAULT_QUESTIONS)); setQuestionsAll(false); }
    else if (lastMode.current === 'whereami') setQuestionText('10');
    lastMode.current = setupMode;
  }, [setupMode]);

  // A theme is played in full; its size is read at Start, for the game picked then
  const handleCategorySelect = (catId: CategoryId) => {
    setSelectedCategory(catId);
  };

  const startGame = () => {
    const liveMode: GameMode = setupMode === 'facts' ? 'geofacts' : setupMode === 'quiz' ? difficulty : (setupMode as GameMode);
    const game: AnalyticsGame = isLive ? liveMode : isFacts ? 'geofacts' : isDescribe ? 'describe' : isList ? 'list' : resolvedMode;
    trackEvent({ name: 'Game Start', props: { game, play: isLive ? 'live' : 'solo', from: 'games' } });
    if (isLive) {
      // Live rounds use the region (where the game has one) and a short question count
      const category = isImpostor || isFacts ? 'all' : selectedCategory;
      if (isRace) {
        navigation.navigate('Live', { host: true, config: { mode: liveMode, category, raceMs: timeLimit * 1000 } });
        return;
      }
      navigation.navigate('Live', { host: true, config: { mode: liveMode, category, questionCount: liveQuestions ?? LIVE_ROUND_SIZE, questionMs: liveQuestionMs ?? LIVE_QUESTION_MS } });
      return;
    }
    if (isFacts) {
      // Straight into the quiz. Every solo round can be sent on after (its end screen
      // offers Send), as long as a challenge link can carry it
      const factCount = soloQuestions ?? 10;
      navigation.navigate('GeoFacts', { difficulty: geoDifficulty, topic: geoTopic, questionCount: factCount, ...(factCount <= MAX_CHALLENGE_FLAGS && { hostChallenge: true }) });
      return;
    }
    if (isDescribe) {
      navigation.navigate('Describe', { category: selectedCategory, timeLimit: describeSeconds ?? DESCRIBE_DEFAULT_SECONDS, showName, teams, rounds: teamRounds });
      return;
    }
    if (isList) {
      navigation.navigate('ListGame', { config: { mode: 'list', category: 'all', questionCount: LIST_MAX, listKind, ...(friends && { hostChallenge: true }) } });
      return;
    }
    // A theme with no Questions box is played in full, counted for this game
    const effectiveQuestionCount = filterType === 'theme' && !showsSoloQuestions
      ? Math.max(1, soloMax)
      : soloQuestions ?? Math.min(10, soloMax);

    const config: GameConfig = {
      mode: resolvedMode,
      category: selectedCategory,
    // A Timed Quiz sent as a challenge stops at what a link can carry
    questionCount: isTimeAttack ? (friends ? MAX_CHALLENGE_FLAGS : UNLIMITED_QUESTIONS) : effectiveQuestionCount,
      ...(showMapToggle && { displayMode }),
      ...(hasTimeLimit && { timeLimit }),
      ...(difficulty === 'hard' && isQuiz && !isTimeAttack && { autocomplete }),
      ...(usesLives && !livesUnlimited && soloLives && { guessLimit: soloLives }),
      ...((isTimeAttack || isCapitalConnection || isWhereAmI) && { difficulty }),
      // Results then leads with Send challenge
      ...(friends && { hostChallenge: true }),
    };

    if (isFlagPuzzle) {
      navigation.navigate('FlagPuzzle', { config });
    } else if (setupMode === 'neighbors') {
      navigation.navigate('Neighbors', { config });
    } else if (setupMode === 'capitalconnection') {
      navigation.navigate('CapitalConnection', { config });
    } else if (isImpostor) {
      navigation.navigate('FlagImpostor', { config });
    } else if (isWhereAmI) {
      navigation.navigate('WhereAmI', { config });
    } else {
      navigation.navigate('Game', { config });
    }
  };


  const getTimeLimitOptions = () => {
    if (isFlagPuzzle) return FLAGPUZZLE_TIMES;
    return TIMEATTACK_TIMES;
  };

  // Neighbours can only use countries with neighbours, so it counts and offers those
  const isNeighbors = setupMode === 'neighbors';
  // Where am I? counts the shapes it can ask, or on Hard the cities
  const poolCount = (id: CategoryId) => (isNeighbors ? getNeighborPool(id).length : isWhereAmI ? getWherePool(id, difficulty).length : getCategoryCount(id));
  // Its questions are places, not flags, so the count stands alone
  const countLabel = (id: CategoryId) => (isWhereAmI ? String(poolCount(id)) : t('browse.flagCountPlural', { count: poolCount(id) }));
  // Regions or themes to offer once a filter is open (after poolCount, which it uses)
  const filterOptions = [
    // With no category picked the round is the 195 countries: say so, never "All"
    { key: 'all' as CategoryId, label: t('categories.countries'), meta: countLabel('all') },
    ...CATEGORIES
      .filter((c) => !isNeighbors || poolCount(c.id) >= MIN_NEIGHBOR_POOL)
      .filter((c) => c.type !== 'set' || offersSets)
      // Where am I? opens the map on a region, so it filters by region only
      .filter((c) => !isWhereAmI || c.type === 'region')
      .map((c) => ({
        key: c.id,
        label: t(`categories.${c.id}`),
        meta: countLabel(c.id),
        group: c.type === 'region' ? t('setup.byRegion') : c.type === 'theme' ? t('setup.byTheme') : t('setup.moreFlags'),
      })),
  ];

  // Only offer counts the chosen region or theme can fill; "All" covers the rest
  const availableFlags = poolCount(selectedCategory);
  // GeoFacts: every topic with how many questions it has at this difficulty
  const geoBank = getGeoQuizBankSize(geoDifficulty, geoTopic);
  const topicOptions = (['all', ...FACT_CATEGORIES] as GeoTopic[]).map((topic) => ({
    key: topic,
    label: topic === 'all' ? t('common.all') : t(GEO_TOPIC_LABELS[topic]),
    meta: String(getGeoQuizBankSize(geoDifficulty, topic)),
  }));
  useEffect(() => {
    // A set kept from Classic Quiz, in a game (or a live round) that only deals countries
    if (filterType === 'set' && !offersSets) setSelectedCategory('all');
  }, [filterType, offersSets]);
  useEffect(() => {
    // A theme kept from another game: Where am I? filters by region only
    if (isWhereAmI && filterType === 'theme') setSelectedCategory('all');
  }, [isWhereAmI, filterType]);
  useEffect(() => {
    // A region kept from another mode may have too few countries with neighbours
    if (isNeighbors && selectedCategory !== 'all' && getNeighborPool(selectedCategory).length < MIN_NEIGHBOR_POOL) {
      setSelectedCategory('all');
    }
  }, [isNeighbors, selectedCategory]);
  // Solo: typed questions (1 up to what the region or theme has) and lives (1 to 99)
  // GeoFacts has its own bank (Hard only the questions that can be typed); a challenge link holds up to 30
  // Impostor uses three real flags a round
  const soloMax = isFacts
    ? (withFriends ? Math.min(MAX_CHALLENGE_FLAGS, geoBank) : geoBank)
    : isImpostor ? Math.floor(availableFlags / 3) : availableFlags;
  const soloQuestions = questionsAll ? Math.max(1, soloMax) : parseWholeNumber(questionText, 1, soloMax);
  const soloLives = parseWholeNumber(livesText, 1, MAX_LIVES);
  // Live: never more questions than the picked region can deal (Impostor uses three flags a round;
  // GeoFacts deals from its own bank, at the live round's default difficulty and every topic)
  const liveMaxCount = isFacts ? getGeoQuizBankSize() : isImpostor ? Math.floor(poolCount('all') / 3) : availableFlags;
  // The pick, or the most the region allows when the pick no longer fits
  const liveQuestionMs = parseLiveSeconds(liveSecondsText);
  const liveQuestions = liveQuestionsAll ? Math.max(1, liveMaxCount) : parseWholeNumber(liveCountText, 1, liveMaxCount);

  // The same questions every time: game, who, how, rules. Where you came from only preselects.
  const canPlayLive = LIVE_MODES.has(setupMode);
  // With friends is live: a round sent to play later is just Solo, shared from Results
  const isLive = withFriends && live && canPlayLive;
  const friends = isLive;
  // Timed Quiz with friends is a race: one clock, the same flags, everyone at their own speed
  const isRace = isLive && isQuiz && timed;
  // A challenge is always the whole round, so the friend plays every question you did
  const usesLives = showGuessLimit && !friends;
  const showQuestionCount = !isList && !isDescribe && (isFacts || (!isTimeAttack && !isFlagPuzzle && filterType !== 'theme'));

  const modeLabel = t(SETUP_MODES.find((m) => m.key === setupMode)?.labelKey ?? 'setup.quiz');
  // A live game needs a time per question in range
  const showsSoloQuestions = showQuestionCount || (hasTimeLimit && isFlagPuzzle);
  const canStart = isRace
    ? online
    : isLive
    ? online && liveQuestionMs !== null && liveQuestions !== null
    : (!isDescribe || describeSeconds !== null) && (!showsSoloQuestions || soloQuestions !== null) && (!usesLives || livesUnlimited || soloLives !== null);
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
        {step === 'game' ? (<>
        {/* 1. Pick the game: tapping one moves on */}
        <Text style={styles.screenTitle}>{t('setup.chooseYourGame')}</Text>
        {/* Classic Quiz on its own, then every other game two by two */}
        {[SETUP_MODES.slice(0, 1), SETUP_MODES.slice(1)].map((group, gi) => (
          <View key={gi}>
            {gi === 1 && <Text style={styles.moreLabel}>{t('setup.moreGames')}</Text>}
            <View style={styles.modeGrid}>
              {group.map((m) => {
                const isActive = setupMode === m.key;
                const wide = gi === 0;
                // Classic Quiz: by a number of questions, or as many as you can against the clock
                if (wide) return (
                  <View key={m.key} style={[styles.modeCard, styles.quizCard]}>
                    <View style={styles.quizHead}>
                      <GamePicture kind={m.key} />
                      <Text style={[styles.modeLabel, styles.modeLabelWide]}>{t(m.labelKey)}</Text>
                    </View>
                    <View style={styles.quizWays}>
                      {QUIZ_WAYS.map((way) => (
                        <PressableScale
                          key={way.key}
                          style={styles.quizWay}
                          haptic={false}
                          onPress={() => { hapticSelect(); setSetupMode('quiz'); setTimed(way.timed); setStep('setup'); }}
                          accessibilityRole="button"
                          accessibilityLabel={`${t(m.labelKey)}: ${t(way.labelKey)}`}
                        >
                          {way.icon(colors.text, 18)}
                          <Text style={styles.quizWayText}>{t(way.labelKey)}</Text>
                        </PressableScale>
                      ))}
                    </View>
                  </View>
                );
                return (
                  <PressableScale
                    key={m.key}
                    style={[styles.modeCard, isActive && styles.modeCardActive]}
                    haptic={false}
                    onPress={() => { hapticSelect(); setSetupMode(m.key); setStep('setup'); }}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    accessibilityLabel={`${t(m.labelKey)}: ${t(m.descKey)}`}
                  >
                    <GamePicture kind={m.key} />
                    <Text style={styles.modeLabel}>{t(m.labelKey)}</Text>
                  </PressableScale>
                );
              })}
            </View>
          </View>
        ))}

        </>) : (<>
        {/* The picked game stays in view; tap to pick another */}
        <PressableScale
          style={styles.picked}
          onPress={() => { hapticSelect(); setStep('game'); }}
          accessibilityRole="button"
          accessibilityLabel={`${modeLabel}, ${t('setup.changeGame')}`}
        >
          <View style={styles.pickedHead}>
            <ChevronLeftIcon size={20} color={colors.textSecondary} />
            <Text style={styles.pickedName} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7}>{modeLabel}</Text>
          </View>
          {/* The same picture as its card on the list, big in the logo's corners, with what the game asks under it */}
          <GameHero kind={setupMode} />
          <Text style={styles.pickedDesc} numberOfLines={2}>{isQuiz ? t(timed ? 'setup.byTime' : 'setup.byQuestions') : t(SETUP_MODES.find((m) => m.key === setupMode)?.descKey ?? 'setup.quizDesc')}</Text>
        </PressableScale>

        {/* Name them all: which kind of list is the game itself, not a rule, so it sits above Start */}
        {isList && (
          <View style={styles.listCategory}>
            <Text style={styles.listCategoryLabel}>{t('setup.filter')}</Text>
            <Dropdown label={t('setup.filter')} value={listKind} onChange={setListKind} options={[
              { key: 'all' as const, label: t('common.all'), meta: String(allListSpecs().length) },
              ...LIST_KINDS.filter((k) => (k !== 'letter' && k !== 'capital') || lettersAvailable()).map((k) => ({ key: k, label: t(LIST_KIND_LABELS[k]), meta: String(allListSpecs([k]).length) })),
            ]} />
          </View>
        )}

        {/* 4. Rules */}


        {/* One compact card: a row per setting. Live games pick difficulty, length and region. */}
        {(() => {
          const rows: { key: string; label: string; node: React.ReactNode; value?: string }[] = [];
          if (!isLive && isFacts) rows.push({ key: 'geoDifficulty', label: t('home.difficulty'), value: t(GEO_DIFFICULTY_LABELS[geoDifficulty]), node: <SegTrack>{GEO_DIFFICULTIES.map((d) => (
            <SegBtn variant="compact" key={d} label={t(GEO_DIFFICULTY_LABELS[d])} active={geoDifficulty === d} onPress={() => setGeoDifficulty(d)} />
          ))}</SegTrack> });
          if ((showDifficulty && !isLive) || (isLive && isQuiz)) rows.push({ key: 'difficulty', label: t('home.difficulty'), value: t(DIFFICULTIES.find((d) => d.key === difficulty)?.labelKey ?? ''), node: <SegTrack>{DIFFICULTIES.map((d) => (
            <SegBtn variant="compact" key={d.key} label={t(d.labelKey)} active={difficulty === d.key} onPress={() => setDifficulty(d.key)} />
          ))}</SegTrack> });
          // Right under difficulty, so turning the clock on doesn't move it
          if ((!isLive && hasTimeLimit) || isRace) rows.push({ key: 'time', label: t('setup.timeLimit'), value: t('setup.timeSuffix', { t: timeLimit }), node: <SegTrack>
            {getTimeLimitOptions().map((seconds) => (
            <SegBtn variant="compact"
              key={seconds}
              label={t('setup.timeSuffix', { t: seconds })}
              active={timeLimit === seconds}
              onPress={() => setTimeLimit(seconds)}
              accessibilityLabel={t('a11y.timeLimitSeconds', { label: t('setup.timeLimit'), seconds })}
            />
          ))}</SegTrack> });
          if (!isLive && isQuiz && !isTimeAttack && difficulty === 'hard') rows.push({ key: 'hints', label: t('home.hints'), node: (<SegTrack>
            <SegBtn variant="compact" label={t('common.off')} active={!autocomplete} onPress={() => setAutocomplete(false)} accessibilityLabel={`${t('home.hints')}: ${t('common.off')}`} />
            <SegBtn variant="compact" label={t('common.on')} active={autocomplete} onPress={() => setAutocomplete(true)} accessibilityLabel={`${t('home.hints')}: ${t('common.on')}`} />
          </SegTrack>) });
          // Describe it: how long each turn lasts, typed
          if (isDescribe) rows.push({ key: 'time', label: t('setup.timeLimit'), value: t('setup.timeSuffix', { t: describeSecondsText }), node: (
            <NumberBox
              value={describeSecondsText}
              onChange={setDescribeSecondsText}
              invalid={describeSeconds === null}
              unit={t('setup.secondsUnit')}
              accessibilityLabel={t('setup.timeLimit')}
              accessibilityHint={t('setup.secondsRange', { min: DESCRIBE_SECONDS_MIN, max: DESCRIBE_SECONDS_MAX })}
            />
          ) });
          if (isDescribe) rows.push({ key: 'teams', label: t('setup.teams'), value: teams > 1 ? t('describe.nTeams', { n: teams }) : undefined, node: (<SegTrack>
            {DESCRIBE_TEAMS.map((n) => (
              <SegBtn variant="compact" key={n} label={String(n)} active={teams === n} onPress={() => setTeams(n)} accessibilityLabel={`${t('setup.teams')}: ${n}`} />
            ))}
          </SegTrack>) });
          if (isDescribe && teams > 1) rows.push({ key: 'rounds', label: t('setup.rounds'), value: teamRounds > 1 ? t('describe.nRounds', { n: teamRounds }) : undefined, node: (<SegTrack>
            {DESCRIBE_ROUNDS.map((n) => (
              <SegBtn variant="compact" key={n} label={String(n)} active={teamRounds === n} onPress={() => setTeamRounds(n)} accessibilityLabel={`${t('setup.rounds')}: ${n}`} />
            ))}
          </SegTrack>) });
          if (isDescribe) rows.push({ key: 'showName', label: t('setup.showName'), node: (<SegTrack>
            <SegBtn variant="compact" label={t('common.off')} active={!showName} onPress={() => setShowName(false)} accessibilityLabel={`${t('setup.showName')}: ${t('common.off')}`} />
            <SegBtn variant="compact" label={t('common.on')} active={showName} onPress={() => setShowName(true)} accessibilityLabel={`${t('setup.showName')}: ${t('common.on')}`} />
          </SegTrack>) });
          if (!isLive && showMapToggle) rows.push({ key: 'display', label: t('setup.display'), value: displayMode === 'map' ? t('setup.displayMap') : undefined, node: (<SegTrack>
            <SegBtn variant="compact" label={t('setup.displayFlag')} icon={(c, sz) => <FlagIcon size={sz} color={c} />} active={displayMode === 'flag'} onPress={() => setDisplayMode('flag')} accessibilityLabel={`${t('setup.display')}: ${t('setup.displayFlag')}`} />
            <SegBtn variant="compact" label={t('setup.displayMap')} icon={(c, sz) => <MapIcon size={sz} color={c} />} active={displayMode === 'map'} onPress={() => setDisplayMode('map')} accessibilityLabel={`${t('setup.display')}: ${t('setup.displayMap')}`} />
          </SegTrack>) });
          if (!isLive && usesLives) rows.push({ key: 'lives', label: t('setup.lives'), value: livesUnlimited ? `${t('setup.lives')} ∞` : soloLives === 1 ? t('game.life', { count: 1 }) : t('game.lives', { count: livesText }), node: (
            <View style={styles.livesRow}>
              <NumberBox
                value={livesUnlimited ? '' : livesText}
                onChange={(v) => { setLivesText(v); setLivesUnlimited(false); }}
                invalid={!livesUnlimited && soloLives === null}
                accessibilityLabel={t('setup.lives')}
                accessibilityHint={t('setup.livesRange', { max: MAX_LIVES })}
                maxDigits={2}
              />
              <SegTrack>
                <SegBtn variant="compact"
                  label={t('setup.unlimited')}
                  icon={(c, sz) => <InfinityIcon size={sz} color={c} />}
                  active={livesUnlimited}
                  onPress={() => setLivesUnlimited((u) => !u)}
                  accessibilityLabel={`${t('setup.lives')}: ${t('setup.unlimited')}`}
                />
              </SegTrack>
            </View>
          ) });
          // Question count: never more than the chosen region or theme has
          if (!isLive && (showQuestionCount || (hasTimeLimit && isFlagPuzzle))) rows.push({ key: 'questions', label: t('setup.questions'), value: questionsAll ? t('common.allQuestions') : t('common.nQuestions', { n: questionText }), node: (
            <QuestionCount
              text={questionText}
              onText={(v) => { setQuestionText(v); setQuestionsAll(false); }}
              all={questionsAll}
              onAll={() => setQuestionsAll((a) => !a)}
              invalid={soloQuestions === null}
              max={soloMax}
              style={styles.livesRow}
            />
          ) });
          // Live: how long everyone has to answer each question, and how many questions, both typed
          if (isLive && !isRace) rows.push({ key: 'liveTime', label: t('setup.timePerQuestion'), value: t('setup.timeSuffix', { t: liveSecondsText }), node: (
            <NumberBox
              value={liveSecondsText}
              onChange={setLiveSecondsText}
              invalid={liveQuestionMs === null}
              unit={t('setup.secondsUnit')}
              accessibilityLabel={t('setup.timePerQuestion')}
              accessibilityHint={t('setup.secondsRange', { min: LIVE_SECONDS_MIN, max: LIVE_SECONDS_MAX })}
            />
          ) });
          if (isLive && !isRace) rows.push({ key: 'liveQuestions', label: t('setup.questions'), value: liveQuestionsAll ? t('common.allQuestions') : t('common.nQuestions', { n: liveCountText }), node: (
            <QuestionCount
              text={liveCountText}
              onText={(v) => { setLiveCountText(v); setLiveQuestionsAll(false); }}
              all={liveQuestionsAll}
              onAll={() => setLiveQuestionsAll((a) => !a)}
              invalid={liveQuestions === null}
              max={liveMaxCount}
              style={styles.livesRow}
            />
          ) });
          // GeoFacts filters by topic; live Impostor and live GeoFacts deal from everything
          if (!isLive && isFacts) rows.push({ key: 'topic', label: t('setup.filter'), value: geoTopic === 'all' ? undefined : topicOptions.find((o) => o.key === geoTopic)?.label, node: (
            <View style={styles.filterBox}>
              <Dropdown compact label={t('setup.filter')} value={geoTopic} options={topicOptions} onChange={setGeoTopic} />
            </View>
          ) });
          if (!isFacts && !isList && !(isImpostor && isLive)) rows.push({ key: 'filter', label: t('setup.filter'), value: filterOptions.find((o) => o.key === selectedCategory)?.label, node: (
            <View style={styles.filterBox}>
              <Dropdown compact label={t('setup.filter')} value={selectedCategory} options={filterOptions} onChange={handleCategorySelect} />
            </View>
          ) });
          // Play: on your own, or live with friends. Results sends any solo round on as a challenge.
          const playRow = canPlayLive ? (
            <ConfigRow label={t('setup.play')} showDivider={false}>
              <SegTrack>
                <SegBtn variant="compact" label={t('setup.solo')} active={!isLive} onPress={() => setWithFriends(false)} />
                <SegBtn variant="compact" label={t('setup.live')} active={isLive} onPress={() => { setWithFriends(true); setLive(true); }} />
              </SegTrack>
            </ConfigRow>
          ) : null;
          // Nothing to set (e.g. a live round): no Rules at all
          if (rows.length === 0) return playRow ? <View style={styles.settings}><ConfigCard>{playRow}</ConfigCard></View> : null;
          // Folded: the settings in a line ("Medium · 10 questions · 3 lives"). Open while anything needs fixing.
          const summary = rows.map((row) => row.value).filter(Boolean).join(' · ');
          const showRules = rulesOpen || !canStart;
          return (
            <>
              {/* One card: who plays, then the rules folded to a line */}
              <View style={styles.settings}>
                <ConfigCard>
                  {playRow}
                  {playRow && <View style={styles.settingsRule} />}
                  <PressableScale
                    style={styles.rulesToggle}
                    onPress={() => setRulesOpen((o) => !o)}
                    accessibilityRole="button"
                    accessibilityState={{ expanded: showRules }}
                    accessibilityLabel={`${t('setup.stepRules')}: ${summary}`}
                  >
                    <Text style={styles.rulesTitle}>{t('setup.stepRules')}</Text>
                    <Text style={styles.rulesSummary} numberOfLines={1}>{showRules ? '' : summary}</Text>
                    <View style={showRules ? styles.chevronUp : undefined}>
                      <ChevronDownIcon size={18} color={colors.textSecondary} />
                    </View>
                  </PressableScale>
                  {showRules && rows.map((r) => (
                    <ConfigRow key={r.key} label={r.label}>{r.node}</ConfigRow>
                  ))}
                </ConfigCard>
              </View>
              {isLive && liveQuestionMs === null && (
                <Text style={styles.ruleError} accessibilityLiveRegion="polite">
                  {t('setup.secondsRange', { min: LIVE_SECONDS_MIN, max: LIVE_SECONDS_MAX })}
                </Text>
              )}
              {isDescribe && describeSeconds === null && (
                <Text style={styles.ruleError} accessibilityLiveRegion="polite">
                  {t('setup.secondsRange', { min: DESCRIBE_SECONDS_MIN, max: DESCRIBE_SECONDS_MAX })}
                </Text>
              )}
              {!isLive && showsSoloQuestions && soloQuestions === null && (
                <Text style={styles.ruleError} accessibilityLiveRegion="polite">
                  {t('setup.questionsRange', { max: soloMax })}
                </Text>
              )}
              {!isLive && usesLives && !livesUnlimited && soloLives === null && (
                <Text style={styles.ruleError} accessibilityLiveRegion="polite">
                  {t('setup.livesRange', { max: MAX_LIVES })}
                </Text>
              )}
              {isLive && liveQuestions === null && (
                <Text style={styles.ruleError} accessibilityLiveRegion="polite">
                  {t('setup.questionsRange', { max: liveMaxCount })}
                </Text>
              )}
            </>
          );
        })()}

        {/* Start straight away with the defaults; Rules below for anyone who wants to change them */}
        <PressableScale
          style={[styles.startButton, !canStart && styles.startButtonOff]}
          onPress={startGame}
          disabled={!canStart}
          accessibilityRole="button"
          accessibilityLabel={startButtonLabel}
          accessibilityState={{ disabled: !canStart }}
        >
          <Text style={[styles.startButtonText, !canStart && styles.startButtonTextOff]}>{startButtonLabel}</Text>
        </PressableScale>
        {isLive && !online && <Text style={styles.offlineNote}>{t('live.needsConnection')}</Text>}

        {canPlayLive && (
          <PressableScale
            style={styles.codeLink}
            onPress={() => navigation.navigate('JoinChallenge')}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={t('challenge.haveCode')}
          >
            <Text style={styles.friendsLink}>{t('challenge.haveCode')}</Text>
          </PressableScale>
        )}

        </>)}

        {/* Bottom spacing for scroll */}
        <View style={{ height: spacing.md }} />
        </ScreenContainer>
      </ScrollView>

      <BottomNav activeTab="Modes" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}

/** Questions: a typed number, or All (every question the filter has). */
function QuestionCount({ text, onText, all, onAll, invalid, max, style }: {
  text: string; onText: (v: string) => void; all: boolean; onAll: () => void; invalid: boolean; max: number; style: StyleProp<ViewStyle>;
}) {
  return (
    <View style={style}>
      <NumberBox
        value={all ? '' : text}
        onChange={onText}
        invalid={!all && invalid}
        accessibilityLabel={t('setup.questions')}
        accessibilityHint={t('setup.questionsRange', { max })}
      />
      <SegTrack>
        <SegBtn variant="compact"
          label={t('common.all')}
          active={all}
          onPress={onAll}
          accessibilityLabel={`${t('setup.questions')}: ${t('common.all')}`}
        />
      </SegTrack>
    </View>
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
  picked: { gap: spacing.md },
  pickedHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  pickedName: { ...typography.title, color: colors.text, flex: 1 },
  pickedDesc: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
  screenTitle: {
    ...typography.title,
    color: colors.text,
    marginBottom: spacing.md,
  },
  friendsLink: {
    ...typography.captionBold,
    color: colors.text,
    textDecorationLine: 'underline',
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
    gap: spacing.sm,
  },
  modeCardActive: {
    ...btn.cardOn,
  },
  quizCard: { width: '100%', alignItems: 'stretch', gap: spacing.md },
  quizHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  quizWays: { flexDirection: 'row', gap: spacing.sm },
  quizWay: { ...btn.secondary, flex: 1, flexDirection: 'row', gap: spacing.sm },
  quizWayText: { ...btn.secondaryText },
  modeLabelWide: { ...typography.heading, flex: 1, textAlign: 'left' },
  moreLabel: {
    ...typography.bodyBold,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  modeLabel: {
    ...typography.bodyBold,
    color: colors.text,
    textAlign: 'center',
  },


  // Category chips - clean, no icon badges
  filterBox: {
    maxWidth: '70%',
  },

  startButton: {
    ...btn.primary,
    marginTop: spacing.lg,
  },
  settings: { marginTop: spacing.md },
  settingsRule: { height: 1, backgroundColor: colors.rule },
  rulesToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: spacing.xxl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  rulesTitle: { ...typography.label, fontSize: fontSize.sm, color: colors.text },
  listCategory: { gap: spacing.sm, marginTop: spacing.md },
  listCategoryLabel: { ...typography.bodyBold, color: colors.text },
  rulesSummary: { ...typography.caption, color: colors.textSecondary, flex: 1, textAlign: 'right' },
  codeLink: { alignSelf: 'center', marginTop: spacing.md },
  chevronUp: { transform: [{ rotate: '180deg' }] },
  startButtonText: {
    ...btn.primaryText,
  },
  startButtonOff: { ...btn.disabled },
  startButtonTextOff: { ...btn.disabledText },
  offlineNote: { ...typography.caption, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
  livesRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  ruleError: { ...typography.caption, color: colors.errorText, marginTop: spacing.xs },
}); };
