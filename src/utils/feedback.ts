import { createAudioPlayer, setAudioModeAsync, AudioSource } from 'expo-audio';
import * as Haptics from 'expo-haptics';

// Bundled sound assets - loaded once, reused across plays
const SOUNDS = {
  correct: require('../../assets/sounds/correct.wav'),
  wrong: require('../../assets/sounds/wrong.wav'),
  tick: require('../../assets/sounds/tick.wav'),
  start: require('../../assets/sounds/start.wav'),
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

// Haptic feedback
export async function hapticCorrect() {
  if (!hapticsEnabled) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {
    // Haptics not available (e.g., simulator)
  }
}

export async function hapticWrong() {
  if (!hapticsEnabled) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
  } catch {}
}

// A press can trigger more than one tap (the pressable and its handler).
// Taps within this window count as one so the phone never double-buzzes.
const TAP_DEDUPE_MS = 120;
let lastTapAt = 0;

export async function hapticTap() {
  if (!hapticsEnabled) return;
  const now = Date.now();
  if (now - lastTapAt < TAP_DEDUPE_MS) return;
  lastTapAt = now;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
}

/** Subtle tick for selection changes (segments, chips, toggles). */
export async function hapticSelect() {
  if (!hapticsEnabled) return;
  try {
    await Haptics.selectionAsync();
  } catch {}
}

export async function hapticHeavy() {
  if (!hapticsEnabled) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  } catch {}
}

// Play a bundled sound asset. Each play gets its own player, released when it finishes.
async function playSound(source: AudioSource, volume: number = 0.5) {
  if (!soundsEnabled) return;

  try {
    const player = createAudioPlayer(source);
    player.volume = volume;
    const subscription = player.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish) {
        subscription.remove();
        player.remove();
      }
    });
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

export async function playCountdownBeep() {
  await playSound(SOUNDS.tick, 0.25);
}

export async function playGameStartSound() {
  await playSound(SOUNDS.start, 0.35);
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
