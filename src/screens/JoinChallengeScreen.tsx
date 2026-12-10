import { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Keyboard, Alert, Platform, Animated } from 'react-native';
import PressableScale from '../components/PressableScale';
import BackBar from '../components/BackBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { spacing, fontFamily, fontSize, buildButtons, borderRadius, statusDotStyles, typography, ThemeColors, APP_URL } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { RootStackParamList } from '../types/navigation';
import { decodeChallenge, challengeTimeLabel, buildChallengeQuestions, getScreenForMode, challengeLength, challengeGameConfig, ChallengeData, ChallengeScreenName, generateShortCode, encodeResponse, serverCodeOf, DecodeResult } from '../utils/challengeCode';
import { getCachedChallengeBoards } from '../utils/boardCache';
import { useOnline } from '../utils/connectivity';
import { fetchServerChallenge, fetchChallengeBoards, ChallengePlay, placesOf } from '../utils/challengeServer';
import DailyLeaderboard from '../components/DailyLeaderboard';
import { hapticTap, hapticWrong, hapticCorrect } from '../utils/feedback';
import { modeLabelKey } from '../utils/gameEngine';
import ScreenContainer from '../components/ScreenContainer';
import BottomNav from '../components/BottomNav';
import { useNavTabs } from '../hooks/useNavTabs';
import { t } from '../utils/i18n';
import { getChallengeName, saveChallengeName, getChallengeHistory, ChallengeHistoryEntry, getPlayerId } from '../utils/storage';
import { LinkIcon, PlayIcon, CheckIcon } from '../components/Icons';
import { NATIVE_DRIVER } from '../utils/motion';
import { shareMessage } from '../utils/share';
import { normalisePin } from '../utils/live';

type Props = NativeStackScreenProps<RootStackParamList, 'JoinChallenge'>;

