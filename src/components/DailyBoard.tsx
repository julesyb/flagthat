import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import DailyLeaderboard from './DailyLeaderboard';
import { spacing, typography, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticSelect } from '../utils/feedback';
import { getPlayerId, getPendingDailyPost, setPendingDailyPost, getSettings, saveSettings } from '../utils/storage';
import {
  Board, boardNameLabel, canStillPost, fetchDailyBoard, getBoardName, getPostedDay, loadDailyBoard, makeBoardName,
  postDailyScore, saveBoardName,
} from '../utils/dailyBoard';
import { getCachedDailyBoard, formatSavedAt } from '../utils/boardCache';
import { getTodayDateString } from '../utils/gameEngine';
import { isOnline, useOnline } from '../utils/connectivity';
import { onSynced } from '../utils/offlineSync';
import { shareMessage } from '../utils/share';
import { trackEvent } from '../utils/analytics';
import { APP_URL } from '../utils/config';

interface Props {
  day: string;
  /** This phone's score for the day, when it played it: what Post my score sends */
  score?: { correct: number; timeMs: number } | null;
  /** The heading over the rows. A screen already titled Leaderboard passes the day instead. */
  listTitle?: string;
  /** Change it to fetch the board again (pull to refresh, coming back to the screen) */
  refreshKey?: number;
  /** A fetch asked for with `refreshKey` has ended, either way */
  onRefreshed?: () => void;
  onPostedName?: (day: string, name: string | null) => void;
  /** Offer Share under the player's rank, once they are on the board */
  share?: boolean;
  /** Post my score as the amber button, where nothing else on the screen is */
  primaryPost?: boolean;
}

/**
 * A day's Daily board. Everyone sees the top ten straight away; looking sends
 * nothing about the phone. Today's score goes up by itself unless the player
 * turned that off in Settings; then (and for yesterday's) it waits for Post.
 * Offline, Post keeps the score and it goes up once back online (offlineSync);
 * the board as last fetched stays up, marked with when that was.
 */
