import NetInfo from '@react-native-community/netinfo';
import { setOnline } from './connectivity';

/*
 * Phones: the OS says whether there is a network. NetInfo's own reachability
 * check is off: it pings a Google address, which some countries block (it
 * would read as offline for ever there) and which this app has no reason to
 * call. A network that is up but can't reach the server still fails over in
 * callServer's timeout, as before.
 */

let started = false;

export function startNetworkWatch(): void {
  if (started) return;
  started = true;
  NetInfo.configure({ reachabilityShouldRun: () => false });
  NetInfo.addEventListener((state) => setOnline(state.isConnected !== false));
}
