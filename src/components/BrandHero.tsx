import { View, StyleSheet } from 'react-native';
import BrandMark from './BrandMark';
import CornerFrame from './CornerFrame';
import { spacing } from '../utils/theme';

const MARK = 140;      // the icon
const FRAME = 196;     // the corner brackets around it

/**
 * Home's picture: the app icon, big, inside corner brackets. Its flags catch
 * a little wind each time Home is shown.
 */
export default function BrandHero({ waveKey }: { waveKey: number }) {
  return (
    <View style={styles.stage} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <CornerFrame style={styles.frame}>
        <BrandMark size={MARK} waveKey={waveKey} />
      </CornerFrame>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { alignItems: 'center', paddingVertical: spacing.sm },
  frame: { width: FRAME, height: FRAME },
});
