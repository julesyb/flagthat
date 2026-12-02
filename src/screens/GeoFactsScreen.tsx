import React, { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, StatusBar, FlatList, ScrollView, TextInput } from 'react-native';
import PressableScale from '../components/PressableScale';
import BackBar from '../components/BackBar';
import SegBtn from '../components/SegBtn';
import Dropdown from '../components/Dropdown';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fontFamily, fontSize, spacing, borderRadius, typography, buildButtons, layout, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticTap, hapticCorrect, hapticWrong, playWrongSound } from '../utils/feedback';
import { getGeoFacts, generateGeoQuiz, generateSeededGeoQuiz, renderGeoFact, getQuizTakeaway, GeoFact, GeoQuizQuestion, FactCategory } from '../data/facts';
import { RootStackParamList } from '../types/navigation';
import FlagImage from '../components/FlagImage';
import { FlagIcon, TrophyIcon, CompassIcon, GlobeIcon, CalendarIcon, UsersIcon } from '../components/Icons';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import GameTopBar from '../components/GameTopBar';
import ProgressSegments from '../components/ProgressSegments';
import AnswerMark from '../components/AnswerMark';
import IconTile from '../components/IconTile';
import { confirmAction } from '../utils/confirm';
import { useNavTabs } from '../hooks/useNavTabs';
import { useGameControls } from '../hooks/useGameControls';
import { ChallengeData, challengeLength, encodeChallenge, generateChallengeShareCard } from '../utils/challengeCode';
import { getChallengeName, saveChallengeName } from '../utils/storage';
import { shareMessage } from '../utils/share';
import { APP_URL, MAX_CHALLENGE_NAME_LENGTH } from '../utils/config';

type Props = NativeStackScreenProps<RootStackParamList, 'GeoFacts'>;

type Tab = 'browse' | 'quiz';
type QuizPhase = 'playing' | 'done';

const GEO_QUIZ_COUNT = 10;

// Category metadata drives both the filter chips and each card's badge, so
// adding a fact category only means extending this list (and the locale keys).
type IconCmp = (props: { size?: number; color: string }) => React.ReactElement;
type CategoryMeta = { id: FactCategory; labelKey: string; Icon: IconCmp };

const CATEGORY_META: CategoryMeta[] = [
  { id: 'flags', labelKey: 'geofacts.catFlags', Icon: FlagIcon },
  { id: 'records', labelKey: 'geofacts.catRecords', Icon: TrophyIcon },
  { id: 'nature', labelKey: 'geofacts.catNature', Icon: CompassIcon },
  { id: 'geography', labelKey: 'geofacts.catGeography', Icon: GlobeIcon },
  { id: 'history', labelKey: 'geofacts.catHistory', Icon: CalendarIcon },
  { id: 'culture', labelKey: 'geofacts.catCulture', Icon: UsersIcon },
];

const CATEGORY_BY_ID = CATEGORY_META.reduce(
  (acc, m) => { acc[m.id] = m; return acc; },
  {} as Record<FactCategory, CategoryMeta>,
);

const FILTERS: { id: string; labelKey: string }[] = [
  { id: 'all', labelKey: 'common.all' },
  ...CATEGORY_META.map((m) => ({ id: m.id, labelKey: m.labelKey })),
];

export default function GeoFactsScreen({ navigation, route }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();

  // The quiz is its own screen (opened with tab: 'quiz'), so the stack header is
  // hidden from the start in App.tsx. Changing headerShown after a screen is up
  // doesn't take on iOS, which left the header over the quiz's top bar.
  const tab: Tab = route.params?.tab ?? 'browse';

  // The quiz is a game: its own top bar, no title, tabs or bottom nav
  if (tab === 'quiz') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <QuizView
          colors={colors}
          navigation={navigation}
          challenge={route.params?.challenge}
          playerName={route.params?.playerName}
          hostChallenge={route.params?.hostChallenge}
          onExit={() => (navigation.canGoBack() ? navigation.goBack() : navigation.replace('Home'))}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.header}>
        <ScreenContainer>
          <BackBar />
          <Text style={styles.title}>{t('geofacts.title')}</Text>
          <Text style={styles.subtitle}>{t('geofacts.subtitle')}</Text>
          <View style={styles.toggleRow}>
            <SegBtn label={t('geofacts.browse')} active onPress={() => {}} />
            <SegBtn label={t('geofacts.quiz')} active={false} onPress={() => navigation.push('GeoFacts', { tab: 'quiz' })} />
          </View>
        </ScreenContainer>
      </View>

      <BrowseView colors={colors} />

      <BottomNav activeTab="Modes" onNavigate={onNavigate} />
    </SafeAreaView>
  );
}

