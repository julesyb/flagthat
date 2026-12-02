import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import { useTheme } from '../contexts/ThemeContext';
import { spacing, buildButtons, ThemeColors } from '../utils/theme';
import { t } from '../utils/i18n';

/** Most suggestions shown at once: a short row that fits above the keyboard. */
const MAX_SHOWN = 3;

interface Props {
  items: { key: string; label: string }[];
  onPick: (key: string) => void;
}

/**
 * Country suggestions for a typed answer, as a row of chips that sits ABOVE
 * the answer box. Below it, the phone keyboard covered them.
 */
export default function AnswerSuggestions({ items, onPick }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  if (items.length === 0) return null;
  return (
    <View style={styles.row}>
      {items.slice(0, MAX_SHOWN).map((it) => (
        <PressableScale
          key={it.key}
          haptic={false}
          style={styles.chip}
          onPress={() => onPick(it.key)}
          accessibilityRole="button"
          accessibilityLabel={it.label}
          accessibilityHint={t('a11y.selectAnswer')}
        >
          <Text style={styles.text} numberOfLines={1}>{it.label}</Text>
        </PressableScale>
      ))}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, justifyContent: 'center' },
    chip: { ...btn.choice, maxWidth: '100%' },
    text: { ...btn.choiceText },
  });
};
