import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, borderRadius, buildButtons, ThemeColors, fontFamily, fontSize, layout } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';
import { t } from '../utils/i18n';
import { APP_URL } from '../utils/config';
import { getPlayerId } from '../utils/storage';
import { getBoardName, boardNameLabel, makeBoardName } from '../utils/dailyBoard';
import { formatTime } from '../utils/gameHelpers';
import { shareMessage } from '../utils/share';
import * as Clipboard from 'expo-clipboard';
import { confirmAction } from '../utils/confirm';
import { hapticCorrect, hapticWrong, hapticTap } from '../utils/feedback';
import { translateName } from '../data/countryNames';
import { placeName } from '../data/placeNames';
import {
  generatePin, livePinFrom, dealLiveRound, livePhaseOf, phaseKey, raceDeckSize, raceStandings, standings, isCorrect, correctName, pointsFor, factQuestion, impostorLayout,
  answeredByPresent, roundRoster, uniqueRoomName,
  liveCards, isHalfway, averageMs, LiveCard, LivePhase, LivePlayer, LiveQuestion, LIVE_QUESTION_MS, LIVE_ROUND_SIZE, LIVE_MIN_PLAYERS, LIVE_SETTLE_MS,
} from '../utils/live';
import { useLiveRoom } from '../hooks/useLiveRoom';
import { useKeyShortcuts } from '../hooks/useKeyShortcuts';
import ScreenContainer from '../components/ScreenContainer';
import PressableScale from '../components/PressableScale';
import FlagImage from '../components/FlagImage';
import FakeFlagSvg from '../components/FakeFlagSvg';
import { getFlagById } from '../data';
import { flagName } from '../data/countryNames';
import AnswerMark from '../components/AnswerMark';
import ProgressSegments from '../components/ProgressSegments';
import CountIn from '../components/CountIn';
import { trackEvent } from '../utils/analytics';
import { CrossIcon, UsersIcon, ChevronDownIcon, CheckIcon } from '../components/Icons';

type Props = NativeStackScreenProps<RootStackParamList, 'Live'>;

/** Not worth ending a question early with less than this left. */
const EARLY_END_MIN_MS = 600;
/** Flag width in a Flag Impostor tile; the fake is drawn at the same size. */
const IMPOSTOR_FLAG_W = 136;
/** Flags on the scorecard. */
const SCORE_FLAG_W = spacing.xxl;
const SCORE_FLAG_H = SCORE_FLAG_W * 2 / 3;
/** How often the clock is read; the screen redraws only when what it shows changes. */
const TICK_MS = 100;
/** Standings rows shown halfway through. */
const HALFWAY_ROWS = 5;
/** In a race, right or wrong shows this long before the next flag. */
const RACE_FEEDBACK_MS = 600;

/**
 * Live play: friends in one room answer the same flags at the same moment.
 * Lobby (the PIN, who's in), then the round, then standings. Nothing is saved.
 */
