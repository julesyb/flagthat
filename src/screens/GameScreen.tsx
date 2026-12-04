import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, Animated, Keyboard, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import AnswerSuggestions from '../components/AnswerSuggestions';
import { useKeyboardVisible } from '../hooks/useKeyboardVisible';
import PressableScale from '../components/PressableScale';
import AnswerMark from '../components/AnswerMark';
import ProgressSegments from '../components/ProgressSegments';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemeColors, spacing, typography, fontFamily, fontSize, buildButtons, borderRadius, layout } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { GameQuestion, GameResult } from '../types';
import { generateQuestions, generateDailyQuestions, generatePracticeQuestions, checkAnswer, suggestCountries, getTodayDateString } from '../utils/gameEngine';
import { getMissedFlagIds, getSettings, isDailyCompleteToday } from '../utils/storage';
import { hapticCorrect, hapticWrong, hapticTap, playCorrectSound, playWrongSound } from '../utils/feedback';
import { t } from '../utils/i18n';
import { translateName, flagName } from '../data/countryNames';
import FlagImage from '../components/FlagImage';
import MapImage from '../components/MapImage';
import { useGameAnimations } from '../hooks/useGameAnimations';
import { useCountdown } from '../hooks/useCountdown';
import { useGameExit } from '../hooks/useGameExit';
import { useGameControls } from '../hooks/useGameControls';
import { getFlagByName, getFlagsForCategory } from '../data';
import { RootStackParamList } from '../types/navigation';
import { AFTER_LEARN_MS, UNLIMITED_QUESTIONS, COUNT_IN_SECONDS } from '../utils/config';
import CountIn from '../components/CountIn';
import GameTopBar from '../components/GameTopBar';
import LearnCard from '../components/LearnCard';
import ScreenContainer from '../components/ScreenContainer';
import { buildChallengeQuestions } from '../utils/challengeCode';
import { countCorrect } from '../utils/gameHelpers';

/** The Home flag's answer time is capped, so a flag left on screen doesn't skew stats. */
const OPENING_TIME_CAP_MS = 30_000;

type Props = NativeStackScreenProps<RootStackParamList, 'Game'>;

