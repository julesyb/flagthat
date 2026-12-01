import { useMemo, ReactNode } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import { spacing, typography, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { hapticSelect } from '../utils/feedback';

const ICON_SIZE = 18;

interface SegBtnProps {
  label: string;
  active: boolean;
  onPress: () => void;
  /**
   * `segment` shares a row equally with its siblings (settings rows, difficulty).
   * `chip` sizes to its label and wraps (filters, categories).
   */
  variant?: 'segment' | 'chip';
  /** Optional second line, e.g. a count under a category name. */
  sublabel?: string;
  /** Optional trailing glyph, drawn in the label colour. */
  trailing?: (color: string) => ReactNode;
  /**
   * Show an icon instead of the word, where the icon says it on its own
   * (sun/moon, flag/map). The label is still read out by screen readers.
   */
  icon?: (color: string, size: number) => ReactNode;
  accessibilityLabel?: string;
}

/**
 * The one selectable control. Every segment and chip in the app uses it, so
 * selected and unselected look the same everywhere: pale amber with dark ink
 * when on, a plain tappable edge with readable grey text when off.
 */
export default function SegBtn({
  label, active, onPress, variant = 'segment', sublabel, trailing, icon, accessibilityLabel,
}: SegBtnProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const textColor = active ? colors.onAccentSoft : colors.textSecondary;

  return (
    <PressableScale
      style={[styles.base, variant === 'segment' ? styles.segment : styles.chip, active && styles.on]}
      haptic={false}
      onPress={() => { hapticSelect(); onPress(); }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? (sublabel ? `${label}, ${sublabel}` : label)}
      accessibilityState={{ selected: active }}
    >
      {icon ? icon(textColor, ICON_SIZE) : (
        <View style={styles.textGroup}>
          <Text style={[styles.text, active && styles.textOn]} numberOfLines={1}>{label}</Text>
          {sublabel ? <Text style={[styles.sub, active && styles.textOn]} numberOfLines={1}>{sublabel}</Text> : null}
        </View>
      )}
      {trailing ? trailing(textColor) : null}
    </PressableScale>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    base: { ...btn.choice, flexDirection: 'row', gap: spacing.xs },
    segment: { flex: 1 },
    chip: {},
    on: { ...btn.choiceOn },
    textGroup: { alignItems: 'center' },
    text: { ...btn.choiceText },
    textOn: { ...btn.choiceTextOn },
    sub: { ...typography.micro, color: colors.textSecondary },
  });
};