export default function LiveScreen({ navigation, route }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const isHost = !!route.params?.host;
  const [pin] = useState(() => (route.params?.pin ? livePinFrom(route.params.pin) : generatePin()));
  const config = route.params?.config ?? { mode: 'medium' as const, category: 'all' as const };
  // A host's room gets its PIN here, after the screen opened: put it in the route so the
  // web address reads /l/PIN like the link friends get
  const routePin = route.params?.pin;
  useEffect(() => {
    if (isHost && !routePin) navigation.setParams({ pin });
  }, [isHost, routePin, pin, navigation]);
  useEffect(() => {
    trackEvent({ name: 'Live Room', props: { role: isHost ? 'host' : 'guest' } });
  }, []);

  // Who I am in the room: a made-up name (an animal and a number), never typed,
  // so no real names, no classmate's name and nothing rude
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [name, setName] = useState('');
  useEffect(() => {
    // The device id plus one for this screen, so two tabs (or two phones sharing
    // storage) are two players in the room. Saved stats use the device id alone.
    getPlayerId().then((id) => setPlayerId(`${id}.${Math.random().toString(36).slice(2, 8)}`)).catch(() => {});
    getBoardName().then(setName).catch(() => setName(makeBoardName()));
  }, []);
  // Shown in the top corner of every live screen, so I always know which one is me
  const myLabel = name ? boardNameLabel(name) : undefined;
  const me: LivePlayer | null = playerId ? { id: playerId, name, host: isHost } : null;

  const { status, players: everyone, round, answers, noHost, startRound, answer, endQuestionEarly, removePlayer, locked, setRoomLocked } = useLiveRoom(pin, me);
  const removedMe = status === 'removed';
  const lockedOut = status === 'locked';
  // Players with a name are in; the rest are still joining
  const players = useMemo(() => everyone.filter((p) => !!p.name), [everyone]);
  // Someone already here has my name: take another for this room (the saved one stays)
  useEffect(() => {
    if (!playerId || !name) return;
    const next = uniqueRoomName(name, playerId, everyone);
    if (next !== name) setName(next);
  }, [everyone, playerId, name]);
  const joining = everyone.length - players.length;
  // The host starts once everyone is in and there is someone to play
  const canStart = players.length >= LIVE_MIN_PLAYERS && joining === 0;

  // One clock for the round. It is read every tick, but the screen redraws
  // only when what it shows changes (the phase, the flag, the whole seconds);
  // the timer bar keeps its own tick. Timings use phaseNow(), read at the moment.
  const { phase, phaseNow } = useLiveClock(round);
  // A race (Timed Quiz with friends) runs one clock for the whole deck
  const isRace = !!round?.raceMs;
  // Everyone seen in this round, so a player who leaves at the last reveal still has their place
  const seenRef = useRef<{ roundId: string | null; players: Map<string, LivePlayer> }>({ roundId: null, players: new Map() });
  const roundId = round?.id ?? null;
  if (seenRef.current.roundId !== roundId) seenRef.current = { roundId, players: new Map() };
  for (const p of players) seenRef.current.players.set(p.id, p);
  const finalRows = (r: NonNullable<typeof round>) => {
    const roster = roundRoster(players, [...seenRef.current.players.values()], answers);
    return r.raceMs
      ? raceStandings(roster, answers, r.questions)
      : standings(roster, answers, r.questions, r.questions.length, r.questionMs);
  };

  // My pick for each flag of this round
  const [picks, setPicks] = useState<Record<number, string>>({});
  // In a race, the flag just answered while its right or wrong shows
  const [raceShown, setRaceShown] = useState<number | null>(null);
  const raceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => { setPicks({}); setRaceShown(null); }, [round?.id]);
  useEffect(() => () => { if (raceTimer.current) clearTimeout(raceTimer.current); }, []);

  const pick = (index: number, choice: string, msIn: number) => {
    if (picks[index] !== undefined) return;
    setPicks((p) => ({ ...p, [index]: choice }));
    answer(index, choice, Math.round(msIn));
    if (round?.raceMs) {
      // Right or wrong straight away, then the next flag
      if (isCorrect(round.questions[index], choice)) hapticCorrect(); else hapticWrong();
      setRaceShown(index);
      raceTimer.current = setTimeout(() => setRaceShown(null), RACE_FEEDBACK_MS);
    }
  };
  const answeredMine = Object.keys(picks).length;
  // The flag on screen: in a race my next one (or the one just answered), otherwise the room's
  const shownIndex = phase?.kind === 'race' ? raceShown ?? answeredMine : phase && 'index' in phase ? phase.index : -1;
  const canAnswer = phase?.kind === 'question' || (phase?.kind === 'race' && raceShown === null);
  const answerNow = (index: number, choice: string) => {
    const at = phaseNow();
    if (at && (at.kind === 'question' || at.kind === 'race') && canAnswer) pick(index, choice, at.msIn);
  };


  // Host: once everyone in the room has answered, reveal now instead of waiting out the clock
  const currentIndex = phase?.kind === 'question' ? phase.index : -1;
  // Only players still in the room count, or someone who left could end it before everyone here has answered
  const answeredNow = currentIndex >= 0 ? answeredByPresent(answers, currentIndex, players) : 0;
  // A short pause first, so the last pick shows before right and wrong do
  const settled = useRef(-1);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (settleTimer.current) clearTimeout(settleTimer.current); }, []);
  useEffect(() => {
    if (!isHost || !phase || phase.kind !== 'question' || players.length === 0) return;
    if (answeredNow < players.length || settled.current === phase.index) return;
    const at = phaseNow();
    if (!at || at.kind !== 'question' || at.index !== phase.index) return;
    const cut = at.msLeft - LIVE_SETTLE_MS;
    if (cut < EARLY_END_MIN_MS) return;
    settled.current = phase.index;
    const index = phase.index;
    settleTimer.current = setTimeout(() => endQuestionEarly(index, cut), LIVE_SETTLE_MS);
  }, [isHost, phase, phaseNow, players.length, answeredNow, endQuestionEarly]);

  // The right/wrong haptic fires once, when the answer is shown
  const revealed = useRef(-1);
  useEffect(() => {
    if (!round || phase?.kind !== 'reveal' || revealed.current === phase.index) return;
    revealed.current = phase.index;
    const mine = picks[phase.index];
    if (mine === undefined) return;
    if (isCorrect(round.questions[phase.index], mine)) hapticCorrect(); else hapticWrong();
  }, [phase, picks, round]);

  // Number keys answer, like solo rounds
  useKeyShortcuts((key) => {
    // Esc leaves, asking first mid-round
    if (key === 'Escape') { leave(); return true; }
    if (!round || !canAnswer) return false;
    const n = Number(key);
    const q = round.questions[shownIndex];
    if (q && n >= 1 && n <= q.options.length) { answerNow(shownIndex, q.options[n - 1]); return true; }
    return false;
  });

  const leave = async () => {
    const inRound = phase && phase.kind !== 'done' && !removedMe && !lockedOut;
    if (inRound) {
      const ok = await confirmAction({ title: t('live.leaveTitle'), message: t('live.leaveBody'), confirmLabel: t('game.leave'), cancelLabel: t('common.cancel'), destructive: true });
      if (!ok) return;
    }
    if (navigation.canGoBack()) navigation.goBack(); else navigation.replace('Home');
  };

  const link = `${APP_URL}/l/${pin}`;
  const invite = () => {
    hapticTap();
    shareMessage(t('live.inviteMessage', { pin, link }));
  };
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  const copyLink = async () => {
    try {
      await Clipboard.setStringAsync(link);
      setCopied(true);
    } catch { /* nothing copied, the button stays as it was */ }
  };

  // Host: take someone out of the room, after asking
  const canRemove = (p: LivePlayer) => isHost && !p.host && p.id !== playerId;
  const askRemove = async (p: LivePlayer) => {
    const who = p.name ? boardNameLabel(p.name) : t('live.joining');
    const ok = await confirmAction({ title: t('live.removeTitle', { name: who }), message: t('live.removeBody'), confirmLabel: t('live.remove'), cancelLabel: t('common.cancel'), destructive: true });
    if (ok) removePlayer(p.id);
  };

  const deal = () => {
    hapticTap();
    trackEvent({ name: 'Live Start', props: { game: config.mode, players: players.length } });
    if (config.raceMs) startRound(dealLiveRound(config, raceDeckSize(config.raceMs)), LIVE_QUESTION_MS, config.raceMs);
    else startRound(dealLiveRound(config, config.questionCount ?? LIVE_ROUND_SIZE), config.questionMs ?? LIVE_QUESTION_MS);
  };

  // ── Removed by the host ──
  if (removedMe || lockedOut) {
    return (
      <Shell styles={styles} onLeave={leave} me={myLabel} centered>
        <Text style={styles.title} accessibilityLiveRegion="polite">{t(lockedOut ? 'live.lockedOut' : 'live.removed')}</Text>
        <PressableScale style={styles.secondary} onPress={leave} accessibilityRole="button" accessibilityLabel={t('game.leave')}>
          <Text style={styles.secondaryText}>{t('game.leave')}</Text>
        </PressableScale>
      </Shell>
    );
  }

  const roster = (
    <View style={styles.roster} accessibilityLabel={t('live.players', { count: players.length })}>
      {everyone.map((p) => (
        <View key={p.id} style={[styles.player, p.id === playerId && styles.playerMe]}>
          <Text style={[styles.playerName, !p.name && styles.playerJoining]} numberOfLines={1}>{p.name ? boardNameLabel(p.name) : t('live.joining')}</Text>
          {p.id === playerId && <Text style={styles.youTag}>{t('live.you')}</Text>}
          {canRemove(p) && (
            <PressableScale onPress={() => askRemove(p)} hitSlop={spacing.sm} accessibilityRole="button" accessibilityLabel={t('live.removePlayer', { name: p.name ? boardNameLabel(p.name) : t('live.joining') })}>
              <CrossIcon size={14} color={colors.textSecondary} />
            </PressableScale>
          )}
        </View>
      ))}
    </View>
  );

  // ── Lobby: before the first round, or after one ends ──
  if (!round || !phase || phase.kind === 'done') {
    const final = round ? finalRows(round) : null;
    // A race scores only the flags reached
    const played = round ? (round.raceMs ? round.questions.slice(0, answeredMine) : round.questions) : [];
    const hostFooter = isHost ? (
      <View style={styles.actions}>
        {!canStart && <Text style={styles.note}>{t('live.waitingPlayers')}</Text>}
        <PressableScale style={[styles.primary, !canStart && styles.disabled]} disabled={!canStart} onPress={deal} accessibilityRole="button" accessibilityLabel={final ? t('live.again') : t('live.start')} accessibilityState={{ disabled: !canStart }}>
          <Text style={[styles.primaryText, !canStart && styles.disabledText]}>{final ? t('live.again') : t('live.start')}</Text>
        </PressableScale>
        <View style={styles.shareRow}>
          <PressableScale style={[styles.secondary, styles.half]} onPress={invite} accessibilityRole="button" accessibilityLabel={t('live.invite')}>
            <Text style={styles.secondaryText}>{t('live.invite')}</Text>
          </PressableScale>
          <PressableScale style={[styles.secondary, styles.half]} onPress={copyLink} accessibilityRole="button" accessibilityLabel={copied ? t('common.linkCopied') : t('common.copyLink')}>
            <Text style={styles.secondaryText}>{copied ? t('common.linkCopied') : t('common.copyLink')}</Text>
          </PressableScale>
        </View>
        {/* Lock, in the lobby only: nobody new can come in with the PIN. Once a round is over there is nobody to keep out */}
        {!final && (
          <PressableScale style={styles.secondary} onPress={() => setRoomLocked(!locked)} accessibilityRole="button" accessibilityLabel={locked ? t('live.unlock') : t('live.lock')} accessibilityState={{ selected: locked }}>
            <Text style={styles.secondaryText}>{locked ? t('live.unlock') : t('live.lock')}</Text>
          </PressableScale>
        )}
        {!final && locked && <Text style={styles.note}>{t('live.lockedNote')}</Text>}
      </View>
    ) : undefined;
    return (
      <Shell styles={styles} onLeave={leave} me={myLabel} footer={hostFooter} centered={!final}>
        {final ? (
          <>
            <Text style={styles.title}>{t('live.standings')}</Text>
            <StandingsList rows={final} meId={playerId} styles={styles} onRemove={isHost ? askRemove : undefined} canRemove={canRemove} />
            {round && <Scorecard questions={played} cards={liveCards(playerId, picks, answers, played, round.questionMs, isRace)} showPoints={!isRace} styles={styles} />}
          </>
        ) : (
          <View style={styles.pinBlock}>
            <Text style={styles.pinLabel}>{t('live.pin')}</Text>
            <Text style={styles.pin} accessibilityLabel={pin.split('').join(' ')}>{pin}</Text>
          </View>
        )}

        {status === 'error' ? (
          <Text style={styles.note}>{t('live.offline')}</Text>
        ) : noHost && !isHost ? (
          <Text style={styles.note}>{t('live.noGame')}</Text>
        ) : !final && (
          <View style={styles.playersBlock}>
            <View style={styles.countRow}>
              <UsersIcon size={18} color={colors.textSecondary} />
              <Text style={styles.count}>{everyone.length}</Text>
            </View>
            {roster}
            {!isHost && <Text style={styles.note}>{t('live.waiting')}</Text>}
          </View>
        )}
        {final && !isHost && <Text style={styles.note}>{t('live.waiting')}</Text>}
      </Shell>
    );
  }

  // ── 3, 2, 1, with the standings so far halfway through the round ──
  if (phase.kind === 'countdown') {
    const soFar = !isRace && isHalfway(phase.index, round.questions.length) ? standings(players, answers, round.questions, phase.index, round.questionMs) : null;
    return (
      <Shell styles={styles} onLeave={leave} me={myLabel} centered>
        {/* Which flag is coming, then 3, 2, 1 */}
        <CountIn seconds={Math.ceil(phase.msLeft / 1000)} note={isRace ? undefined : t('geofacts.questionOf', { current: phase.index + 1, total: round.questions.length })} />
        {soFar && <StandingsList rows={topWithMe(soFar, playerId)} meId={playerId} styles={styles} />}
      </Shell>
    );
  }

  // ── A race with every flag already answered: wait for the clock ──
  if (phase.kind === 'race' && !round.questions[shownIndex]) {
    return (
      <Shell styles={styles} onLeave={leave} me={myLabel} centered>
        <Text style={styles.waitTitle}>{t('live.youAnswered')}</Text>
      </Shell>
    );
  }

  // ── A flag, then its answer ──
  const index = shownIndex;
  const q = round.questions[index];
  const answerName = correctName(q);
  const showAnswer = phase.kind === 'reveal' || (phase.kind === 'race' && raceShown !== null);
  const mine = picks[index];
  const done = round.questions.map((qq, i) => (i < index || (i === index && showAnswer)) && picks[i] !== undefined && isCorrect(qq, picks[i]));
  const answeredCount = answeredByPresent(answers, index, players);
  const secondsLeft = phase.kind === 'question' || phase.kind === 'race' ? Math.ceil(phase.msLeft / 1000) : 0;
  const myRight = round.questions.filter((qq, i) => picks[i] !== undefined && isCorrect(qq, picks[i])).length;
  // What this question looks like on this phone: GeoFacts are rebuilt here, in this phone's language
  const fact = q.kind === 'fact' ? factQuestion(q) : undefined;
  const impostor = q.kind === 'impostor' && q.fakeSeed !== undefined ? impostorLayout(q.fakeSeed) : undefined;
  const flagToShow = impostor ? undefined : fact ? fact.flagId : q.flagId;
  const promptText = fact
    ? fact.prompt
    : q.kind === 'neighbor' && q.flagId
      ? t('live.whichBorders', { country: flagName(getFlagById(q.flagId)!) })
      : q.kind === 'impostor' ? t('impostor.spotImpostor') : undefined;
  const labelOf = (opt: string, i: number) =>
    fact ? fact.options[i] ?? '' : q.kind === 'capital' ? placeName(opt) : translateName(opt);

  return (
    <Shell styles={styles} onLeave={leave} me={myLabel}>
      {/* Where the round is, then the shared clock: a bar that runs down and the seconds left */}
      <View style={styles.timerBlock}>
        {isRace
          ? <Text style={styles.raceCount}>{t('game.correctCount', { count: myRight })}</Text>
          : <ProgressSegments flush total={round.questions.length} current={index} answered={done.slice(0, showAnswer ? index + 1 : index)} />}
        <TimerBar phaseNow={phaseNow} questionMs={round.questionMs} raceMs={round.raceMs} styles={styles} />
        {isRace ? (
          <Text style={styles.timerText}>{t('game.timeLeft', { seconds: secondsLeft })}</Text>
        ) : !showAnswer && (
          <Text style={styles.timerText} accessibilityLiveRegion="polite">{t('live.revealIn', { seconds: secondsLeft })}</Text>
        )}
      </View>

      {promptText ? <Text style={styles.prompt}>{promptText}</Text> : null}
      {flagToShow ? (
        <View style={styles.flagFrame}>
          <FlagImage countryCode={flagToShow} size={fact ? 'medium' : 'hero'} hideLabel transition={0} />
        </View>
      ) : null}

      {impostor && q.realFlags ? (
        <View style={styles.impostorGrid}>
          {q.options.map((opt, i) => {
            const realIndex = i < impostor.fakeIndex ? i : i - 1;
            const chosen = mine === opt;
            const right = showAnswer && opt === answerName;
            const wrong = showAnswer && chosen && opt !== answerName;
            return (
              <PressableScale
                key={opt}
                haptic={false}
                style={[styles.impostorTile, chosen && !showAnswer && styles.optionPicked, right && styles.optionRight, wrong && styles.optionWrong]}
                disabled={showAnswer || mine !== undefined}
                onPress={() => answerNow(index, opt)}
                accessibilityRole="button"
                accessibilityLabel={t('a11y.flagOption', { number: i + 1 })}
                accessibilityState={{ selected: chosen, disabled: showAnswer || mine !== undefined }}
              >
                {i === impostor.fakeIndex
                  ? <FakeFlagSvg flag={impostor.fake} width={IMPOSTOR_FLAG_W} height={IMPOSTOR_FLAG_W / 1.5} edgeColor={colors.flagEdge} />
                  : <View style={styles.impostorFlag}><FlagImage countryCode={q.realFlags![realIndex]} size="medium" fill hideLabel transition={0} /></View>}
              </PressableScale>
            );
          })}
        </View>
      ) : (
      <View style={styles.options}>
        {q.options.map((opt, i) => {
          const chosen = mine === opt;
          const right = showAnswer && opt === answerName;
          const wrong = showAnswer && chosen && opt !== answerName;
          return (
            <PressableScale
              key={opt}
              haptic={false}
              style={[styles.option, chosen && !showAnswer && styles.optionPicked, right && styles.optionRight, wrong && styles.optionWrong]}
              disabled={showAnswer || mine !== undefined}
              onPress={() => answerNow(index, opt)}
              accessibilityRole="button"
              accessibilityLabel={labelOf(opt, i)}
              accessibilityState={{ selected: chosen, disabled: showAnswer || mine !== undefined }}
            >
              {fact?.optionFlags?.[i] ? (
                <View style={styles.optionFlag}><FlagImage countryCode={fact.optionFlags[i]} size="small" fill hideLabel={!showAnswer} /></View>
              ) : null}
              {/* Flag answers stay unnamed until the reveal, or the name would give it away */}
              {(!fact?.optionFlags?.[i] || showAnswer) && (
                <Text style={styles.optionText} numberOfLines={2}>{labelOf(opt, i)}</Text>
              )}
              {right ? <AnswerMark kind="correct" /> : wrong ? <AnswerMark kind="wrong" /> : null}
            </PressableScale>
          );
        })}
      </View>
      )}

      {isRace ? null : showAnswer ? (
        mine !== undefined && isCorrect(q, mine) && (
          <Text style={styles.gain}>+{pointsFor(true, answers.find((a) => a.playerId === playerId && a.index === index)?.ms ?? round.questionMs, round.questionMs)}</Text>
        )
      ) : (
        <View style={styles.waitBlock}>
          {mine !== undefined && <Text style={styles.waitTitle} accessibilityLiveRegion="polite">{t('live.youAnswered')}</Text>}
          <Text style={styles.note}>{t('live.answered', { count: answeredCount, total: players.length })}</Text>
        </View>
      )}
    </Shell>
  );
}

