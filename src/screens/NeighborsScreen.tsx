import { isDisputed } from '../data/disputed';
import { useState, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, type ScrollViewInstance } from 'react-native';
import PressableScale from '../components/PressableScale';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { spacing, typography, fontFamily, fontSize, buildButtons, borderRadius, ThemeColors, MAP_SERIES, layout } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { hapticTap, hapticCorrect, hapticWrong, playWrongSound } from '../utils/feedback';
import { shuffleArray, selectFlagsForGame } from '../utils/gameEngine';
import { t } from '../utils/i18n';
import { flagName } from '../data/countryNames';
import { RootStackParamList } from '../types/navigation';
import { FlagItem, GameResult, CategoryId, REGION_IDS } from '../types';
import { countries } from '../data/countries';
import { countCorrect, countWrong } from '../utils/gameHelpers';
import { countryNeighbors } from '../data/countryNeighbors';
import { getNeighborPool } from '../utils/neighborPool';
import FlagImage from '../components/FlagImage';
import { AlertIcon, CheckIcon, CrossIcon } from '../components/Icons';
import { useGameControls } from '../hooks/useGameControls';
import { useGameExit } from '../hooks/useGameExit';
import GameTopBar from '../components/GameTopBar';
import ScreenContainer from '../components/ScreenContainer';
import MapImage from '../components/MapImage';
import { NATIVE_DRIVER } from '../utils/motion';
import { useReduceMotion } from '../hooks/useReduceMotion';

type Props = NativeStackScreenProps<RootStackParamList, 'Neighbors'>;

const MAX_OPTIONS = 12;
const MIN_DISTRACTORS = 3;

const flagById = new Map(countries.map((c) => [c.id, c]));

interface RoundData {
  country: FlagItem;
  neighborIds: string[];
  /** Every neighbor, including ones left out of the options for long lists */
  allNeighborIds: string[];
  options: FlagItem[];
}

function buildRoundForCountry(code: string): RoundData | null {
  const country = flagById.get(code);
  if (!country || !countryNeighbors[code]) return null;

  const neighborIds = countryNeighbors[code].filter((id) => flagById.has(id));
  if (neighborIds.length < 2) return null;

  const cappedNeighborIds = neighborIds.length > MAX_OPTIONS - MIN_DISTRACTORS
    ? shuffleArray(neighborIds).slice(0, MAX_OPTIONS - MIN_DISTRACTORS)
    : neighborIds;
  const neighborFlags = cappedNeighborIds.map((id) => flagById.get(id)!);

  const distractorCount = Math.max(MIN_DISTRACTORS, MAX_OPTIONS - cappedNeighborIds.length);
  const excludeSet = new Set([code, ...neighborIds]);
  // Wrong answers should look plausible: countries one border further out
  // first, then the same region, then anywhere
  const nearby = new Set(neighborIds.flatMap((id) => countryNeighbors[id] ?? []));
  const region = REGION_IDS.find((r) => country.tags.includes(r));
  const allOther = countries.filter((c) => !excludeSet.has(c.id) && !isDisputed(c.id));
  const tiers = [
    allOther.filter((c) => nearby.has(c.id)),
    allOther.filter((c) => !nearby.has(c.id) && !!region && c.tags.includes(region)),
    allOther.filter((c) => !nearby.has(c.id) && !(region && c.tags.includes(region))),
  ];
  const distractors = tiers.flatMap((tier) => shuffleArray(tier)).slice(0, distractorCount);

  return {
    country,
    neighborIds: cappedNeighborIds,
    allNeighborIds: neighborIds,
    options: shuffleArray([...neighborFlags, ...distractors]),
  };
}

function generateRounds(count: number, category: CategoryId, challengeFlagIds?: string[]): RoundData[] {
  if (challengeFlagIds) {
    const rounds: RoundData[] = [];
    for (const id of challengeFlagIds) {
      const round = buildRoundForCountry(id);
      if (round) rounds.push(round);
    }
    return rounds;
  }

  // Only countries in the chosen region or theme
  const eligible = getNeighborPool(category);
  if (eligible.length === 0) return [];

  const shuffled = selectFlagsForGame(eligible, count, (id) => id);
  const rounds: RoundData[] = [];
  for (const code of shuffled) {
    const round = buildRoundForCountry(code);
    if (round) rounds.push(round);
  }
  return rounds;
}

