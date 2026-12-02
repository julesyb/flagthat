import { useMemo, ReactNode } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import { spacing, typography, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { hapticSelect } from '../utils/feedback';

const ICON_SIZE = 18;
const ICON_SIZE_COMPACT = 16;

interface SegBtnProps {
  label: string;
  active: boolean;
  onPress: () => void;
  /**
   * `segment` shares a row equally with its siblings (settings rows, difficulty).
   * `chip` sizes to its label and wraps (filters, categories).
   * `compact` is a small segment inside a `SegTrack` (settings rows).
   */
  variant?: 'segment' | 'chip' | 'compact';
  /** Optional second line, e.g. a count under a category name. */
  sublabel?: string;
  /** Optional mark before the label, e.g. a legend swatch. */
  leading?: ReactNode;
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
  label, active, onPress, variant = 'segment', sublabel, leading, trailing, icon, accessibilityLabel,
}: SegBtnProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const textColor = active ? colors.onAccentSoft : colors.textSecondary;

  return (
    <PressableScale
      style={[styles.base, variant === 'segment' && styles.segment, variant === 'compact' && styles.compact, active && styles.on]}
      hitSlop={variant === 'compact' ? { top: spacing.xs, bottom: spacing.xs } : undefined}
      haptic={false}
      onPress={() => { hapticSelect(); onPress(); }}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? (sublabel ? `${label}, ${sublabel}` : label)}
      accessibilityState={{ selected: active }}
    >
      {leading}
      {icon ? icon(textColor, variant === 'compact' ? ICON_SIZE_COMPACT : ICON_SIZE) : (
        <View style={styles.textGroup}>
          {/* A long label (or a large text size) shrinks a little rather than being cut off */}
          <Text style={[styles.text, variant === 'compact' && styles.textCompact, active && styles.textOn]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{label}</Text>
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
    // Equal-width segments: little side padding, so the label gets the room
    segment: { flex: 1, paddingHorizontal: spacing.xs },
    compact: { ...btn.choiceCompact },
    track: { ...btn.track },
    textCompact: { ...btn.choiceCompactText },
    on: { ...btn.choiceOn },
    textGroup: { alignItems: 'center' },
    text: { ...btn.choiceText },
    textOn: { ...btn.choiceTextOn },
    sub: { ...typography.micro, color: colors.textSecondary },
  });
};

/** The thin track that holds a row of `compact` segments. */
export function SegTrack({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return <View style={styles.track}>{children}</View>;
}
