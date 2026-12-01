import { createAudioPlayer, setAudioModeAsync, AudioPlayer } from 'expo-audio';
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

export async function hapticTap() {
  if (!hapticsEnabled) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
}

export async function hapticHeavy() {
  if (!hapticsEnabled) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  } catch {}
}

type SoundName = keyof typeof SOUNDS;

// One player per sound, made on first use and kept, so replays start at once.
const players: Partial<Record<SoundName, AudioPlayer>> = {};

async function playSound(name: SoundName, volume: number = 0.5) {
  if (!soundsEnabled) return;

  try {
    let player = players[name];
    if (!player) {
      player = createAudioPlayer(SOUNDS[name]);
      players[name] = player;
    } else {
      // A finished player stays at the end, so rewind before replaying.
      await player.seekTo(0);
    }
    player.volume = volume;
    player.play();
  } catch {
    // Sound not available on this device
  }
}

export async function playCorrectSound() {
  await playSound('correct', 0.4);
}

export async function playWrongSound() {
  await playSound('wrong', 0.3);
}

export async function playCountdownBeep() {
  await playSound('tick', 0.25);
}

export async function playGameStartSound() {
  await playSound('start', 0.35);
}

export async function playCelebrationSound() {
  await playSound('celebration', 0.5);
}

// Initialize audio mode
export async function initAudio() {
  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      interruptionMode: 'mixWithOthers',
    });
  } catch {
    // Audio not available
  }
}
