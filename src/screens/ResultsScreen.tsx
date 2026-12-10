import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Easing, Platform, Keyboard, Alert } from 'react-native';
import PressableScale from '../components/PressableScale';
import BackBar from '../components/BackBar';
import { prefersReducedMotion } from '../hooks/useReduceMotion';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { spacing, typography, fontFamily, fontSize, buildButtons, borderRadius, statusDotStyles, ThemeColors } from '../utils/theme';
import { APP_URL } from '../utils/config';
import { useTheme } from '../contexts/ThemeContext';
import { getStreakFromResults, generateDailyShareGrid, generateShareGrid, modeLabelKey } from '../utils/gameEngine';
import { buildList, specFromCode } from '../utils/listGame';
import { updateStats, updateFlagResults, saveDailyChallenge, getStats, getFlagStats, getChallengeName, saveChallengeName, addChallengeToHistory, recordRegionScore, UNLOCK_THRESHOLD, recordFlagsShown, getPlayerId, addPendingChallengePlay, saveLatestResultsReview, addPendingChallengeUpload, removePendingChallengeUpload } from '../utils/storage';
import { RegionId, GameMode, CategoryId, REGION_IDS } from '../types';
import { t } from '../utils/i18n';
import { hapticCorrect, hapticTap, playCelebrationSound } from '../utils/feedback';
import FlagImage, { FlagImageSmall } from '../components/FlagImage';
import FakeFlagSvg from '../components/FakeFlagSvg';
import { CheckIcon, CrossIcon, ChevronRightIcon, GlobeIcon, UsersIcon, DashIcon } from '../components/Icons';
import BottomNav from '../components/BottomNav';
import ScreenContainer from '../components/ScreenContainer';
import ReminderPrompt from '../components/ReminderPrompt';
import { useNavTabs } from '../hooks/useNavTabs';
import { UNLIMITED_QUESTIONS, MAX_CHALLENGE_FLAGS, GOOD_ACCURACY_PCT, DAILY_QUESTION_COUNT } from '../utils/config';
import { countCorrect } from '../utils/gameHelpers';
import { RootStackParamList } from '../types/navigation';
import { getCategoryCount, getFlagByName, getFlagById } from '../data';
import { flagName, translateName } from '../data/countryNames';
import { createServerChallenge, postChallengePlay, fetchChallengeBoards, ChallengePlay, placesOf } from '../utils/challengeServer';
import { encodeChallenge, ChallengeData, CHALLENGE_MODES, challengeLength, challengeGameConfig, getScreenForMode, generateShortCode, generateChallengeShareCard, encodeResponse, encodeDailyShare } from '../utils/challengeCode';
import { getCachedChallengeBoards, formatSavedAt } from '../utils/boardCache';
import { upgradedCodeFor } from '../utils/offlineSync';
import { startPassPlay, addPassPlayer, passStandings, passChallenge, PassPlayer } from '../utils/passPlay';
import { DailyLeaderboardEntry, getDailyLeaderboardForDate, addDailyLeaderboardEntry } from '../utils/storage';
import DailyLeaderboard, { formatTime } from '../components/DailyLeaderboard';
import DailyBoard from '../components/DailyBoard';
import NameInputModal from '../components/NameInputModal';
import { useKeyShortcuts } from '../hooks/useKeyShortcuts';
import { getTodayDateString } from '../utils/gameEngine';
import { NATIVE_DRIVER } from '../utils/motion';
import { shareMessage } from '../utils/share';
import * as Clipboard from 'expo-clipboard';
import CountUpText from '../components/CountUpText';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

// ── Extracted helpers for processResults ──

interface PreGameSnapshot {
  preSeen: number;
  wasNewBestStreak: boolean;
}

async function snapshotPreGameState(streak: number): Promise<PreGameSnapshot> {
  const [preStats, preFlagStats] = await Promise.all([getStats(), getFlagStats()]);

  const wasNewBestStreak = streak > preStats.bestStreak;

  // Count now: the flag stats object is shared and gets updated in place on save.
  const preSeen = Object.values(preFlagStats).filter((fs) => fs.right >= UNLOCK_THRESHOLD).length;

  return { preSeen, wasNewBestStreak };
}

async function persistGameData(
  results: import('../types').GameResult[],
  config: import('../types').GameConfig,
  correct: number,
  streak: number,
  isDaily: boolean,
  isChallenge: boolean,
  challenge: ChallengeData | undefined,
  playerName: string | undefined,
  notReachedCount: number,
): Promise<void> {
  // Lifetime stats count only the questions that were answered, so leaving
  // early or running out of lives does not log the rest as wrong.
  await updateStats(correct, results.length, streak, config.mode);
  // Impostor and Neighbours show the flag with its name (Name them all shows no flag), so they don't count
  // toward knowing a flag: per-flag stats only come from naming it.
  if (config.mode !== 'impostor' && config.mode !== 'neighbors' && config.mode !== 'list') {
    await updateFlagResults(results);
  }
  // Every flag shown moves to the back of the rotation, so the next rounds
  // bring the ones not seen for longest (Impostor records its own set).
  if (config.mode !== 'impostor' && config.mode !== 'list') {
    await recordFlagsShown(results.map((r) => r.question.flag.id));
  }

  // Region scores (first, best, latest) come only from Take test (Medium, every
  // flag in the region), seen to the end or until the lives ran out, and out of
  // the whole region
  if (isRegionTest(config) && results.length + notReachedCount >= config.questionCount) {
    await recordRegionScore(config.category as RegionId, correct, config.questionCount);
  }
  if (isDaily) {
    await saveDailyChallenge(results, config.dailyDate);
    // Every Daily played gets the player's own row (Stats shows one per day),
    // under their saved name or "You" until they pick one
    const savedName = await getChallengeName();
    const totalTimeMs = results.reduce((sum, r) => sum + r.timeTaken, 0);
    const dateStr = config.dailyDate ?? getTodayDateString();
    await addDailyLeaderboardEntry(dateStr, {
      name: savedName || t('challenge.you'),
      score: correct,
      totalTimeMs,
      isMe: true,
    });
  }
  if (isChallenge && challenge && playerName) {
    const shortCode = challenge.serverCode ?? generateShortCode(challenge);
    const hostScore = challenge.hostResults.filter((r) => r.correct).length;
    // Out of the whole round, as on the server: questions never reached count as missed
    const roundLength = Math.max(challengeLength(challenge), results.length);
    const myResults = results.map((r) => r.correct);
    await addChallengeToHistory({
      shortCode,
      mode: config.mode,
      date: new Date().toISOString(),
      myName: playerName,
      myScore: correct,
      totalFlags: roundLength,
      opponentName: challenge.hostName,
      opponentScore: hostScore,
      direction: 'received',
      fullCode: encodeChallenge(challenge) || '',
      myResults: [...myResults, ...Array<boolean>(roundLength - myResults.length).fill(false)],
      opponentResults: challenge.hostResults.map((r) => r.correct),
      ...(challenge.serverCode && { server: true }),
    });
  }
}

/** A region test: Take test (Medium, every flag in one region). */
function isRegionTest(config: import('../types').GameConfig): boolean {
  if (!(REGION_IDS as readonly string[]).includes(config.category)) return false;
  return config.mode === 'medium' && config.questionCount === getCategoryCount(config.category as CategoryId);
}

