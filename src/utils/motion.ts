import { Platform } from 'react-native';

/**
 * Pass as `useNativeDriver`. Native builds run animations on the UI thread;
 * the web has no native animation module, so it uses the JS driver instead
 * of warning and falling back on every animation.
 */
export const NATIVE_DRIVER = Platform.OS !== 'web';
