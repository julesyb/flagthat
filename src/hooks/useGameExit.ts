import { useCallback, useRef } from 'react';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import type { GameConfig, GameResult } from '../types';
import type { ChallengeData } from '../utils/challengeCode';
import { confirmAction } from '../utils/confirm';
import { t } from '../utils/i18n';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface Options {
  navigation: Nav;
  config: GameConfig;
  challenge?: ChallengeData;
  playerName?: string;
  /** The answers so far, read at the moment the player leaves. */
  getResults: () => GameResult[];
  /** How many questions this round has. Leave out for open-ended rounds (Timed Quiz). */
  questionTotal?: number;
  /** Stop timers and pending advances before the screen goes. */
  onLeave?: () => void;
}

/**
 * One way out of every game, whatever the mode or however the player leaves
 * (the X, Esc, Android back, browser back):
 * - no answers yet: leave straight away
 * - otherwise ask first. Daily and friend challenges are scored as they stand
 *   (so they can't be previewed and replayed); everything else is discarded.
 * Finishing normally goes through `finish`, which never asks.
 */
export function useGameExit({ navigation, config, challenge, playerName, getResults, questionTotal, onLeave }: Options) {
  const allowRef = useRef(false);
  const askingRef = useRef(false);
  const scoredOnLeave = config.mode === 'daily' || !!challenge;

  const finish = useCallback((results: GameResult[]) => {
    allowRef.current = true;
    onLeave?.();
    navigation.replace('Results', {
      results, config, ...(questionTotal ? { questionTotal } : null), ...(challenge && { challenge, playerName }),
    });
  }, [navigation, config, challenge, playerName, questionTotal, onLeave]);

  const leaveNow = useCallback(() => {
    allowRef.current = true;
    onLeave?.();
    // A game opened straight from a link has nothing behind it
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace('Home');
  }, [navigation, onLeave]);

  const askToLeave = useCallback(async (proceed: () => void) => {
    if (askingRef.current) return;
    askingRef.current = true;
    const ok = await confirmAction({
      title: t('game.leaveTitle'),
      message: scoredOnLeave ? t('game.leaveScored') : t('game.leaveDiscard'),
      confirmLabel: t('game.leave'),
      cancelLabel: t('common.cancel'),
      destructive: true,
    });
    askingRef.current = false;
    if (!ok) return;
    const results = getResults();
    if (scoredOnLeave) finish(results);
    else proceed();
  }, [scoredOnLeave, getResults, finish]);

  // Catches every way the screen can be removed
  usePreventRemove(true, ({ data }) => {
    if (allowRef.current || getResults().length === 0) {
      allowRef.current = true;
      onLeave?.();
      navigation.dispatch(data.action);
      return;
    }
    askToLeave(() => {
      allowRef.current = true;
      onLeave?.();
      navigation.dispatch(data.action);
    });
  });

  /** For the X button and Esc. */
  const exit = useCallback(() => {
    if (getResults().length === 0) { leaveNow(); return; }
    askToLeave(leaveNow);
  }, [getResults, leaveNow, askToLeave]);

  return { exit, finish };
}
