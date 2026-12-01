import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing, borderRadius, fontFamily, fontSize } from '../utils/theme';
import { t } from '../utils/i18n';
import PressableScale from './PressableScale';

interface Props {
  days: number;
  onPress?: () => void;
  accessibilityHint?: string;
}

/** Day streak pill: accent dot, streak number, "day streak". */
export default function StreakPill({ days, onPress, accessibilityHint }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const active = days > 0;
  const label = t('home.streakA11y', { count: days });

  const content = (
    <>
      <View style={[styles.dot, !active && styles.dotOff]} />
      <Text style={[styles.num, !active && styles.numOff]}>{days}</Text>
      <Text style={styles.word}>{t('home.dayStreak')}</Text>
    </>
  );

  if (onPress) {
    return (
      <PressableScale
        style={styles.pill}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityHint={accessibilityHint}
      >
        {content}
      </PressableScale>
    );
  }

  return (
    <View style={styles.pill} accessible accessibilityLabel={label}>
      {content}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs + 2,
      minHeight: 36,
      paddingHorizontal: spacing.sm + 4,
      borderRadius: borderRadius.full,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
    dot: {
      width: 7,
      height: 7,
      borderRadius: borderRadius.full,
      backgroundColor: colors.accentMark,
    },
    dotOff: {
      backgroundColor: colors.track,
    },
    num: {
      fontFamily: fontFamily.display,
      fontSize: fontSize.lg,
      lineHeight: 24,
      color: colors.accentText,
      fontVariant: ['tabular-nums'],
    },
    numOff: {
      color: colors.textTertiary,
    },
    word: {
      fontFamily: fontFamily.body,
      fontSize: fontSize.sm,
      color: colors.textSecondary,
    },
  });
