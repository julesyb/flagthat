import { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text } from 'react-native';
import PressableScale from './PressableScale';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeColors, spacing, borderRadius, typography, buildButtons } from '../utils/theme';
import { t } from '../utils/i18n';
import { ConfirmRequest, answerConfirm, getConfirmRequest, subscribeConfirm } from '../utils/confirmDialog';

/**
 * The web confirmation behind confirmAction: a dialog whose buttons carry the
 * labels the caller passed. Mounted once at the app root. Closing it any other
 * way (Esc, tapping outside) answers no.
 */
export default function WebConfirmDialog() {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [request, setRequest] = useState<ConfirmRequest | null>(getConfirmRequest());

  useEffect(() => subscribeConfirm(setRequest), []);

  return (
    <Modal visible={request !== null} transparent animationType="fade" onRequestClose={() => answerConfirm(false)}>
      <Pressable
        style={styles.overlay}
        onPress={() => answerConfirm(false)}
        accessibilityRole="button"
        accessibilityLabel={t('common.closeDialog')}
      >
        <Pressable style={styles.card} onPress={() => {}} accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">{request?.title}</Text>
          <Text style={styles.message}>{request?.message}</Text>
          <PressableScale
            style={styles.cancelBtn}
            onPress={() => answerConfirm(false)}
            accessibilityRole="button"
            accessibilityLabel={request?.cancelLabel}
          >
            <Text style={styles.cancelText}>{request?.cancelLabel}</Text>
          </PressableScale>
          <PressableScale
            style={styles.confirmBtn}
            onPress={() => answerConfirm(true)}
            accessibilityRole="button"
            accessibilityLabel={request?.confirmLabel}
          >
            <Text style={[styles.confirmText, request?.destructive && styles.destructiveText]}>{request?.confirmLabel}</Text>
          </PressableScale>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
    overlay: {
      flex: 1, backgroundColor: colors.overlay,
      justifyContent: 'center', alignItems: 'center', padding: spacing.lg,
    },
    card: {
      backgroundColor: colors.surface, borderRadius: borderRadius.xl,
      borderWidth: 1, borderColor: colors.line,
      padding: spacing.xl, width: '100%', maxWidth: 360,
    },
    title: { ...typography.bodyBold, color: colors.ink, textAlign: 'center', marginBottom: spacing.sm },
    message: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginBottom: spacing.lg },
    // The cancel answer keeps the player in the round, so it is the main button
    cancelBtn: { ...btn.primary, marginBottom: spacing.sm },
    cancelText: { ...btn.primaryText },
    confirmBtn: { ...btn.secondary },
    confirmText: { ...btn.secondaryText },
    destructiveText: { color: colors.errorText },
  });
};
