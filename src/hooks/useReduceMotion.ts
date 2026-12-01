import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

let current = false;
AccessibilityInfo?.isReduceMotionEnabled?.()
  .then((v) => { current = v; })
  .catch(() => {});

/** True when the player has asked the system to reduce motion. */
export function useReduceMotion(): boolean {
  const [reduce, setReduce] = useState(current);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo?.isReduceMotionEnabled?.()
      .then((v) => { current = v; if (alive) setReduce(v); })
      .catch(() => {});
    const sub = AccessibilityInfo?.addEventListener?.('reduceMotionChanged', (v: boolean) => {
      current = v;
      setReduce(v);
    });
    return () => { alive = false; sub?.remove(); };
  }, []);
  return reduce;
}

/** Last known value, for code outside React components. */
export function prefersReducedMotion(): boolean {
  return current;
}
