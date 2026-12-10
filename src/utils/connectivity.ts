import { useSyncExternalStore } from 'react';

/*
 * Whether this device has a connection, as far as the platform can tell
 * (network.ts on phones, network.web.ts in a browser). Online until told
 * otherwise, so a phone that never reports still tries the server as before.
 * Online-only actions read it to show a calm offline state up front instead
 * of waiting out a server timeout.
 */

let online = true;
const listeners = new Set<(online: boolean) => void>();

export function isOnline(): boolean {
  return online;
}

/** Called by the platform watcher. Listeners hear only real changes. */
export function setOnline(next: boolean): void {
  if (next === online) return;
  online = next;
  for (const fn of [...listeners]) fn(next);
}

/** Hear every change; returns the unsubscribe. */
export function onOnlineChange(fn: (online: boolean) => void): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** The connection state, redrawn when it changes. */
export function useOnline(): boolean {
  return useSyncExternalStore(onOnlineChange, isOnline, isOnline);
}