// ─── Browse view ─────────────────────────────────────────────
function FactCard({ item, colors }: { item: GeoFact; colors: ThemeColors }) {
  const styles = useMemo(() => createStyles(colors), [colors]);
  const meta = CATEGORY_BY_ID[item.category];
  const Icon = meta.Icon;
  return (
    <View style={[styles.factCard, { borderColor: colors.border }]}>
      {/* Visual anchor: the country flag, or the brand icon tile with the
          category icon when the fact is not tied to a single country. */}
      {item.flagId ? (
        <View style={styles.factMedia}>
          <FlagImage countryCode={item.flagId} size="small" fill accessibilityLabel={t(meta.labelKey)} />
        </View>
      ) : (
        <View style={[styles.factMedia, styles.factMediaTile, { backgroundColor: colors.accentSoft }]}>
          <Icon size={30} color={colors.onAccentSoft} />
        </View>
      )}
      <View style={styles.factContent}>
        <View style={styles.factEyebrow}>
          <Icon size={13} color={colors.textSecondary} />
          <Text style={[styles.factEyebrowText, { color: colors.textSecondary }]}>{t(meta.labelKey)}</Text>
        </View>
        <Text style={styles.factText}>{renderGeoFact(item)}</Text>
      </View>
    </View>
  );
}

/** The facts list with category filters. Also shown as the Facts section of Browse. */
export function BrowseView({ colors }: { colors: ThemeColors }) {
  const styles = useMemo(() => createStyles(colors), [colors]);
  const allFacts = useMemo(() => getGeoFacts(), []);
  const [filter, setFilter] = useState('all');

  const facts = useMemo(
    () => (filter === 'all' ? allFacts : allFacts.filter((f) => f.category === filter)),
    [allFacts, filter],
  );

  const renderItem = useCallback(
    // Same centered max-width column as the header and filters
    ({ item }: { item: GeoFact }) => (
      <ScreenContainer>
        <FactCard item={item} colors={colors} />
      </ScreenContainer>
    ),
    [colors],
  );

  return (
    <ScreenContainer flex>
      <FlatList
        data={facts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* One dropdown for the category, the count beside it */}
            <View style={styles.filterRow}>
              <View style={styles.filterBox}>
                <Dropdown
                  label={t('setup.filter')}
                  value={filter}
                  onChange={setFilter}
                  options={FILTERS.map((f) => ({ key: f.id, label: t(f.labelKey) }))}
                />
              </View>
              <Text style={styles.countLabel}>{t('geofacts.factCount', { count: facts.length })}</Text>
            </View>
          </>
        }
        ListFooterComponent={<View style={{ height: spacing.xl }} />}
      />
    </ScreenContainer>
  );
}

