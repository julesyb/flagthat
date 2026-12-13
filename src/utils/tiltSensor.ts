import { Platform } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Tilt, TILT_START, facingFromZ, tiltStep } from './tilt';

/** Readings a second: quick enough for a nod, easy on the battery. */
const READ_EVERY_MS = 60;

/** Whether this device can be tilted to answer. */
export const TILT_SUPPORTED = true;

/**
 * Calls `onTilt` each time the phone is tipped down or up and stops when the
 * returned function is called. The accelerometer needs no permission, and
 * nothing it reads is kept or sent anywhere.
 */
export function watchTilt(onTilt: (tilt: Tilt) => void): () => void {
  let state = TILT_START;
  Accelerometer.setUpdateInterval(READ_EVERY_MS);
  const subscription = Accelerometer.addListener(({ z }) => {
    const step = tiltStep(state, facingFromZ(z, Platform.OS));
    state = step.state;
    if (step.tilt) onTilt(step.tilt);
  });
  return () => subscription.remove();
}