/** The top rows, plus mine under them when I'm further down. */
function topWithMe(rows: ReturnType<typeof standings>, meId: string | null): ReturnType<typeof standings> {
  const top = rows.slice(0, HALFWAY_ROWS);
  const mine = rows.find((r) => r.player.id === meId);
  return mine && !top.includes(mine) ? [...top, mine] : top;
}

function Shell({ children, styles, onLeave, centered, footer, me }: {
  children: React.ReactNode; styles: ReturnType<typeof createStyles>; onLeave: () => void; centered?: boolean; footer?: React.ReactNode;
  /** My name in the room, kept in the top corner the whole game */
  me?: string;
}) {
  const { colors } = useTheme();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <PressableScale onPress={onLeave} hitSlop={12} accessibilityRole="button" accessibilityLabel={t('game.leave')}>
          <CrossIcon size={22} color={colors.textSecondary} />
        </PressableScale>
        {me ? (
          <View style={styles.mePill} accessibilityLabel={t('live.playingAs', { name: me })}>
            <Text style={styles.mePillText} numberOfLines={1}>{me}</Text>
          </View>
        ) : null}
      </View>
      <ScrollView contentContainerStyle={[styles.content, centered && styles.centered]} keyboardShouldPersistTaps="handled">
        <ScreenContainer><View style={styles.stack}>{children}</View></ScreenContainer>
      </ScrollView>
      {footer ? <View style={styles.footer}><ScreenContainer>{footer}</ScreenContainer></View> : null}
    </SafeAreaView>
  );
}

