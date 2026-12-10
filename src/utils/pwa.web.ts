/*
 * The web build installs and opens offline: scripts/build-pwa.mjs writes
 * dist/sw.js after the export, holding every file of that build. Only the
 * deployed build registers it; the dev server never does, so a cached bundle
 * can't hide a change while working.
 */
export function registerServiceWorker(): void {
  if (__DEV__ || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  const register = () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); };
  // After the page has loaded, so caching the build never slows the first screen
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
