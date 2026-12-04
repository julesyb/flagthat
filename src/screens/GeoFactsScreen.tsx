import React, { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, StatusBar, FlatList, ScrollView, TextInput, Keyboard, KeyboardAvoidingView, Platform } from 'react-native';
import PressableScale from '../components/PressableScale';
import BackBar from '../components/BackBar';
import SegBtn from '../components/SegBtn';
import Dropdown from '../components/Dropdown';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePreventRemove } from '@react-navigation/native';
import { fontFamily, fontSize, spacing, borderRadius, typography, buildButtons, layout, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticTap, hapticCorrect, hapticWrong, playWrongSound } from '../utils/feedback';
import { getGeoFacts, generateGeoQuiz, generateSeededGeoQuiz, renderGeoFact, getQuizTakeaway, GeoFact, GeoQuizQuestion, FactCategory, GeoTopic } from '../data/facts';
import { RootStackParamList } from '../types/navigation';
import FlagImage from '../components/FlagImage';
import { FlagIcon, TrophyIcon, CompassIcon, GlobeIcon, CalendarIcon, UsersIcon, CheckIcon, CrossIcon } from '../components/Icons';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import GameTopBar from '../components/GameTopBar';
import ProgressSegments from '../components/ProgressSegments';
import AnswerMark from '../components/AnswerMark';
import AnswerSuggestions from '../components/AnswerSuggestions';
import { checkAnswer, checkPlaceAnswer, suggestCountries } from '../utils/gameEngine';
import { getAllFlags } from '../data';
import { translateName } from '../data/countryNames';
import { GeoDifficulty } from '../types';
import CornerFrame from '../components/CornerFrame';
import { confirmAction } from '../utils/confirm';
import { useNavTabs } from '../hooks/useNavTabs';
import { useGameControls } from '../hooks/useGameControls';
import { ChallengeData, challengeLength, generateChallengeShareCard } from '../utils/challengeCode';
import { getChallengeName, saveChallengeName, updateStats, addGameHistoryEntry } from '../utils/storage';
import { shareMessage } from '../utils/share';
import * as Clipboard from 'expo-clipboard';
import { MAX_CHALLENGE_NAME_LENGTH } from '../utils/config';
import { makeChallengeLink, recordSentChallenge, recordReceivedChallenge, postPlayAndFetchBoard, boardEntries, padToRound } from '../utils/challengeSend';
import type { ChallengePlay } from '../utils/challengeServer';
import DailyLeaderboard from '../components/DailyLeaderboard';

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