/** How you did: the share you got right, then every question: the answer, your time, your points and what you said. */
function Scorecard({ questions, cards, showPoints, styles }: {
  questions: LiveQuestion[]; cards: LiveCard[];
  /** Off in a race, where every right answer counts the same */
  showPoints: boolean;
  styles: ReturnType<typeof createStyles>;
}) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(true);
  const right = cards.filter((c) => c.right).length;
  const pct = questions.length ? Math.round((right / questions.length) * 100) : 0;
  return (
    <View style={styles.scoreCard}>
      <PressableScale
        style={styles.scoreHead}
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityLabel={`${t('live.pctRight', { pct })}, ${t('live.scorecard')}`}
        accessibilityState={{ expanded: open }}
      >
        <View style={styles.scoreHeadText}>
          <Text style={styles.scorePct}>{t('live.pctRight', { pct })}</Text>
          <Text style={styles.note}>{t('live.rightOf', { right, total: questions.length })}</Text>
        </View>
        <View style={open ? styles.chevronUp : undefined}><ChevronDownIcon size={20} color={colors.textSecondary} /></View>
      </PressableScale>
      {open && questions.map((q, i) => (
        <ScoreRow key={i} question={q} card={cards[i]} showPoints={showPoints} styles={styles} />
      ))}
    </View>
  );
}