export default function ResultsScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  const { results, config, questionTotal: roundSize, reviewOnly, challenge, playerName, notReached } = route.params;
  // Questions left when the lives ran out: shown after the answers, neither right nor wrong
  // (Flag Impostor sends three real flags per round; one row per round shows the first)
  const unreachedIds = config.mode === 'impostor' ? (notReached ?? []).filter((_, i) => i % 3 === 0) : (notReached ?? []);
  const unreached = unreachedIds.map((id) => getFlagById(id)).filter((f): f is NonNullable<typeof f> => !!f);
  const isChallenge = !!challenge;
  // Pass and play: a friend's turn on this phone. It never counts toward this phone's stats
  const passId = challenge?.passPlay;
  const isPass = !!passId;
  // A challenge link holds at most MAX_CHALLENGE_FLAGS flags
  const canChallenge = CHALLENGE_MODES.includes(config.mode) && results.length <= MAX_CHALLENGE_FLAGS;
  const correct = countCorrect(results);
  const isDaily = config.mode === 'daily';
  // Name them all: the list played leads the card. Pace per answer means little in a
  // list, so it shows the round's time instead (its times add up to the last name found)
  const isList = config.mode === 'list';
  const roundMs = results.reduce((sum, r) => sum + r.timeTaken, 0);
  const listPrompt = useMemo(() => {
    const spec = isList && config.seed !== undefined ? specFromCode(config.seed) : null;
    return spec ? buildList(spec, results.map((r) => r.question.flag.id))?.prompt : undefined;
  }, [isList, config.seed, results]);
  // Score out of the questions the round really had, not the count asked for
  // A Daily is always out of its ten, even when left early or reviewed later
  const questionTotal = config.questionCount === UNLIMITED_QUESTIONS
    ? results.length
    : roundSize ?? (isDaily
      ? Math.max(config.questionCount || DAILY_QUESTION_COUNT, results.length)
      : Math.min(config.questionCount, Math.max(results.length, 1)));
  const accuracy = questionTotal > 0 ? Math.round((correct / questionTotal) * 100) : 0;
  const streak = getStreakFromResults(results);
  const avgTime = results.length > 0
    ? Math.round(results.reduce((sum, r) => sum + r.timeTaken, 0) / results.length / 1000 * 10) / 10
    : 0;
  const isPerfect = accuracy === 100 && results.length > 0;

  const fastestCorrect = results
    .filter((r) => r.correct)
    .reduce<{ time: number } | null>((best, r) => {
      if (!best || r.timeTaken < best.time) return { time: r.timeTaken };
      return best;
    }, null);

  // ── Animation values ──
  // Phase 1: Count-up (0 → accuracy%)
  const countAnim = useRef(new Animated.Value(0)).current;
  // Phase 2: Score line fade
  const scoreFade = useRef(new Animated.Value(0)).current;
  // Phase 4: Timeline dots (staggered springs)
  const dotAnims = useRef(results.map(() => new Animated.Value(0))).current;
  // Phase 5: Stats row
  const statsFade = useRef(new Animated.Value(0)).current;
  // Phase 6: Everything else
  const restFade = useRef(new Animated.Value(0)).current;
  // Perfect celebration + hero glow for great scores
  const heroPop = useRef(new Animated.Value(1)).current;
  // Review items
  const reviewAnims = useRef(results.map(() => new Animated.Value(0))).current;
  // Progress data
  const [isNewBestStreak, setIsNewBestStreak] = useState(false);
  const [newCountriesCount, setNewCountriesCount] = useState(0);

  // Daily leaderboard state
  const [leaderboardEntries, setLeaderboardEntries] = useState<DailyLeaderboardEntry[]>([]);
  const [showDailyNameModal, setShowDailyNameModal] = useState(false);
  const [dailyName, setDailyName] = useState('');

  // Challenge modal state
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  // One server challenge per round, however many times it is sent
  const sendingRef = useRef(false);
  const sentCodeRef = useRef<string | null>(null);
  // The code this round was saved under in history, so sending again replaces it
  const savedCodeRef = useRef<string | null>(null);
  // A server challenge: everyone who played it, once this play is saved
  const serverCode = isChallenge ? challenge?.serverCode : undefined;
  const [challengeBoard, setChallengeBoard] = useState<ChallengePlay[] | null>(null);
  // When the board shown was fetched, while it is a saved copy (offline)
  const [boardSavedAt, setBoardSavedAt] = useState<number | null>(null);
  useEffect(() => {
    if (!serverCode || !challenge || !playerName) return;
    let live = true;
    (async () => {
      const playerId = await getPlayerId();
      if (!reviewOnly) {
        // Questions never reached count as missed, so the play is out of the whole round
        const played = results.map((r) => ({ correct: r.correct, timeMs: r.timeTaken }));
        const missing = Math.max(0, challengeLength(challenge) - played.length);
        const play = { name: playerName, results: [...played, ...Array.from({ length: missing }, () => ({ correct: false, timeMs: 0 }))] };
        try {
          await postChallengePlay(serverCode, playerId, play);
        } catch {
          // Offline or timed out: Stats sends it again, so the sender still sees it
          await addPendingChallengePlay({ code: serverCode, play, queuedAt: Date.now() });
        }
      }
      try {
        const boards = await fetchChallengeBoards([serverCode], playerId);
        if (live) { setChallengeBoard(boards.get(serverCode) ?? []); setBoardSavedAt(null); }
      } catch {
        // Offline: everyone as last fetched
        const cached = await getCachedChallengeBoards([serverCode]);
        if (live && cached) { setChallengeBoard(cached.value.get(serverCode) ?? []); setBoardSavedAt(cached.savedAt); }
      }
    })().catch(() => {});
    return () => { live = false; };
  }, [serverCode]);
  const [challengeName, setChallengeName] = useState('');

  // Load saved challenge name + daily leaderboard
  useEffect(() => {
    getChallengeName().then((saved) => {
      if (saved) {
        setChallengeName(saved);
        setDailyName(saved);
      }
    }).catch(() => {});
    if (isDaily) {
      // The Daily's own day, even when it was finished after midnight
      const dateStr = config.dailyDate ?? getTodayDateString();
      getDailyLeaderboardForDate(dateStr).then(setLeaderboardEntries).catch(() => {});
    }
  }, [isDaily]);

  // This round as a challenge: the same flags (or seed), with these answers to beat
  const buildChallengeData = (name: string): ChallengeData => {
    // Flag Impostor: all three real flags of each round (kept as the options), plus the seed for the fakes
    const flagIds = config.mode === 'impostor'
      ? results.flatMap((r) => r.question.options.map((name) => getFlagByName(name)?.id ?? ''))
      : results.map((r) => r.question.flag.id);
    const hostResults = results.map((r) => ({ correct: r.correct, timeMs: r.timeTaken }));
    // Out of lives: the friend still gets the whole round, and the flags never reached count as missed
    // (Flag Impostor sends three real flags for each round it never reached)
    if (notReached?.length) {
      flagIds.push(...notReached);
      const missed = config.mode === 'impostor' ? Math.floor(notReached.length / 3) : notReached.length;
      hostResults.push(...Array.from({ length: missed }, () => ({ correct: false, timeMs: 0 })));
    }
    return {
      hostName: name,
      mode: config.mode,
      timeLimit: config.timeLimit || 15,
      flagIds,
      hostResults,
      ...(config.difficulty && { difficulty: config.difficulty }),
      ...(config.seed !== undefined && { seed: config.seed }),
      // A Map Quiz is sent as one, so the friend plays the same maps
      ...(config.displayMode === 'map' && { displayMode: 'map' as const }),
    };
  };

  // Sent with no connection: the link holds the whole round, and Results says so
  const [sentOffline, setSentOffline] = useState(false);

  // Pass and play: the next player's name, then the same round on this phone
  const [showPassModal, setShowPassModal] = useState(false);
  const [passName, setPassName] = useState('');
  const [passBoard, setPassBoard] = useState<(PassPlayer & { rank: number; turn: number })[]>([]);
  const passCounted = useRef(false);
  useEffect(() => {
    if (!passId || reviewOnly || !playerName || passCounted.current) return;
    passCounted.current = true;
    addPassPlayer(passId, { name: playerName, correct, timeMs: roundMs });
    setPassBoard(passStandings(passId));
  }, [passId]);
  const openPass = () => {
    hapticTap();
    setPassName('');
    setShowPassModal(true);
  };
  const handlePassSubmit = () => {
    const next = passName.trim();
    if (!next) return;
    Keyboard.dismiss();
    setShowPassModal(false);
    hapticTap();
    // The first pass deals this round; every later one deals the same round again
    let round = isPass && challenge ? challenge : null;
    if (!round) {
      const first = challengeName.trim() || t('passPlay.firstPlayer');
      const data = buildChallengeData(first);
      if (!encodeChallenge(data)) return;
      round = passChallenge(data, startPassPlay({ name: first, correct, timeMs: roundMs }));
    }
    (navigation.replace as (screen: string, params: object) => void)(
      getScreenForMode(round.mode),
      { config: challengeGameConfig(round), challenge: round, playerName: next },
    );
  };

  // Challenge opens the share sheet; Copy link puts the same link on the clipboard
  const doShareChallenge = async (name: string, how: 'share' | 'copy' = 'share') => {
    const challengeData = buildChallengeData(name);
    const hostResults = challengeData.hostResults;
    const code = encodeChallenge(challengeData);
    if (!code) {
      const msg = t('challenge.invalidCode');
      if (Platform.OS === 'web') {
        alert(msg);
      } else {
        Alert.alert(t('challenge.invalidCodeTitle'), msg);
      }
      return;
    }
    if (sendingRef.current) return;
    sendingRef.current = true;
    // Saved on the server the link is six letters and the sender sees everyone
    // who plays; offline it carries the whole round as before
    let serverCode = sentCodeRef.current;
    // Sent offline earlier and saved on the server since (offlineSync): the same code, not a second save
    if (!serverCode && savedCodeRef.current) serverCode = upgradedCodeFor(savedCodeRef.current) ?? null;
    if (!serverCode) {
      try {
        serverCode = await createServerChallenge(await getPlayerId(), code, { name, results: hostResults });
        sentCodeRef.current = serverCode;
      } catch { /* offline: send the long link */ }
    }
    sendingRef.current = false;
    const shortCode = serverCode ?? generateShortCode(challengeData);
    const link = `${APP_URL}/c/${serverCode ?? code}`;
    const message = generateChallengeShareCard(
      hostResults,
      name,
      link,
      config.mode,
    );
    // Save to challenge history: one entry per round, even when a send that
    // went out as a long link (offline) is sent again once the server answers
    const replaces = savedCodeRef.current ?? undefined;
    savedCodeRef.current = shortCode;
    const offlineBefore = replaces && replaces !== shortCode ? replaces : undefined;
    addChallengeToHistory({
      shortCode,
      mode: config.mode,
      date: new Date().toISOString(),
      myName: name,
      myScore: correct,
      totalFlags: hostResults.length,
      opponentName: null,
      opponentScore: null,
      direction: 'sent',
      fullCode: code,
      myResults: hostResults.map((r) => r.correct),
      ...(serverCode && { server: true }),
      // Old /r/ links name the short code it had while it was a long link
      ...(serverCode && offlineBefore && { localCode: offlineBefore }),
    }, replaces).then(async () => {
      // Offline: saved on the server once back online. Online at last: nothing left to save
      if (!serverCode) await addPendingChallengeUpload({ shortCode, code, play: { name, results: hostResults }, queuedAt: Date.now() });
      else if (offlineBefore) await removePendingChallengeUpload(offlineBefore);
    }).catch(() => {});
    setSentOffline(!serverCode);
    if (how === 'copy') {
      try {
        await Clipboard.setStringAsync(link);
        setCopied(true);
      } catch { /* nothing copied, the button stays as it was */ }
      return;
    }
    await shareMessage(message);
  };

  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  // Which button asked for a name first, so the name box goes on to do that
  const pendingHowRef = useRef<'share' | 'copy'>('share');

  const handleChallengeShare = async () => {
    if (challengeName.trim().length === 0) return;
    Keyboard.dismiss();
    setShowChallengeModal(false);
    hapticTap();
    saveChallengeName(challengeName.trim());
    await doShareChallenge(challengeName.trim(), pendingHowRef.current);
  };

  const handleChallengeTap = (how: 'share' | 'copy' = 'share') => {
    hapticTap();
    pendingHowRef.current = how;
    if (challengeName.trim().length > 0) {
      // Name already saved, share directly
      doShareChallenge(challengeName.trim(), how);
    } else {
      // Need name first
      setShowChallengeModal(true);
    }
  };

  const doShareResponse = async () => {
    if (!challenge || !playerName) return;
    const shortCode = generateShortCode(challenge);
    const responseCode = encodeResponse({
      recipientName: playerName,
      shortCode,
      recipientScore: correct,
      totalFlags: results.length,
      resultDetails: results.map((r) => r.correct),
    });
    const link = `${APP_URL}/r/${responseCode}`;
    const message = t('challenge.responseShareCard', {
      name: playerName,
      correct: String(correct),
      total: String(questionTotal),
      opponent: challenge.hostName,
      link,
    });
    await shareMessage(message);
  };

  // Head-to-head comparison data
  const h2h = isChallenge && challenge ? (() => {
    const hostCorrect = challenge.hostResults.filter((r) => r.correct).length;
    const playerCorrect = countCorrect(results);
    const h2hTotal = challengeLength(challenge);
    // Compute raw averages in ms for fair comparison (host times have 100ms granularity from encoding)
    const hostAvgMs = challenge.hostResults.length > 0
      ? challenge.hostResults.reduce((s, r) => s + r.timeMs, 0) / challenge.hostResults.length
      : 0;
    const playerAvgMs = results.length > 0
      ? results.reduce((s, r) => s + r.timeTaken, 0) / results.length
      : 0;
    // Display values rounded to 1 decimal
    const hostAvg = Math.round(hostAvgMs / 100) / 10;
    const playerAvg = Math.round(playerAvgMs / 100) / 10;
    // Name them all compares the whole round's time
    const hostMs = challenge.hostResults.reduce((s, r) => s + r.timeMs, 0);
    const hostTime = isList ? formatTime(hostMs) : t('challenge.shareCardAvg', { time: hostAvg });
    const playerTime = isList ? formatTime(roundMs) : t('challenge.shareCardAvg', { time: playerAvg });
    // Winner: more correct wins. Tie-break: the faster time, but only by a
    // gap the screen shows, so two equal-looking results are never split
    const [playerPace, hostPace] = isList ? [roundMs, hostMs] : [playerAvg, hostAvg];
    let winner: 'host' | 'player' | 'tie' = 'tie';
    if (playerCorrect > hostCorrect) winner = 'player';
    else if (hostCorrect > playerCorrect) winner = 'host';
    else if (playerTime === hostTime) winner = 'tie';
    else if (playerPace < hostPace) winner = 'player';
    else if (hostPace < playerPace) winner = 'host';
    return { hostCorrect, playerCorrect, hostTime, playerTime, h2hTotal, winner };
  })() : null;


  useEffect(() => {
    // ── Data processing ──
    async function processResults() {
      // A friend's pass-and-play turn is theirs: nothing saved to this phone's stats or review
      if (!reviewOnly && !isPass) {
        await saveLatestResultsReview({
          results, config, ...(roundSize !== undefined && { questionTotal: roundSize }),
          ...(challenge && { challenge, ...(playerName && { playerName }) }),
          ...(notReached?.length && { notReached }),
        });
      }
      const { preSeen, wasNewBestStreak } =
        await snapshotPreGameState(streak);

      if (!reviewOnly && !isPass) {
        await persistGameData(
          results, config, correct, streak,
          isDaily, isChallenge, challenge, playerName, notReached?.length ?? 0,
        );
      }

      const postFlagStats = await getFlagStats();

      // ── Update component state ──
      const seen = Object.values(postFlagStats).filter((fs) => fs.right >= UNLOCK_THRESHOLD).length;
      setIsNewBestStreak(wasNewBestStreak && !reviewOnly);
      setNewCountriesCount(reviewOnly ? 0 : seen - preSeen);

      // Refresh leaderboard after persist so user's own entry appears
      if (isDaily && !reviewOnly) {
        const dateStr = config.dailyDate ?? getTodayDateString();
        getDailyLeaderboardForDate(dateStr).then(setLeaderboardEntries).catch(() => {});
      }
    }
    processResults().catch(() => {});

    // ── Animation sequence ──
    // Phase 1: Count-up (0 → accuracy)
    if (prefersReducedMotion()) {
      countAnim.setValue(accuracy);
    } else {
      Animated.timing(countAnim, {
        toValue: accuracy,
        duration: 1200,
        delay: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start();
    }

    // Phase 2: Score text (after count-up)
    const revealDelay = 1500;
    Animated.timing(scoreFade, {
      toValue: 1, duration: 300, delay: revealDelay, useNativeDriver: NATIVE_DRIVER,
    }).start();

    // Phase 3: Timeline dots (staggered)
    const dotsDelay = revealDelay + 200;
    Animated.stagger(
      60,
      dotAnims.map((a) =>
        Animated.spring(a, { toValue: 1, friction: 6, tension: 120, delay: dotsDelay, useNativeDriver: NATIVE_DRIVER }),
      ),
    ).start();

    // Phase 4: Stats
    Animated.timing(statsFade, {
      toValue: 1, duration: 400, delay: dotsDelay + results.length * 60 + 100, useNativeDriver: NATIVE_DRIVER,
    }).start();

    // Phase 5: Rest
    const restDelay = dotsDelay + results.length * 60 + 400;
    Animated.timing(restFade, {
      toValue: 1, duration: 400, delay: restDelay, useNativeDriver: NATIVE_DRIVER,
    }).start();

    // Review items stagger
    Animated.stagger(
      40,
      reviewAnims.map((a) =>
        Animated.timing(a, { toValue: 1, duration: 200, delay: restDelay + 200, useNativeDriver: NATIVE_DRIVER }),
      ),
    ).start();

    // Celebration intensity scaling (no flashing banner)
    if (isPerfect) {
      // Perfect: sound + haptic + score card pop
      setTimeout(() => {
        hapticCorrect();
        playCelebrationSound();
      }, revealDelay);
      if (!prefersReducedMotion()) {
        Animated.sequence([
          Animated.timing(heroPop, { toValue: 1.04, duration: 180, delay: revealDelay, useNativeDriver: NATIVE_DRIVER }),
          Animated.spring(heroPop, { toValue: 1, useNativeDriver: NATIVE_DRIVER, speed: 14, bounciness: 10 }),
        ]).start();
      }
    } else if (accuracy >= 90) {
      // Great score: haptic + small score card pop
      setTimeout(() => {
        hapticCorrect();
      }, revealDelay);
      if (!prefersReducedMotion()) {
        Animated.sequence([
          Animated.timing(heroPop, { toValue: 1.025, duration: 160, delay: revealDelay, useNativeDriver: NATIVE_DRIVER }),
          Animated.spring(heroPop, { toValue: 1, useNativeDriver: NATIVE_DRIVER, speed: 14, bounciness: 8 }),
        ]).start();
      }
    } else if (accuracy >= 80) {
      // Good score: light haptic
      setTimeout(() => hapticTap(), revealDelay);
    }
  }, []);

  const modeLabel = t(modeLabelKey(config.mode));
  const sendsChallenge = canChallenge && !reviewOnly;
  const copyLabel = copied ? t('common.linkCopied') : t('common.copyLink');

  // One Share: where the round can be played by a friend, it sends the
  // challenge link (same flags, scores compared); otherwise just the result.
  const handleShare = async () => {
    if (canChallenge && !reviewOnly) {
      handleChallengeTap();
      return;
    }
    const message = generateShareGrid(results, modeLabel);
    await shareMessage(message);
  };

  const doDailyShare = async (name: string) => {
    const totalTimeMs = results.reduce((sum, r) => sum + r.timeTaken, 0);
    const dateStr = config.dailyDate ?? getTodayDateString();
    const code = encodeDailyShare({ name, date: dateStr, score: correct, totalTimeMs });
    const link = `${APP_URL}/d/${code}`;
    const gridText = generateDailyShareGrid(results);
    const message = `${gridText}\n\n${t('daily.shareInvite', { name })}\n${link}`;

    // Save own entry to leaderboard
    const updated = await addDailyLeaderboardEntry(dateStr, {
      name,
      score: correct,
      totalTimeMs,
      isMe: true,
    });
    setLeaderboardEntries(updated);

    // Persist name before sharing so it's remembered even if share is cancelled
    saveChallengeName(name.trim());
    await shareMessage(message);
  };

  const handleDailyShareTap = () => {
    hapticTap();
    if (dailyName.trim().length > 0) {
      doDailyShare(dailyName.trim());
    } else {
      setShowDailyNameModal(true);
    }
  };

  const handleDailyNameSubmit = async () => {
    if (dailyName.trim().length === 0) return;
    Keyboard.dismiss();
    setShowDailyNameModal(false);
    hapticTap();
    await doDailyShare(dailyName.trim());
  };



  const navigatePlayAgain = useCallback(() => {
    if (isDaily) {
      navigation.popToTop();
      return;
    }
    const map: Partial<Record<GameMode, keyof RootStackParamList>> = {
      flagpuzzle: 'FlagPuzzle', neighbors: 'Neighbors',
      impostor: 'FlagImpostor', capitalconnection: 'CapitalConnection', list: 'ListGame',
    };
    // A new round is new: Name them all deals a new list (the code only names
    // the one just played), Flag Impostor new fakes in new places
    const again = config.mode === 'list' || config.mode === 'impostor' ? { ...config, seed: undefined } : config;
    navigation.replace((map[config.mode] || 'Game') as 'Game', { config: again });
  }, [isDaily, config, navigation]);

  const playAgain = () => {
    navigatePlayAgain();
  };

  // Web: Enter plays again, same as the main button. Not while a dialog is up,
  // and not on a round to send, where it would throw the round away
  const dialogOpen = showChallengeModal || showDailyNameModal;
  useKeyShortcuts((key) => {
    if (key !== 'Enter' || isDaily || isChallenge || config.hostChallenge || dialogOpen) return false;
    playAgain();
    return true;
  });

  // Contextual Play CTA text (not used for daily - daily only has Share)
  // A fresh round with the same settings, so the button says so
  const playCtaText = config.mode === 'easy' && accuracy >= 90
    ? t('results.tryHardMode')
    : t('results.newRound');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ScreenContainer>
        {/* Back from Results goes Home, never into the finished round */}
        <BackBar onPress={() => navigation.navigate('Home', undefined, { pop: true })} />

        {/* Perfect banner removed */}

        {/* ══════════════════════════════════════════════════════════
            HERO: The score reveal. This IS the experience.
            Phase 1: accuracy counts up  0% → 87%
            Phase 2: "8/10 correct" fades in
            Hidden for challenge mode — h2h card is the hero instead.
            ══════════════════════════════════════════════════════════ */}
        {!isChallenge && (
        <Animated.View style={[styles.heroCard, { transform: [{ scale: heroPop }] }]}>
          <Text style={styles.heroEyebrow} accessibilityRole="header">
            {isDaily ? t('results.dailyTitle') : listPrompt ?? modeLabel}
          </Text>

          {/* Count-up number */}
          <CountUpText value={countAnim} style={styles.heroAccuracy} suffix="%" />

          {/* Score line */}
          <Animated.Text style={[styles.heroScoreText, { opacity: scoreFade }]}>
            {correct}/{questionTotal} {t('results.correct').toLowerCase()}
          </Animated.Text>
        </Animated.View>
        )}

        {/* ── HEAD-TO-HEAD (challenge mode) ── */}
        {h2h && challenge && (
          <Animated.View style={[styles.h2hCard, { opacity: scoreFade }]}>
            {/* Result banner: the words say who won; green and red stay for right and wrong */}
            <View style={styles.h2hBanner}>
              <Text style={styles.h2hBannerText}>
                {h2h.winner === 'player' ? t('challenge.youWin')
                  : h2h.winner === 'host' ? t('challenge.theyWin', { name: challenge.hostName })
                  : t('challenge.tie')}
              </Text>
            </View>

            <Text style={styles.h2hTitle}>{t('challenge.headToHead')}</Text>

            <View style={styles.h2hRow}>
              {/* Player side */}
              <View style={styles.h2hPlayer}>
                <Text style={[
                  styles.h2hName,
                  h2h.winner === 'player' && styles.h2hNameWinner,
                ]}>{playerName || t('challenge.you')}</Text>
                <Text style={[styles.h2hScoreBig, h2h.winner === 'player' && styles.h2hScoreWinner]}>{h2h.playerCorrect}</Text>
                <Text style={styles.h2hScoreSub}>/{h2h.h2hTotal}</Text>
                <Text style={styles.h2hTime}>{h2h.playerTime}</Text>
              </View>

              {/* VS circle */}
              <View style={styles.h2hVs}>
                <Text style={styles.h2hVsText}>{t('common.vs')}</Text>
              </View>

              {/* Host side */}
              <View style={styles.h2hPlayer}>
                <Text style={[
                  styles.h2hName,
                  h2h.winner === 'host' && styles.h2hNameWinner,
                ]}>{challenge.hostName}</Text>
                <Text style={[styles.h2hScoreBig, h2h.winner === 'host' && styles.h2hScoreWinner]}>{h2h.hostCorrect}</Text>
                <Text style={styles.h2hScoreSub}>/{h2h.h2hTotal}</Text>
                <Text style={styles.h2hTime}>{h2h.hostTime}</Text>
              </View>
            </View>

            {/* Per-flag comparison dots */}
            <View style={styles.h2hDotsSection}>
              <View style={styles.h2hDotsRow}>
                {results.map((r, i) => {
                  const hostR = challenge.hostResults[i];
                  const playerWon = r.correct && (!hostR || !hostR.correct);
                  const hostWon = (!r.correct) && hostR?.correct;
                  return (
                    <View key={i} style={styles.h2hDotPair}>
                      <View style={[styles.h2hDotSmall,
                        r.correct ? styles.h2hDotCorrect : styles.h2hDotWrong,
                        playerWon && styles.h2hDotWin,
                      ]} />
                      <View style={[styles.h2hDotSmall,
                        hostR?.correct ? styles.h2hDotCorrect : styles.h2hDotWrong,
                        hostWon && styles.h2hDotWin,
                      ]} />
                    </View>
                  );
                })}
              </View>
            </View>
          </Animated.View>
        )}

        {/* ── SEND RESULTS BACK (for received challenges — shown first) ── */}
        {/* ── PASS AND PLAY: everyone on this phone so far, then the next player ── */}
        {isPass && challenge && !reviewOnly && (
          <Animated.View style={{ opacity: scoreFade }}>
            {passBoard.length > 2 && (
              <View style={styles.challengeBoard}>
                <DailyLeaderboard
                  title={t('challenge.everyone')}
                  total={challengeLength(challenge)}
                  entries={passBoard.map((p) => ({ name: p.name, score: p.correct, totalTimeMs: p.timeMs, isMe: p.turn === passBoard.length - 1, rank: p.rank }))}
                />
              </View>
            )}
            <View style={styles.buttonRow}>
              <PressableScale style={[styles.primaryButton, styles.buttonHalf]} onPress={openPass} accessibilityRole="button" accessibilityLabel={t('passPlay.next')}>
                <Text style={styles.primaryButtonText}>{t('passPlay.next')}</Text>
              </PressableScale>
              <PressableScale style={[styles.secondaryButton, styles.buttonHalf]} onPress={() => navigation.navigate('Home', undefined, { pop: true })} accessibilityRole="button" accessibilityLabel={t('passPlay.done')}>
                <Text style={styles.secondaryButtonText}>{t('passPlay.done')}</Text>
              </PressableScale>
            </View>
          </Animated.View>
        )}

        {/* ── SEND RESULTS BACK (for received challenges — shown first) ── */}
        {isChallenge && !isPass && challenge && playerName && !reviewOnly && (
          <Animated.View style={{ opacity: scoreFade }}>
            {serverCode ? (
              // Saved on the server: the sender already sees this play, so show everyone's
              challengeBoard && challengeBoard.length > 1 && (
                <View style={styles.challengeBoard}>
                  <DailyLeaderboard
                    title={t('challenge.everyone')}
                    total={challengeLength(challenge)}
                    entries={challengeBoard.map((p, i, all) => ({ name: p.isMe ? playerName : p.name, score: p.correct, totalTimeMs: p.timeMs, isMe: p.isMe, rank: placesOf(all)[i] }))}
                  />
                  {boardSavedAt !== null && <Text style={styles.note}>{t('common.asOf', { time: formatSavedAt(boardSavedAt) })}</Text>}
                </View>
              )
            ) : (
            <PressableScale
              style={styles.challengeButton}
              onPress={() => { hapticTap(); doShareResponse(); }}
              accessibilityRole="button"
              accessibilityLabel={t('challenge.sendResultsBack')}
            >
              <View style={styles.challengeButtonInner}>
                <UsersIcon size={18} color={colors.text} />
                <View style={styles.challengeButtonContent}>
                  <Text style={styles.challengeButtonTitle}>{t('challenge.sendResultsBack')}</Text>
                  <Text style={styles.challengeButtonDesc}>{t('challenge.sendResultsBackDesc')}</Text>
                </View>
                <ChevronRightIcon size={14} color={colors.textTertiary} />
              </View>
            </PressableScale>
            )}
            {/* Challenge Back as text link underneath */}
            {canChallenge && (
              <PressableScale
                style={[styles.challengeBackLink, { marginTop: -spacing.sm }]}
                onPress={() => { hapticTap(); navigation.replace('GameSetup', { initialMode: config.mode, ...(config.difficulty && { initialDifficulty: config.difficulty }) }); }}
                accessibilityRole="button"
                accessibilityLabel={t('challenge.challengeBack')}
              >
                <Text style={styles.challengeBackLinkText}>{t('challenge.challengeBack')}</Text>
              </PressableScale>
            )}
          </Animated.View>
        )}

        {/* ══════════════════════════════════════════════════════════
            STREAK TIMELINE: Dots appear one-by-one showing the flow
            Hidden for challenges — h2h card has comparison dots already.
            ══════════════════════════════════════════════════════════ */}
        {!isChallenge && <View style={styles.timelineCard}>
          <View style={styles.timelineDots}>
            {results.map((r, i) => (
              <Animated.View
                key={i}
                style={[
                  styles.timelineDot,
                  r.correct ? styles.timelineDotCorrect : styles.timelineDotWrong,
                  {
                    opacity: dotAnims[i],
                    transform: [{
                      scale: dotAnims[i].interpolate({
                        inputRange: [0, 1], outputRange: [0, 1],
                      }),
                    }],
                  },
                ]}
              />
            ))}
          </View>
          {isList && roundMs > 0 && (
            <Animated.View style={[styles.timelineStats, { opacity: statsFade }]}>
              <View style={styles.timelineStat}>
                <Text style={styles.timelineStatValue}>{formatTime(roundMs)}</Text>
                <Text style={styles.timelineStatLabel}>{t('common.time')}</Text>
              </View>
            </Animated.View>
          )}
          {!isList && <Animated.View style={[styles.timelineStats, { opacity: statsFade }]}>
            <View style={styles.timelineStat}>
              <Text style={styles.timelineStatValue}>{streak}</Text>
              <Text style={styles.timelineStatLabel}>{t('results.bestStreak')}</Text>
              {isNewBestStreak && (
                <View style={styles.newBestPill}>
                  <Text style={styles.newBestPillText}>{t('results.newBest')}</Text>
                </View>
              )}
            </View>
            <View style={styles.timelineDivider} />
            <View style={styles.timelineStat}>
              <Text style={styles.timelineStatValue}>{avgTime}<Text style={styles.timelineStatUnit}>{t('common.secondsAbbr')}</Text></Text>
              <Text style={styles.timelineStatLabel}>{t('results.avgTime')}</Text>
            </View>
            {fastestCorrect && (
              <>
                <View style={styles.timelineDivider} />
                <View style={styles.timelineStat}>
                  <Text style={styles.timelineStatValue}>
                    {Math.round(fastestCorrect.time / 100) / 10}<Text style={styles.timelineStatUnit}>{t('common.secondsAbbr')}</Text>
                  </Text>
                  <Text style={styles.timelineStatLabel}>{t('results.fastest')}</Text>
                </View>
              </>
            )}
          </Animated.View>}
        </View>}

        {/* ── INSIGHT CHIPS (hidden for challenges) ── */}
        {!reviewOnly && !isChallenge && (
          <Animated.View style={[styles.insightRow, { opacity: restFade }]}>
            {newCountriesCount > 0 && (
              <View style={styles.insightChip}>
                <GlobeIcon size={13} color={colors.success} />
                <Text style={[styles.insightText, { color: colors.successText }]}>
                  {t('results.newCountries', { count: newCountriesCount })}
                </Text>
              </View>
            )}
          </Animated.View>
        )}

        {/* ── ACTION BUTTONS ── */}
        {/* Daily: just Share. Challenge: Send Results + Challenge Again. Other: Play Again + Share */}
        {isDaily && !isChallenge && (
          <Animated.View style={[styles.buttonRow, { opacity: restFade }]}>
            <PressableScale style={[styles.primaryButton, styles.buttonHalf]} onPress={handleDailyShareTap} accessibilityRole="button" accessibilityLabel={t('common.share')}>
              <Text style={styles.primaryButtonText}>{t('common.share')}</Text>
            </PressableScale>
          </Animated.View>
        )}
        {!isDaily && !isChallenge && (
        <Animated.View style={{ opacity: restFade }}>
          {!config.hostChallenge && (
            // New round leads; the friend buttons sit under it
            <View style={styles.buttonRow}>
              <PressableScale style={[styles.primaryButton, styles.buttonHalf]} onPress={playAgain} accessibilityRole="button" accessibilityLabel={playCtaText}>
                <Text style={styles.primaryButtonText}>{playCtaText}</Text>
              </PressableScale>
              {!sendsChallenge && (
                <PressableScale style={[styles.secondaryButton, styles.buttonHalf]} onPress={handleShare} accessibilityRole="button" accessibilityLabel={t('common.share')}>
                  <Text style={styles.secondaryButtonText}>{t('common.share')}</Text>
                </PressableScale>
              )}
            </View>
          )}
          {sendsChallenge && (
            // Challenge opens the share sheet with the challenge message, Copy link copies the link (as in the live room).
            // Started from Challenge a friend, sending it is the point, so Challenge is the amber one
            <View style={styles.buttonRow}>
              <PressableScale style={[config.hostChallenge ? styles.primaryButton : styles.secondaryButton, styles.buttonHalf]} onPress={() => handleChallengeTap('share')} accessibilityRole="button" accessibilityLabel={t('challenge.dare')}>
                <Text style={config.hostChallenge ? styles.primaryButtonText : styles.secondaryButtonText}>{t('challenge.dare')}</Text>
              </PressableScale>
              <PressableScale style={[styles.secondaryButton, styles.buttonHalf]} onPress={() => handleChallengeTap('copy')} accessibilityRole="button" accessibilityLabel={copyLabel}>
                <Text style={styles.secondaryButtonText}>{copyLabel}</Text>
              </PressableScale>
            </View>
          )}
          {sendsChallenge && sentOffline && <Text style={styles.note}>{t('challenge.sentOffline')}</Text>}
          {sendsChallenge && (
            // Same round, same phone: hand it to the next player
            <View style={styles.buttonRow}>
              <PressableScale style={[styles.secondaryButton, styles.buttonHalf]} onPress={openPass} accessibilityRole="button" accessibilityLabel={t('passPlay.start')}>
                <Text style={styles.secondaryButtonText}>{t('passPlay.start')}</Text>
              </PressableScale>
            </View>
          )}
          {config.hostChallenge && (
            <View style={styles.buttonRow}>
              <PressableScale style={[styles.secondaryButton, styles.buttonHalf]} onPress={playAgain} accessibilityRole="button" accessibilityLabel={t('results.playAgain')}>
                <Text style={styles.secondaryButtonText}>{t('results.playAgain')}</Text>
              </PressableScale>
            </View>
          )}
        </Animated.View>
        )}

        {/* ── TODAY'S BOARD: everyone who posted today's Daily ── */}
        {isDaily && !isChallenge && (
          <Animated.View style={{ opacity: restFade }}>
            <DailyBoard
              day={config.dailyDate ?? getTodayDateString()}
              correct={correct}
              timeMs={results.reduce((sum, r) => sum + r.timeTaken, 0)}
            />
          </Animated.View>
        )}

        {/* ── DAILY LEADERBOARD ── */}
        {isDaily && leaderboardEntries.length > 0 && (
          <Animated.View style={{ opacity: restFade }}>
            <DailyLeaderboard entries={leaderboardEntries} />
          </Animated.View>
        )}

        {/* ── DAILY REMINDER OFFER (once, after a good round) ── */}
        {!reviewOnly && !isChallenge && (
          <Animated.View style={{ opacity: restFade }}>
            <ReminderPrompt eligible={accuracy >= GOOD_ACCURACY_PCT} />
          </Animated.View>
        )}

        {/* ── REVIEW ── */}
        <Animated.View style={{ opacity: restFade }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle} accessibilityRole="header">{t('common.review')}</Text>
            <Text style={styles.sectionMeta}>{correct}/{questionTotal} {t('results.correct').toLowerCase()}</Text>
          </View>
          {isChallenge && challenge && (
            <View style={styles.reviewH2hHeader}>
              <View style={{ flex: 1 }} />
              <Text style={[styles.reviewH2hLabel, { width: 64, textAlign: 'center' }]}>{playerName || t('challenge.you')}</Text>
              <Text style={[styles.reviewH2hLabel, { width: 64, textAlign: 'center' }]}>{challenge.hostName}</Text>
            </View>
          )}
        </Animated.View>
        {results.map((result, index) => {
          const itemTime = Math.round(result.timeTaken / 100) / 10;
          const isFastest = fastestCorrect && result.correct && result.timeTaken === fastestCorrect.time;
          const opponentResult = challenge?.hostResults[index];
          return (
            <Animated.View
              key={index}
              style={[
                styles.reviewItem,
                result.correct ? styles.reviewCorrect : styles.reviewWrong,
                {
                  opacity: reviewAnims[index],
                  transform: [{ translateY: reviewAnims[index].interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }],
                },
              ]}
            >
              {!isChallenge && (
                <Text style={[styles.reviewIndex, result.correct ? styles.reviewIndexCorrect : styles.reviewIndexWrong]}>
                  {index + 1}
                </Text>
              )}
              {/* Flag Impostor: the answer is the fake, not one of the real flags */}
              {result.question.fake ? (
                <View style={styles.reviewFake}>
                  <FakeFlagSvg flag={result.question.fake} width={56} height={37} edgeColor={colors.flagEdge} />
                </View>
              ) : (
                <FlagImageSmall countryCode={result.question.flag.id} />
              )}
              <View style={styles.reviewContent}>
                <Text style={styles.reviewName}>{result.question.fake ? t('impostor.fakeFlag') : flagName(result.question.flag)}</Text>
                {!result.correct && result.userAnswer !== 'SKIPPED' && result.userAnswer !== '' && (() => {
                  const wrongFlag = getFlagByName(result.userAnswer);
                  return (
                    <View style={styles.reviewAnswerRow}>
                      {wrongFlag && (
                        <FlagImage
                          countryCode={wrongFlag.id}
                          fill
                          style={styles.reviewWrongFlag}
                          accessibilityLabel={t('common.flagOf', { country: flagName(wrongFlag) })}
                        />
                      )}
                      <Text style={styles.reviewAnswer}>{t('results.youSaid', { answer: translateName(result.userAnswer) })}</Text>
                    </View>
                  );
                })()}
                {result.userAnswer === 'SKIPPED' && (
                  <Text style={styles.reviewAnswer}>{t('results.skipped')}</Text>
                )}
              </View>
              {isChallenge && opponentResult !== undefined ? (
                <>
                  <View style={styles.reviewH2hIcons}>
                    {result.correct ? <CheckIcon size={16} color={colors.success} /> : <CrossIcon size={16} color={colors.error} />}
                  </View>
                  <View style={styles.reviewH2hIcons}>
                    {opponentResult.correct ? <CheckIcon size={16} color={colors.success} /> : <CrossIcon size={16} color={colors.error} />}
                  </View>
                </>
              ) : (
                <View style={styles.reviewRight}>
                  {(!isList || result.correct) && <Text style={[styles.reviewTime, isFastest && styles.reviewTimeFastest]}>{itemTime}{t('common.secondsAbbr')}</Text>}
                  {result.correct ? <CheckIcon size={18} color={colors.success} /> : <CrossIcon size={18} color={colors.error} />}
                </View>
              )}
            </Animated.View>
          );
        })}

        {/* Ran out of lives: the rest of the round, so you can see what was coming */}
        {unreached.map((flag, i) => (
          <Animated.View key={`unreached-${flag.id}`} style={[styles.reviewItem, { opacity: restFade }]}>
            <Text style={[styles.reviewIndex, styles.reviewIndexUnreached]}>{results.length + i + 1}</Text>
            <FlagImageSmall countryCode={flag.id} />
            <View style={styles.reviewContent}>
              <Text style={styles.reviewName}>{flagName(flag)}</Text>
              <Text style={styles.reviewUnreached}>{t('results.notReached')}</Text>
            </View>
            <View style={styles.reviewRight}>
              <DashIcon size={18} color={colors.textTertiary} />
            </View>
          </Animated.View>
        ))}

        <View style={{ height: spacing.lg }} />
        </ScreenContainer>
      </ScrollView>
      <BottomNav activeTab="Home" onNavigate={onNavigate} />

      {/* ── Challenge name modal (only shown if no saved name) ── */}
      <NameInputModal
        visible={showChallengeModal}
        value={challengeName}
        onChangeText={setChallengeName}
        title={t('challenge.enterName')}
        onSubmit={handleChallengeShare}
        onClose={() => setShowChallengeModal(false)}
      />

      {/* ── Daily share name modal ── */}
      <NameInputModal
        visible={showDailyNameModal}
        value={dailyName}
        onChangeText={setDailyName}
        title={t('daily.enterName')}
        onSubmit={handleDailyNameSubmit}
        onClose={() => setShowDailyNameModal(false)}
      />

      {/* ── Pass and play: who plays next ── */}
      <NameInputModal
        visible={showPassModal}
        value={passName}
        onChangeText={setPassName}
        title={t('passPlay.whoNext')}
        submitLabel={t('common.play')}
        onSubmit={handlePassSubmit}
        onClose={() => setShowPassModal(false)}
      />

    </SafeAreaView>
  );
}

