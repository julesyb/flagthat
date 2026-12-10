import { useMemo, useRef, useState } from 'react';
import { Modal, TextInput, Text, StyleSheet, Keyboard, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import PressableScale from './PressableScale';
import { spacing, typography, borderRadius, buildButtons, ThemeColors } from '../utils/theme';
import { useTheme } from '../contexts/ThemeContext';
import { MAX_CHALLENGE_NAME_LENGTH } from '../utils/config';
import { isNameBlocked } from '../utils/nameFilter';
import { t } from '../utils/i18n';

/** If iOS never reports the dialog gone, submit anyway after this long. */
const DISMISS_FALLBACK_MS = 700;

interface Props {
  visible: boolean;
  value: string;
  onChangeText: (text: string) => void;
  title: string;
  onSubmit: () => void;
  onClose: () => void;
  /** The button's word: Share unless the name starts something else (Play) */
  submitLabel?: string;
}

export default function NameInputModal({ visible, value, onChangeText, title, onSubmit, onClose, submitLabel = t('common.share') }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const canSubmit = value.trim().length > 0;
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);
  // A blocked name gets one red line under the box (an alert does nothing on web)
  const [blocked, setBlocked] = useState(false);

  const handleSubmit = () => {
    if (isNameBlocked(value)) {
      setBlocked(true);
      return;
    }
    if (Platform.OS !== 'ios') {
      onSubmit();
      return;
    }
    // iOS won't open the share sheet while this dialog is still closing, so
    // the name would be saved and nothing shared. Close first, then submit.
    if (pending.current) return;
    pending.current = setTimeout(runPending, DISMISS_FALLBACK_MS);
    onClose();
  };

  const runPending = () => {
    if (!pending.current) return;
    clearTimeout(pending.current);
    pending.current = null;
    onSubmit();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} onDismiss={runPending}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <Pressable
          style={styles.overlay}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('common.closeDialog')}
        >
          <Pressable style={styles.card} onPress={() => {}}>
            <Text style={styles.title}>{title}</Text>
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={(text) => { setBlocked(false); onChangeText(text); }}
              placeholder={t('challenge.namePlaceholder')}
              placeholderTextColor={colors.textTertiary}
              autoCapitalize="words"
              autoCorrect={false}
              maxLength={MAX_CHALLENGE_NAME_LENGTH}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={canSubmit ? () => { Keyboard.dismiss(); handleSubmit(); } : undefined}
              accessibilityLabel={title}
            />
            {blocked && (
              <Text style={styles.error} accessibilityRole="alert" accessibilityLiveRegion="polite">
                {t('challenge.nameBlockedTitle')}
              </Text>
            )}
            <PressableScale
              style={[styles.shareBtn, !canSubmit && styles.shareBtnDisabled]}
              onPress={handleSubmit}
              disabled={!canSubmit}
              accessibilityRole="button"
              accessibilityLabel={submitLabel}
              accessibilityState={{ disabled: !canSubmit }}
            >
              <Text style={[styles.shareBtnText, !canSubmit && styles.disabledText]}>{submitLabel}</Text>
            </PressableScale>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const createStyles = (colors: ThemeColors) => {
  const btn = buildButtons(colors);
  return StyleSheet.create({
  flex: { flex: 1 },
  overlay: {
    flex: 1, backgroundColor: colors.overlay,
    justifyContent: 'center', alignItems: 'center', padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface, borderRadius: borderRadius.xl,
    padding: spacing.xl, width: '100%', maxWidth: 360,
  },
  title: {
    ...typography.bodyBold,
    color: colors.ink, textAlign: 'center', marginBottom: spacing.md,
  },
  input: {
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.lineControl,
    borderRadius: borderRadius.md, padding: spacing.md,
    ...typography.body,
    color: colors.text, textAlign: 'center', marginBottom: spacing.md,
  },
  error: {
    ...typography.caption,
    color: colors.errorText, textAlign: 'center', marginTop: -spacing.xs, marginBottom: spacing.md,
  },
  shareBtn: {
    ...btn.primary,
  },
  shareBtnDisabled: { ...btn.disabled },
  disabledText: { ...btn.disabledText },
  shareBtnText: {
    ...btn.primaryText,
  },
}); };
