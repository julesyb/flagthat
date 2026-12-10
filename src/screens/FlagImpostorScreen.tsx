import { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import PressableScale from '../components/PressableScale';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { spacing, typography, fontFamily, fontSize, buildButtons, borderRadius, ThemeColors, layout } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { hapticTap, hapticCorrect, hapticWrong, playWrongSound } from '../utils/feedback';
import { recordFlagsShown } from '../utils/storage';
import { selectFlagsForGame } from '../utils/gameEngine';
import { t } from '../utils/i18n';
import { flagName } from '../data/countryNames';
import { RootStackParamList } from '../types/navigation';
import { FlagItem, GameResult } from '../types';
import { countCorrect, countWrong } from '../utils/gameHelpers';
import { countries } from '../data/countries';
import { getFlagsForCategory } from '../data';
import FlagImage from '../components/FlagImage';
import FakeFlagSvg from '../components/FakeFlagSvg';
import { FakeFlag, generateImpostorFlag, mulberry32 } from '../utils/fakeFlags';
import { CheckIcon, CrossIcon } from '../components/Icons';
import { useGameControls } from '../hooks/useGameControls';
import { useGameExit } from '../hooks/useGameExit';
import GameTopBar from '../components/GameTopBar';
import ScreenContainer from '../components/ScreenContainer';
import { NATIVE_DRIVER } from '../utils/motion';
import { useReduceMotion } from '../hooks/useReduceMotion';

type Props = NativeStackScreenProps<RootStackParamList, 'FlagImpostor'>;

interface RoundData {
  realFlags: FlagItem[];
  fakeFlag: FakeFlag;
  fakeIndex: number;
}

const flagById = new Map(countries.map((c) => [c.id, c]));

/**
 * A round of Flag Impostor. The seed makes the fakes and where they sit, so a
 * friend given the same real flags and seed plays exactly the same round.
 */
function generateRounds(count: number, seed: number, pool: FlagItem[], challengeFlagIds?: string[]): RoundData[] {
  const rng = mulberry32(seed);
  // A friend's round brings its real flags; otherwise 3 per round via rotation +
  // weighted sampling, from the oldest / most-struggled part of the pool.
  const selected = challengeFlagIds
    ? challengeFlagIds.map((id) => flagById.get(id)).filter((f): f is FlagItem => !!f)
    : selectFlagsForGame(pool, count * 3, (c) => c.id);

  const rounds: RoundData[] = [];
  for (let i = 0; i < count; i++) {
    const start = i * 3;
    const realFlags = selected.slice(start, start + 3);
    if (realFlags.length < 3) break;
    rounds.push({ realFlags, fakeFlag: generateImpostorFlag(rng), fakeIndex: Math.floor(rng() * 4) });
  }
  return rounds;
}

export default function FlagImpostorScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const reduceMotion = useReduceMotion();
  const { challenge, playerName } = route.params;
  // Every round gets a seed, so Results can send it on as a challenge
  const [seed] = useState(() => challenge?.seed ?? route.params.config.seed ?? Math.floor(Math.random() * 2 ** 31));
  const config = useMemo(() => ({ ...route.params.config, seed }), [route.params.config, seed]);
  const rounds = useMemo(
    // Real flags from the picked region or theme (a friend's round brings its own)
    () => generateRounds(challenge ? challenge.flagIds.length / 3 : config.questionCount, seed, getFlagsForCategory(config.category), challenge?.flagIds),
    [config.questionCount, config.category, seed, challenge],
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<GameResult[]>([]);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const roundStartTime = useRef(Date.now());
  // Blocks a second Next (key, swipe or tap) while the round fades out
  const advancingRef = useRef(false);

  // One way out: finishing, the X, Esc and system back all go through here
  const { exit, finish } = useGameExit({
    navigation, config, challenge, playerName,
    getResults: () => results,
    questionTotal: rounds.length,
  });

  const guessLimit = config.guessLimit ?? 0;
  const wrongCount = countWrong(results);

  const round = rounds[roundIndex] ?? null;
  const isLastRound = roundIndex >= rounds.length - 1;
  const correctCount = countCorrect(results);

  const grid = useMemo(() => {
    if (!round) return [];
    const items: { isFake: boolean; flag?: FlagItem; fakeFlag?: FakeFlag; index: number }[] = [];
    let realIdx = 0;
    for (let i = 0; i < 4; i++) {
      if (i === round.fakeIndex) {
        items.push({ isFake: true, fakeFlag: round.fakeFlag, index: i });
      } else {
        items.push({ isFake: false, flag: round.realFlags[realIdx], index: i });
        realIdx++;
      }
    }
    return items;
  }, [round]);

  // Handlers are defined below; these arrows only run after a full render.
  const gameSwipe = useGameControls({
    optionCount: grid.length,
    canPick: !!round && picked === null,
    onPick: (index) => handlePick(index),
    canContinue: !!round && picked !== null,
    onContinue: () => handleNext(),
  });

  // Flags fill the card's width; the fake is drawn at the same measured size
  const [flagW, setFlagW] = useState(0);

  // Not enough flags in the region or link for a round
  if (!round) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>{t('impostor.noFlags')}</Text>
          <Text style={styles.emptyBody}>{t('impostor.noFlagsDesc')}</Text>
          <PressableScale style={styles.emptyButton} onPress={exit} accessibilityRole="button" accessibilityLabel={t('common.goBack')}>
            <Text style={styles.emptyButtonText}>{t('common.goBack')}</Text>
          </PressableScale>
        </View>
      </SafeAreaView>
    );
  }

  const handlePick = (index: number) => {
    if (picked !== null) return;
    setPicked(index);
    hapticTap();

    const isCorrect = index === round.fakeIndex;
    if (isCorrect) { hapticCorrect(); }
    else { hapticWrong(); playWrongSound(); }

    const tappedFlag = grid[index];
    // English name, like every other game, so Results can find the flag and translate it
    const userLabel = tappedFlag.isFake ? t('impostor.fakeFlag') : tappedFlag.flag!.name;

    setResults((prev) => [...prev, {
      question: { flag: round.realFlags[0], options: round.realFlags.map((f) => f.name), fake: round.fakeFlag },
      userAnswer: userLabel,
      correct: isCorrect,
      timeTaken: Date.now() - roundStartTime.current,
    }]);
  };

  const finishGame = (finalResults: GameResult[], notReached?: string[]) => {
    // Impostor shows 3 real flags per round but only the first one rides along
    // in GameResult. Record every real flag that was on screen so the rotation
    // engine treats all three as "just seen".
    const seenIds = new Set<string>();
    for (let i = 0; i <= roundIndex && i < rounds.length; i++) {
      for (const f of rounds[i].realFlags) seenIds.add(f.id);
    }
    // Fire-and-forget; persistence failures shouldn't block navigation.
    recordFlagsShown([...seenIds]);
    finish(finalResults, undefined, notReached);
  };

  const handleNext = () => {
    if (advancingRef.current) return;
    advancingRef.current = true;
    const isEliminated = guessLimit > 0 && countWrong(results) >= guessLimit;
    if (isLastRound || isEliminated) {
      // Out of lives: the rounds never reached, all three real flags of each
      // (as a challenge link carries them), so practice scores what was played
      // and a challenge can still send the whole round
      finishGame([...results], isLastRound ? undefined : rounds.slice(roundIndex + 1).flatMap((r) => r.realFlags.map((f) => f.id)));
      return;
    }

    const advance = () => {
      setRoundIndex((i) => i + 1);
      setPicked(null);
      roundStartTime.current = Date.now();
      advancingRef.current = false;
    };
    fadeAnim.setValue(1);
    // Reduce Motion: the next round just shows
    if (reduceMotion) { advance(); return; }
    Animated.timing(fadeAnim, { toValue: 0, duration: 120, useNativeDriver: NATIVE_DRIVER }).start(() => {
      advance();
      Animated.timing(fadeAnim, { toValue: 1, duration: 180, useNativeDriver: NATIVE_DRIVER }).start();
    });
  };

  const FLAG_ASPECT = 3 / 2;

  return (
    <SafeAreaView style={styles.container} {...gameSwipe}>
      <ScreenContainer flex game>
      <GameTopBar
        onExit={exit}
        center={
          <View style={styles.centerInfo}>
            <Text style={styles.counter}>{t('game.questionOf', { current: roundIndex + 1, total: rounds.length })}</Text>
            <Text style={styles.scoreText}>{t('game.correctCount', { count: correctCount })}</Text>
          </View>
        }
        right={
          guessLimit > 0 ? (
            <Text style={styles.livesText}>{guessLimit - wrongCount === 1 ? t('game.life', { count: Math.max(0, guessLimit - wrongCount) }) : t('game.lives', { count: Math.max(0, guessLimit - wrongCount) })}</Text>
          ) : undefined
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.prompt}>{t('impostor.spotImpostor')}</Text>
          <Text style={styles.subtitle}>{t('impostor.spotImpostorDesc')}</Text>

          <View style={styles.grid}>
            {grid.map((item) => {
              const isRevealed = picked !== null;
              const isThis = picked === item.index;
              const correctPick = item.isFake && isThis;
              const wrongPick = !item.isFake && isThis;
              const showAsFake = isRevealed && item.isFake;

              return (
                <PressableScale haptic={false}
                  key={item.index}
                  style={[
                    styles.gridCard,
                    isRevealed && showAsFake && styles.gridCardFake,
                    correctPick && styles.gridCardCorrect,
                    wrongPick && styles.gridCardWrong,
                  ]}
                  onPress={() => handlePick(item.index)}
                  disabled={picked !== null}
                  accessibilityRole="button"
                  accessibilityLabel={
                    isRevealed
                      ? item.isFake
                        ? t('impostor.fake')
                        : flagName(item.flag!)
                      : t('a11y.flagOption', { number: item.index + 1 })
                  }
                  accessibilityHint={picked === null ? t('a11y.selectImpostor') : undefined}
                  accessibilityState={{ disabled: picked !== null }}
                >
                  <View
                    style={styles.flagFrame}
                    onLayout={item.index === 0 ? (e) => setFlagW(Math.round(e.nativeEvent.layout.width)) : undefined}
                  >
                    {item.isFake ? (
                      flagW > 0 ? <FakeFlagSvg flag={item.fakeFlag!} width={flagW} height={flagW / FLAG_ASPECT} edgeColor={colors.flagEdge} /> : null
                    ) : (
                      <FlagImage countryCode={item.flag!.id} size="medium" fill hideLabel={picked === null} />
                    )}
                  </View>

                  {/* Space for the name is kept from the start, so cards don't grow on reveal */}
                  <View style={styles.revealInfo}>
                  {isRevealed && (
                    <>
                      {item.isFake ? (
                        <Text style={styles.fakeLabel}>{t('impostor.fake')}</Text>
                      ) : (
                        <>
                          <Text style={styles.realName}>{flagName(item.flag!)}</Text>
                          <Text style={styles.realRegion}>{t(`categories.${item.flag!.region.toLowerCase()}`)}</Text>
                        </>
                      )}
                    </>
                  )}
                  </View>

                  {isRevealed && item.isFake && (
                    <View style={styles.badge}>
                      <CrossIcon size={16} color={colors.accentInk} />
                    </View>
                  )}
                  {correctPick && (
                    <View style={[styles.badge, styles.badgeCorrect]}>
                      <CheckIcon size={16} color={colors.accentInk} />
                    </View>
                  )}
                </PressableScale>
              );
            })}
          </View>

        </Animated.View>
      </ScrollView>

      {picked !== null && (
        <View style={styles.bottomBar}>
          <PressableScale style={styles.actionButton} onPress={handleNext} accessibilityRole="button" accessibilityLabel={isLastRound ? t('common.seeResults') : t('common.next')}>
            <Text style={styles.actionButtonText}>{isLastRound ? t('common.seeResults') : t('common.next')}</Text>
          </PressableScale>
        </View>
      )}
    </ScreenContainer>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centerInfo: { alignItems: 'center' },
  counter: { fontFamily: fontFamily.display, fontSize: fontSize.lg + 2, fontVariant: ['tabular-nums'], color: colors.text },
  scoreText: { ...typography.caption, color: colors.textSecondary },
  livesText: { ...typography.bodyBold, color: colors.errorText, width: layout.backButtonWidth, textAlign: 'right' },
  content: { padding: spacing.lg, paddingBottom: layout.navClearance },
  prompt: { ...typography.headingUpper, color: colors.text, textAlign: 'center', marginBottom: spacing.xs },
  subtitle: { ...typography.caption, color: colors.textTertiary, textAlign: 'center', marginBottom: spacing.xl },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, justifyContent: 'center' },
  gridCard: {
    width: '46%',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  gridCardFake: { borderColor: colors.accent, backgroundColor: colors.accentBg },
  gridCardCorrect: { borderColor: colors.success, backgroundColor: colors.successBg },
  gridCardWrong: { borderColor: colors.error, backgroundColor: colors.errorBg },
  flagFrame: { width: '100%', aspectRatio: 3 / 2 },
  // Two lines (name and region) are always reserved
  revealInfo: { alignItems: 'center', gap: spacing.xxs, minHeight: spacing.xl + spacing.sm },
  fakeLabel: { ...typography.actionLabel, letterSpacing: 0, color: colors.accent },
  realName: { ...typography.captionStrong, color: colors.ink, textAlign: 'center' },
  realRegion: { ...typography.micro, color: colors.textTertiary },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 24,
    height: 24,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accentBlock,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeCorrect: { backgroundColor: colors.success },
  bottomBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.rule,
  },
  actionButton: { ...btn.primary },
  actionButtonText: { ...btn.primaryText },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  emptyTitle: { ...typography.heading, color: colors.text, marginBottom: spacing.sm },
  emptyBody: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.xl },
  emptyButton: { ...btn.secondary },
  emptyButtonText: { ...btn.secondaryText },
}); };
