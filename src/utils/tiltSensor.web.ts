import type { Tilt } from './tilt';

/** The website is played by tapping (or with the keyboard): browsers ask before sharing motion. */
export const TILT_SUPPORTED = false;

export function watchTilt(_onTilt: (tilt: Tilt) => void): () => void {
  return () => {};
}