export default function NeighborsScreen({ navigation, route }: Props) {
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const reduceMotion = useReduceMotion();
  const scrollRef = useRef<ScrollViewInstance>(null);
  const { config, challenge, playerName } = route.params;
  const rounds = useMemo(
    () => generateRounds(config.questionCount, config.category, challenge?.flagIds),
    [config.questionCount, config.category, challenge],
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  // A neighbour tapped in the list: only that one stays coloured on the map
  const [focusId, setFocusId] = useState<string | null>(null);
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

  // Keys toggle flags, Enter submits then moves on. Swipe only moves on, never submits.
  // Handlers are defined below; these arrows only run after a full render.
  const gameSwipe = useGameControls({
    optionCount: rounds[roundIndex]?.options.length ?? 0,
    canPick: rounds.length > 0 && !submitted,
    onPick: (index) => toggleSelect(rounds[roundIndex].options[index].id),
    canContinue: rounds.length > 0 && (submitted || selected.size > 0),
    onContinue: () => (submitted ? handleNext() : handleSubmit()),
    canSwipe: rounds.length > 0 && submitted,
  });

  // Empty rounds — not enough eligible countries
  if (rounds.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>{t('neighbors.noCountries')}</Text>
          <Text style={styles.emptyBody}>
            {t('neighbors.noCountriesDesc')}
          </Text>
          <PressableScale style={styles.emptyButton} onPress={exit} accessibilityRole="button" accessibilityLabel={t('common.goBack')}>
            <Text style={styles.emptyButtonText}>{t('common.goBack')}</Text>
          </PressableScale>
        </View>
      </SafeAreaView>
    );
  }

  const guessLimit = config.guessLimit ?? 0;
  const wrongCount = countWrong(results);

  const round = rounds[roundIndex];
  const series = isDark ? MAP_SERIES.dark : MAP_SERIES.light;
  const highlights = round.allNeighborIds.map((id, i) => ({ id, color: series[i % series.length] }));
  const isLastRound = roundIndex >= rounds.length - 1;
  const neighborSet = new Set(round.neighborIds);
  const correctCount = countCorrect(results);

  const toggleSelect = (id: string) => {
    if (submitted) return;
    hapticTap();
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = () => {
    if (selected.size === 0 || submitted) return;
    setSubmitted(true);

    const allCorrect =
      selected.size === neighborSet.size &&
      [...selected].every((id) => neighborSet.has(id));

    if (allCorrect) { hapticCorrect(); }
    else { hapticWrong(); playWrongSound(); }

    setResults((prev) => [...prev, {
      question: { flag: round.country, options: round.neighborIds },
      userAnswer: round.options.filter((f) => selected.has(f.id)).map((f) => flagName(f)).join(', '),
      correct: allCorrect,
      timeTaken: Date.now() - roundStartTime.current,
    }]);
  };

  const handleNext = () => {
    if (advancingRef.current) return;
    advancingRef.current = true;
    const currentResults = [...results];
    const isEliminated = guessLimit > 0 && currentResults.filter((r) => !r.correct).length >= guessLimit;
    if (isLastRound || isEliminated) {
      // Out of lives: Results also shows the rounds that were never reached
      finish(currentResults, undefined, isLastRound ? undefined : rounds.slice(roundIndex + 1).map((r) => r.country.id));
      return;
    }

    const advance = () => {
      setRoundIndex((i) => i + 1);
      setSelected(new Set());
      setSubmitted(false);
      setFocusId(null);
      scrollRef.current?.scrollTo({ y: 0, animated: false });
      roundStartTime.current = Date.now();
      advancingRef.current = false;
    };
    // Reduce Motion: the next round just shows
    if (reduceMotion) { fadeAnim.setValue(1); advance(); return; }
    fadeAnim.setValue(1);
    Animated.timing(fadeAnim, { toValue: 0, duration: 120, useNativeDriver: NATIVE_DRIVER }).start(() => {
      advance();
      Animated.timing(fadeAnim, { toValue: 1, duration: 180, useNativeDriver: NATIVE_DRIVER }).start();
    });
  };

  return (
    <SafeAreaView style={styles.container} {...gameSwipe}>
      <ScreenContainer flex game>
      <GameTopBar
        onExit={exit}
        center={
          <View style={styles.centerInfo}>
            <Text style={styles.counter}>
              {t('game.questionOf', { current: roundIndex + 1, total: rounds.length })}
            </Text>
            <Text style={styles.scoreText}>{t('game.correctCount', { count: correctCount })}</Text>
          </View>
        }
        right={
          guessLimit > 0 ? (
            <Text style={styles.livesText}>{guessLimit - wrongCount === 1 ? t('game.life', { count: Math.max(0, guessLimit - wrongCount) }) : t('game.lives', { count: Math.max(0, guessLimit - wrongCount) })}</Text>
          ) : undefined
        }
      />

      <ScrollView ref={scrollRef} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.prompt}>{t('neighbors.selectAll')}</Text>

          <View style={styles.flagCenter}>
            <FlagImage
              countryCode={round.country.id}
              size="large"
              transition={0}
              framed
            />
            <Text style={styles.countryName}>{flagName(round.country)}</Text>
          </View>

          <View style={styles.optionsGrid}>
            {round.options.map((flag) => {
              const isSelected = selected.has(flag.id);
              const isNeighbor = neighborSet.has(flag.id);
              const showCorrect = submitted && isNeighbor;
              const showWrong = submitted && isSelected && !isNeighbor;
              const showMissed = submitted && isNeighbor && !isSelected;

              return (
                <PressableScale
                  key={flag.id}
                  style={[
                    styles.optionCard,
                    isSelected && !submitted && styles.optionSelected,
                    showCorrect && isSelected && styles.optionCorrect,
                    showCorrect && !isSelected && styles.optionMissed,
                    showWrong && styles.optionWrong,
                  ]}
                  onPress={() => toggleSelect(flag.id)}
                  disabled={submitted}
                  accessibilityRole="button"
                  accessibilityLabel={
                    submitted
                      ? showCorrect && isSelected
                        ? `${flagName(flag)}, ${t('neighbors.a11yCorrect')}`
                        : showMissed
                        ? `${flagName(flag)}, ${t('neighbors.a11yMissed')}`
                        : showWrong
                        ? `${flagName(flag)}, ${t('neighbors.a11yNotNeighbor')}`
                        : flagName(flag)
                      : `${flagName(flag)}${isSelected ? `, ${t('neighbors.a11ySelected')}` : ''}`
                  }
                  accessibilityState={{ selected: isSelected, disabled: submitted }}
                >
                  <FlagImage countryCode={flag.id} size="small" />
                  {submitted && showCorrect && isSelected && (
                    <View style={[styles.resultBadgeCircle, styles.resultBadgeCorrect]}>
                      <CheckIcon size={12} color={colors.accentInk} />
                    </View>
                  )}
                  {submitted && showMissed && (
                    <View style={[styles.resultBadgeCircle, styles.resultBadgeMissed]}>
                      <AlertIcon size={12} color={colors.accentInk} />
                    </View>
                  )}
                  {submitted && showWrong && (
                    <View style={[styles.resultBadgeCircle, styles.resultBadgeWrong]}>
                      <CrossIcon size={12} color={colors.accentInk} />
                    </View>
                  )}
                  {!submitted && isSelected && (
                    <View style={styles.checkBadge}>
                      <CheckIcon size={12} color={colors.onButton} />
                    </View>
                  )}
                  <Text
                    style={[
                      styles.optionName,
                      isSelected && !submitted && styles.optionNameSelected,
                      submitted && showCorrect && isSelected && styles.optionNameCorrect,
                      submitted && showMissed && styles.optionNameMissed,
                      submitted && showWrong && styles.optionNameWrong,
                    ]}
                    numberOfLines={3}
                    adjustsFontSizeToFit
                    minimumFontScale={0.8}
                  >
                    {flagName(flag)}
                  </Text>
                  {submitted && showMissed && (
                    <Text style={styles.missedLabel}>{t('neighbors.missed')}</Text>
                  )}
                  {submitted && showWrong && (
                    <Text style={styles.wrongLabel}>{t('neighbors.notANeighbor')}</Text>
                  )}
                </PressableScale>
              );
            })}
          </View>

          {submitted && (
            <View
              style={styles.mapSection}
              // Bring the answer into view; the marked picks are just above
              onLayout={(e) => scrollRef.current?.scrollTo({ y: Math.max(0, e.nativeEvent.layout.y), animated: !reduceMotion })}
            >
              <Text style={styles.mapLabel}>
                {round.allNeighborIds.length === 1 ? t('neighbors.neighborCount', { name: flagName(round.country), count: round.allNeighborIds.length }) : t('neighbors.neighborCountPlural', { name: flagName(round.country), count: round.allNeighborIds.length })}
              </Text>
              <MapImage countryCode={round.country.id} size="hero" highlights={highlights} focusId={focusId} />
              <View style={styles.neighborList}>
                {highlights.map(({ id, color }) => {
                  const f = flagById.get(id);
                  if (!f) return null;
                  const on = focusId === id;
                  return (
                    <PressableScale
                      key={id}
                      style={[styles.neighborChip, on && { borderColor: color }]}
                      onPress={() => setFocusId(on ? null : id)}
                      accessibilityRole="button"
                      accessibilityLabel={flagName(f)}
                      accessibilityState={{ selected: on }}
                    >
                      <View style={[styles.swatch, { backgroundColor: color }]} />
                      <FlagImage countryCode={f.id} size="small" />
                      <Text style={styles.neighborChipText}>{flagName(f)}</Text>
                    </PressableScale>
                  );
                })}
              </View>
            </View>
          )}
        </Animated.View>
      </ScrollView>

      <View style={styles.bottomBar}>
        {!submitted ? (
          <PressableScale
            style={[styles.actionButton, selected.size === 0 && styles.actionButtonDisabled]}
            onPress={handleSubmit}
            disabled={selected.size === 0}
            accessibilityRole="button"
            accessibilityLabel={t('neighbors.submitSelected', { count: selected.size })}
            accessibilityState={{ disabled: selected.size === 0 }}
          >
            <Text style={[styles.actionButtonText, selected.size === 0 && styles.disabledText]}>{t('neighbors.submitSelected', { count: selected.size })}</Text>
          </PressableScale>
        ) : (
          <PressableScale style={styles.actionButton} onPress={handleNext} accessibilityRole="button" accessibilityLabel={isLastRound ? t('common.seeResults') : t('common.next')}>
            <Text style={styles.actionButtonText}>{isLastRound ? t('common.seeResults') : t('common.next')}</Text>
          </PressableScale>
        )}
      </View>
      </ScreenContainer>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => { const btn = buildButtons(colors); return StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centerInfo: { alignItems: 'center' },
  counter: { fontFamily: fontFamily.display, fontSize: fontSize.lg + 2, fontVariant: ['tabular-nums'], color: colors.text },
  scoreText: { ...typography.caption, color: colors.textSecondary },
  livesText: { ...typography.bodyBold, color: colors.errorText, width: layout.backButtonWidth, textAlign: 'right' },
  content: { padding: spacing.lg, paddingBottom: layout.navClearance },
  prompt: { ...typography.headingUpper, color: colors.text, textAlign: 'center', marginBottom: spacing.lg },
  flagCenter: { alignItems: 'center', marginBottom: spacing.lg },
  countryName: { ...typography.statValue, color: colors.ink, marginTop: spacing.sm },
  optionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
  optionCard: {
    width: '30%',
    minWidth: 95,
    alignItems: 'center',
    ...btn.card,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  optionSelected: { ...btn.choiceOn },
  optionNameSelected: { color: colors.onAccentSoft },
  optionCorrect: { borderColor: colors.success, backgroundColor: colors.successBg },
  optionWrong: { borderColor: colors.error, backgroundColor: colors.errorBg },
  optionMissed: { borderColor: colors.warning, backgroundColor: colors.warningBg },
  optionName: { ...typography.microMedium, color: colors.textSecondary, textAlign: 'center' },
  optionNameCorrect: { color: colors.successText, fontFamily: fontFamily.bodyBold },
  optionNameMissed: { color: colors.warning, fontFamily: fontFamily.bodyBold },
  optionNameWrong: { color: colors.errorText },
  missedLabel: { ...typography.eyebrow, color: colors.warning },
  wrongLabel: { ...typography.eyebrow, color: colors.errorText },
  resultBadgeCircle: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 20,
    height: 20,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultBadgeCorrect: { backgroundColor: colors.success },
  resultBadgeMissed: { backgroundColor: colors.accentBlock },
  resultBadgeWrong: { backgroundColor: colors.error },
  checkBadge: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 18,
    height: 18,
    borderRadius: borderRadius.full,
    backgroundColor: colors.button,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapSection: { marginTop: spacing.xl, alignItems: 'center' },
  mapLabel: { ...typography.captionBold, color: colors.textSecondary, marginBottom: spacing.md },
  neighborList: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md, justifyContent: 'center' },
  neighborChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  neighborChipText: { ...typography.microMedium, color: colors.text },
  swatch: { width: spacing.sm + spacing.xs, height: spacing.sm + spacing.xs, borderRadius: borderRadius.sm },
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
  actionButtonDisabled: { ...btn.disabled },
  disabledText: { ...btn.disabledText },
  actionButtonText: { ...btn.primaryText },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  emptyTitle: { ...typography.heading, color: colors.text, marginBottom: spacing.sm },
  emptyBody: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.xl },
  emptyButton: { ...btn.secondary },
  emptyButtonText: { ...btn.secondaryText },
}); };
