import { useEffect, useRef } from 'react';
import { Animated, Easing, View, StyleSheet } from 'react-native';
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
/** Once settled it drifts up and down a little, slowly. */
const FLOAT_RISE = -spacing.xs;
const FLOAT_MS = 2400;

/**
 * The picked game's picture, big, inside the logo's corner brackets (as the
 * icon is on Home). It drops into place with one small bounce each time a
 * game is picked, then drifts a little; with Reduce Motion it is simply there.
 */
export default function GameHero({ kind }: { kind: GamePictureKind }) {
  const reduceMotion = useReduceMotion();
  const settle = useRef(new Animated.Value(reduceMotion ? 1 : 0)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion) { settle.setValue(1); float.setValue(0); return; }
    settle.setValue(0);
    float.setValue(0);
    const half = (toValue: number) => Animated.timing(float, { toValue, duration: FLOAT_MS, easing: Easing.inOut(Easing.sin), useNativeDriver: NATIVE_DRIVER });
    const drift = Animated.loop(Animated.sequence([half(1), half(0)]));
    const spring = Animated.spring(settle, { toValue: 1, friction: 5, tension: 120, useNativeDriver: NATIVE_DRIVER });
    spring.start(({ finished }) => { if (finished) drift.start(); });
    return () => { spring.stop(); drift.stop(); };
  }, [kind, reduceMotion, settle, float]);

  const scale = settle.interpolate({ inputRange: [0, 1], outputRange: [START_SCALE * PICTURE_SCALE, PICTURE_SCALE] });
  const translateY = float.interpolate({ inputRange: [0, 1], outputRange: [0, FLOAT_RISE] });
  const rotate = settle.interpolate({ inputRange: [0, 1], outputRange: [START_TILT, '0deg'] });

  return (
    <View style={styles.stage} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <CornerFrame style={styles.frame}>
        <Animated.View style={{ transform: [{ translateY }, { scale }, { rotate }] }}>
          <GamePicture kind={kind} playful />
        </Animated.View>
      </CornerFrame>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { alignItems: 'center', paddingVertical: spacing.sm },
  frame: { width: FRAME_WIDTH, height: FRAME_HEIGHT },
});
