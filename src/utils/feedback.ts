import { createAudioPlayer, setAudioModeAsync, AudioSource } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

// Bundled sound assets - loaded once, reused across plays
const SOUNDS = {
  correct: require('../../assets/sounds/correct.wav'),
  wrong: require('../../assets/sounds/wrong.wav'),
  celebration: require('../../assets/sounds/celebration.wav'),
} as const;

let soundsEnabled = true;
let hapticsEnabled = true;

export function setSoundsEnabled(enabled: boolean) {
  soundsEnabled = enabled;
}

export function setHapticsEnabled(enabled: boolean) {
  hapticsEnabled = enabled;
}

/**
 * Haptics are on, and (on web) the page has been tapped: browsers refuse to
 * vibrate before that and log an error, e.g. when a link opens straight into a game.
 */
function canBuzz(): boolean {
  if (!hapticsEnabled) return false;
  if (Platform.OS !== 'web') return true;
  const activation = (globalThis.navigator as Navigator & { userActivation?: { hasBeenActive: boolean } } | undefined)?.userActivation;
  return activation ? activation.hasBeenActive : true;
}

// Haptic feedback
export async function hapticCorrect() {
  if (!canBuzz()) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // Haptics not available (e.g., simulator)
  }
}

export async function hapticWrong() {
  if (!canBuzz()) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch {}
}

// A press can trigger more than one tap (the pressable and its handler).
// Taps within this window count as one so the phone never double-buzzes.
const TAP_DEDUPE_MS = 120;
let lastTapAt = 0;

export async function hapticTap() {
  if (!canBuzz()) return;
  const now = Date.now();
  if (now - lastTapAt < TAP_DEDUPE_MS) return;
  lastTapAt = now;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
}

/** Subtle tick for selection changes (segments, chips, toggles). */
export async function hapticSelect() {
  if (!canBuzz()) return;
  try {
    await Haptics.selectionAsync();
  } catch {}
}

// One player per sound, made on first use and replayed from the start after.
// Making a new player for every answer decoded the file each time.
const players = new Map<AudioSource, ReturnType<typeof createAudioPlayer>>();

async function playSound(source: AudioSource, volume: number = 0.5) {
  if (!soundsEnabled) return;
  try {
    let player = players.get(source);
    if (!player) {
      player = createAudioPlayer(source);
      players.set(source, player);
    }
    player.volume = volume;
    await player.seekTo(0);
    player.play();
  } catch {
    // Sound not available on this device
  }
}

export async function playCorrectSound() {
  await playSound(SOUNDS.correct, 0.4);
}

export async function playWrongSound() {
  await playSound(SOUNDS.wrong, 0.3);
}

export async function playCelebrationSound() {
  await playSound(SOUNDS.celebration, 0.5);
}

// Initialize audio mode
export async function initAudio() {
  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      interruptionMode: 'duckOthers',
    });
  } catch {
    // Audio not available
  }
}
