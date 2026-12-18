import AsyncStorage from '@react-native-async-storage/async-storage';

/*
 * A second random key for this phone, next to the player id. The id is seen by
 * other players (live presence), so the server only trusts a call that also
 * carries this secret. The first call with an id claims it with this secret's
 * hash. It is never broadcast, never shown, and only sent to the flagthat_*
 * functions.
 */

const SECRET_KEY = '@flagsareus_player_secret';
const SECRET_LENGTH = 40;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

type RandomSource = (bytes: Uint8Array) => void;

/** Crypto random bytes where the platform has them (web, Hermes), else Math.random. */
function defaultRandom(bytes: Uint8Array): void {
  const c = (globalThis as { crypto?: { getRandomValues?: (a: Uint8Array) => Uint8Array } }).crypto;
  if (c && typeof c.getRandomValues === 'function') {
    c.getRandomValues(bytes);
    return;
  }
  for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
}

/** A fresh secret of `SECRET_LENGTH` letters and digits. */
export function makePlayerSecret(random: RandomSource = defaultRandom): string {
  let out = '';
  // 248 is the largest multiple of 62 under 256, so every letter is equally likely
  while (out.length < SECRET_LENGTH) {
    const bytes = new Uint8Array(SECRET_LENGTH * 2);
    random(bytes);
    for (const b of bytes) {
      if (b < 248 && out.length < SECRET_LENGTH) out += ALPHABET[b % ALPHABET.length];
    }
  }
  return out;
}

export function isPlayerSecret(value: string | null | undefined): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9]{32,128}$/.test(value);
}

let cached: string | null = null;
let pending: Promise<string> | null = null;

/**
 * This phone's secret, made and saved on first ask. The server ties it to the
 * player id the first time it sees it, so a secret is only ever used once it
 * is safely saved: a failed read or write throws (the call fails like a lost
 * connection and is tried again later) rather than replace the saved one.
 */
export function getPlayerSecret(): Promise<string> {
  if (cached) return Promise.resolve(cached);
  if (!pending) {
    pending = (async () => {
      const saved = await AsyncStorage.getItem(SECRET_KEY);
      if (isPlayerSecret(saved)) { cached = saved; return saved; }
      const fresh = makePlayerSecret();
      await AsyncStorage.setItem(SECRET_KEY, fresh);
      cached = fresh;
      return fresh;
    })().finally(() => { pending = null; });
  }
  return pending;
}
