import { Platform, Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { t } from './i18n';

export type ShareOutcome = 'shared' | 'copied' | 'cancelled';

/**
 * Share a message the best way the device allows: the share sheet on phones,
 * the browser's share where it has one, and otherwise copy it and say so.
 * Desktop browsers mostly have no share, so without the copy the button
 * would do nothing at all.
 */
export async function shareMessage(message: string): Promise<ShareOutcome> {
  if (Platform.OS === 'web') {
    const nav = typeof navigator !== 'undefined'
      ? (navigator as Navigator & { share?: (data: { text: string }) => Promise<void> })
      : undefined;
    if (nav?.share) {
      try { await nav.share({ text: message }); return 'shared'; } catch { return 'cancelled'; }
    }
    try {
      await Clipboard.setStringAsync(message);
      if (typeof window !== 'undefined') window.alert(t('common.linkCopied'));
      return 'copied';
    } catch {
      return 'cancelled';
    }
  }
  try {
    const result = await Share.share({ message });
    return result.action === Share.dismissedAction ? 'cancelled' : 'shared';
  } catch {
    return 'cancelled';
  }
}
