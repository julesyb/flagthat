import { useMemo, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, typography, borderRadius, ThemeColors } from '../utils/theme';

interface Props {
  value: string;
  onChange: (text: string) => void;
  /** Red edge when what's typed can't be used; the screen says why under the card. */
  invalid?: boolean;
  /** Word after the box, e.g. "sec". */
  unit?: string;
  /** Most digits that can be typed. */
  maxDigits?: number;
  accessibilityLabel: string;
  accessibilityHint?: string;
}

/** A small box for a typed whole number in a settings row (time per question, questions). */
export default function NumberBox({ value, onChange, invalid = false, unit, maxDigits = 3, accessibilityLabel, accessibilityHint }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.row}>
      <TextInput
        style={[styles.input, focused && styles.inputFocused, invalid && styles.inputBad]}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        value={value}
        onChangeText={(v) => onChange(v.replace(/[^0-9]/g, '').slice(0, maxDigits))}
        keyboardType="number-pad"
        inputMode="numeric"
        maxLength={maxDigits}
        selectTextOnFocus
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
      />
      {unit ? <Text style={styles.unit}>{unit}</Text> : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  input: {
    ...typography.captionBold,
    color: colors.text,
    textAlign: 'center',
    width: 56,
    minHeight: 32,
    paddingVertical: spacing.xxs,
    borderWidth: 1,
    borderColor: colors.lineControl,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    outlineWidth: 0,
    outlineStyle: 'solid', // with no width: no browser focus ring; the border shows focus
  },
  inputFocused: { borderColor: colors.accentMark },
  inputBad: { borderColor: colors.error },
  unit: { ...typography.caption, color: colors.textSecondary },
});