// ─── Quiz view ───────────────────────────────────────────────
// Opens straight on the first question. With friends, the round comes from a
// seed so the same ten questions can be sent as a challenge.
function QuizView({ colors, navigation, challenge, playerName, hostChallenge, onExit }: {
  colors: ThemeColors;
  navigation: Props['navigation'];
  challenge?: ChallengeData;
  playerName?: string;
  hostChallenge?: boolean;
  onExit: () => void;
}) {
  const styles = useMemo(() => createStyles(colors), [colors]);
  const seeded = !!challenge || !!hostChallenge;
  const deal = (): { seed: number | null; questions: GeoQuizQuestion[] } => {
    if (challenge?.seed !== undefined) {
      return { seed: challenge.seed, questions: generateSeededGeoQuiz(challengeLength(challenge), challenge.seed) };
    }
    if (seeded) {
      const seed = Math.floor(Math.random() * 2 ** 31);
      return { seed, questions: generateSeededGeoQuiz(GEO_QUIZ_COUNT, seed) };
    }
    return { seed: null, questions: generateGeoQuiz(GEO_QUIZ_COUNT) };
  };
  const [round, setRound] = useState(deal);
  const questions = round.questions;
  const [phase, setPhase] = useState<QuizPhase>('playing');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ correct: boolean; timeMs: number }[]>([]);
  const shownAt = useRef(Date.now());
  const score = answers.filter((a) => a.correct).length;
  const [name, setName] = useState('');
  useEffect(() => { getChallengeName().then((n) => setName(n)).catch(() => {}); }, []);

  const start = () => {
    hapticTap();
    setRound(deal());
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    shownAt.current = Date.now();
    setPhase('playing');
  };

  // Leaving mid-round asks first; a finished round just goes
  // Leaving with answers ends the round and shows the score so far
  const leave = async () => {
    if (phase === 'playing' && answers.length > 0) {
      const ok = await confirmAction({
        title: t('game.endTitle'),
        message: t('game.endSaved'),
        confirmLabel: t('game.endRound'),
        cancelLabel: t('common.cancel'),
      });
      if (ok) setPhase('done');
      return;
    }
    onExit();
  };

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const q = questions[index];
    const correct = i === q.answerIndex;
    setAnswers((a) => [...a, { correct, timeMs: Date.now() - shownAt.current }]);
    if (correct) {
      hapticCorrect();
    } else {
      hapticWrong();
      playWrongSound();
    }
  };

  const next = () => {
    hapticTap();
    if (index + 1 >= questions.length) {
      setPhase('done');
    } else {
      setIndex((n) => n + 1);
      setPicked(null);
      shownAt.current = Date.now();
    }
  };

  const sendChallenge = async () => {
    const host = name.trim();
    if (!host || round.seed === null) return;
    hapticTap();
    saveChallengeName(host);
    const data: ChallengeData = {
      hostName: host, mode: 'geofacts', timeLimit: 0, flagIds: [],
      hostResults: answers, seed: round.seed, questionCount: questions.length,
    };
    const code = encodeChallenge(data);
    if (!code) return;
    await shareMessage(generateChallengeShareCard(answers, host, `${APP_URL}/c/${code}`));
  };

  // Keys pick an answer; Enter moves on, or plays again. Swipe left moves on.
  const playing = phase === 'playing';
  const quizSwipe = useGameControls({
    optionCount: playing ? questions[index]?.options.length ?? 0 : 0,
    canPick: playing && picked === null,
    onPick: pick,
    canContinue: !playing || picked !== null,
    onContinue: playing ? next : start,
    canSwipe: playing && picked !== null,
  });

  const done = phase === 'done';
  const answeredCount = answers.length;

  return (
    // Swipe handlers sit on a plain View: ScrollView replaces some responder props with its own
    <View style={styles.quizWrap} {...quizSwipe}>
      <ProgressSegments total={questions.length} current={done ? questions.length : index} answered={answers.map((a) => a.correct)} />
      <ScreenContainer flex game>
        <GameTopBar
          onExit={leave}
          center={done ? undefined : (
            <View style={styles.centerInfo}>
              <Text style={styles.counter}>{t('game.questionOf', { current: index + 1, total: questions.length })}</Text>
              <Text style={styles.scoreText}>{t('game.correctCount', { count: score })}</Text>
            </View>
          )}
        />
        {done ? renderDone() : renderQuestion()}
      </ScreenContainer>
    </View>
  );

  function renderDone() {
    const hostScore = challenge ? challenge.hostResults.filter((r) => r.correct).length : 0;
    const sending = hostChallenge && !challenge;
    return (
      <ScrollView contentContainerStyle={styles.centerContent} keyboardShouldPersistTaps="handled">
        {/* The same score card as Results: percent big, the count under it */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreEyebrow}>{t('geofacts.title')}</Text>
          <Text style={styles.scoreBig}>{answeredCount > 0 ? Math.round((score / answeredCount) * 100) : 0}%</Text>
          <Text style={styles.scoreOf}>{score}/{answeredCount} {t('results.correct').toLowerCase()}</Text>
        </View>
        {challenge && (
          <Text style={styles.doneTitle}>
            {t('geofacts.versus', { me: playerName || t('live.you'), mine: score, theirs: hostScore, host: challenge.hostName })}
          </Text>
        )}
        {sending && (
          <>
            <TextInput
              style={styles.nameInput}
              value={name}
              onChangeText={setName}
              maxLength={MAX_CHALLENGE_NAME_LENGTH}
              placeholder={t('live.namePlaceholder')}
              placeholderTextColor={colors.textTertiary}
              accessibilityLabel={t('live.yourName')}
            />
            <PressableScale
              style={[styles.primaryBtn, !name.trim() && styles.primaryBtnOff]}
              disabled={!name.trim()}
              onPress={sendChallenge}
              accessibilityRole="button"
              accessibilityLabel={t('challenge.sendChallenge')}
            >
              <Text style={[styles.primaryBtnText, !name.trim() && styles.primaryBtnTextOff]}>{t('challenge.sendChallenge')}</Text>
            </PressableScale>
          </>
        )}
        <PressableScale style={sending ? styles.secondaryBtn : styles.primaryBtn} onPress={start} accessibilityRole="button" accessibilityLabel={t('geofacts.playAgain')}>
          <Text style={sending ? styles.secondaryBtnText : styles.primaryBtnText}>{t('geofacts.playAgain')}</Text>
        </PressableScale>
        <PressableScale style={styles.secondaryBtn} onPress={() => { hapticTap(); navigation.goBack(); }} accessibilityRole="button" accessibilityLabel={t('common.home')}>
          <Text style={styles.secondaryBtnText}>{t('common.home')}</Text>
        </PressableScale>
      </ScrollView>
    );
  }

  function renderQuestion() {
    const q = questions[index];
    const answered = picked !== null;
    const takeaway = answered ? getQuizTakeaway(q.id) : null;
    const meta = CATEGORY_BY_ID[q.category];
    const flagGrid = !!q.optionFlags;
    // The takeaway's flag, unless that flag is already on screen
    const laterFlag = q.laterFlagId && q.laterFlagId !== q.flagId && !q.optionCountries?.includes(q.laterFlagId)
      ? q.laterFlagId : undefined;
    return (
      <ScrollView contentContainerStyle={styles.quizContent} showsVerticalScrollIndicator={false}>
        {/* Every question has a picture: the country's flag, or the topic */}
        {!flagGrid && (
          <View style={styles.visual}>
            {q.flagId ? (
              <View style={styles.heroFlag}>
                <FlagImage countryCode={q.flagId} size="hero" transition={0} />
              </View>
            ) : meta ? (
              <IconTile size="xl">{(color, size) => <meta.Icon size={size} color={color} />}</IconTile>
            ) : null}
          </View>
        )}

        <Text style={styles.prompt}>{q.prompt}</Text>

        {flagGrid ? (
          <View style={styles.optsGrid}>
            <View style={styles.optsRow}>{q.options.slice(0, 2).map((opt, i) => renderFlagOpt(q, opt, i))}</View>
            <View style={styles.optsRow}>{q.options.slice(2, 4).map((opt, i) => renderFlagOpt(q, opt, i + 2))}</View>
          </View>
        ) : (
          <View style={styles.optsList}>{q.options.map((opt, i) => renderOpt(q, opt, i))}</View>
        )}

        {/* After answering: the fact, with the country's flag beside it */}
        {answered && (takeaway || laterFlag) && (
          <View style={styles.takeaway}>
            {laterFlag && (
              <View style={styles.takeawayFlag}>
                <FlagImage countryCode={laterFlag} size="small" fill transition={0} />
              </View>
            )}
            {takeaway && <Text style={styles.takeawayText}>{takeaway}</Text>}
          </View>
        )}

        {answered && (
          <PressableScale style={styles.primaryBtn} onPress={next} accessibilityRole="button" accessibilityLabel={index + 1 >= questions.length ? t('geofacts.seeResult') : t('geofacts.next')}>
            <Text style={styles.primaryBtnText}>{index + 1 >= questions.length ? t('geofacts.seeResult') : t('geofacts.next')}</Text>
          </PressableScale>
        )}
      </ScrollView>
    );
  }

  function optLabel(q: GeoQuizQuestion, label: string, i: number) {
    const answered = picked !== null;
    return [label, answered && i === q.answerIndex ? t('results.correct') : null, answered && picked === i && i !== q.answerIndex ? t('game.yourPick') : null]
      .filter(Boolean).join(', ');
  }

  function renderOpt(q: GeoQuizQuestion, label: string, i: number) {
    const answered = picked !== null;
    const showCorrect = answered && i === q.answerIndex;
    const showWrong = picked === i && i !== q.answerIndex;
    const country = q.optionCountries?.[i];
    return (
      <PressableScale haptic={false}
        key={`${index}-${i}`}
        style={[styles.optRow, showCorrect && styles.optCorrect, showWrong && styles.optWrong]}
        onPress={() => pick(i)}
        disabled={answered}
        accessibilityRole="button"
        accessibilityLabel={optLabel(q, label, i)}
        accessibilityState={{ disabled: answered, selected: picked === i }}
      >
        {country && (
          // On flag-design questions the flags would give it away: they show once answered
          <View style={styles.optRowFlag}>
            {(answered || q.category !== 'flags') && <FlagImage countryCode={country} size="small" fill transition={0} />}
          </View>
        )}
        <Text style={styles.optRowText}>{label}</Text>
        {showCorrect && <AnswerMark kind="correct" pinned={false} />}
        {showWrong && <AnswerMark kind="wrong" pinned={false} />}
      </PressableScale>
    );
  }

  function renderFlagOpt(q: GeoQuizQuestion, label: string, i: number) {
    const answered = picked !== null;
    const showCorrect = answered && i === q.answerIndex;
    const showWrong = picked === i && i !== q.answerIndex;
    const flagCode = q.optionFlags![i];
    return (
      <View key={`${index}-${i}`} style={styles.optWrap}>
        <PressableScale haptic={false}
          style={[styles.optBtn, showCorrect && styles.optCorrect, showWrong && styles.optWrong]}
          onPress={() => pick(i)}
          disabled={answered}
          accessibilityRole="button"
          accessibilityLabel={optLabel(q, label, i)}
          accessibilityState={{ disabled: answered, selected: picked === i }}
        >
          <View style={styles.optFlagContent}>
            <View style={styles.optFlagWrap}>
              <FlagImage countryCode={flagCode} size="small" fill accessibilityLabel={label} />
            </View>
            {answered && (
              <Text style={styles.optFlagLabel} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>
                {label}
              </Text>
            )}
            {showCorrect && <AnswerMark kind="correct" pinned={false} />}
            {showWrong && <AnswerMark kind="wrong" pinned={false} />}
          </View>
        </PressableScale>
      </View>
    );
  }
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      paddingHorizontal: spacing.md,
      paddingTop: spacing.sm,
      paddingBottom: spacing.sm,
    },
    title: {
      ...typography.title,
      color: colors.ink,
    },
    subtitle: {
      ...typography.caption,
      color: colors.textTertiary,
      marginTop: spacing.xxs,
      marginBottom: spacing.md,
    },

    // Toggle
    toggleRow: {
      flexDirection: 'row',
      gap: spacing.sm,
    },

    // Browse list
    list: {
      flex: 1,
    },
    listContent: {
      paddingHorizontal: spacing.md,
      paddingTop: spacing.xs,
    },
    filterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, marginBottom: spacing.sm },
    filterBox: { width: '50%' },
    countLabel: {
      ...typography.micro,
      color: colors.textTertiary,
    },
    factCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: borderRadius.lg,
      padding: spacing.md,
      marginBottom: spacing.sm,
    },
    factMedia: {
      width: 104,
      aspectRatio: 3 / 2,
      borderRadius: borderRadius.sm,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: colors.ruleDark,
    },
    factMediaTile: {
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: 'transparent',
    },
    factContent: {
      flex: 1,
      gap: spacing.xs,
      paddingTop: spacing.xxs,
    },
    factEyebrow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
    },
    factEyebrowText: {
      ...typography.eyebrow,
    },
    factText: {
      fontSize: fontSize.body,
      fontFamily: fontFamily.body,
      color: colors.ink,
      lineHeight: 23,
    },

    // Quiz
    quizWrap: { flex: 1 },
    centerInfo: { alignItems: 'center' },
    counter: {
      fontFamily: fontFamily.display,
      fontSize: fontSize.lg + 2,
      fontVariant: ['tabular-nums'],
      color: colors.text,
    },
    scoreText: { ...typography.caption, color: colors.textSecondary },
    // Anchored to the top, so answering adds below without moving the question
    quizContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
      paddingBottom: spacing.xl,
    },
    visual: {
      alignItems: 'center',
      marginBottom: spacing.lg,
    },
    heroFlag: {
      alignSelf: 'center',
      width: '100%',
      maxWidth: layout.maxFlagWidth,
      alignItems: 'center',
    },
    prompt: {
      ...typography.heading,
      color: colors.text,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    optsList: { gap: spacing.xs },
    optRow: {
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.md,
      minHeight: 52,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      borderWidth: 1,
      borderColor: colors.lineControl,
      borderRadius: borderRadius.md,
    },
    optRowText: { ...typography.bodyBold, color: colors.text, flex: 1 },
    optsGrid: { gap: spacing.sm },
    optsRow: { flexDirection: 'row', gap: spacing.sm },
    optWrap: { flex: 1 },
    optBtn: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.lineControl,
      borderRadius: borderRadius.md,
      padding: spacing.xs,
      alignItems: 'center',
      justifyContent: 'center',
    },
    optFlagContent: { width: '100%', alignItems: 'center', gap: spacing.xs },
    optFlagWrap: {
      width: '100%',
      aspectRatio: 3 / 2,
      borderRadius: borderRadius.xs,
      overflow: 'hidden',
    },
    optFlagLabel: { ...typography.microMedium, color: colors.text, textAlign: 'center' },
    optCorrect: { backgroundColor: colors.successBg, borderColor: colors.success },
    optWrong: { backgroundColor: colors.errorBg, borderColor: colors.error },
    takeaway: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: spacing.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.md,
      padding: spacing.md,
      marginTop: spacing.md,
    },
    takeawayText: { ...typography.body, color: colors.textSecondary, flex: 1 },
    takeawayFlag: { width: 64, aspectRatio: 3 / 2, marginTop: spacing.xxs },
    optRowFlag: { width: 36, aspectRatio: 3 / 2 },

    // Round done
    centerContent: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: spacing.lg,
      gap: spacing.md,
    },
    scoreCard: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.accentMark,
      borderRadius: borderRadius.lg,
      paddingVertical: spacing.xl,
      gap: spacing.xs,
    },
    scoreBig: {
      fontFamily: fontFamily.display,
      fontSize: fontSize.hero,
      fontVariant: ['tabular-nums'],
      color: colors.text,
    },
    scoreEyebrow: { ...typography.caption, color: colors.textSecondary },
    scoreOf: { ...typography.body, color: colors.textSecondary },
    doneTitle: { ...typography.bodyBold, color: colors.text, textAlign: 'center' },

    // Buttons
    primaryBtn: {
      ...btn.primary,
      alignSelf: 'stretch',
      marginTop: spacing.md,
    },
    primaryBtnOff: { ...btn.disabled },
    primaryBtnTextOff: { ...btn.disabledText },
    nameInput: {
      ...typography.body, color: colors.text, textAlign: 'center', minHeight: 52, alignSelf: 'stretch',
      paddingHorizontal: spacing.md, backgroundColor: colors.background,
      borderWidth: 1, borderColor: colors.lineControl, borderRadius: borderRadius.md,
    },
    primaryBtnText: {
      ...btn.primaryText,
      textAlign: 'center',
    },
    secondaryBtn: {
      ...btn.secondary,
      alignSelf: 'stretch',
    },
    secondaryBtnText: {
      ...btn.secondaryText,
      textAlign: 'center',
    },
  });
};
