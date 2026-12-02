import { useMemo, ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import IconTile from './IconTile';
import { ChevronRightIcon, CheckIcon } from './Icons';
import { spacing, borderRadius, typography, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';

export interface ModeItem {
  key: string;
  title: string;
  tag: string;
  icon: (color: string, size: number) => ReactNode;
  onPress: () => void;
  titleColor?: string;
  disabled?: boolean;
  done?: boolean;
  a11yLabel: string;
  a11yHint?: string;
}

/**
 * One tappable row: icon tile, title, a short line under it, chevron (or a
 * neutral tick when done). Used for Daily, Challenge and the study rows.
 */
export default function ModeRow({ m }: { m: ModeItem }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <PressableScale
      style={styles.card}
      disabled={m.disabled}
      onPress={m.onPress}
      accessibilityRole="button"
      accessibilityLabel={m.a11yLabel}
      accessibilityHint={m.a11yHint}
      accessibilityState={{ disabled: !!m.disabled }}
    >
      <IconTile muted={m.done}>{m.icon}</IconTile>
      <View style={styles.textWrap}>
        <Text style={[styles.title, m.titleColor ? { color: m.titleColor } : null]} numberOfLines={1}>
          {m.title}
        </Text>
        <Text style={styles.tag} numberOfLines={1}>{m.tag}</Text>
      </View>
      {/* Done is not right or wrong, so the tick stays neutral */}
      {m.done
        ? <CheckIcon size={16} color={colors.textSecondary} />
        : <ChevronRightIcon size={16} color={colors.textTertiary} />}
    </PressableScale>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    ...typography.bodyBold,
    color: colors.text,
  },
  tag: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
});