// ─── Styles ────────────────────────────────────────────────────
const createStyles = (colors: ThemeColors) => { const btn = buildButtons(colors); return StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xxl },
  note: { ...typography.caption, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.sm },

  // ── Hero (THE centerpiece)
  // Outlined in amber on the normal card ground, like the family sheet
  heroCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.accentMark,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  heroEyebrow: {
    ...typography.eyebrow,
    color: colors.textTertiary, marginBottom: spacing.sm,
  },
  heroAccuracy: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.hero,
    color: colors.text,
    lineHeight: Math.round(fontSize.hero * 1.2),
    fontVariant: ['tabular-nums'],
  },
  heroScoreText: {
    fontFamily: fontFamily.bodyBold, fontSize: fontSize.body,
    color: colors.textSecondary,
  },

  // ── Timeline
  timelineCard: {
    backgroundColor: colors.surface, borderRadius: borderRadius.lg,
    borderWidth: 1, borderColor: colors.border, padding: spacing.md,
    marginBottom: spacing.sm,
  },
  timelineDots: {
    flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm,
    marginBottom: spacing.md,
  },
  timelineDot: {
    ...statusDotStyles.timeline,
  },
  timelineDotCorrect: { backgroundColor: colors.success },
  timelineDotWrong: { backgroundColor: colors.error },
  timelineStats: { flexDirection: 'row', alignItems: 'flex-start' },
  timelineStat: { flex: 1, alignItems: 'center' },
  timelineDivider: { width: 1, height: 36, backgroundColor: colors.border },
  timelineStatValue: {
    ...typography.statValue, color: colors.ink,
  },
  timelineStatUnit: {
    ...typography.captionBold, color: colors.textTertiary,
  },
  timelineStatLabel: {
    ...typography.eyebrow,
    color: colors.textTertiary, marginTop: spacing.xxs,
  },
  newBestPill: {
    backgroundColor: colors.accentBg, borderRadius: borderRadius.full,
    paddingVertical: spacing.xxs, paddingHorizontal: spacing.sm, marginTop: spacing.xxs,
  },
  newBestPillText: {
    ...typography.eyebrow, color: colors.accent,
  },

  // ── Daily Grid

  // ── Insights
  insightRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.sm },
  insightChip: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border,
    borderRadius: borderRadius.full, paddingVertical: spacing.sm, paddingHorizontal: spacing.sm + spacing.xs,
  },
  insightText: { ...typography.microMedium, color: colors.textSecondary },

  // ── Buttons
  buttonRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  buttonHalf: { flex: 1 },
  secondaryButton: { ...btn.secondary, paddingHorizontal: spacing.md },
  secondaryButtonText: { ...btn.secondaryText, textAlign: 'center' },
  primaryButton: { ...btn.primary, paddingHorizontal: spacing.md },
  primaryButtonText: { ...btn.primaryText, textAlign: 'center' },

  // ── Sections
  sectionHeader: {
    flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between',
    marginTop: spacing.md, marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.eyebrow, color: colors.textTertiary,
  },
  sectionMeta: { ...typography.micro, color: colors.textTertiary },

  // ── Review
  reviewItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface,
    padding: spacing.sm + spacing.xs, paddingHorizontal: spacing.md, marginBottom: spacing.sm,
    borderWidth: 1, borderColor: colors.line, borderRadius: borderRadius.md, gap: spacing.sm + spacing.xs,
  },
  reviewCorrect: {},
  reviewWrong: {},
  reviewIndex: { ...typography.captionStrong, minWidth: 18, textAlign: 'center' },
  reviewIndexCorrect: { color: colors.successText },
  reviewIndexWrong: { color: colors.errorText },
  reviewIndexUnreached: { color: colors.textTertiary },
  reviewUnreached: { ...typography.micro, color: colors.textSecondary, marginTop: spacing.xxs },
  reviewContent: { flex: 1 },
  reviewName: { ...typography.bodyBold, color: colors.text },
  reviewAnswerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  reviewFake: { width: 56, height: 37 },
  reviewWrongFlag: { width: 28, height: 19, borderWidth: 1, borderColor: colors.ruleDark },
  reviewAnswer: { ...typography.micro, color: colors.errorText, marginTop: spacing.xxs, flexShrink: 1 },
  reviewRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  reviewTime: { ...typography.microMedium, color: colors.textTertiary },
  reviewTimeFastest: { color: colors.successText },
  reviewH2hHeader: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm + spacing.xs,
    paddingHorizontal: spacing.md, marginBottom: spacing.xs,
  },
  reviewH2hLabel: {
    ...typography.eyebrow, color: colors.textTertiary,
  },
  reviewH2hIcons: {
    width: 64, alignItems: 'center', justifyContent: 'center',
  },

  // ── Head-to-head
  h2hCard: {
    backgroundColor: colors.surface, borderRadius: borderRadius.lg,
    borderWidth: 1, borderColor: colors.line, padding: spacing.lg,
    marginBottom: spacing.sm, overflow: 'hidden',
  },
  h2hBanner: {
    paddingVertical: spacing.sm,
    marginTop: -spacing.lg,
    marginHorizontal: -spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.surfaceSecondary,
  },
  h2hBannerText: {
    ...typography.label,
    color: colors.text,
  },
  h2hTitle: {
    ...typography.eyebrow,
    color: colors.textTertiary, textAlign: 'center', marginBottom: spacing.md,
  },
  h2hRow: {
    flexDirection: 'row', alignItems: 'center',
  },
  h2hPlayer: { flex: 1, alignItems: 'center' },
  h2hName: {
    ...typography.microMedium,
    color: colors.ink, marginBottom: spacing.xs, letterSpacing: 0,
  },
  h2hNameWinner: { color: colors.successText },
  h2hScoreBig: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.display,
    color: colors.ink,
    lineHeight: Math.round(fontSize.display * 1.2),
  },
  h2hScoreWinner: { color: colors.accentText },
  h2hScoreSub: {
    ...typography.body,
    color: colors.textTertiary,
    marginTop: -spacing.xs,
  },
  h2hTime: {
    ...typography.micro,
    color: colors.textTertiary, marginTop: spacing.xs,
  },
  h2hVs: {
    width: 36, height: 36, borderRadius: borderRadius.full,
    backgroundColor: colors.surfaceSecondary,
    justifyContent: 'center', alignItems: 'center',
  },
  h2hVsText: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.textTertiary,
  },
  h2hDotsSection: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  h2hDotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  h2hDotPair: {
    alignItems: 'center',
    gap: spacing.xxs,
  },
  h2hDotSmall: {
    ...statusDotStyles.compact,
  },
  h2hDotCorrect: {
    backgroundColor: colors.successSoft,
  },
  h2hDotWrong: {
    backgroundColor: colors.errorSoft,
  },
  h2hDotWin: {
    backgroundColor: colors.success,
    ...statusDotStyles.small,
  },

  challengeBoard: {
    marginBottom: spacing.md,
  },
  // ── Challenge button
  challengeButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  challengeButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + spacing.xs,
  },
  challengeButtonContent: {
    flex: 1,
  },
  challengeButtonTitle: {
    ...typography.bodyBold,
    color: colors.text,
    marginBottom: spacing.xxs,
  },
  challengeButtonDesc: {
    ...typography.micro,
    color: colors.textTertiary,
  },
  challengeBackLink: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  challengeBackLinkText: {
    ...typography.microMedium,
    color: colors.goldText,
    textDecorationLine: 'underline',
  },
}); };