/** Bracket arms around a question with no flag, shorter than Home's */
const BRACKET_ARM = 20;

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
          challenge={route.params?.challenge}
          playerName={route.params?.playerName}
          hostChallenge={route.params?.hostChallenge}
          difficulty={route.params?.difficulty ?? 'medium'}
          count={route.params?.questionCount ?? GEO_QUIZ_COUNT}
          topic={route.params?.topic ?? 'all'}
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
        // Only a few screens of facts (and their flags) stay drawn at a time
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={5}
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
function QuizView({ colors, challenge, playerName, hostChallenge, difficulty, count, topic, onExit }: {
  colors: ThemeColors;
  challenge?: ChallengeData;
  playerName?: string;
  hostChallenge?: boolean;
  difficulty: GeoDifficulty;
  count: number;
  topic: GeoTopic;
  onExit: () => void;
}) {
  const styles = useMemo(() => createStyles(colors), [colors]);
  const seeded = !!challenge || !!hostChallenge;
  // A friend's challenge is played at the difficulty it was sent with
  const roundDifficulty: GeoDifficulty = challenge ? challenge.geoDifficulty ?? 'medium' : difficulty;
  const roundTopic: GeoTopic = challenge ? challenge.geoTopic ?? 'all' : topic;
  const deal = (): { seed: number | null; questions: GeoQuizQuestion[] } => {
    if (challenge?.seed !== undefined) {
      return { seed: challenge.seed, questions: generateSeededGeoQuiz(challengeLength(challenge), challenge.seed, roundDifficulty, roundTopic) };
    }
    if (seeded) {
      const seed = Math.floor(Math.random() * 2 ** 31);
      return { seed, questions: generateSeededGeoQuiz(count, seed, roundDifficulty, roundTopic) };
    }
    return { seed: null, questions: generateGeoQuiz(count, undefined, roundDifficulty, roundTopic) };
  };
  const [round, setRound] = useState(deal);
  const questions = round.questions;
  const [phase, setPhase] = useState<QuizPhase>('playing');
  const [index, setIndex] = useState(0);
  // The option picked, or for a typed answer the right one (or -1 when it was wrong)
  const [picked, setPicked] = useState<number | null>(null);
  const [typedText, setTypedText] = useState('');
  // Every country, for suggestions while typing a country's name
  const namePairs = useMemo(() => getAllFlags().map((f) => ({ english: f.name, display: translateName(f.name) })), []);
  // What was given for each question, for the review at the end
  const [answers, setAnswers] = useState<{ correct: boolean; timeMs: number; given: string }[]>([]);
  const shownAt = useRef(Date.now());
  const score = answers.filter((a) => a.correct).length;
  const [name, setName] = useState('');
  useEffect(() => { getChallengeName().then((n) => setName(n)).catch(() => {}); }, []);
  // One server challenge per round, however many times Send is tapped
  const sendingRef = useRef(false);
  const sentCodeRef = useRef<string | null>(null);
  // A friend's challenge: everyone who played it, once this play is saved
  const [board, setBoard] = useState<ChallengePlay[] | null>(null);
  const savedPlayRef = useRef(false);

  const start = () => {
    // A friend's challenge is played once
    if (challenge) return;
    hapticTap();
    sentCodeRef.current = null;
    statsSavedRef.current = false;
    setRound(deal());
    setIndex(0);
    setPicked(null);
    setTypedText('');
    setAnswers([]);
    shownAt.current = Date.now();
    setPhase('playing');
  };

  // Leaving mid-round asks first, then ends the round and shows the score so
  // far (a friend's challenge out of the whole round); a finished round just goes
  const askingRef = useRef(false);
  const askToEnd = async () => {
    if (askingRef.current) return;
    askingRef.current = true;
    const ok = await confirmAction({
      title: t('game.endTitle'),
      message: challenge ? t('game.leaveScored') : t('game.endSaved'),
      confirmLabel: t('game.endRound'),
      cancelLabel: t('common.cancel'),
    });
    askingRef.current = false;
    if (ok) setPhase('done');
  };
  const midRound = phase === 'playing' && answers.length > 0;
  // System back, browser back and Android back ask the same
  usePreventRemove(midRound, () => { askToEnd(); });
  const leave = () => {
    if (midRound) { askToEnd(); return; }
    onExit();
  };

  // Every round played counts toward lifetime stats and the activity grid,
  // out of the questions answered (a friend's challenge out of the whole round)
  const statsSavedRef = useRef(false);
  useEffect(() => {
    if (phase !== 'done' || statsSavedRef.current || answers.length === 0) return;
    statsSavedRef.current = true;
    const right = answers.filter((a) => a.correct);
    let best = 0;
    answers.reduce((run, a) => { const n = a.correct ? run + 1 : 0; best = Math.max(best, n); return n; }, 0);
    const speed = right.length > 0 ? { correctTimeMs: right.reduce((s, a) => s + a.timeMs, 0), correctCount: right.length } : undefined;
    const outOf = challenge ? Math.max(questions.length, answers.length) : answers.length;
    (async () => {
      await updateStats(right.length, answers.length, best, 'geofacts', 'all', speed);
      await addGameHistoryEntry(Math.round((right.length / outOf) * 100), 'geofacts');
    })().catch(() => {});
  }, [phase]);

  // A friend's play: kept in history (so it can't be played again) and saved
  // with the challenge, then everyone who played it
  useEffect(() => {
    if (phase !== 'done' || !challenge || !playerName || savedPlayRef.current || answers.length === 0) return;
    savedPlayRef.current = true;
    const played = answers.map((a) => ({ correct: a.correct, timeMs: a.timeMs }));
    recordReceivedChallenge(challenge, playerName, padToRound(played, questions.length)).catch(() => {});
    const code = challenge.serverCode;
    if (!code) return;
    let live = true;
    postPlayAndFetchBoard(code, playerName, played, questions.length)
      .then((b) => { if (live) setBoard(b); })
      .catch(() => {});
    return () => { live = false; };
  }, [phase]);

  const record = (i: number, correct: boolean, given: string) => {
    setPicked(i);
    setAnswers((a) => [...a, { correct, timeMs: Date.now() - shownAt.current, given }]);
    if (correct) {
      hapticCorrect();
    } else {
      hapticWrong();
      playWrongSound();
    }
  };

  const pick = (i: number) => {
    if (picked !== null) return;
    record(i, i === questions[index].answerIndex, questions[index].options[i]);
  };

  // A typed answer: a country's name forgives slips like the flag quiz; a capital the same
  const submitTyped = (text = typedText) => {
    const q = questions[index];
    if (picked !== null || !q.typed || !text.trim()) return;
    Keyboard.dismiss();
    setTypedText(text);
    const correct = q.typed.kind === 'country' ? checkAnswer(text, q.typed.answer) : checkPlaceAnswer(text, q.typed.answer);
    record(correct ? q.answerIndex : -1, correct, text.trim());
  };

  const next = () => {
    hapticTap();
    if (index + 1 >= questions.length) {
      setPhase('done');
    } else {
      setIndex((n) => n + 1);
      setPicked(null);
      setTypedText('');
      shownAt.current = Date.now();
    }
  };

  // Challenge opens the share sheet; Copy link puts the same link on the clipboard
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  const sendChallenge = async (how: 'share' | 'copy') => {
    const host = name.trim();
    if (!host || round.seed === null || sendingRef.current) return;
    hapticTap();
    saveChallengeName(host);
    // Ended early: the friend still gets the whole round, the rest counted as missed
    const hostResults = padToRound(answers.map((a) => ({ correct: a.correct, timeMs: a.timeMs })), questions.length);
    const data: ChallengeData = {
      hostName: host, mode: 'geofacts', timeLimit: 0, flagIds: [],
      hostResults, seed: round.seed, questionCount: questions.length, geoDifficulty: roundDifficulty, geoTopic: roundTopic,
    };
    sendingRef.current = true;
    const sent = await makeChallengeLink(data, sentCodeRef.current);
    sendingRef.current = false;
    if (!sent) return;
    sentCodeRef.current = sent.serverCode;
    recordSentChallenge(sent, data).catch(() => {});
    if (how === 'copy') {
      try {
        await Clipboard.setStringAsync(sent.link);
        setCopied(true);
      } catch { /* nothing copied, the button stays as it was */ }
      return;
    }
    await shareMessage(generateChallengeShareCard(hostResults, host, sent.link));
  };

  // Keys pick an answer; Enter moves on, or plays again. Swipe left moves on.
  const playing = phase === 'playing';
  const quizSwipe = useGameControls({
    optionCount: playing && !questions[index]?.typed ? questions[index]?.options.length ?? 0 : 0,
    canPick: playing && picked === null,
    onPick: pick,
    // A friend's finished challenge has nothing to replay
    canContinue: playing ? picked !== null : !challenge,
    onContinue: playing ? next : start,
    canSwipe: playing && picked !== null,
  });

  const done = phase === 'done';
  // A friend's challenge is scored out of the whole round, like the other games
  const answeredCount = challenge ? questions.length : answers.length;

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
        {challenge && playerName && board && board.length > 1 && (
          <DailyLeaderboard
            title={t('challenge.everyone')}
            total={questions.length}
            entries={boardEntries(board, playerName)}
          />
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
            {/* Challenge shares the message, Copy link copies the link */}
            <View style={styles.btnRow}>
              <PressableScale
                style={[styles.primaryBtn, styles.btnHalf, !name.trim() && styles.primaryBtnOff]}
                disabled={!name.trim()}
                onPress={() => sendChallenge('share')}
                accessibilityRole="button"
                accessibilityLabel={t('challenge.dare')}
              >
                <Text style={[styles.primaryBtnText, !name.trim() && styles.primaryBtnTextOff]}>{t('challenge.dare')}</Text>
              </PressableScale>
              <PressableScale
                style={[styles.secondaryBtn, styles.btnHalf, !name.trim() && styles.primaryBtnOff]}
                disabled={!name.trim()}
                onPress={() => sendChallenge('copy')}
                accessibilityRole="button"
                accessibilityLabel={copied ? t('common.linkCopied') : t('common.copyLink')}
              >
                <Text style={[styles.secondaryBtnText, !name.trim() && styles.primaryBtnTextOff]}>{copied ? t('common.linkCopied') : t('common.copyLink')}</Text>
              </PressableScale>
            </View>
          </>
        )}
        {!challenge && (
          <PressableScale style={sending ? styles.secondaryBtn : styles.primaryBtn} onPress={start} accessibilityRole="button" accessibilityLabel={t('geofacts.playAgain')}>
            <Text style={sending ? styles.secondaryBtnText : styles.primaryBtnText}>{t('geofacts.playAgain')}</Text>
          </PressableScale>
        )}
        {/* A friend's challenge has no new round, so going home is the main button */}
        <PressableScale style={challenge ? styles.primaryBtn : styles.secondaryBtn} onPress={() => { hapticTap(); onExit(); }} accessibilityRole="button" accessibilityLabel={t('common.home')}>
          <Text style={challenge ? styles.primaryBtnText : styles.secondaryBtnText}>{t('common.home')}</Text>
        </PressableScale>
        {/* Every question answered, with the right answer and what was given when it was wrong */}
        {answers.length > 0 && (
          <View style={styles.review}>
            <Text style={styles.reviewTitle}>{t('common.review')}</Text>
            {answers.map((a, i) => {
              const q = questions[i];
              if (!q) return null;
              return (
                <View key={q.id} style={[styles.reviewRow, i > 0 && styles.reviewRowDivider]}>
                  {a.correct ? <CheckIcon size={16} color={colors.successText} /> : <CrossIcon size={16} color={colors.errorText} />}
                  <View style={styles.reviewText}>
                    <Text style={styles.reviewPrompt}>{q.prompt}</Text>
                    <Text style={styles.reviewAnswer}>{q.options[q.answerIndex]}</Text>
                    {!a.correct && a.given ? <Text style={styles.reviewGiven}>{t('results.youSaid', { answer: a.given })}</Text> : null}
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    );
  }

  function renderQuestion() {
    const q = questions[index];
    const answered = picked !== null;
    const takeaway = answered ? getQuizTakeaway(q.id) : null;
    const flagGrid = !!q.optionFlags;
    // The takeaway's flag, unless that flag is already on screen
    const laterFlag = q.laterFlagId && q.laterFlagId !== q.flagId && !q.optionCountries?.includes(q.laterFlagId)
      ? q.laterFlagId : undefined;
    return (
      <KeyboardAvoidingView style={styles.kbArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.quizContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* The country's flag where the question has one; otherwise the question sits in the brackets */}
        {!flagGrid && q.flagId && (
          <View style={styles.visual}>
            <View style={styles.heroFlag}>
              <FlagImage countryCode={q.flagId} size="hero" transition={0} />
            </View>
          </View>
        )}

        {!flagGrid && !q.flagId ? (
          <CornerFrame arm={BRACKET_ARM} style={styles.promptFrame}>
            <Text style={[styles.prompt, styles.promptFramed]}>{q.prompt}</Text>
          </CornerFrame>
        ) : (
          <Text style={styles.prompt}>{q.prompt}</Text>
        )}

        {q.typed ? renderTyped(q) : flagGrid ? (
          <View style={styles.optsGrid}>
            <View style={styles.optsRow}>{q.options.slice(0, 2).map((opt, i) => renderFlagOpt(q, opt, i))}</View>
            {q.options.length > 2 && <View style={styles.optsRow}>{q.options.slice(2, 4).map((opt, i) => renderFlagOpt(q, opt, i + 2))}</View>}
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
      </KeyboardAvoidingView>
    );
  }

  // Typed: a box (with country suggestions above it) until answered, then the
  // answer as a Correct row, and what was typed as Your pick when it was wrong
  function renderTyped(q: GeoQuizQuestion) {
    if (picked !== null) {
      return (
        <View style={styles.optsList}>
          {renderOpt(q, q.options[q.answerIndex], q.answerIndex)}
          {picked === -1 && (
            <View style={[styles.optRow, styles.optWrong]} accessibilityLabel={`${typedText}, ${t('game.yourPick')}`}>
              <Text style={styles.optRowText}>{typedText}</Text>
              <AnswerMark kind="wrong" pinned={false} />
            </View>
          )}
        </View>
      );
    }
    const empty = !typedText.trim();
    const suggestions = q.typed?.kind === 'country' ? suggestCountries(typedText, namePairs) : [];
    return (
      <View style={styles.typedBox}>
        <AnswerSuggestions
          items={suggestions.map((pair) => ({ key: pair.english, label: pair.display }))}
          onPick={(english) => submitTyped(translateName(english))}
        />
        <TextInput
          style={styles.typedInput}
          value={typedText}
          onChangeText={setTypedText}
          placeholder={t('game.typePlaceholder')}
          placeholderTextColor={colors.textTertiary}
          autoCapitalize="words"
          autoCorrect={false}
          spellCheck={false}
          autoComplete="off"
          textContentType="none"
          returnKeyType="done"
          onSubmitEditing={() => submitTyped()}
          accessibilityLabel={t('game.typePlaceholder')}
        />
        <PressableScale
          style={[styles.primaryBtn, empty && styles.primaryBtnOff]}
          onPress={() => submitTyped()}
          disabled={empty}
          accessibilityRole="button"
          accessibilityLabel={t('common.submit')}
          accessibilityState={{ disabled: empty }}
        >
          <Text style={[styles.primaryBtnText, empty && styles.primaryBtnTextOff]}>{t('common.submit')}</Text>
        </PressableScale>
      </View>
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
    kbArea: { flex: 1 },
    typedBox: { gap: spacing.md },
    typedInput: {
      outlineWidth: 0,
      outlineStyle: 'solid', // no browser focus ring; the caret shows focus
      backgroundColor: colors.surface,
      padding: spacing.lg,
      ...typography.body,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.lineControl,
      borderRadius: borderRadius.md,
      textAlign: 'center',
    },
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
    promptFrame: {
      alignSelf: 'stretch',
      marginBottom: spacing.lg,
    },
    promptFramed: {
      paddingVertical: spacing.xl,
      paddingHorizontal: spacing.lg,
      marginBottom: 0,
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
    review: {
      alignSelf: 'stretch',
      marginTop: spacing.md,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.lg,
      paddingHorizontal: spacing.md,
      paddingTop: spacing.md,
    },
    reviewTitle: { ...typography.bodyBold, color: colors.text, marginBottom: spacing.xs },
    reviewRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start', paddingVertical: spacing.md },
    reviewRowDivider: { borderTopWidth: 1, borderTopColor: colors.line },
    reviewText: { flex: 1, gap: spacing.xxs },
    reviewPrompt: { ...typography.caption, color: colors.textSecondary },
    reviewAnswer: { ...typography.bodyBold, color: colors.text },
    reviewGiven: { ...typography.caption, color: colors.errorText },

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
    btnRow: { flexDirection: 'row', gap: spacing.sm, alignSelf: 'stretch', marginTop: spacing.md },
    btnHalf: { flex: 1, marginTop: 0 },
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
