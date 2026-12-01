import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, fontFamily, fontSize, spacing } from '../utils/theme';
import { CheckIcon, CrossIcon } from './Icons';
import { t } from '../utils/i18n';

interface Props {
  kind: 'correct' | 'wrong';
  /** Pin to the right edge of the parent row (parent needs position: relative). */
  pinned?: boolean;
}

/**
 * The result label on an answer: a check and "Correct", or a cross and
 * "Your pick". Colour is never the only signal, so this goes on every
 * revealed answer in every mode.
 */
export default function AnswerMark({ kind, pinned = true }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const ok = kind === 'correct';
  const color = ok ? colors.successText : colors.errorText;
  return (
    <View style={[styles.row, pinned && styles.pinned]} importantForAccessibility="no-hide-descendants">
      {ok ? <CheckIcon size={13} color={color} /> : <CrossIcon size={13} color={color} />}
      <Text style={[styles.label, { color }]}>{ok ? t('results.correct') : t('game.yourPick')}</Text>
    </View>
  );
}

const createStyles = (_colors: ThemeColors) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    pinned: { position: 'absolute', right: spacing.sm + 4, top: 0, bottom: 0 },
    label: { fontFamily: fontFamily.uiLabel, fontSize: fontSize.xs },
  });
