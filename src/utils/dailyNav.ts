import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { getDailyConfig, getDailyVariant } from './gameEngine';
import { trackEvent } from './analytics';

/** Open a day's Daily Challenge on the game screen its variant plays on. */
export function startDaily(navigation: Pick<NativeStackNavigationProp<RootStackParamList>, 'navigate'>, date: string): void {
  const config = getDailyConfig(date);
  const variant = getDailyVariant(date);
  trackEvent({ name: 'Game Start', props: { game: 'daily', play: 'solo', from: 'daily' } });
  if (variant.gameType === 'flagpuzzle') navigation.navigate('FlagPuzzle', { config });
  else if (variant.gameType === 'capitalconnection') navigation.navigate('CapitalConnection', { config });
  else navigation.navigate('Game', { config });
}
