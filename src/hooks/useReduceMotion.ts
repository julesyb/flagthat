import { useSyncExternalStore } from 'react';
import { AccessibilityInfo } from 'react-native';

// One subscription for the whole app; every pressable reads the same value
let current = false;
const listeners = new Set<() => void>();
const set = (v: boolean) => {
  if (v === current) return;
  current = v;
  listeners.forEach((fn) => fn());
};
AccessibilityInfo?.isReduceMotionEnabled?.().then(set).catch(() => {});
AccessibilityInfo?.addEventListener?.('reduceMotionChanged', set);

function subscribe(fn: () => void): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** True when the player has asked the system to reduce motion. */
export function useReduceMotion(): boolean {
  return useSyncExternalStore(subscribe, () => current, () => current);
}

/** Last known value, for code outside React components. */
export function prefersReducedMotion(): boolean {
  return current;
}
