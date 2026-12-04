import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
 * - otherwise ask first, then score the round as it stands and show Results.
 *   Practice rounds are scored out of the questions answered; Daily and friend
 *   challenges out of the whole round (so they can't be previewed and replayed).
 * Running out of lives scores practice the same way: out of the questions answered.
 * Finishing normally goes through `finish`, which never asks.
 *
 * While "End this round?" is up (`asking`), the game must hold still: on native
 * the dialog doesn't block, so screens pause their clocks and auto-advances on
 * it. `finish` and leaving run once; any later call does nothing.
 */
export function useGameExit({ navigation, config, challenge, playerName, getResults, questionTotal, onLeave }: Options) {
  const allowRef = useRef(false);
  const askingRef = useRef(false);
  const [asking, setAsking] = useState(false);
  // Set once the round has been finished or left: nothing runs twice
  const doneRef = useRef(false);
  const scoredOnLeave = config.mode === 'daily' || !!challenge;

  // notReached: the questions left when the lives ran out, so Results can show what they were
  // Out of lives in practice: score what was answered (56 of 59), the rest is shown but not counted
  const finish = useCallback((results: GameResult[], total: number | undefined = questionTotal, notReached?: string[]) => {
    if (doneRef.current) return;
    doneRef.current = true;
    allowRef.current = true;
    onLeave?.();
    const scoredTotal = notReached && notReached.length > 0 && !scoredOnLeave ? results.length : total;
    navigation.replace('Results', {
      results, config, ...(scoredTotal ? { questionTotal: scoredTotal } : null), ...(challenge && { challenge, playerName }),
      ...(notReached && notReached.length > 0 && { notReached }),
    });
  }, [navigation, config, challenge, playerName, questionTotal, onLeave, scoredOnLeave]);

  const leaveNow = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    allowRef.current = true;
    onLeave?.();
    // A game opened straight from a link has nothing behind it
    if (navigation.canGoBack()) navigation.goBack();
    else navigation.replace('Home');
  }, [navigation, onLeave]);

  // Leaving with answers ends the round: what was played is saved and scored
  const askToLeave = useCallback(async () => {
    if (askingRef.current || doneRef.current) return;
    askingRef.current = true;
    setAsking(true);
    const ok = await confirmAction({
      title: t('game.endTitle'),
      message: scoredOnLeave ? t('game.leaveScored') : t('game.endSaved'),
      confirmLabel: t('game.endRound'),
      cancelLabel: t('common.cancel'),
    });
    askingRef.current = false;
    setAsking(false);
    // The round may have ended on its own while the dialog was up
    if (!ok || doneRef.current) return;
    const results = getResults();
    finish(results, scoredOnLeave ? questionTotal : results.length);
  }, [scoredOnLeave, getResults, finish, questionTotal]);

  // Catches every way the screen can be removed
  usePreventRemove(true, ({ data }) => {
    if (allowRef.current || getResults().length === 0) {
      allowRef.current = true;
      onLeave?.();
      navigation.dispatch(data.action);
      return;
    }
    askToLeave();
  });

  /** For the X button and Esc. */
  const exit = useCallback(() => {
    if (getResults().length === 0) { leaveNow(); return; }
    askToLeave();
  }, [getResults, leaveNow, askToLeave]);

  /** Whether "End this round?" is showing, read inside timers. */
  const isAsking = useCallback(() => askingRef.current, []);

  return { exit, finish, asking, isAsking };
}

/**
 * One pending auto-advance (next question, out of lives) that holds while
 * `paused` is set, such as under "End this round?", and runs once it lifts.
 * Scheduling again replaces what was pending; `clear` drops it.
 */
export function useAdvanceTimer(paused: boolean) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingRef = useRef<{ fn: () => void; ms: number } | null>(null);
  const pausedRef = useRef(paused);

  const stopTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const run = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending || timerRef.current) return;
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      pendingRef.current = null;
      pending.fn();
    }, pending.ms);
  }, []);

  const clear = useCallback(() => {
    stopTimer();
    pendingRef.current = null;
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    clear();
    pendingRef.current = { fn, ms };
    if (!pausedRef.current) run();
  }, [clear, run]);

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) stopTimer();
    else run();
  }, [paused, run]);

  useEffect(() => clear, [clear]);

  return useMemo(() => ({ schedule, clear }), [schedule, clear]);
}
