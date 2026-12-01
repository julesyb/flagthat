import { createAudioPlayer, setAudioModeAsync, AudioSource } from 'expo-audio';
import * as Haptics from 'expo-haptics';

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
