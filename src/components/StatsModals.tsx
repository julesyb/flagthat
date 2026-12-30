import { playerLabel } from '../utils/playerNames';
import { useMemo } from 'react';
import { View, Text, ScrollView, Modal, StyleSheet, Pressable } from 'react-native';
import PressableScale from './PressableScale';
import { ThemeColors, spacing, borderRadius, typography, buildButtons } from '../utils/theme';
import { APP_URL } from '../utils/config';
import { useTheme } from '../contexts/ThemeContext';
import { t, getLocale } from '../utils/i18n';
import { ChallengeHistoryEntry } from '../utils/storage';
import { ChallengePlay, placesOf } from '../utils/challengeServer';
import { CheckIcon, CrossIcon, TrophyIcon } from './Icons';
import { FlagImageSmall } from './FlagImage';
import { hapticTap } from '../utils/feedback';
import { decodeChallenge, flagsPerQuestion, generateChallengeShareCard } from '../utils/challengeCode';
import { modeLabelKey } from '../utils/gameEngine';
import { getFlagById } from '../data';
import { flagName } from '../data/countryNames';
import { shareMessage } from '../utils/share';
import { capitalAnswer, formatTime } from '../utils/gameHelpers';

/** One player on a challenge's board: from the server, or pieced together from an old link. */
export interface ChallengePlayer {
  name: string;
  correct: number;
  results?: boolean[] | null;
  /** The whole round's time, when the server has it */
  timeMs?: number;
  isMe: boolean;
}


// A challenge history row with everyone who played it, resolved by the
// stats screen before it opens the detail.
export type ChallengeDisplayRow = ChallengeHistoryEntry & {
  displayOpponentName: string | null;
  displayOpponentScore: number | null;
  displayOpponentResults?: boolean[];
  /** Everyone on the server's board, best first (server challenges once fetched). */
  players?: ChallengePlay[];
};

/** Everyone who played, best first: the server's board, or you and whoever sent results back. */
export function challengePlayers(ch: ChallengeDisplayRow): ChallengePlayer[] {
  if (ch.players && ch.players.length > 0) {
    return ch.players.map((p) => ({ name: playerLabel(p.isMe ? ch.myName : p.name, p.isMe), correct: p.correct, results: p.results, timeMs: p.timeMs, isMe: p.isMe }));
  }
  const me: ChallengePlayer = { name: playerLabel(ch.myName, true), correct: ch.myScore, results: ch.myResults, isMe: true };
  const others: ChallengePlayer[] = ch.opponents && ch.opponents.length > 0
    ? ch.opponents.map((o) => ({ name: playerLabel(o.name), correct: o.score, results: o.results, isMe: false }))
    : ch.opponentName !== null && ch.opponentScore !== null
      ? [{ name: playerLabel(ch.opponentName), correct: ch.opponentScore, results: ch.opponentResults, isMe: false }]
      : [];
  return [me, ...others].sort((a, b) => b.correct - a.correct);
}

