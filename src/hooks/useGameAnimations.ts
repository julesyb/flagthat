import { useRef, useCallback } from 'react';
import { Animated } from 'react-native';

export function useGameAnimations() {
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const streakScale = useRef(new Animated.Value(1)).current;

  const animateStreak = useCallback(() => {
    streakScale.setValue(1.5);
    Animated.spring(streakScale, {
      toValue: 1,
      friction: 3,
      tension: 150,
      useNativeDriver: true,
    }).start();
  }, [streakScale]);

  const animateTransition = useCallback((onMidpoint?: () => void) => {
    fadeAnim.setValue(1);
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(() => {
      onMidpoint?.();
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }).start();
    });
  }, [fadeAnim]);

  return {
    fadeAnim,
    streakScale,
    animateStreak,
    animateTransition,
  };
}
