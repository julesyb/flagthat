import { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import CornerFrame from './CornerFrame';
import GamePicture, { GamePictureKind } from './GamePicture';
import { spacing } from '../utils/theme';
import { NATIVE_DRIVER } from '../utils/motion';
import { useReduceMotion } from '../hooks/useReduceMotion';

const FRAME_WIDTH = 264;
const FRAME_HEIGHT = 148;
const PICTURE_SCALE = 1.4;
/** Where the picture starts before it settles: a little small, a little askew. */
const START_SCALE = 0.8;
const START_TILT = '-6deg';

/**
 * The picked game's picture, big, inside the logo's corner brackets (as the
 * icon is on Home). It drops into place with one small bounce each time a
 * game is picked; with Reduce Motion it is simply there.
 */
export default function GameHero({ kind }: { kind: GamePictureKind }) {
  const reduceMotion = useReduceMotion();
  const settle = useRef(new Animated.Value(reduceMotion ? 1 : 0)).current;

  useEffect(() => {
    if (reduceMotion) { settle.setValue(1); return; }
    settle.setValue(0);
    const spring = Animated.spring(settle, { toValue: 1, friction: 5, tension: 120, useNativeDriver: NATIVE_DRIVER });
    spring.start();
    return () => spring.stop();
  }, [kind, reduceMotion, settle]);

  const scale = settle.interpolate({ inputRange: [0, 1], outputRange: [START_SCALE * PICTURE_SCALE, PICTURE_SCALE] });
  const rotate = settle.interpolate({ inputRange: [0, 1], outputRange: [START_TILT, '0deg'] });

  return (
    <View style={styles.stage} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <CornerFrame style={styles.frame}>
        <Animated.View style={{ transform: [{ scale }, { rotate }] }}>
          <GamePicture kind={kind} />
        </Animated.View>
      </CornerFrame>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { alignItems: 'center', paddingVertical: spacing.sm },
  frame: { width: FRAME_WIDTH, height: FRAME_HEIGHT },
});
