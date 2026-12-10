import { setOnline } from './connectivity';

/* Browsers: navigator.onLine, and the online/offline events that follow it. */

let started = false;

export function startNetworkWatch(): void {
  if (started || typeof window === 'undefined') return;
  started = true;
  const read = () => setOnline(typeof navigator === 'undefined' || navigator.onLine !== false);
  read();
  window.addEventListener('online', read);
  window.addEventListener('offline', read);
}
