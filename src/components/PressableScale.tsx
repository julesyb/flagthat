import React, { useRef, useCallback } from 'react';
import { Animated, Pressable, PressableProps, StyleProp, ViewStyle, GestureResponderEvent } from 'react-native';
import { hapticTap } from '../utils/feedback';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { NATIVE_DRIVER } from '../utils/motion';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  /** How far to shrink while pressed. 0.97 for buttons and rows, 0.94 for small chips. */
  scaleTo?: number;
  /** Fire a light haptic on press. On by default. */
  haptic?: boolean;
  children?: React.ReactNode;
}

/**
 * The one pressable used across the app: springs down on touch (native
 * driver, so it stays smooth while JS is busy), springs back on release,
 * and taps the haptic engine. Respects Reduce Motion.
 */
export default function PressableScale({
  style,
  scaleTo = 0.97,
  haptic = true,
  onPressIn,
  onPressOut,
  onPress,
  disabled,
  children,
  ...rest
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const reduceMotion = useReduceMotion();

  const to = useCallback((v: number) => {
    Animated.spring(scale, {
      toValue: v,
      useNativeDriver: NATIVE_DRIVER,
      speed: 40,
      bounciness: v === 1 ? 6 : 0,
    }).start();
  }, [scale]);

  const handleIn = useCallback((e: GestureResponderEvent) => {
    if (!reduceMotion) to(scaleTo);
    onPressIn?.(e);
  }, [reduceMotion, to, scaleTo, onPressIn]);

  const handleOut = useCallback((e: GestureResponderEvent) => {
    if (!reduceMotion) to(1);
    onPressOut?.(e);
  }, [reduceMotion, to, onPressOut]);

  const handlePress = useCallback((e: GestureResponderEvent) => {
    if (haptic) hapticTap();
    onPress?.(e);
  }, [haptic, onPress]);

  return (
    <AnimatedPressable
      {...rest}
      disabled={disabled}
      onPressIn={handleIn}
      onPressOut={handleOut}
      onPress={handlePress}
      style={[style, { transform: [{ scale }] }, disabled ? { opacity: 0.5 } : null]}
    >
      {children}
    </AnimatedPressable>
  );
}
