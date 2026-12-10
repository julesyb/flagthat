import { Alert, Platform } from 'react-native';
import { hasConfirmHost, requestConfirm } from './confirmDialog';

interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  /** Marks the confirm button as destructive (red on iOS). */
  destructive?: boolean;
}

/**
 * Ask a yes/no question the platform's way: the native alert on iOS and
 * Android, a dialog with the caller's own button labels on web (the browser's
 * confirm dialog if that dialog is not mounted). Resolves true on confirm.
 */
export function confirmAction({ title, message, confirmLabel, cancelLabel, destructive }: ConfirmOptions): Promise<boolean> {
  if (Platform.OS === 'web') {
    if (hasConfirmHost()) return requestConfirm({ title, message, confirmLabel, cancelLabel, destructive });
    return Promise.resolve(typeof window !== 'undefined' && window.confirm(`${title}\n\n${message}`));
  }
  return new Promise((resolve) => {
    Alert.alert(
      title,
      message,
      [
        { text: cancelLabel, style: 'cancel', onPress: () => resolve(false) },
        { text: confirmLabel, style: destructive ? 'destructive' : 'default', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) },
    );
  });
}

/** Tell the player something that needs no answer: the native alert, or the browser's on web. */
export function showNotice(title: string, message: string): void {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined') window.alert(`${title}\n\n${message}`);
    return;
  }
  Alert.alert(title, message);
}