/** One question on the scorecard. */
function ScoreRow({ question: q, card, showPoints, styles }: {
  question: LiveQuestion; card: LiveCard; showPoints: boolean; styles: ReturnType<typeof createStyles>;
}) {
  const { colors } = useTheme();
  const fact = q.kind === 'fact' ? factQuestion(q) : undefined;
  const impostor = q.kind === 'impostor' && q.fakeSeed !== undefined ? impostorLayout(q.fakeSeed) : undefined;
  const flagId = impostor ? undefined : fact ? fact.flagId : q.flagId;
  // The words for an option on this phone: GeoFacts rebuilt in its language, capitals and countries translated
  const label = (opt: string | undefined): string => {
    if (opt === undefined) return '';
    if (fact) return fact.options[Number(opt)] ?? '';
    if (impostor) {
      const n = Number(opt);
      if (n === impostor.fakeIndex) return t('impostor.fakeFlag');
      const real = getFlagById(q.realFlags?.[n < impostor.fakeIndex ? n : n - 1] ?? '');
      return real ? flagName(real) : '';
    }
    return q.kind === 'capital' ? placeName(opt) : translateName(opt);
  };
  // The question itself, where the answer alone doesn't say what was asked
  const asked = fact ? fact.prompt : q.kind === 'neighbor' && q.flagId ? t('live.whichBorders', { country: flagName(getFlagById(q.flagId)!) }) : undefined;
  const timing = [card.ms ? formatTime(card.ms) : null, card.fastest ? t('results.fastest') : null].filter(Boolean).join(' · ');
  return (
    <View style={styles.scoreRow}>
      {impostor ? <FakeFlagSvg flag={impostor.fake} width={SCORE_FLAG_W} height={SCORE_FLAG_H} edgeColor={colors.flagEdge} />
        : flagId ? <View style={styles.scoreFlag}><FlagImage countryCode={flagId} size="small" fill hideLabel transition={0} /></View> : null}
      <View style={styles.scoreText}>
        {asked ? <Text style={styles.scoreMeta}>{asked}</Text> : null}
        <Text style={styles.scoreName}>{label(correctName(q))}</Text>
        {!card.right && (
          <Text style={styles.scoreMine}>{card.choice === undefined ? t('live.noAnswer') : t('results.youSaid', { answer: label(card.choice) })}</Text>
        )}
        {timing ? <Text style={styles.scoreMeta}>{timing}</Text> : null}
      </View>
      {showPoints && card.right && <Text style={styles.scorePoints}>+{card.points}</Text>}
      <View accessible accessibilityLabel={t(card.right ? 'common.correct' : 'common.wrong')}>
        {card.right ? <CheckIcon size={16} color={colors.successText} /> : <CrossIcon size={16} color={colors.errorText} />}
      </View>
    </View>
  );
}

