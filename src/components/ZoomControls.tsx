import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PressableScale from './PressableScale';
import { fontFamily, fontSize, spacing, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { t } from '../utils/i18n';

interface Props {
  canZoomIn: boolean;
  canZoomOut: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
}

/** The + and - buttons in the corner of a map (Map mode and the Atlas). */
export default function ZoomControls({ canZoomIn, canZoomOut, onZoomIn, onZoomOut }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const button = (label: string, a11y: string, enabled: boolean, onPress: () => void) => (
    <PressableScale
      style={[styles.button, !enabled && styles.buttonOff]}
      onPress={onPress}
      disabled={!enabled}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      accessibilityState={{ disabled: !enabled }}
    >
      <Text style={[styles.text, !enabled && styles.textOff]}>{label}</Text>
    </PressableScale>
  );
  return (
    <View style={styles.controls}>
      {button('+', t('a11y.zoomIn'), canZoomIn, onZoomIn)}
      {button('-', t('a11y.zoomOut'), canZoomOut, onZoomOut)}
    </View>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  const box = { width: 40, height: 40, paddingHorizontal: 0, paddingVertical: 0 };
  return StyleSheet.create({
    controls: { position: 'absolute', bottom: spacing.sm, right: spacing.sm, gap: spacing.sm },
    button: { ...btn.secondary, ...box },
    buttonOff: { ...btn.disabled, ...box },
    text: { fontFamily: fontFamily.uiLabel, fontSize: fontSize.lg, color: colors.text, lineHeight: 22 },
    textOff: { color: btn.disabledText.color },
  });
};
