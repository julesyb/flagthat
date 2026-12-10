import { useEffect } from 'react';
import { AppState } from 'react-native';
import { onOnlineChange } from '../utils/connectivity';
import { startNetworkWatch } from '../utils/network';
import { syncPending } from '../utils/offlineSync';

/**
 * Watches the connection for the whole app and sends what was saved offline:
 * on start, the moment the connection comes back, and whenever the app
 * returns to the front.
 */
export function useOfflineSync(): void {
  useEffect(() => {
    startNetworkWatch();
    const sync = () => { syncPending().catch(() => {}); };
    sync();
    const offOnline = onOnlineChange((online) => { if (online) sync(); });
    const sub = AppState.addEventListener('change', (state) => { if (state === 'active') sync(); });
    return () => { offOnline(); sub.remove(); };
  }, []);
}