export default function GameScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { config, challenge, playerName } = route.params;
  // A question already answered on Home becomes question 1 of this round
  const opening = route.params.opening && route.params.opening.question?.flag ? route.params.opening : undefined;
  const openingPlayedRef = useRef(false);
  // Time the opening from when it was last on screen, but never count more than the cap
  const openingStartRef = useRef(opening ? Math.max(opening.shownAt, Date.now() - OPENING_TIME_CAP_MS) : 0);
  const isTimeAttack = config.mode === 'timeattack';
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<GameResult[]>([]);
  const [textInput, setTextInput] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const guessLimit = config.guessLimit ?? 0; // 0 = unlimited
  const livesRemaining = guessLimit > 0 ? guessLimit - wrongCount : null;
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  // Timed Quiz: 3, 2, 1, then the clock starts
  const [countIn, setCountIn] = useState(isTimeAttack ? COUNT_IN_SECONDS : 0);
  const counting = countIn > 0;
  useEffect(() => {
    if (!counting) return;
    const id = setTimeout(() => {
      setCountIn((n) => n - 1);
      if (countIn === 1) setQuestionStartTime(Date.now());
    }, 1000);
    return () => clearTimeout(id);
  }, [countIn, counting]);
  const timeLeft = useCountdown(config.timeLimit || 60, isTimeAttack && !counting);
  const { fadeAnim, streakScale, animateStreak, animateTransition } = useGameAnimations();

  // Leave when there is nothing to play, instead of loading forever
  const leave = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace('Home');
  }, [navigation]);

  useEffect(() => {
    const start = (q: GameQuestion[]) => {
      if (q.length === 0) {
        leave();
        return;
      }
      setQuestions(q);
      // Time the opening from when it appeared on Home
      setQuestionStartTime(opening && q[0]?.flag.id === opening.question.flag.id ? openingStartRef.current : Date.now());
    };
    if (challenge) {
      start(buildChallengeQuestions(challenge.flagIds, challenge.mode, challenge.difficulty) || []);
    } else if (config.mode === 'daily') {
      // One go per day, even from a pasted link
      isDailyCompleteToday().then((done) => {
        if (done && (!config.dailyDate || config.dailyDate === getTodayDateString())) leave();
        else start(generateDailyQuestions(config.dailyDate));
      }).catch(() => start(generateDailyQuestions(config.dailyDate)));
    } else if (config.mode === 'practice') {
      getMissedFlagIds().then((ids) => start(generatePracticeQuestions(ids))).catch(leave);
    } else if (opening && !isTimeAttack) {
      const rest = generateQuestions({ ...config, questionCount: config.questionCount })
        .filter((q) => q.flag.id !== opening.question.flag.id)
        .slice(0, Math.max(0, config.questionCount - 1));
      start([opening.question, ...rest]);
    } else {
      const timeAttackConfig = isTimeAttack
        ? { ...config, questionCount: UNLIMITED_QUESTIONS }
        : config;
      start(generateQuestions(timeAttackConfig));
    }
  }, []);

  // Learn card: after a miss, show the picked flag next to the answer until the player taps "Got it".
  const missTipsRef = useRef(true);
  const [learnPick, setLearnPick] = useState<string | null>(null);
  useEffect(() => {
    getSettings().then((st) => { missTipsRef.current = st.missTips; }).catch(() => {});
  }, []);

  const pendingResultsRef = useRef<GameResult[] | null>(null);
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrongCountRef = useRef(0);
  const resultsRef = useRef<GameResult[]>([]);
  const navigatedRef = useRef(false);

  // One way out: finishing, the X, Esc and system back all go through here
  const { exit, finish } = useGameExit({
    navigation, config, challenge, playerName,
    getResults: () => pendingResultsRef.current ?? resultsRef.current,
    questionTotal: isTimeAttack ? undefined : questions.length,
    onLeave: () => {
      navigatedRef.current = true;
      if (autoAdvanceRef.current) { clearTimeout(autoAdvanceRef.current); autoAdvanceRef.current = null; }
    },
  });

  // Clean up auto-advance timer on unmount
  useEffect(() => {
    return () => {
      if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    };
  }, []);

  // When timeLeft hits 0, navigate to results
  useEffect(() => {
    if (isTimeAttack && timeLeft === 0 && !navigatedRef.current) {
      const finalResults = pendingResultsRef.current ?? resultsRef.current;
      navigatedRef.current = true;
      if (autoAdvanceRef.current) {
        clearTimeout(autoAdvanceRef.current);
        autoAdvanceRef.current = null;
      }
      if (finalResults.length > 0) {
        finish(finalResults);
      } else {
        // Time ran out with nothing answered: no round to score
        leave();
      }
    }
  }, [timeLeft]);

  const currentQuestion = questions[currentIndex];
  const isHard = config.mode === 'hard' || config.difficulty === 'hard';
  const isMapMode = config.displayMode === 'map';
  const isAutocomplete = isHard && config.autocomplete === true;
  // The Home flag was answered by choice, so question 1 shows its options even in hard mode
  const isOpeningQuestion = !!opening && currentIndex === 0 && currentQuestion?.flag.id === opening.question.flag.id;
  const typing = isHard && !isOpeningQuestion;
  const keyboardUp = useKeyboardVisible();

  const categoryCountryNames = useMemo(
    () => getFlagsForCategory(config.category).map((f) => f.name).sort(),
    [config.category],
  );

  // Build pairs of { english, display } for suggestion matching on translated names
  const namePairs = useMemo(
    () => categoryCountryNames.map((name) => ({ english: name, display: translateName(name) })),
    [categoryCountryNames],
  );

  const suggestions = useMemo(() => {
    if (!isAutocomplete || showFeedback) return [];
    return suggestCountries(textInput, namePairs);
  }, [isAutocomplete, textInput, showFeedback, namePairs]);

  const goToNext = useCallback(() => {
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
    const newResults = pendingResultsRef.current;
    if (!newResults) return;
    pendingResultsRef.current = null;

    if (currentIndex < questions.length - 1) {
      animateTransition(() => {
        setResults(newResults);
        setCurrentIndex((i) => i + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setLastAnswerCorrect(false);
        setTextInput('');
        setQuestionStartTime(Date.now());
        Keyboard.dismiss();
      });
    } else if (!navigatedRef.current) {
      navigatedRef.current = true;
      finish(newResults);
    }
  }, [currentIndex, questions, navigation, config, animateTransition]);

  const handleAnswer = useCallback(
    (answer: string) => {
      if (showFeedback) return;

      hapticTap();
      const correct = checkAnswer(answer, currentQuestion.flag.name);
      const timeTaken = Date.now() - questionStartTime;

      setSelectedAnswer(answer);
      setShowFeedback(true);
      setLastAnswerCorrect(correct);

      if (correct) {
        hapticCorrect();
        playCorrectSound();
        setCurrentStreak((s) => s + 1);
        animateStreak();
      } else {
        hapticWrong();
        playWrongSound();
        setCurrentStreak(0);
        wrongCountRef.current += 1;
        setWrongCount(wrongCountRef.current);
      }

      const result: GameResult = {
        question: currentQuestion,
        userAnswer: answer,
        correct,
        timeTaken,
      };

      const newResults = [...resultsRef.current, result];
      pendingResultsRef.current = newResults;
      resultsRef.current = newResults;

      // Check if guess limit reached (game over)
      const isEliminated = guessLimit > 0 && wrongCountRef.current >= guessLimit;

      const feedbackDelay = isTimeAttack
        ? (correct ? 300 : 600)
        : (correct && !isMapMode ? 600 : 1200);

      // The last life always shows the answer: the round ends after "Got it"
      const showLearn = !correct && !isTimeAttack && (missTipsRef.current || isEliminated);

      if (showLearn) {
        // Wait for "Got it" instead of auto-advancing
        setLearnPick(answer);
      } else if (isEliminated) {
        autoAdvanceRef.current = setTimeout(() => {
          if (navigatedRef.current) return;
          navigatedRef.current = true;
          // Out of lives: Results also shows the questions that were never reached
          finish(newResults, undefined, questions.slice(currentIndex + 1).map((q) => q.flag.id));
        }, feedbackDelay);
      } else {
        autoAdvanceRef.current = setTimeout(() => {
          goToNext();
        }, feedbackDelay);
      }
    },
    [showFeedback, currentQuestion, questionStartTime, isTimeAttack, animateStreak, goToNext, guessLimit, questions, currentIndex],
  );

  // Play the answer the player already gave on Home, once the round is ready
  useEffect(() => {
    if (!opening || openingPlayedRef.current || !currentQuestion) return;
    if (currentIndex !== 0 || currentQuestion.flag.id !== opening.question.flag.id) return;
    if (questionStartTime !== openingStartRef.current) return;
    openingPlayedRef.current = true;
    handleAnswer(opening.answer);
  }, [opening, currentQuestion, currentIndex, questionStartTime, handleAnswer]);

  // Keys pick an answer and skip the feedback pause; swipe left skips it too.
  // Not after the last life: that round ends on its own timer.
  const isOut = guessLimit > 0 && wrongCount >= guessLimit;
  const gameSwipe = useGameControls({
    optionCount: currentQuestion?.options.length ?? 0,
    canPick: !counting && !showFeedback && learnPick === null && !typing && !!currentQuestion,
    onPick: (index) => handleAnswer(currentQuestion.options[index]),
    canContinue: showFeedback && learnPick === null && !isOut,
    onContinue: goToNext,
  });

  const handleSubmitHard = () => {
    if (textInput.trim().length > 0) {
      handleAnswer(textInput.trim());
    }
  };

  const handleSelectSuggestion = (name: string) => {
    setTextInput(name);
    handleAnswer(name);
  };

  if (questions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.ink} />
          <Text style={styles.loadingText}>{t('common.loading')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (counting) {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenContainer flex game>
          <GameTopBar onExit={exit} />
          <CountIn seconds={countIn} />
        </ScreenContainer>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} {...gameSwipe}>
      {isTimeAttack ? (
        <View style={styles.timerBar}>
          <Text style={[styles.timerText, timeLeft <= 10 && styles.timerTextUrgent]}>
            {t('game.timeLeft', { seconds: timeLeft })}
          </Text>
          <View style={[styles.timerFill, { width: `${(timeLeft / (config.timeLimit || 60)) * 100}%` }]} />
        </View>
      ) : (
        <ProgressSegments total={questions.length} current={currentIndex} answered={results.map((r) => r.correct)} />
      )}

      <ScreenContainer flex game>
      <GameTopBar
        onExit={exit}
        center={
          <View style={styles.centerInfo}>
            {isTimeAttack ? (
              <Text style={styles.counter}>
                {t('game.correctCount', { count: countCorrect(results) })}
              </Text>
            ) : (
              <Text style={styles.counter}>
                {t('game.questionOf', { current: currentIndex + 1, total: questions.length })}
              </Text>
            )}
            {currentStreak >= 2 ? (
              <Animated.Text
                style={[styles.streakText, { transform: [{ scale: streakScale }] }]}
              >
                {t('game.streak', { count: currentStreak })}
              </Animated.Text>
            ) : (
              !isTimeAttack && (
                <Text style={styles.score}>
                  {t('game.correctCount', { count: countCorrect(results) })}
                </Text>
              )
            )}
          </View>
        }
        right={
          livesRemaining !== null ? (
            <Text style={[styles.livesText, livesRemaining === 1 && styles.livesTextUrgent]}>
              {livesRemaining === 1 ? t('game.life', { count: livesRemaining }) : t('game.lives', { count: livesRemaining })}
            </Text>
          ) : undefined
        }
      />

      <KeyboardAvoidingView style={styles.kbArea} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Animated.View
        style={[
          styles.questionContainer,
          { opacity: fadeAnim },
        ]}
      >
        <View style={[styles.flagContainer, typing && keyboardUp && styles.flagContainerSmall]}>
          {isMapMode ? (
            <MapImage countryCode={currentQuestion.flag.id} size="hero" />
          ) : (
            <FlagImage
              countryCode={currentQuestion.flag.id}
              size="hero"
              transition={0}
              hideLabel
            />
          )}
        </View>

        {typing && (
          <Text style={styles.questionText}>
            {isMapMode ? t('game.nameCountry') : t('game.typePrompt')}
          </Text>
        )}

        {typing ? (
          <View style={styles.inputContainer}>
            {/* Suggestions sit above the box, where the keyboard can't cover them */}
            <AnswerSuggestions
              items={suggestions.map((pair) => ({ key: pair.english, label: pair.display }))}
              onPick={handleSelectSuggestion}
            />
            <TextInput
              style={styles.textInput}
              value={textInput}
              onChangeText={setTextInput}
              placeholder={t('game.typePlaceholder')}
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="words"
              autoCorrect={false}
              spellCheck={false}
              autoComplete="off"
              textContentType="none"
              returnKeyType="done"
              onSubmitEditing={handleSubmitHard}
              editable={!showFeedback}
              accessibilityLabel={t('game.typePlaceholder')}
            />
            <PressableScale
              style={[
                styles.submitButton,
                textInput.trim().length === 0 && styles.submitButtonDisabled,
              ]}
              onPress={handleSubmitHard}
              disabled={textInput.trim().length === 0 || showFeedback}
              accessibilityRole="button"
              accessibilityLabel={t('common.submit')}
              accessibilityState={{ disabled: textInput.trim().length === 0 || showFeedback }}
            >
              <Text style={[styles.submitButtonText, textInput.trim().length === 0 && styles.disabledText]}>{t('common.submit')}</Text>
            </PressableScale>
          </View>
        ) : (
          <View style={isMapMode ? styles.optionsContainerMap : styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQuestion.flag.name;
              const optionFlag = isMapMode ? getFlagByName(option) : null;

              let optionStyle = isMapMode ? styles.optionButtonMap : styles.optionButton;
              let textStyle = styles.optionText;

              if (showFeedback) {
                if (isCorrect) {
                  optionStyle = isMapMode
                    ? { ...styles.optionButtonMap, ...styles.optionCorrectMap }
                    : { ...styles.optionButton, ...styles.optionCorrect };
                  textStyle = { ...styles.optionText, ...styles.optionTextFeedback };
                } else if (isSelected && !isCorrect) {
                  optionStyle = isMapMode
                    ? { ...styles.optionButtonMap, ...styles.optionWrongMap }
                    : { ...styles.optionButton, ...styles.optionWrong };
                  textStyle = { ...styles.optionText, ...styles.optionTextFeedback };
                }
              }

              return (
                <PressableScale haptic={false}
                  key={`${currentIndex}-${index}`}
                  style={optionStyle}
                  onPress={() => handleAnswer(option)}
                  disabled={showFeedback}
                  accessibilityRole="button"
                  accessibilityLabel={[isMapMode && optionFlag ? optionFlag.name : translateName(option), showFeedback && isCorrect ? t('results.correct') : null, showFeedback && isSelected && !isCorrect ? t('game.yourPick') : null].filter(Boolean).join(', ')}
                  accessibilityState={{ disabled: showFeedback }}
                >
                  {isMapMode && optionFlag ? (
                    <View style={styles.mapOptionContent}>
                      <FlagImage
                        countryCode={optionFlag.id}
                        size="medium"
                      />
                      <Text
                        style={[
                          styles.mapOptionLabel,
                          !showFeedback && styles.mapOptionLabelHidden,
                          showFeedback && isCorrect && styles.mapOptionLabelCorrect,
                          showFeedback && isSelected && !isCorrect && styles.mapOptionLabelWrong,
                        ]}
                        numberOfLines={1}
                      >
                        {translateName(option)}
                      </Text>
                    </View>
                  ) : (
                    <>
                      <Text style={textStyle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{translateName(option)}</Text>
                      {showFeedback && isCorrect && <AnswerMark kind="correct" pinned={false} />}
                      {showFeedback && isSelected && !isCorrect && <AnswerMark kind="wrong" pinned={false} />}
                    </>
                  )}
                </PressableScale>
              );
            })}
          </View>
        )}

        {showFeedback && (
          <View style={styles.feedbackContainer}>
            {lastAnswerCorrect ? (
              <View style={styles.feedbackCorrectContainer}>
                {/* Typed answers have no row to mark, so they get the word; choices are marked in the row */}
                {typing && (
                  <Text style={styles.feedbackCorrect} accessibilityLiveRegion="polite">{t('common.correct')}</Text>
                )}
                {isMapMode && (
                  <Text style={styles.feedbackCountryName}>{flagName(currentQuestion.flag)}</Text>
                )}
              </View>
            ) : (
              <Text style={styles.feedbackWrong} accessibilityLiveRegion="polite">
                {flagName(currentQuestion.flag)}
              </Text>
            )}
          </View>
        )}
      </Animated.View>
      </KeyboardAvoidingView>
      </ScreenContainer>
      {learnPick !== null && (
        <LearnCard
          picked={learnPick}
          answer={currentQuestion.flag}
          onDone={() => {
            setLearnPick(null);
            if (isOut) {
              if (navigatedRef.current) return;
              navigatedRef.current = true;
              // Out of lives: Results also shows the questions that were never reached
              finish(resultsRef.current, undefined, questions.slice(currentIndex + 1).map((q) => q.flag.id));
              return;
            }
            // Leave the right answer on screen for a moment; a key or swipe still skips ahead
            autoAdvanceRef.current = setTimeout(goToNext, AFTER_LEARN_MS);
          }}
        />
      )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  timerBar: {
    height: 28,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  timerText: {
    ...typography.captionBold,
    color: colors.text,
    textAlign: 'center',
    zIndex: 1,
  },
  timerTextUrgent: {
    color: colors.errorText,
  },
  timerFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.accentBlock,
    opacity: 0.25,
    borderRadius: borderRadius.none,
  },
  centerInfo: {
    alignItems: 'center',
  },
  counter: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.lg + 2,
    color: colors.text,
    fontVariant: ['tabular-nums'],
  },
  streakText: {
    ...typography.caption,
    color: colors.accentText,
  },
  score: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  livesText: {
    ...typography.bodyBold,
    color: colors.errorText,
    width: 60,
    textAlign: 'right',
  },
  livesTextUrgent: {
    color: colors.accent,
  },
  // The question starts under the top bar (not centred), like every other game
  questionContainer: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  flagContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: layout.maxFlagWidth,
    marginBottom: spacing.md,
  },
  // While typing, the flag shrinks so the box and suggestions stay above the keyboard
  flagContainerSmall: { width: '55%' },
  kbArea: { flex: 1 },
  questionText: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  optionsContainer: {
    gap: spacing.xs,
  },
  optionsContainerMap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  optionButton: {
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
  optionButtonMap: {
    padding: spacing.xs,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.lineControl,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
  },
  optionCorrect: {
    backgroundColor: colors.successBg,
    borderColor: colors.success,
  },
  optionWrong: {
    backgroundColor: colors.errorBg,
    borderColor: colors.error,
  },
  optionCorrectMap: {
    borderColor: colors.success,
    backgroundColor: colors.successBg,
  },
  optionWrongMap: {
    borderColor: colors.error,
    backgroundColor: colors.errorBg,
  },
  optionText: {
    ...typography.bodyBold,
    color: colors.text,
    flex: 1,
  },
  optionTextFeedback: {
    color: colors.text,
  },
  inputContainer: {
    gap: spacing.md,
  },
  textInput: {
    outlineWidth: 0,
    outlineStyle: 'solid', // no browser focus ring; the caret shows focus
    backgroundColor: colors.surface,
    padding: spacing.lg,
    ...typography.body,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    textAlign: 'center',
  },
  submitButton: {
    ...btn.primary,
  },
  submitButtonDisabled: {
    ...btn.disabled,
  },
  disabledText: { ...btn.disabledText },
  submitButtonText: {
    ...btn.primaryText,
  },
  mapOptionContent: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  mapOptionLabel: {
    ...typography.captionBold,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  mapOptionLabelHidden: {
    opacity: 0,
  },
  mapOptionLabelCorrect: {
    color: colors.successText,
  },
  mapOptionLabelWrong: {
    color: colors.errorText,
  },
  feedbackContainer: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  feedbackCorrectContainer: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  feedbackCorrect: {
    ...typography.heading,
    color: colors.successText,
  },
  feedbackCountryName: {
    ...typography.bodyBold,
    color: colors.textSecondary,
  },
  feedbackWrong: {
    ...typography.heading,
    color: colors.successText,
  },
  });
};