export function ChallengeDetailModal({
  challenge,
  onClose,
}: {
  challenge: ChallengeDisplayRow | null;
  onClose: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const detail = useMemo(() => {
    if (!challenge) return null;
    const decoded = challenge.fullCode ? decodeChallenge(challenge.fullCode) : null;
    const round = decoded?.status === 'ok' ? decoded.data : null;
    const players = challengePlayers(challenge);
    const me = players.find((p) => p.isMe);
    const others = players.filter((p) => !p.isMe);
    // One flag per question shows the flag and its name; other games number their questions
    const flagIds = round && flagsPerQuestion(round.mode) === 1 && round.mode !== 'geofacts' ? round.flagIds : null;
    const myResults = me?.results ?? challenge.myResults ?? (challenge.direction === 'sent' ? round?.hostResults.map((r) => r.correct) : undefined);
    const rival = others.length === 1 && others[0].results ? others[0] : null;
    return { round, players, places: placesOf(players), others, flagIds, myResults: myResults ?? null, rival };
  }, [challenge]);

  const send = async () => {
    if (!challenge || !detail?.round) return;
    hapticTap();
    const link = `${APP_URL}/c/${challenge.server ? challenge.shortCode : challenge.fullCode}`;
    await shareMessage(generateChallengeShareCard(detail.round.hostResults, detail.round.hostName, link, detail.round.mode));
  };

  return (
    <Modal
      visible={challenge !== null}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose} accessibilityRole="button" accessibilityLabel={t('common.closeDialog')}>
        <View style={[styles.modalCard, { maxHeight: '80%' }]} onStartShouldSetResponder={() => true} accessibilityViewIsModal>
          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          {challenge && detail && (() => {
            const ch = challenge;
            const dateStr = new Date(ch.date).toLocaleDateString(getLocale(), { month: 'short', day: 'numeric', year: 'numeric' });
            return (
              <>
                <Text style={styles.modalTitle} accessibilityRole="header">{t(modeLabelKey(ch.mode))}</Text>
                <Text style={styles.modalSubtitle}>{dateStr}</Text>

                {detail.others.length === 0 ? (
                  // Nobody else yet: your score once, and what it's waiting for
                  <View style={styles.solo}>
                    <Text style={styles.soloScore}>{ch.myScore}/{ch.totalFlags}</Text>
                    <Text style={styles.soloNote}>{t('challenge.waitingFriend')}</Text>
                  </View>
                ) : (
                  <View style={styles.board} accessibilityRole="list">
                    {detail.players.map((p, i) => (
                      <View key={`${p.name}-${i}`} style={[styles.boardRow, i > 0 && styles.rowLine, p.isMe && styles.boardRowMe]}>
                        <View style={styles.boardRank}>
                          {detail.places[i] === 1 ? <TrophyIcon size={14} color={colors.goldText} /> : <Text style={styles.boardRankText}>{detail.places[i]}</Text>}
                        </View>
                        <Text style={[styles.boardName, p.isMe && styles.boardNameMe]} numberOfLines={1}>{p.name}</Text>
                        {/* The round's time settles a tie, so it sits beside the score */}
                        {p.timeMs !== undefined && p.timeMs > 0 && <Text style={styles.boardTime}>{formatTime(p.timeMs)}</Text>}
                        <Text style={styles.boardScore}>{p.correct}/{ch.totalFlags}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {/* Each question, with your mark (and your friend's when there is one) */}
                {detail.myResults && (
                  <View style={styles.questions}>
                    <View style={styles.qHeader}>
                      <Text style={[styles.qHeaderText, styles.qGrow]} />
                      <Text style={[styles.qHeaderText, styles.qMarkCol]} numberOfLines={1}>{t('challenge.you')}</Text>
                      {detail.rival && <Text style={[styles.qHeaderText, styles.qMarkCol]} numberOfLines={1}>{detail.rival.name}</Text>}
                    </View>
                    {Array.from({ length: ch.totalFlags }).map((_, qi) => {
                      const id = detail.flagIds?.[qi];
                      const flag = id ? getFlagById(id) : undefined;
                      const mark = (ok: boolean | undefined) => ok === undefined ? null
                        : ok ? <CheckIcon size={14} color={colors.success} /> : <CrossIcon size={14} color={colors.error} />;
                      return (
                        <View key={qi} style={[styles.qRow, qi > 0 && styles.rowLine]}>
                          <View style={[styles.qGrow, styles.qWhat]}>
                            {flag && id ? (
                              <>
                                <FlagImageSmall countryCode={id} />
                                <Text style={styles.qName} numberOfLines={2}>{detail.round?.mode === 'capitalconnection' ? capitalAnswer(flag) : flagName(flag)}</Text>
                              </>
                            ) : (
                              <Text style={styles.qName}>{t('challenge.questionN', { n: qi + 1 })}</Text>
                            )}
                          </View>
                          <View style={styles.qMarkCol}>{mark(detail.myResults?.[qi])}</View>
                          {detail.rival && <View style={styles.qMarkCol}>{mark(detail.rival.results?.[qi])}</View>}
                        </View>
                      );
                    })}
                  </View>
                )}

                {detail.round && (
                  <PressableScale
                    style={styles.sendBtn}
                    accessibilityRole="button"
                    accessibilityLabel={t('challenge.send')}
                    onPress={send}
                  >
                    <Text style={styles.sendText}>{t('challenge.send')}</Text>
                  </PressableScale>
                )}
              </>
            );
          })()}
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: colors.overlay,
      justifyContent: 'center',
      alignItems: 'center',
      padding: spacing.lg,
    },
    modalCard: {
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      borderColor: colors.line,
      padding: spacing.lg,
      width: '100%',
      maxWidth: 360,
    },
    modalTitle: { ...typography.heading, color: colors.text, textAlign: 'center' },
    modalSubtitle: { ...typography.caption, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xxs, marginBottom: spacing.md },
    solo: { alignItems: 'center', gap: spacing.xs, marginBottom: spacing.md },
    soloScore: { ...typography.title, color: colors.text },
    soloNote: { ...typography.caption, color: colors.textSecondary },
    board: {
      borderWidth: 1,
      borderColor: colors.line,
      borderRadius: borderRadius.md,
      overflow: 'hidden',
      marginBottom: spacing.md,
    },
    boardRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm, paddingHorizontal: spacing.md },
    boardRowMe: { backgroundColor: colors.accentSoft },
    rowLine: { borderTopWidth: 1, borderTopColor: colors.line },
    boardRank: { width: spacing.lg, alignItems: 'center' },
    boardRankText: { ...typography.captionBold, color: colors.textSecondary },
    boardName: { ...typography.body, color: colors.text, flex: 1 },
    boardNameMe: { ...typography.bodyBold, color: colors.onAccentSoft },
    boardScore: { ...typography.bodyBold, color: colors.text },
    boardTime: { ...typography.caption, color: colors.textSecondary, fontVariant: ['tabular-nums'] },
    questions: { marginBottom: spacing.md },
    qHeader: { flexDirection: 'row', alignItems: 'center', paddingBottom: spacing.xs },
    qHeaderText: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
    qGrow: { flex: 1 },
    qMarkCol: { width: spacing.xxl + spacing.md, alignItems: 'center' },
    qRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm },
    qWhat: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    qName: { ...typography.body, color: colors.text, flexShrink: 1 },
    sendBtn: { ...btn.primary },
    sendText: { ...btn.primaryText },
  });
};
