import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing, borderRadius, fontFamily, fontSize, typography, buildButtons } from '../utils/theme';
import { t } from '../utils/i18n';
import { hapticCorrect, hapticWrong } from '../utils/feedback';
import { generateQuestions } from '../utils/gameEngine';
import { getAllFlags } from '../data';
import { getFlagAspect } from '../data/flagAssets';
import { flagName } from '../data/countryNames';
import { FlagItem } from '../types';
import FlagImage, { FLAG_MAT } from './FlagImage';
import PressableScale from './PressableScale';
import Wordmark from './Wordmark';
import { CheckIcon, CrossIcon } from './Icons';

// The frame hangs in this box, from a pin above its middle
const BOX_W = 216;
const BOX_H = 148;
const STRING_H = 40;
const PIN_R = 4;
const TILT_DEG = -2.5;
/** How many answers sit under the flag. */
const CHOICES = 3;
/** How long an answer stays up before the next flag. */
const NEXT_FLAG_MS = 1400;

interface Teaser {
  flag: FlagItem;
  options: FlagItem[];
}

/** One flag and a few names to pick from, the right one among them. */
function dealTeaser(not?: string): Teaser | null {
  const byName = new Map(getAllFlags().map((f) => [f.name, f]));
  for (let tries = 0; tries < 5; tries++) {
    const [q] = generateQuestions({ mode: 'medium', category: 'all', questionCount: 1, displayMode: 'flag' });
    if (!q || q.flag.id === not) continue;
    const all = q.options.map((n) => byName.get(n)).filter((f): f is FlagItem => !!f);
    const wrong = all.filter((f) => f.id !== q.flag.id).slice(0, CHOICES - 1);
    // Keep the dealt order, so the answer isn't always in the same place
    const options = all.filter((f) => f.id === q.flag.id || wrong.includes(f));
    if (options.length === CHOICES) return { flag: q.flag, options };
  }
  return null;
}

interface Props {
  days: number;
  onStreakPress: () => void;
  streakHint?: string;
}

/**
 * The top of Home: the wordmark and streak on an amber block, and under them
 * a flag hanging in a frame with a few names to pick from. Answering shows
 * the name, then a new flag. Nothing here counts towards stats.
 */
export default function HomeHero({ days, onStreakPress, streakHint }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [teaser, setTeaser] = useState<Teaser | null>(() => dealTeaser());
  const [picked, setPicked] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const pick = useCallback((id: string) => {
    if (!teaser || picked) return;
    setPicked(id);
    if (id === teaser.flag.id) hapticCorrect(); else hapticWrong();
    timer.current = setTimeout(() => {
      setPicked(null);
      setTeaser(dealTeaser(teaser.flag.id));
    }, NEXT_FLAG_MS);
  }, [teaser, picked]);

  // The mat hugs the flag at its true shape; the strings run to its top corners
  const aspect = teaser ? getFlagAspect(teaser.flag.id) : 3 / 2;
  const flagW = Math.min(BOX_W - 2 * FLAG_MAT, (BOX_H - 2 * FLAG_MAT) * aspect);
  const matW = flagW + 2 * FLAG_MAT;
  const matH = flagW / aspect + 2 * FLAG_MAT;
  const cx = BOX_W / 2;
  const cy = STRING_H + matH / 2;
  const rad = (TILT_DEG * Math.PI) / 180;
  const corner = (dx: number) => ({
    x: cx + dx * Math.cos(rad) + (matH / 2) * Math.sin(rad),
    y: cy + dx * Math.sin(rad) - (matH / 2) * Math.cos(rad),
  });
  const left = corner(-matW / 2);
  const right = corner(matW / 2);

  const right_ = picked !== null && teaser !== null && picked === teaser.flag.id;
  const caption = !teaser || picked === null
    ? t('home.nameThisFlag')
    : right_ ? t('common.correct') : flagName(teaser.flag);

  return (
    <View style={styles.block}>
      <View style={styles.top}>
        <Wordmark size={24} onAccent />
        <PressableScale
          style={styles.streak}
          onPress={onStreakPress}
          accessibilityRole="button"
          accessibilityLabel={t('home.streakA11y', { count: days })}
          accessibilityHint={streakHint}
        >
          <Text style={styles.streakText}>{days} {t('home.dayStreak')}</Text>
        </PressableScale>
      </View>

      {teaser && (
        <>
          <View style={styles.stage}>
            <Svg width={BOX_W} height={STRING_H + BOX_H} style={StyleSheet.absoluteFill}>
              <Line x1={cx} y1={PIN_R + 1} x2={left.x} y2={left.y} stroke={colors.accentInk} strokeWidth={1} />
              <Line x1={cx} y1={PIN_R + 1} x2={right.x} y2={right.y} stroke={colors.accentInk} strokeWidth={1} />
              <Circle cx={cx} cy={PIN_R + 1} r={PIN_R} fill={colors.accentInk} />
            </Svg>
            <View style={[styles.frame, { left: cx - matW / 2, top: STRING_H, width: matW, height: matH }]}>
              <FlagImage countryCode={teaser.flag.id} size="medium" fill framed hideLabel={picked === null} />
            </View>
          </View>

          <Text style={styles.caption} accessibilityLiveRegion="polite">{caption}</Text>

          <View style={styles.options}>
            {teaser.options.map((f) => {
              const isAnswer = picked !== null && f.id === teaser.flag.id;
              const isMiss = picked === f.id && !isAnswer;
              return (
                <PressableScale
                  key={f.id}
                  style={[styles.option, isAnswer && styles.optionOn]}
                  onPress={() => pick(f.id)}
                  disabled={picked !== null}
                  haptic={false}
                  accessibilityRole="button"
                  accessibilityLabel={flagName(f)}
                  accessibilityState={{ selected: picked === f.id, disabled: picked !== null }}
                >
                  {isAnswer && <CheckIcon size={16} color={colors.accentBlock} />}
                  {isMiss && <CrossIcon size={16} color={colors.accentInk} />}
                  <Text style={[styles.optionText, isAnswer && styles.optionOnText]} numberOfLines={1}>{flagName(f)}</Text>
                </PressableScale>
              );
            })}
          </View>
        </>
      )}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    block: {
      marginHorizontal: spacing.md,
      marginTop: spacing.sm,
      padding: spacing.md,
      paddingBottom: spacing.lg,
      gap: spacing.md,
      backgroundColor: colors.accentBlock,
      borderRadius: borderRadius.xl,
    },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    streak: {
      minHeight: 36,
      justifyContent: 'center',
    },
    streakText: {
      ...typography.caption,
      fontFamily: fontFamily.bodyMedium,
      color: colors.accentInk,
      fontVariant: ['tabular-nums'],
    },
    stage: {
      alignSelf: 'center',
      width: BOX_W,
      height: STRING_H + BOX_H,
    },
    frame: {
      position: 'absolute',
      transform: [{ rotate: `${TILT_DEG}deg` }],
    },
    caption: {
      fontFamily: fontFamily.serifItalic,
      fontSize: fontSize.title,
      lineHeight: Math.round(fontSize.title * 1.15),
      color: colors.accentInk,
      textAlign: 'center',
    },
    options: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: spacing.sm,
    },
    option: { ...btn.onAccent, maxWidth: '100%' },
    optionOn: btn.onAccentOn,
    optionText: { ...btn.onAccentText, flexShrink: 1 },
    optionOnText: btn.onAccentOnText,
  });
};
