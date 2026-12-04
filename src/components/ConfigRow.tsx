import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fontSize, spacing, borderRadius, typography, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';

interface ConfigRowProps {
  label: string;
  children: React.ReactNode;
  showDivider?: boolean;
}

/** One settings row: the label, then its controls on the right (Games Rules). */
export default function ConfigRow({ label, children, showDivider = true }: ConfigRowProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <>
      {showDivider && <View style={styles.divider} />}
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.controls}>{children}</View>
      </View>
    </>
  );
}

/** Card wrapper for groups of ConfigRows. */
export function ConfigCard({ children }: { children: React.ReactNode }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return <View style={styles.card}>{children}</View>;
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: colors.rule,
  },
  // Controls too wide to sit beside the label (four segments in German) drop below it.
  // Every row the same height, with the same room on both sides
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    minHeight: 52,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  label: {
    ...typography.label,
    fontSize: fontSize.sm,
    color: colors.ink,
    minWidth: 48,
    flexShrink: 0,
  },
  controls: {
    flexDirection: 'row',
    flexGrow: 1,
    flexShrink: 0,
    gap: spacing.xs,
    justifyContent: 'flex-end',
  },
});