export default function JoinChallengeScreen({ route, navigation }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const onNavigate = useNavTabs();
  const initialCode = route.params?.code ?? '';
  const [code, setCode] = useState(initialCode);
  const [name, setName] = useState('');
  const [previousAttempt, setPreviousAttempt] = useState<ChallengeHistoryEntry | null>(null);

  // Keep code in sync with route params (handles deep link re-navigation)
  useEffect(() => {
    const newCode = route.params?.code ?? '';
    if (newCode && newCode !== code) {
      setCode(newCode);
    }
  }, [route.params?.code]);

  // Animations
  const cardSlide = useRef(new Animated.Value(0)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const ctaScale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    getChallengeName().then((saved) => {
      if (saved) setName(saved);
    }).catch(() => {});
  }, []);

  // A six-letter code is a challenge saved on the server: fetch its round first
  const serverCode = serverCodeOf(code);
  const [server, setServer] = useState<{ code: string; payload: string | null; offline?: boolean } | null>(null);
  const online = useOnline();
  useEffect(() => {
    if (!serverCode) return;
    // Known to be offline: say so now; the code is looked up once the connection is back
    if (!online) { setServer({ code: serverCode, payload: null, offline: true }); return; }
    let live = true;
    fetchServerChallenge(serverCode)
      .then((payload) => { if (live) setServer({ code: serverCode, payload }); })
      .catch(() => { if (live) setServer({ code: serverCode, payload: null, offline: true }); });
    return () => { live = false; };
  }, [serverCode, online]);
  const serverLoaded = !!serverCode && server?.code === serverCode;

  const decoded: DecodeResult | null = useMemo(() => {
    const trimmed = code.trim();
    if (trimmed.length === 0) return null;
    if (serverCode) {
      if (!serverLoaded || !server?.payload) return null;
      const result = decodeChallenge(server.payload);
      return result.status === 'ok' ? { status: 'ok', data: { ...result.data, serverCode } } : result;
    }
    return decodeChallenge(trimmed);
  }, [code, serverCode, serverLoaded, server]);
  const serverError = serverLoaded && !server?.payload
    ? (server?.offline ? t(online ? 'challenge.offline' : 'challenge.codeOffline') : t('challenge.notFound'))
    : null;

  const preview: ChallengeData | null = decoded?.status === 'ok' ? decoded.data : null;

  const [ownChallenge, setOwnChallenge] = useState(false);

  // Check if user has already played this challenge
  useEffect(() => {
    if (!preview) {
      setPreviousAttempt(null);
      return;
    }
    const shortCode = preview.serverCode ?? generateShortCode(preview);
    getChallengeHistory().then((history) => {
      const existing = history.find(
        (h) => h.shortCode === shortCode && h.direction === 'received',
      );
      setPreviousAttempt(existing ?? null);
      // Your own challenge: you can't play against yourself
      setOwnChallenge(history.some((h) => (h.shortCode === shortCode || h.localCode === shortCode) && h.direction === 'sent'));
    }).catch(() => {});
  }, [preview]);

  // Played already, or your own: everyone who has played it so far
  const [board, setBoard] = useState<ChallengePlay[] | null>(null);
  useEffect(() => {
    const code = preview?.serverCode;
    if (!code || (!previousAttempt && !ownChallenge)) { setBoard(null); return; }
    let live = true;
    getPlayerId()
      .then((id) => fetchChallengeBoards([code], id))
      .then((boards) => { if (live) setBoard(boards.get(code) ?? []); })
      // Offline: the board as last fetched
      .catch(() => getCachedChallengeBoards([code]).then((cached) => { if (live && cached) setBoard(cached.value.get(code) ?? []); }))
      .catch(() => {});
    return () => { live = false; };
  }, [preview, previousAttempt, ownChallenge]);

  const canPlay = decoded?.status === 'ok' && name.trim().length > 0 && !previousAttempt && !ownChallenge;

  // Animate challenge card in when preview becomes available
  useEffect(() => {
    if (preview) {
      hapticCorrect();
      cardSlide.setValue(20);
      cardOpacity.setValue(0);
      ctaScale.setValue(0.95);
      Animated.parallel([
        Animated.spring(cardSlide, { toValue: 0, useNativeDriver: NATIVE_DRIVER, tension: 80, friction: 10 }),
        Animated.timing(cardOpacity, { toValue: 1, duration: 300, useNativeDriver: NATIVE_DRIVER }),
        Animated.sequence([
          Animated.delay(400),
          Animated.spring(ctaScale, { toValue: 1, useNativeDriver: NATIVE_DRIVER, tension: 120, friction: 8 }),
        ]),
      ]).start();
    }
  }, [preview]);

  const showError = (msg: string) => {
    hapticWrong();
    if (Platform.OS === 'web') {
      alert(msg);
    } else {
      Alert.alert(t('challenge.invalidCodeTitle'), msg);
    }
  };

  const handlePlay = () => {
    Keyboard.dismiss();
    hapticTap();

    const result = decoded;
    if (!result) return;
    if (result.status === 'unsupported') {
      showError(t('challenge.unsupportedCode'));
      return;
    }
    if (result.status === 'invalid') {
      showError(t('challenge.invalidCode'));
      return;
    }

    const challenge = result.data;
    // Every flag in the link must be one we have (all three per round for Flag Impostor)
    const questions = buildChallengeQuestions(challenge.flagIds, challenge.mode, challenge.difficulty);
    if (!questions) {
      showError(t('challenge.invalidCode'));
      return;
    }

    saveChallengeName(name.trim());

    // GeoFacts plays its quiz inside its own screen
    if (challenge.mode === 'geofacts') {
      navigation.replace('GeoFacts', { challenge, playerName: name.trim() });
      return;
    }

    const screen: ChallengeScreenName = getScreenForMode(challenge.mode);
    const gameParams = {
      config: challengeGameConfig(challenge),
      challenge,
      playerName: name.trim(),
    };

    (navigation.replace as (screen: string, params: typeof gameParams) => void)(screen, gameParams);
  };

  const handleResendResults = async () => {
    if (!preview || !previousAttempt) return;
    hapticTap();
    const responseCode = encodeResponse({
      recipientName: previousAttempt.myName,
      shortCode: previousAttempt.shortCode,
      recipientScore: previousAttempt.myScore,
      totalFlags: previousAttempt.totalFlags,
      resultDetails: previousAttempt.myResults,
    });
    const link = `${APP_URL}/r/${responseCode}`;
    const message = t('challenge.responseShareCard', {
      name: previousAttempt.myName,
      correct: String(previousAttempt.myScore),
      total: String(previousAttempt.totalFlags),
      link,
    });
    await shareMessage(message);
  };

  // A five-letter PIN joins a live game; anything longer is a challenge code
  const livePin = normalisePin(code);
  const joinLive = () => {
    if (!livePin || !online) return;
    navigation.navigate('Live', { pin: livePin });
  };

  const hostScore = preview
    ? preview.hostResults.filter((r) => r.correct).length
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <ScreenContainer>
          <BackBar />
          {/* ── JOIN: one box takes a live PIN or a challenge code ── */}
          {!preview && (
            <View style={styles.emptyState}>
              <Text style={styles.title}>{t('challenge.joinGame')}</Text>

              <TextInput
                style={styles.codeInput}
                value={code}
                onChangeText={setCode}
                placeholder={t('challenge.pinOrCode')}
                placeholderTextColor={colors.textTertiary}
                autoCapitalize="characters"
                autoCorrect={false}
                returnKeyType="go"
                onSubmitEditing={() => { if (livePin) joinLive(); }}
                multiline={false}
                accessibilityLabel={t('challenge.pinOrCode')}
              />

              {livePin ? (
                <>
                  <PressableScale
                    style={online ? styles.startButton : styles.startButtonOff}
                    onPress={joinLive}
                    disabled={!online}
                    accessibilityRole="button"
                    accessibilityLabel={t('live.join')}
                    accessibilityState={{ disabled: !online }}
                  >
                    <Text style={online ? styles.startButtonText : styles.startButtonTextOff}>{t('live.join')}</Text>
                  </PressableScale>
                  {!online && <Text style={styles.offlineNote}>{t('live.needsConnection')}</Text>}
                </>
              ) : (
                <>
                  {serverError && <Text style={server?.offline && !online ? styles.offlineNote : styles.error}>{serverError}</Text>}
                  {code.trim().length > 0 && decoded?.status === 'invalid' && (
                    <Text style={styles.error}>{t('challenge.invalidCode')}</Text>
                  )}
                  {decoded?.status === 'unsupported' && (
                    <Text style={styles.error}>{t('challenge.unsupportedCode')}</Text>
                  )}
                </>
              )}
            </View>
          )}

          {/* ── CHALLENGE CARD: Code is valid ── */}
          {preview && (
            <Animated.View style={[
              styles.challengeCard,
              { opacity: cardOpacity, transform: [{ translateY: cardSlide }] },
            ]}>
              {/* Eyebrow */}
              <Text style={styles.challengeEyebrow}>{t('challenge.headToHead')}</Text>

              {/* Opponent score hero */}
              <View style={styles.opponentHero}>
                <Text style={styles.opponentName}>{preview.hostName}</Text>
                <Text style={styles.opponentScore}>{hostScore}/{challengeLength(preview)}</Text>
                {/* The time to beat on a tie; none kept on rounds from before times were */}
                {preview.hostResults.some((r) => r.timeMs > 0) && (
                  <Text style={styles.opponentTime}>{challengeTimeLabel(preview.hostResults, preview.mode)}</Text>
                )}
              </View>

              {/* Divider with "vs" */}
              <View style={styles.vsDivider}>
                <View style={styles.vsLine} />
                <Text style={styles.vsText}>{t('common.vs')}</Text>
                <View style={styles.vsLine} />
              </View>

              {/* Challenge details */}
              <View style={styles.detailRow}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{t(modeLabelKey(preview.mode))}</Text>
                  <Text style={styles.detailLabel}>{t('challenge.previewMode')}</Text>
                </View>
                <View style={styles.detailDivider} />
                <View style={styles.detailItem}>
                  <Text style={styles.detailValue}>{challengeLength(preview)}</Text>
                  <Text style={styles.detailLabel}>{t('common.flags')}</Text>
                </View>
                {preview.timeLimit > 0 && preview.mode !== 'list' && (<>
                  <View style={styles.detailDivider} />
                  <View style={styles.detailItem}>
                    <Text style={styles.detailValue}>{preview.timeLimit}{t('common.secondsAbbr')}</Text>
                    <Text style={styles.detailLabel}>{t('common.perFlag')}</Text>
                  </View>
                </>)}
              </View>

              {/* Host result dots */}
              <View style={styles.dotRow}>
                {preview.hostResults.map((r, i) => (
                  <View
                    key={i}
                    style={[styles.dot, r.correct ? styles.dotCorrect : styles.dotWrong]}
                  />
                ))}
              </View>
            </Animated.View>
          )}

          {/* ── ALREADY PLAYED ── */}
          {preview && previousAttempt && (
            <Animated.View style={{ opacity: cardOpacity }}>
              <View style={styles.alreadyPlayedCard}>
                <View style={styles.alreadyPlayedHeader}>
                  <CheckIcon size={18} color={colors.success} />
                  <Text style={styles.alreadyPlayedTitle}>{t('challenge.alreadyPlayed')}</Text>
                </View>
                <Text style={styles.alreadyPlayedScore}>
                  {t('challenge.yourPreviousScore', {
                    correct: previousAttempt.myScore,
                    total: previousAttempt.totalFlags,
                  })}
                </Text>
                {previousAttempt.myResults && (
                  <View style={styles.dotRow}>
                    {previousAttempt.myResults.map((ok, i) => (
                      <View
                        key={i}
                        style={[styles.dot, ok ? styles.dotCorrect : styles.dotWrong]}
                      />
                    ))}
                  </View>
                )}
                {/* A server challenge already has your play; an old link still sends it back */}
                {!preview.serverCode && (
                  <PressableScale
                    style={styles.resendButton}
                    onPress={handleResendResults}
                    accessibilityRole="button"
                    accessibilityLabel={t('challenge.sendResultsBack')}
                  >
                    <LinkIcon size={14} color={colors.gold} />
                    <Text style={styles.resendButtonText}>{t('challenge.sendResultsBack')}</Text>
                  </PressableScale>
                )}
              </View>
            </Animated.View>
          )}

          {/* ── NAME INPUT (only when not already played) ── */}
          {preview && ownChallenge && !(board && board.length > 1) && (
            <Text style={styles.ownChallenge}>{t('challenge.yourOwn')}</Text>
          )}

          {preview && board && board.length > 1 && (
            <DailyLeaderboard
              title={t('challenge.everyone')}
              total={challengeLength(preview)}
              entries={board.map((p, i, all) => ({ name: p.name, score: p.correct, totalTimeMs: p.timeMs, isMe: p.isMe, rank: placesOf(all)[i] }))}
            />
          )}

          {preview && !previousAttempt && !ownChallenge && (
            <Animated.View style={{ opacity: cardOpacity }}>
              <Text style={styles.nameLabel}>{t('challenge.enterName')}</Text>
              <TextInput
                style={styles.nameInput}
                value={name}
                onChangeText={setName}
                placeholder={t('challenge.namePlaceholder')}
                placeholderTextColor={colors.textTertiary}
                autoCapitalize="words"
                autoCorrect={false}
                maxLength={8}
                autoFocus={!!initialCode}
                returnKeyType="done"
                onSubmitEditing={canPlay ? handlePlay : undefined}
                accessibilityLabel={t('challenge.namePlaceholder')}
              />
            </Animated.View>
          )}

          {/* ── PLAY CTA (only when not already played) ── */}
          {preview && !previousAttempt && (
            <Animated.View style={{ opacity: cardOpacity, transform: [{ scale: ctaScale }] }}>
              <PressableScale
                style={[styles.playButton, !canPlay && styles.playButtonDisabled]}
                onPress={handlePlay}
                disabled={!canPlay}
                accessibilityRole="button"
                accessibilityLabel={t('a11y.acceptChallenge', { name: preview.hostName })}
                accessibilityState={{ disabled: !canPlay }}
              >
                <PlayIcon size={16} color={canPlay ? colors.onButton : colors.textSecondary} />
                <Text style={[styles.playButtonText, !canPlay && styles.disabledText]}>{t('challenge.playName', { name: preview.hostName })}</Text>
              </PressableScale>
            </Animated.View>
          )}
        </ScreenContainer>
      </ScrollView>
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
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },

  // ── Empty state
  emptyState: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  title: {
    ...typography.title,
    color: colors.ink,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  codeInput: {
    width: '100%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    textAlign: 'center',
  },
  error: {
    ...typography.micro,
    color: colors.errorText,
    marginTop: spacing.sm,
    textAlign: 'center',
  },

  // ── Challenge card
  challengeCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  challengeEyebrow: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.goldText,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  opponentHero: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  opponentName: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.lg,
    color: colors.ink,
    marginBottom: spacing.xs,
  },
  opponentScore: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.hero,
    color: colors.ink,
    lineHeight: Math.round(fontSize.hero * 1.1),
  },
  opponentTime: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  // ── VS divider
  vsDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  vsLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  vsText: {
    fontFamily: fontFamily.uiLabel,
    fontSize: fontSize.xs,
    letterSpacing: 0,
    color: colors.textTertiary,
    marginHorizontal: spacing.md,
  },

  // ── Challenge details
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  detailValue: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.sm,
    color: colors.ink,
    marginBottom: spacing.xxs,
  },
  detailLabel: {
    ...typography.micro,
    color: colors.textTertiary,
  },
  detailDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.border,
  },

  // ── Dot row (host results preview)
  dotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  dot: {
    ...statusDotStyles.small,
  },
  dotCorrect: {
    backgroundColor: colors.success,
  },
  dotWrong: {
    backgroundColor: colors.error,
  },

  // ── Name input
  nameLabel: {
    ...typography.microMedium,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    letterSpacing: 0,
  },
  nameInput: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.md,
  },

  // ── Already played
  alreadyPlayedCard: {
    backgroundColor: colors.successBg,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  alreadyPlayedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  alreadyPlayedTitle: {
    fontFamily: fontFamily.bodyBold,
    fontSize: fontSize.sm,
    color: colors.successText,
  },
  alreadyPlayedScore: {
    ...typography.body,
    color: colors.ink,
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.gold,
    marginTop: spacing.xs,
  },
  resendButtonText: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: fontSize.sm,
    color: colors.gold,
  },

  // ── Play button
  ownChallenge: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  startButton: {
    ...btn.primary,
    alignSelf: 'stretch',
  },
  startButtonText: {
    ...btn.primaryText,
  },
  startButtonOff: {
    ...btn.disabled,
    alignSelf: 'stretch',
  },
  startButtonTextOff: {
    ...btn.disabledText,
  },
  // Offline is a state, not a mistake: no red
  offlineNote: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  playButton: {
    ...btn.primary,
  },
  playButtonDisabled: {
    ...btn.disabled,
  },
  disabledText: { ...btn.disabledText },
  playButtonText: {
    ...btn.primaryText,
  },
}); };