export default function DailyBoard({ day, score, listTitle, refreshKey = 0, onRefreshed, onPostedName, primaryPost, share }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [name, setName] = useState<string | null>(null);
  const [postedDay, setPostedDay] = useState<string | null>(null);
  const [queued, setQueued] = useState(false);
  const [posting, setPosting] = useState(false);
  const [board, setBoard] = useState<Board | null>(null);
  // When the board shown was fetched, while it is a saved copy
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  // Post Daily scores (Settings), once read: null until then
  const [auto, setAuto] = useState<boolean | null>(null);
  // The one-time line saying scores are now posted, shown on the post it describes
  const [told, setTold] = useState(false);
  const autoTried = useRef(false);
  const online = useOnline();
  const live = useRef(true);
  useEffect(() => { live.current = true; return () => { live.current = false; }; }, []);

  // The board: the saved copy first, then a fresh one when the server answers
  const loadBoard = useCallback(async () => {
    const cached = await getCachedDailyBoard(day);
    if (cached && live.current) { setBoard((b) => b ?? cached.value); setSavedAt((s) => s ?? cached.savedAt); }
    try {
      const b = await loadDailyBoard(day, getPlayerId);
      if (live.current) { setBoard(b); setSavedAt(null); setFailed(false); }
    } catch { if (live.current && !cached) setFailed(true); }
  }, [day]);

  useEffect(() => {
    (async () => {
      const [saved, posted, pending, settings] = await Promise.all([getBoardName(), getPostedDay(), getPendingDailyPost(), getSettings()]);
      if (!live.current) return;
      setAuto(settings.postDaily);
      const waiting = posted !== day && pending?.day === day;
      setName(waiting ? pending.name : saved);
      setQueued(waiting);
      setPostedDay(posted);
    })().catch(() => {});
  }, [day]);

  useEffect(() => {
    loadBoard().finally(() => { if (live.current) onRefreshed?.(); });
    // onRefreshed only reports back; a new one must not fetch again
  }, [loadBoard, refreshKey]);

  // A score kept offline went up in the background: show it on the board
  useEffect(() => {
    if (!queued) return;
    return onSynced(() => {
      getPostedDay().then((posted) => {
        if (!live.current || posted !== day) return;
        setPostedDay(posted);
        setQueued(false);
        loadBoard();
      }).catch(() => {});
    });
  }, [queued, day, loadBoard]);

  // Back online with a saved copy (or nothing) up: fetch a fresh one
  useEffect(() => {
    if (online && (savedAt !== null || failed)) loadBoard();
    // Only the connection coming back asks again
  }, [online]);

  const reroll = () => {
    if (!name) return;
    hapticSelect();
    const next = makeBoardName(Math.random, name);
    setName(next);
    saveBoardName(next);
  };

  const post = async () => {
    if (!name || !score || posting) return;
    const timeMs = Math.max(0, Math.round(score.timeMs));
    // Offline, or the post didn't get through: keep it, and it goes up once back online
    const keep = async () => {
      await setPendingDailyPost({ day, name, correct: score.correct, timeMs });
      if (live.current) setQueued(true);
    };
    if (!isOnline()) { await keep(); return; }
    setPosting(true);
    setFailed(false);
    let posted = false;
    try {
      const id = await getPlayerId();
      await postDailyScore(day, id, name, score.correct, timeMs);
      posted = true;
      trackEvent({ name: 'Daily Post' });
      if (live.current) setPostedDay(day);
      const b = await fetchDailyBoard(day, id);
      if (live.current) { setBoard(b); setSavedAt(null); }
    } catch {
      if (!posted) await keep();
      else if (live.current) setFailed(true);
    } finally {
      if (live.current) setPosting(false);
    }
  };

  // On the board already: this phone's row came back, or it posted this day
  const posted = postedDay === day || !!board?.me;
  const canPost = !!score && !posted && !queued && canStillPost(day, getTodayDateString());
  // Today's score goes up by itself; an older day's waits for a tap
  const autoPosts = auto === true && day === getTodayDateString();

  useEffect(() => {
    if (!name || !canPost || !autoPosts || autoTried.current) return;
    autoTried.current = true;
    (async () => {
      await post();
      // Say once that scores are posted now, and where to turn it off
      const settings = await getSettings();
      if (settings.postDailyTold) return;
      await saveSettings({ ...settings, postDailyTold: true });
      if (live.current) setTold(true);
    })().catch(() => {});
    // Once per board: post reads the name and score as they stand
  }, [name, canPost, autoPosts]);

  const postedName = posted ? board?.me?.name ?? null : null;
  useEffect(() => {
    onPostedName?.(day, postedName);
  }, [day, postedName, onPostedName]);

  // The rank as a message, with the way to the board: whoever opens it sees the top ten and can play
  const shareRank = () => {
    if (!board?.me) return;
    shareMessage(t('daily.boardShare', { rank: board.me.rank, count: board.players, link: `${APP_URL}/leaderboard` }));
  };

  if (!name) return null;
  const btn = buildButtons(colors);
  const postStyle = posting ? btn.disabled : primaryPost ? btn.primary : btn.secondary;
  const postText = posting ? btn.disabledText : primaryPost ? btn.primaryText : btn.secondaryText;
  const hasRows = !!board && board.rows.length > 0;

  return (
    <View style={styles.wrap}>
      {board?.me ? (
        <Text style={styles.rank} accessibilityRole="header">
          {t('daily.boardRank', { rank: board.me.rank, count: board.players })}
        </Text>
      ) : null}
      {share && board?.me ? (
        <PressableScale
          style={btn.secondary}
          onPress={shareRank}
          accessibilityRole="button"
          accessibilityLabel={t('common.share')}
        >
          <Text style={btn.secondaryText}>{t('common.share')}</Text>
        </PressableScale>
      ) : null}
      {canPost && auto !== null && !autoPosts ? (
        <View style={styles.post}>
          <View style={styles.nameRow}>
            <Text style={styles.as} numberOfLines={1}>{t('daily.boardAs', { name: boardNameLabel(name) })}</Text>
            <PressableScale
              onPress={reroll}
              hitSlop={12}
              disabled={posting}
              accessibilityRole="button"
              accessibilityLabel={t('daily.boardNewName')}
            >
              <Text style={styles.link}>{t('daily.boardNewName')}</Text>
            </PressableScale>
          </View>
          <PressableScale
            style={postStyle}
            onPress={post}
            disabled={posting}
            accessibilityRole="button"
            accessibilityLabel={t('daily.boardPost')}
            accessibilityState={{ disabled: posting }}
          >
            <Text style={postText}>{t('daily.boardPost')}</Text>
          </PressableScale>
        </View>
      ) : null}
      {told ? <Text style={styles.note}>{t('daily.boardAuto', { name: boardNameLabel(name) })}</Text> : null}
      {queued ? <Text style={styles.as}>{t('daily.boardQueued', { name: boardNameLabel(name) })}</Text> : null}
      {hasRows ? (
        <DailyLeaderboard
          title={listTitle ?? t('daily.leaderboardTitle')}
          count={board.players}
          entries={board.rows.map((r) => ({
            rank: r.rank, name: r.name, score: r.correct, totalTimeMs: r.timeMs, isMe: r.isMe,
          }))}
        />
      ) : (
        <>
          {listTitle === undefined ? <Text style={styles.title} accessibilityRole="header">{t('daily.leaderboardTitle')}</Text> : null}
          {board ? <Text style={styles.note}>{t('daily.boardEmpty')}</Text> : null}
        </>
      )}
      {board && savedAt !== null ? <Text style={styles.note}>{t('common.asOf', { time: formatSavedAt(savedAt) })}</Text> : null}
      {failed ? <Text style={online ? styles.error : styles.note}>{t(online ? 'daily.boardFailed' : 'daily.boardOffline')}</Text> : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  wrap: { marginTop: spacing.lg, gap: spacing.sm },
  title: { ...typography.heading, color: colors.text },
  rank: { ...typography.heading, color: colors.text, textAlign: 'center' },
  post: { gap: spacing.sm },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  as: { ...typography.body, color: colors.textSecondary, flex: 1 },
  link: { ...typography.captionBold, color: colors.text, textDecorationLine: 'underline' },
  error: { ...typography.caption, color: colors.errorText, textAlign: 'center' },
  note: { ...typography.caption, color: colors.textSecondary, textAlign: 'center' },
});
