import { useEffect, useState } from 'react';
import { Animated, Text, StyleProp, TextStyle } from 'react-native';

interface Props {
  /** The animated value to follow (rounded to a whole number). */
  value: Animated.Value;
  style?: StyleProp<TextStyle>;
  suffix?: string;
}

/**
 * A number that counts up with an animation. It holds its own state, so each
 * animation frame redraws this one line instead of the whole screen.
 */
export default function CountUpText({ value, style, suffix = '' }: Props) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = value.addListener(({ value: v }) => setShown(Math.round(v)));
    return () => value.removeListener(id);
  }, [value]);
  return <Text style={style}>{shown}{suffix}</Text>;
}