/** How many a player got right and how fast they answer: "7 correct · 2.1s avg". */
function standingMeta(r: ReturnType<typeof standings>[number]): string {
  const avg = averageMs(r);
  return [
    t('game.correctCount', { count: r.right }),
    ...(avg === null ? [] : [t('challenge.shareCardAvg', { time: (avg / 1000).toFixed(1) })]),
  ].join(' · ');
}

function StandingsList({ rows, meId, styles, onRemove, canRemove }: {
  rows: ReturnType<typeof standings>; meId: string | null; styles: ReturnType<typeof createStyles>;
  /** Host only: a remove control on each other player's row. */
  onRemove?: (player: LivePlayer) => void; canRemove?: (player: LivePlayer) => boolean;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.standings}>
      {rows.map((r) => (
        <View key={r.player.id} style={[styles.standRow, r.player.id === meId && styles.standRowMe]}>
          <Text style={styles.standRank}>{r.rank}</Text>
          <View style={styles.standWho}>
            <Text style={styles.standName} numberOfLines={1}>{boardNameLabel(r.player.name)}</Text>
            <Text style={styles.standMeta}>{standingMeta(r)}</Text>
          </View>
          {r.player.id === meId && <Text style={styles.youTag}>{t('live.you')}</Text>}
          <Text style={styles.standPoints}>{r.points}</Text>
          {onRemove && canRemove?.(r.player) && (
            <PressableScale onPress={() => onRemove(r.player)} hitSlop={spacing.sm} accessibilityRole="button" accessibilityLabel={t('live.removePlayer', { name: boardNameLabel(r.player.name) })}>
              <CrossIcon size={14} color={colors.textSecondary} />
            </PressableScale>
          )}
        </View>
      ))}
    </View>
  );
}

