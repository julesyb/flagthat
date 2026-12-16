import { Image, Linking, StyleSheet, View } from 'react-native';
import PressableScale from './PressableScale';
import { spacing } from '../utils/theme';
import { APP_STORE_URL } from '../utils/config';
import { t } from '../utils/i18n';
import { trackEvent } from '../utils/analytics';

/** Apple's artwork is 135 by 40 and must keep that shape; 44 high makes a full-size touch target. */
const BADGE_HEIGHT = 44;
const BADGE_WIDTH = (BADGE_HEIGHT * 135) / 40;

/** Android has no App Store, so the badge would lead nowhere there. */
const isAndroid = typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);

/**
 * "Download on the App Store" on the website. The badge is Apple's own
 * artwork (public/app-store-badge.svg), drawn unchanged as Apple asks.
 */
export default function AppStoreBadge() {
  if (isAndroid) return null;
  return (
    <View style={styles.wrap}>
      <PressableScale
        onPress={() => { trackEvent({ name: 'App Store Click' }); Linking.openURL(APP_STORE_URL).catch(() => {}); }}
        accessibilityRole="link"
        accessibilityLabel={t('home.appStore')}
      >
        <Image source={{ uri: '/app-store-badge.svg' }} style={styles.badge} resizeMode="contain" />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginTop: spacing.lg },
  badge: { width: BADGE_WIDTH, height: BADGE_HEIGHT },
});
