import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import DailyLeaderboard from './DailyLeaderboard';
import { spacing, typography, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';
import { hapticSelect } from '../utils/feedback';
import { getPlayerId } from '../utils/storage';
import {
  Board, boardNameLabel, fetchDailyBoard, getBoardName, getPostedDay, makeBoardName, postDailyScore, saveBoardName,
} from '../utils/dailyBoard';

interface Props {
  day: string;
  correct: number;
  timeMs: number;
}

type Phase = 'loading' | 'ready' | 'posting' | 'posted';

/**
 * Today's board on Daily Results. Nothing is sent until the player taps Post;
 * once they have, the board shows straight away on any later look that day.
 */
export default function DailyBoard({ day, correct, timeMs }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [phase, setPhase] = useState<Phase>('loading');
  const [name, setName] = useState<string | null>(null);
  const [board, setBoard] = useState<Board | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      const [saved, postedDay] = await Promise.all([getBoardName(), getPostedDay()]);
      if (!live) return;
      setName(saved);
      if (postedDay !== day) { setPhase('ready'); return; }
      setPhase('posted');
      try {
        const b = await fetchDailyBoard(day, await getPlayerId());
        if (live) setBoard(b);
      } catch { if (live) setFailed(true); }
    })();
    return () => { live = false; };
  }, [day]);

  const reroll = () => {
    if (!name) return;
    hapticSelect();
    const next = makeBoardName(Math.random, name);
    setName(next);
    saveBoardName(next);
  };

  const post = async () => {
    if (!name || phase === 'posting') return;
    setPhase('posting');
    setFailed(false);
    try {
      const id = await getPlayerId();
      await postDailyScore(day, id, name, correct, timeMs);
      setPhase('posted');
      setBoard(await fetchDailyBoard(day, id));
    } catch {
      setFailed(true);
      setPhase((p) => (p === 'posted' ? p : 'ready'));
    }
  };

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
            title={t('daily.boardTitle')}
            count={board.players}
            entries={board.rows.map((r) => ({
              rank: r.rank, name: boardNameLabel(r.name), score: r.correct, totalTimeMs: r.timeMs, isMe: r.isMe,
            }))}
          />
        ) : null}
        {failed ? <Text style={styles.error}>{t('daily.boardFailed')}</Text> : null}
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.title} accessibilityRole="header">{t('daily.boardTitle')}</Text>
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
});