/**
 * The round's clock. The phase it returns changes only when what the screen
 * shows of it does (`phaseKey`), so a 100ms tick costs a redraw about once a
 * second. `phaseNow` reads the clock at the moment, for answer times and the
 * host's early end.
 */
function useLiveClock(round: Parameters<typeof livePhaseOf>[0]) {
  const roundRef = useRef(round);
  roundRef.current = round;
  const phaseNow = useCallback(() => livePhaseOf(roundRef.current, Date.now()), []);
  const [shown, setShown] = useState(() => ({ round, phase: phaseNow() }));
  useEffect(() => {
    let key = '';
    const update = () => {
      const p = phaseNow();
      const k = phaseKey(p);
      if (k !== key) { key = k; setShown({ round: roundRef.current, phase: p }); }
    };
    update();
    if (!round) return;
    const id = setInterval(update, TICK_MS);
    return () => clearInterval(id);
  }, [round, phaseNow]);
  // A new round (or a clock moved by an early end) shows its phase in the same frame
  const phase: LivePhase | null = shown.round === round ? shown.phase : phaseNow();
  return { phase, phaseNow };
}

/** The bar that runs down: the one part that moves every tick, so it alone redraws. */
const TimerBar = memo(function TimerBar({ phaseNow, questionMs, raceMs, styles }: {
  phaseNow: () => LivePhase | null; questionMs: number; raceMs?: number; styles: ReturnType<typeof createStyles>;
}) {
  const share = useCallback(() => {
    const p = phaseNow();
    if (p?.kind === 'question') return p.msLeft / questionMs;
    if (p?.kind === 'race' && raceMs) return p.msLeft / raceMs;
    return 0;
  }, [phaseNow, questionMs, raceMs]);
  const [pct, setPct] = useState(share);
  useEffect(() => {
    setPct(share());
    const id = setInterval(() => setPct(share()), TICK_MS);
    return () => clearInterval(id);
  }, [share]);
  return <View style={styles.timer}><View style={[styles.timerFill, { width: `${pct * 100}%` }]} /></View>;
});

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    top: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
    mePill: {
      flexShrink: 1, paddingHorizontal: spacing.md, paddingVertical: spacing.xs,
      backgroundColor: colors.accentSoft, borderWidth: 1, borderColor: colors.accentSoftEdge, borderRadius: borderRadius.full,
    },
    mePillText: { ...typography.captionBold, color: colors.onAccentSoft },
    youTag: { ...typography.captionBold, color: colors.onAccentSoft },
    content: { padding: spacing.lg, paddingTop: spacing.sm, gap: spacing.md },
    footer: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.lg, borderTopWidth: 1, borderTopColor: colors.line },
    pinBlock: { alignItems: 'center', gap: spacing.xs },
    playersBlock: { alignItems: 'center', gap: spacing.md, marginTop: spacing.xl },
    centered: { flexGrow: 1, justifyContent: 'center' },
    title: { ...typography.title, color: colors.text, textAlign: 'center' },
    pinLabel: { ...typography.bodyBold, color: colors.textSecondary, textAlign: 'center' },
    pin: { fontFamily: fontFamily.display, fontSize: fontSize.hero, letterSpacing: spacing.sm, color: colors.text, textAlign: 'center', fontVariant: ['tabular-nums'] },
    primary: { ...btn.primary },
    primaryText: { ...btn.primaryText },
    secondary: { ...btn.secondary },
    secondaryText: { ...btn.secondaryText },
    disabled: { ...btn.disabled },
    disabledText: { ...btn.disabledText },
    actions: { gap: spacing.sm },
    raceCount: { ...typography.bodyBold, color: colors.text, textAlign: 'center' },
    waitBlock: { gap: spacing.xs, alignItems: 'center' },
    waitTitle: { ...typography.bodyBold, color: colors.text, textAlign: 'center' },
    shareRow: { flexDirection: 'row', gap: spacing.sm },
    half: { flex: 1 },
    note: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
    countRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
    count: { ...typography.bodyBold, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
    roster: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
    player: {
      flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
      paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
      backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.full,
    },
    // Me: the soft amber fill and amber edge of a picked card, so I'm easy to find
    playerMe: { ...btn.cardOn },
    playerName: { ...typography.bodyBold, color: colors.text, maxWidth: 160 },
    playerJoining: { ...typography.body, color: colors.textTertiary },
    // Each part of a live screen gets room of its own
    stack: { gap: spacing.lg },
    timerBlock: { gap: spacing.sm },
    timer: { height: spacing.sm, borderRadius: borderRadius.full, backgroundColor: colors.track, overflow: 'hidden' },
    timerText: { ...typography.caption, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
    timerFill: { height: '100%', backgroundColor: colors.accentMark },
    flagFrame: {
      backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.lg,
      padding: spacing.sm, alignItems: 'center',
    },
    options: { gap: spacing.xs },
    prompt: { ...typography.heading, color: colors.text },
    optionFlag: { width: spacing.xxl, height: spacing.xl },
    impostorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'center' },
    impostorTile: {
      width: '47%', alignItems: 'center', padding: spacing.sm,
      backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.lineControl, borderRadius: borderRadius.md,
    },
    impostorFlag: { width: IMPOSTOR_FLAG_W, height: IMPOSTOR_FLAG_W / 1.5 },
    option: {
      backgroundColor: colors.surface, paddingHorizontal: spacing.md, minHeight: 52,
      flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
      borderWidth: 1, borderColor: colors.lineControl, borderRadius: borderRadius.md,
    },
    optionPicked: { ...btn.cardOn },
    optionRight: { backgroundColor: colors.successBg, borderColor: colors.success },
    optionWrong: { backgroundColor: colors.errorBg, borderColor: colors.error },
    optionText: { ...typography.bodyBold, color: colors.text, flex: 1 },
    gain: { ...typography.heading, color: colors.successText, textAlign: 'center' },
    standings: { gap: spacing.xs },
    standRow: {
      flexDirection: 'row', alignItems: 'center', gap: spacing.md,
      paddingHorizontal: spacing.md, paddingVertical: spacing.sm, minHeight: layout.touchTarget,
      backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.md,
    },
    standRowMe: { ...btn.cardOn },
    scoreCard: { ...btn.card, marginTop: spacing.md, paddingHorizontal: spacing.md },
    scoreHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
    chevronUp: { transform: [{ rotate: '180deg' }] },
    scoreHeadText: { flex: 1, gap: spacing.xxs, alignItems: 'flex-start' },
    scorePct: { ...typography.heading, color: colors.text },
    scoreRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, borderTopWidth: 1, borderTopColor: colors.line },
    scoreFlag: { width: SCORE_FLAG_W, height: SCORE_FLAG_H },
    scoreMeta: { ...typography.caption, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
    scorePoints: { ...typography.captionBold, color: colors.text, fontVariant: ['tabular-nums'] },
    scoreText: { flex: 1 },
    scoreName: { ...typography.bodyBold, color: colors.text },
    scoreMine: { ...typography.caption, color: colors.errorText },
    standRank: { ...typography.bodyBold, color: colors.textSecondary, width: spacing.lg, fontVariant: ['tabular-nums'] },
    standWho: { flex: 1 },
    standName: { ...typography.bodyBold, color: colors.text },
    standMeta: { ...typography.caption, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
    standPoints: { fontFamily: fontFamily.uiLabel, fontSize: fontSize.body, color: colors.text, fontVariant: ['tabular-nums'] },
  });
};
