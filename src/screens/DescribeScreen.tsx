import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Platform, LayoutChangeEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { usePreventRemove } from '@react-navigation/native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import PressableScale from '../components/PressableScale';
import GameTopBar from '../components/GameTopBar';
import BackBar from '../components/BackBar';
import ScreenContainer from '../components/ScreenContainer';
import FlagImage from '../components/FlagImage';
import CountIn from '../components/CountIn';
import { CheckIcon } from '../components/Icons';
import { RootStackParamList } from '../types/navigation';
import { CATEGORIES, CategoryId, FlagItem } from '../types';
import { getFlagById, getFlagsForCategory } from '../data';
import { flagName } from '../data/countryNames';
import { spacing, typography, fontFamily, fontSize, buildButtons, borderRadius, layout, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { useLayout } from '../utils/useLayout';
import { t } from '../utils/i18n';
import { COUNT_IN_SECONDS, DESCRIBE_DEFAULT_SECONDS, DESCRIBE_SECONDS_MIN, DESCRIBE_SECONDS_MAX, DESCRIBE_TEAMS, DESCRIBE_ROUNDS } from '../utils/config';
import { shuffleArray } from '../utils/gameEngine';
import { confirmAction } from '../utils/confirm';
import { hapticCorrect, hapticTap, hapticWrong, playCelebrationSound, playCorrectSound, playWrongSound } from '../utils/feedback';
import { useCountdown } from '../hooks/useCountdown';
import { useGameControls } from '../hooks/useGameControls';
import { TILT_SUPPORTED, watchTilt } from '../utils/tiltSensor';

type Props = NativeStackScreenProps<RootStackParamList, 'Describe'>;

type Outcome = 'got' | 'pass';
type Phase = 'ready' | 'count' | 'play' | 'done';

/** How long "Got it" or "Pass" fills the screen before the next flag. */
const FLASH_MS = 700;
/** The shape of the frame a flag is fitted in, as `FlagImage` fills it. */
const FLAG_FRAME = 3 / 2;
const KEEP_AWAKE_TAG = 'describe';
/** The two keys that answer on the website: 1 got it, 2 pass. */
const OUTCOME_KEYS: Outcome[] = ['got', 'pass'];
/** Flags dealt this session, so the next round opens on ones nobody has seen yet. */
const seenFlags = new Set<string>();

/** A region, theme or set of flags; anything else (a stray URL) plays every country. */
function countryCategory(id: CategoryId | undefined): CategoryId {
  return CATEGORIES.some((c) => c.id === id) ? id! : 'all';
}

/** The round's flags: ones not seen this session first, then the rest. */
function dealDeck(category: CategoryId): FlagItem[] {
  const pool = getFlagsForCategory(category);
  const fresh = pool.filter((f) => !seenFlags.has(f.id));
  if (fresh.length === 0) seenFlags.clear();
  return [...shuffleArray(fresh), ...shuffleArray(pool.filter((f) => seenFlags.has(f.id)))];
}

/** A whole number from the route, kept inside what the rules offer. */
function inRange(value: number | undefined, options: readonly number[], fallback: number): number {
  const n = Math.floor(Number(value));
  const max = options[options.length - 1];
  return Number.isFinite(n) && n >= options[0] && n <= max ? n : fallback;
}

/** Keep the screen on: a tilted round has no touches, so the phone would dim and lock. */
function useScreenOn(on: boolean) {
  useEffect(() => {
    if (!on) return;
    activateKeepAwakeAsync(KEEP_AWAKE_TAG).catch(() => {});
    return () => { deactivateKeepAwake(KEEP_AWAKE_TAG).catch(() => {}); };
  }, [on]);
}

/**
 * Describe it: one phone for a room. One player holds it to their forehead,
 * screen out; the team sees a flag and describes the country without saying
 * its name; the holder guesses. Tip the phone down for got it, up to pass (or
 * tap, or 1 and 2 on a keyboard), as many as they can before the clock runs
 * out. With teams, each takes the phone in turn for a number of rounds and the
 * scores add up; the most guessed wins. Nothing is saved or sent: a pass says nothing about what the player
 * knows, so the round stays out of stats, the atlas and weak flags, and the
 * end view here stands in for Results.
 */
export default function DescribeScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { isTablet } = useLayout();
  const category = countryCategory(route.params?.category);
  const timeLimit = inRange(route.params?.timeLimit, [DESCRIBE_SECONDS_MIN, DESCRIBE_SECONDS_MAX], DESCRIBE_DEFAULT_SECONDS);
  const showName = route.params?.showName !== false;

  // One team is the game without teams: a single turn, no standings
  const teamCount = inRange(route.params?.teams, DESCRIBE_TEAMS, 1);
  const rounds = teamCount > 1 ? inRange(route.params?.rounds, DESCRIBE_ROUNDS, 1) : 1;
  const hasTeams = teamCount > 1;

  const [phase, setPhase] = useState<Phase>('ready');
  // Bumped by Play again: a new deck
  const [game, setGame] = useState(0);
  // Turns played before this one, each a fresh clock: team 1, team 2, then round two
  const [turn, setTurn] = useState(0);
  const team = turn % teamCount;
  const lastTurn = turn >= teamCount * rounds - 1;
  // Scores from the turns already finished, and how far into the deck they went
  const [banked, setBanked] = useState<number[]>(() => Array<number>(teamCount).fill(0));
  const [offset, setOffset] = useState(0);
  // One deck for the whole game, so no team gets a flag another has had
  const deck = useMemo(() => (game >= 0 ? dealDeck(category) : []), [category, game]);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [flash, setFlash] = useState<Outcome | null>(null);
  const [countIn, setCountIn] = useState(COUNT_IN_SECONDS);
  const [asking, setAsking] = useState(false);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const playing = phase === 'play';
  const current = deck.length > 0 ? deck[(offset + outcomes.length) % deck.length] : undefined;
  const got = outcomes.filter((o) => o === 'got').length;
  useScreenOn(phase === 'count' || playing);

  // 3, 2, 1 (held while "End this round?" is up), time to get the phone to a forehead
  useEffect(() => {
    if (phase !== 'count' || asking) return;
    const id = setTimeout(() => {
      if (countIn === 1) setPhase('play');
      else setCountIn((n) => n - 1);
    }, 1000);
    return () => clearTimeout(id);
  }, [phase, countIn, asking]);

  const end = useCallback(() => {
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = null;
    setFlash(null);
    setPhase('done');
  }, []);
  useEffect(() => () => { if (flashTimer.current) clearTimeout(flashTimer.current); }, []);

  // The holder can't see the screen, so every answer is heard and felt
  const answer = useCallback((outcome: Outcome) => {
    if (!playing || flash || asking || !current) return;
    seenFlags.add(current.id);
    if (outcome === 'got') { hapticCorrect(); playCorrectSound(); } else { hapticTap(); playWrongSound(); }
    setFlash(outcome);
    const answered = outcomes.length + 1;
    setOutcomes((list) => [...list, outcome]);
    flashTimer.current = setTimeout(() => {
      flashTimer.current = null;
      // Every flag in the region described in one turn: it is over early
      if (answered >= deck.length) end();
      else setFlash(null);
    }, FLASH_MS);
  }, [playing, flash, asking, current, outcomes.length, deck.length, end]);

  // The clock runs only while a flag is up
  const timeLeft = useCountdown(timeLimit, playing && !asking, game * 1000 + turn);
  useEffect(() => {
    if (!playing || timeLeft > 0) return;
    hapticWrong();
    playCelebrationSound();
    end();
  }, [playing, timeLeft, end]);

  // Tilt: read from a ref so the sensor is subscribed once a round, not once an answer
  const answerRef = useRef(answer);
  answerRef.current = answer;
  useEffect(() => {
    if (!playing) return;
    return watchTilt((tilt) => answerRef.current(tilt === 'down' ? 'got' : 'pass'));
  }, [playing]);

  const controls = useGameControls({
    optionCount: OUTCOME_KEYS.length,
    onPick: (index) => answer(OUTCOME_KEYS[index]),
    canPick: playing && !flash,
    onContinue: () => answer('got'),
    canContinue: playing && !flash,
    canSwipe: false,
  });

  // Leaving mid-round asks first; what was played still shows on the end view
  const inRound = (phase === 'count' || playing) && outcomes.length > 0;
  const askingRef = useRef(false);
  const askToEnd = useCallback(async () => {
    if (askingRef.current) return;
    askingRef.current = true;
    setAsking(true);
    const ok = await confirmAction({
      title: t('game.endTitle'),
      message: t('describe.endBody', { count: got }),
      confirmLabel: t('game.endRound'),
      cancelLabel: t('list.keepPlaying'),
    });
    askingRef.current = false;
    setAsking(false);
    if (ok) end();
  }, [got, end]);
  usePreventRemove(inRound, () => { askToEnd(); });

  const leave = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace('Home');
  }, [navigation]);
  const exit = useCallback(() => {
    if (inRound) askToEnd();
    else leave();
  }, [inRound, askToEnd, leave]);

  const start = () => {
    setCountIn(COUNT_IN_SECONDS);
    setPhase('count');
  };
  // The phone goes to the next team: this turn's score is banked and its flags are spent
  const nextTurn = () => {
    setBanked((scores) => scores.map((score, i) => (i === team ? score + got : score)));
    // The flag left up when the clock ran out was seen by the room, so it is spent too
    setOffset((n) => n + outcomes.length + 1);
    setOutcomes([]);
    setTurn((n) => n + 1);
    start();
  };
  const playAgain = () => {
    setBanked(Array<number>(teamCount).fill(0));
    setOffset(0);
    setOutcomes([]);
    setTurn(0);
    setGame((n) => n + 1);
    start();
  };
  const teamName = (index: number) => t('describe.team', { n: index + 1 });
  const roundLine = t('describe.roundOf', { round: Math.floor(turn / teamCount) + 1, total: rounds });

  // A phone only turns to portrait, and a forehead wants it on its side: the
  // round is drawn turned a quarter, sized from the space it has
  const sideways = Platform.OS !== 'web' && !isTablet;
  const [stage, setStage] = useState({ width: 0, height: 0 });
  const onStage = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== stage.width || height !== stage.height) setStage({ width, height });
  };
  const turned = sideways && stage.width > 0 ? {
    position: 'absolute' as const,
    width: stage.height,
    height: stage.width,
    left: (stage.width - stage.height) / 2,
    top: (stage.height - stage.width) / 2,
    transform: [{ rotate: '90deg' }],
  } : styles.flex;

  // The flag's frame: the biggest 3:2 box the space left for it holds
  const [flagArea, setFlagArea] = useState({ width: 0, height: 0 });
  const onFlagArea = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width !== flagArea.width || height !== flagArea.height) setFlagArea({ width, height });
  };
  const flagWidth = Math.floor(Math.min(flagArea.width, flagArea.height * FLAG_FRAME));
  const flagBox = { width: flagWidth, height: Math.floor(flagWidth / FLAG_FRAME) };

  if (phase === 'ready') {
    return (
      <SafeAreaView style={styles.container} {...controls}>
        <ScreenContainer flex game>
          <GameTopBar onExit={exit} />
          <View style={styles.ready}>
            {hasTeams && (
              <View style={styles.turnHead}>
                {rounds > 1 && <Text style={styles.help}>{roundLine}</Text>}
                <Text style={styles.readyTitle} accessibilityRole="header">{teamName(team)}</Text>
              </View>
            )}
            <Text style={hasTeams ? styles.readyLine : styles.readyTitle} accessibilityRole={hasTeams ? undefined : 'header'}>{t('describe.ready')}</Text>
            {TILT_SUPPORTED && <Text style={styles.help}>{t('describe.howTilt')}</Text>}
            <PressableScale style={styles.primary} onPress={start} accessibilityRole="button" accessibilityLabel={t('live.start')}>
              <Text style={styles.primaryText}>{t('live.start')}</Text>
            </PressableScale>
          </View>
        </ScreenContainer>
      </SafeAreaView>
    );
  }

  if (phase === 'done') {
    // The flag that was up when the clock ran out
    const shown = Array.from({ length: Math.min(outcomes.length + 1, deck.length) }, (_, i) => deck[(offset + i) % deck.length]);
    // Running scores, this turn counted in; once the game is over, best first
    const totals = banked.map((score, i) => ({ index: i, score: i === team ? score + got : score }));
    const over = lastTurn;
    const best = Math.max(...totals.map((row) => row.score));
    const winners = totals.filter((row) => row.score === best);
    const standings = over ? [...totals].sort((x, y) => y.score - x.score) : totals;
    const nextTeam = (team + 1) % teamCount;
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.doneContent} showsVerticalScrollIndicator={false}>
          <ScreenContainer>
            <BackBar close onPress={leave} />
            {hasTeams && over && (
              <Text style={styles.verdict} accessibilityRole="header">
                {winners.length === 1 ? t('describe.wins', { team: teamName(winners[0].index) }) : t('describe.tie')}
              </Text>
            )}
            <View style={styles.scoreCard} accessible accessibilityLabel={`${hasTeams ? `${teamName(team)}, ` : ''}${t('describe.guessed')}: ${got}`}>
              <Text style={styles.scoreLabel}>{hasTeams ? `${teamName(team)} · ${t('describe.guessed')}` : t('describe.guessed')}</Text>
              <Text style={styles.score}>{got}</Text>
            </View>
            {hasTeams && (
              <View style={styles.standings}>
                <Text style={styles.sectionTitle}>{t('live.standings')}</Text>
                {standings.map((row) => (
                  <View key={row.index} style={styles.standing} accessible accessibilityLabel={`${teamName(row.index)}: ${row.score}`}>
                    <Text style={styles.rowName}>{teamName(row.index)}</Text>
                    <Text style={styles.standingScore}>{row.score}</Text>
                  </View>
                ))}
              </View>
            )}
            <View style={styles.rows}>
              {shown.map((flag, i) => {
                const outcome: Outcome | undefined = outcomes[i];
                const mark = outcome === 'got' ? t('describe.gotIt') : outcome === 'pass' ? t('describe.passed') : t('describe.outOfTime');
                return (
                  <PressableScale
                    key={flag.id}
                    style={styles.row}
                    // Only the 195 have a Country page; a state or a city has none
                    onPress={() => { if (getFlagById(flag.id)) navigation.navigate('Country', { id: flag.id }); }}
                    accessibilityRole="button"
                    accessibilityLabel={`${flagName(flag)}, ${mark}`}
                  >
                    <FlagImage countryCode={flag.id} size="small" />
                    <Text style={styles.rowName} numberOfLines={2}>{flagName(flag)}</Text>
                    <View style={styles.rowMark}>
                      {outcome === 'got' && <CheckIcon size={13} color={colors.successText} />}
                      <Text style={[styles.rowMarkText, outcome === 'got' && styles.rowMarkGot]}>{mark}</Text>
                    </View>
                  </PressableScale>
                );
              })}
            </View>
            {over ? (
              <PressableScale style={styles.primary} onPress={playAgain} accessibilityRole="button" accessibilityLabel={t('live.again')}>
                <Text style={styles.primaryText}>{t('live.again')}</Text>
              </PressableScale>
            ) : (
              <PressableScale style={styles.primary} onPress={nextTurn} accessibilityRole="button" accessibilityLabel={t('describe.next', { team: teamName(nextTeam) })}>
                <Text style={styles.primaryText}>{t('describe.next', { team: teamName(nextTeam) })}</Text>
              </PressableScale>
            )}
          </ScreenContainer>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} {...controls}>
      <View style={styles.flex} onLayout={onStage}>
        <View style={turned}>
          {phase === 'count' ? (
            <>
              <GameTopBar onExit={exit} />
              <CountIn seconds={countIn} note={hasTeams ? teamName(team) : undefined} />
            </>
          ) : (
            <>
              <GameTopBar
                onExit={exit}
                center={<Text style={styles.clock} accessibilityLiveRegion="none" accessibilityLabel={t('a11y.timeLimitSeconds', { label: t('setup.timeLimit'), seconds: timeLeft })}>{timeLeft}</Text>}
                right={<Text style={styles.tally} accessibilityLabel={`${t('describe.guessed')}: ${got}`}>{got}</Text>}
              />
              {current && (
                <View style={styles.card}>
                  <View style={styles.flagArea} onLayout={onFlagArea}>
                    {flagBox.width > 0 && (
                      <View style={flagBox}>
                        <FlagImage countryCode={current.id} size="large" fill transition={0} />
                      </View>
                    )}
                  </View>
                  {showName && <Text style={styles.name} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6}>{flagName(current)}</Text>}
                </View>
              )}
              <View style={styles.actions}>
                <PressableScale style={styles.action} haptic={false} onPress={() => answer('pass')} accessibilityRole="button" accessibilityLabel={t('describe.pass')}>
                  <Text style={styles.actionText}>{t('describe.pass')}</Text>
                </PressableScale>
                <PressableScale style={[styles.action, styles.actionGot]} haptic={false} onPress={() => answer('got')} accessibilityRole="button" accessibilityLabel={t('describe.gotIt')}>
                  <Text style={styles.actionGotText}>{t('describe.gotIt')}</Text>
                </PressableScale>
              </View>
              {/* Fills the screen so the whole room sees it land */}
              {flash && (
                <View style={[styles.flash, flash === 'got' && styles.flashGot]} accessibilityLiveRegion="assertive">
                  {flash === 'got' && <CheckIcon size={fontSize.display} color={colors.successText} />}
                  <Text style={[styles.flashText, flash === 'got' && styles.flashTextGot]}>{t(flash === 'got' ? 'describe.gotIt' : 'describe.pass')}</Text>
                </View>
              )}
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1 },
    ready: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.lg },
    readyTitle: { ...typography.title, color: colors.text, textAlign: 'center' },
    readyLine: { ...typography.heading, color: colors.text, textAlign: 'center' },
    turnHead: { alignItems: 'center', gap: spacing.xs },
    help: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
    primary: { ...btn.primary },
    primaryText: { ...btn.primaryText },
    clock: { fontFamily: fontFamily.display, fontSize: fontSize.title, fontVariant: ['tabular-nums'], color: colors.text },
    tally: { fontFamily: fontFamily.display, fontSize: fontSize.lg, fontVariant: ['tabular-nums'], color: colors.text, minWidth: spacing.xl, textAlign: 'right', marginRight: spacing.sm },
    card: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.md, gap: spacing.sm },
    // The flag is the round: it takes all the room the clock, the name and the buttons leave
    flagArea: { flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
    name: { ...typography.title, color: colors.text, textAlign: 'center' },
    // Small: most rounds are answered by tipping the phone, and the room is for the flag
    actions: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
    action: { ...btn.secondary, minHeight: btn.choice.minHeight, paddingVertical: btn.choice.paddingVertical, minWidth: layout.touchTarget * 3 },
    actionText: { ...btn.secondaryText, fontSize: fontSize.sm },
    actionGot: { backgroundColor: btn.primary.backgroundColor, borderColor: btn.primary.borderColor },
    actionGotText: { ...btn.primaryText, fontSize: fontSize.sm },
    flash: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: spacing.md, backgroundColor: colors.surfaceSecondary },
    flashGot: { backgroundColor: colors.successBg },
    flashText: { fontFamily: fontFamily.display, fontSize: fontSize.hero, color: colors.text, textAlign: 'center' },
    flashTextGot: { color: colors.successText },
    doneContent: { padding: spacing.lg, paddingBottom: spacing.xxl },
    // Like the Results score: the normal card with a thin amber outline
    scoreCard: { alignItems: 'center', padding: spacing.lg, borderWidth: 1, borderColor: colors.accentMark, borderRadius: borderRadius.md, backgroundColor: colors.surface, marginTop: spacing.sm },
    scoreLabel: { ...typography.caption, color: colors.textSecondary },
    score: { fontFamily: fontFamily.display, fontSize: fontSize.hero, color: colors.text, fontVariant: ['tabular-nums'] },
    verdict: { ...typography.title, color: colors.text, marginTop: spacing.sm },
    standings: { marginTop: spacing.lg, gap: spacing.sm },
    sectionTitle: { ...typography.bodyBold, color: colors.text },
    standing: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.line },
    standingScore: { fontFamily: fontFamily.display, fontSize: fontSize.lg, fontVariant: ['tabular-nums'], color: colors.text },
    rows: { gap: spacing.sm, marginVertical: spacing.lg },
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.sm, borderWidth: 1, borderColor: colors.lineControl, borderRadius: borderRadius.md, backgroundColor: colors.surface },
    rowName: { ...typography.body, color: colors.text, flex: 1 },
    rowMark: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginRight: spacing.xs },
    rowMarkText: { fontFamily: fontFamily.uiLabel, fontSize: fontSize.xs, color: colors.textSecondary },
    rowMarkGot: { color: colors.successText },
  });
};
