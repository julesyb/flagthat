/**
 * Reading a tilt from the phone's accelerometer, for Describe it. The phone is
 * held upright against the forehead, screen facing the team: tip it forward
 * (screen at the floor) for got it, back (screen at the ceiling) to pass.
 * Pure, so it is unit tested; `tiltSensor.ts` feeds it.
 */

export type Tilt = 'down' | 'up';

/** How far the screen must face the floor or the ceiling to count (about 45 degrees past upright). */
export const TILT_TRIGGER = 0.7;
/** Back to roughly upright (within about 20 degrees) before the next tilt can count. */
export const TILT_REST = 0.35;
/** How much of each new reading is taken in: a nod jolts the sensor, and one jolt is not a tilt. */
export const TILT_SMOOTHING = 0.4;

/** Readings in a row the phone must stay upright to count as held there, not swung through. */
export const TILT_REST_READINGS = 4;

export interface TiltState {
  /** The smoothed reading: -1 screen at the floor, 0 upright, +1 screen at the ceiling. */
  level: number;
  /** The phone has been upright since the last tilt, so the next one counts. */
  armed: boolean;
  /** Upright readings in a row since the last tilt. */
  rest: number;
}

/**
 * Starts unarmed: the phone has to be held upright once before anything
 * counts, so a phone lying on a table when the round starts doesn't pass.
 */
export const TILT_START: TiltState = { level: 0, armed: false, rest: 0 };

/**
 * Which way the screen faces from the accelerometer's z, in g. Android reports
 * +1 lying face up, iOS -1 (neither is changed on the way to JS), so iOS is flipped.
 */
export function facingFromZ(z: number, os: string): number {
  return os === 'ios' ? -z : z;
}

/** One reading in: the new state, and a tilt if this reading completed one. */
export function tiltStep(state: TiltState, facing: number): { state: TiltState; tilt: Tilt | null } {
  const level = state.level + (facing - state.level) * TILT_SMOOTHING;
  if (!state.armed) {
    const rest = Math.abs(level) < TILT_REST ? state.rest + 1 : 0;
    return { state: { level, armed: rest >= TILT_REST_READINGS, rest }, tilt: null };
  }
  if (level <= -TILT_TRIGGER) return { state: { level, armed: false, rest: 0 }, tilt: 'down' };
  if (level >= TILT_TRIGGER) return { state: { level, armed: false, rest: 0 }, tilt: 'up' };
  return { state: { level, armed: true, rest: 0 }, tilt: null };
}
