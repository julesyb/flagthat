import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import DailyLeaderboard from './DailyLeaderboard';
import { spacing, typography, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticSelect } from '../utils/feedback';
import { getPlayerId, getPendingDailyPost, setPendingDailyPost } from '../utils/storage';
import {
  Board, boardNameLabel, fetchDailyBoard, getBoardName, getPostedDay, makeBoardName, postDailyScore, saveBoardName,
} from '../utils/dailyBoard';
import { getCachedDailyBoard, formatSavedAt } from '../utils/boardCache';
import { isOnline, useOnline } from '../utils/connectivity';
import { onSynced } from '../utils/offlineSync';

interface Props {
  day: string;
  correct: number;
  timeMs: number;
  onPostedName: (day: string, name: string | null) => void;
}

type Phase = 'loading' | 'ready' | 'posting' | 'queued' | 'posted';

/**
 * Today's board on Daily Results. Nothing is sent until the player taps Post;
 * once they have, the board shows straight away on any later look that day.
 * Offline, Post keeps the score and it goes up once back online (offlineSync);
 * the board as last fetched stays up, marked with when that was.
 */
export default function DailyBoard({ day, correct, timeMs, onPostedName }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [phase, setPhase] = useState<Phase>('loading');
  const [name, setName] = useState<string | null>(null);
  const [board, setBoard] = useState<Board | null>(null);
  // When the board shown was fetched, while it is a saved copy
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const online = useOnline();

  // The board: the saved copy first, then a fresh one when the server answers
  const loadBoard = async (isLive: () => boolean) => {
    const cached = await getCachedDailyBoard(day);
    if (cached && isLive()) { setBoard((b) => b ?? cached.value); setSavedAt((s) => s ?? cached.savedAt); }
    try {
      const b = await fetchDailyBoard(day, await getPlayerId());
      if (isLive()) { setBoard(b); setSavedAt(null); setFailed(false); }
    } catch { if (isLive() && !cached) setFailed(true); }
  };

  useEffect(() => {
    let live = true;
    (async () => {
      const [saved, postedDay, queued] = await Promise.all([getBoardName(), getPostedDay(), getPendingDailyPost()]);
      if (!live) return;
      if (postedDay !== day && queued?.day === day) { setName(queued.name); setPhase('queued'); return; }
      setName(saved);
      if (postedDay !== day) { setPhase('ready'); return; }
      setPhase('posted');
      await loadBoard(() => live);
    })();
    return () => { live = false; };
  }, [day]);

  // A score kept offline went up in the background: show the board
  useEffect(() => {
    if (phase !== 'queued') return;
    let live = true;
    const off = onSynced(() => {
      getPostedDay().then((posted) => {
        if (!live || posted !== day) return;
        setPhase('posted');
        loadBoard(() => live);
      }).catch(() => {});
    });
    return () => { live = false; off(); };
  }, [phase, day]);

  // Back online with a saved copy up: fetch a fresh one
  useEffect(() => {
    if (!online || phase !== 'posted' || savedAt === null) return;
    let live = true;
    loadBoard(() => live);
    return () => { live = false; };
  }, [online]);

  const reroll = () => {
    if (!name) return;
    hapticSelect();
    const next = makeBoardName(Math.random, name);
    setName(next);
    saveBoardName(next);
  };

  const post = async () => {
    if (!name || phase === 'posting') return;
    // Offline, or the post didn't get through: keep it, and it goes up once back online
    const keep = async () => {
      await setPendingDailyPost({ day, name, correct, timeMs: Math.max(0, Math.round(timeMs)) });
      setPhase((p) => (p === 'posted' ? p : 'queued'));
    };
    if (!isOnline()) { await keep(); return; }
    setPhase('posting');
    setFailed(false);
    let posted = false;
    try {
      const id = await getPlayerId();
      await postDailyScore(day, id, name, correct, timeMs);
      posted = true;
      setPhase('posted');
      setBoard(await fetchDailyBoard(day, id));
      setSavedAt(null);
    } catch {
      if (posted) setFailed(true);
      else await keep();
    }
  };

  const postedName = phase === 'posted' ? board?.me?.name ?? null : null;
  useEffect(() => {
    onPostedName(day, postedName);
  }, [day, postedName, onPostedName]);

  if (phase === 'loading' || !name) return null;
  const btn = buildButtons(colors);

  if (phase === 'posted') {
    return (
      <View style={styles.wrap}>
        {board?.me ? (
          <Text style={styles.rank} accessibilityRole="header">
            {t('daily.boardRank', { rank: board.me.rank, count: board.players })}
          </Text>
        ) : null}
        {board ? (
          <DailyLeaderboard
            title={t('daily.leaderboard')}
            count={board.players}
            entries={board.rows.map((r) => ({
              rank: r.rank, name: r.name, score: r.correct, totalTimeMs: r.timeMs, isMe: r.isMe,
            }))}
          />
        ) : null}
        {board && savedAt !== null ? <Text style={styles.note}>{t('common.asOf', { time: formatSavedAt(savedAt) })}</Text> : null}
        {failed ? <Text style={online ? styles.error : styles.note}>{t(online ? 'daily.boardFailed' : 'daily.boardOffline')}</Text> : null}
      </View>
    );
  }

  if (phase === 'queued') {
    return (
      <View style={styles.wrap}>
        <Text style={styles.title} accessibilityRole="header">{t('daily.leaderboard')}</Text>
        <Text style={styles.as}>{t('daily.boardQueued', { name: boardNameLabel(name) })}</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.title} accessibilityRole="header">{t('daily.leaderboard')}</Text>
      <View style={styles.nameRow}>
        <Text style={styles.as} numberOfLines={1}>{t('daily.boardAs', { name: boardNameLabel(name) })}</Text>
        <PressableScale
          onPress={reroll}
          hitSlop={12}
          disabled={phase === 'posting'}
          accessibilityRole="button"
          accessibilityLabel={t('daily.boardNewName')}
        >
          <Text style={styles.link}>{t('daily.boardNewName')}</Text>
        </PressableScale>
      </View>
      <PressableScale
        style={phase === 'posting' ? btn.disabled : btn.secondary}
        onPress={post}
        disabled={phase === 'posting'}
        accessibilityRole="button"
        accessibilityLabel={t('daily.boardPost')}
        accessibilityState={{ disabled: phase === 'posting' }}
      >
        <Text style={phase === 'posting' ? btn.disabledText : btn.secondaryText}>{t('daily.boardPost')}</Text>
      </PressableScale>
      {failed ? <Text style={styles.error}>{t('daily.boardFailed')}</Text> : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  wrap: { marginTop: spacing.lg, gap: spacing.sm },
  title: { ...typography.heading, color: colors.text },
  rank: { ...typography.heading, color: colors.text, textAlign: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  as: { ...typography.body, color: colors.textSecondary, flex: 1 },
  link: { ...typography.captionBold, color: colors.text, textDecorationLine: 'underline' },
  error: { ...typography.caption, color: colors.errorText, textAlign: 'center' },
  note: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
});
