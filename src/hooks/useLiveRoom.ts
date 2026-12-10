import { useCallback, useEffect, useRef, useState } from 'react';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../utils/supabase';
import { LiveAnswer, LivePlayer, LiveQuestion, LIVE_QUESTION_MS, LIVE_COUNTDOWN_MS, roundLengthMs, isHostSender, acceptAnswer, shownName } from '../utils/live';
import { t } from '../utils/i18n';

/** Seconds a guest waits for a host before the PIN is called out as empty. */
const HOST_WAIT_MS = 6000;

interface RoundState {
  id: string;
  questions: LiveQuestion[];
  /** Time to answer each question, set by the host. */
  questionMs: number;
  /** A timed race: one clock for the whole deck, each player at their own speed. */
  raceMs?: number;
  /** When the round started, on this phone's clock (moved back when a question ends early). */
  startedAt: number;
  /** Questions already ended early, so a repeated message moves the clock once. */
  cut: number[];
}

/** The host ends a question early once everyone has answered; every phone skips the same time. */
interface CutMessage {
  /** The sender's room id: only the host's cuts count. */
  from?: string;
  roundId: string;
  index: number;
  shiftMs: number;
}

interface RoundMessage {
  /** The sender's room id: only the host's rounds count. */
  from?: string;
  id: string;
  questions: LiveQuestion[];
  /** Missing from older hosts: they used the default. */
  questionMs?: number;
  raceMs?: number;
  /** How long ago the round started, so late joiners land on the same flag. */
  elapsedMs: number;
  answers: LiveAnswer[];
}

interface AnswerMessage {
  /** The sender's room id: an answer counts only from the player it names. */
  from?: string;
  roundId: string;
  playerId: string;
  index: number;
  choice: string;
  ms: number;
}

export type LiveStatus = 'connecting' | 'joined' | 'error';

/**
 * One live room: a Realtime channel named after the PIN. Presence says who is
 * in; the host broadcasts each round; everyone broadcasts their answers. No
 * data is stored: when the last player leaves, the room is gone.
 */
export function useLiveRoom(pin: string, me: LivePlayer | null) {
  const [status, setStatus] = useState<LiveStatus>('connecting');
  const [players, setPlayers] = useState<LivePlayer[]>([]);
  const [round, setRound] = useState<RoundState | null>(null);
  const [answers, setAnswers] = useState<LiveAnswer[]>([]);
  const [noHost, setNoHost] = useState(false);
  const channelRef = useRef<RealtimeChannel | null>(null);
  // Latest values for the presence handler, which is set up once
  const roundRef = useRef<RoundState | null>(null);
  const answersRef = useRef<LiveAnswer[]>([]);
  const playersRef = useRef<LivePlayer[]>([]);
  roundRef.current = round;
  answersRef.current = answers;
  playersRef.current = players;

  const meId = me?.id;
  const meName = me?.name;
  const meHost = me?.host;

  // The name can arrive after joining: someone still typing it shows as joining
  const selfRef = useRef<LivePlayer | null>(null);
  selfRef.current = meId ? { id: meId, name: meName ?? '', host: !!meHost } : null;
  const subscribed = useRef(false);

  useEffect(() => {
    if (!meId) return;
    const self: LivePlayer = { id: meId, name: selfRef.current?.name ?? '', host: !!meHost };
    const channel = supabase().channel(`flagthat-live-${pin}`, {
      config: { broadcast: { self: true }, presence: { key: meId } },
    });
    channelRef.current = channel;

    const syncPlayers = () => {
      const state = channel.presenceState<LivePlayer>();
      const list = Object.values(state)
        .map((metas) => metas[0])
        .filter((p): p is LivePlayer & { presence_ref: string } => !!p && typeof p.id === 'string')
        // A name the filter blocks (from a build or client that skipped the check) shows as a plain label
        .map(({ id, name, host }) => ({ id, name: shownName(name, t('live.hiddenName')), host }));
      playersRef.current = list;
      setPlayers(list);
      if (list.some((p) => p.host)) setNoHost(false);
      // A round that came in before the host's presence did
      const waiting = pendingRound.current;
      if (waiting && isHostSender(waiting.from, list)) {
        pendingRound.current = null;
        applyRound(waiting);
      }
    };

    /*
     * Rounds and early ends count only from the host, answers only from the
     * player they name. Anyone with the PIN can still send on this public
     * channel and claim to be someone; real sender auth needs private channels.
     */
    const pendingRound: { current: RoundMessage | null } = { current: null };
    const onRound = (msg: RoundMessage) => {
      if (isHostSender(msg.from, playersRef.current)) applyRound(msg);
      // The host's presence may not have arrived yet: hold the latest round until it does
      else if (typeof msg.from === 'string') pendingRound.current = msg;
    };

    const applyRound = (msg: RoundMessage) => {
      const next: RoundState = { id: msg.id, questions: msg.questions, questionMs: msg.questionMs ?? LIVE_QUESTION_MS, ...(msg.raceMs && { raceMs: msg.raceMs }), startedAt: Date.now() - msg.elapsedMs, cut: [] };
      setRound((cur) => (cur && cur.id === msg.id ? cur : next));
      setAnswers((cur) => {
        // A new round clears old answers; a resync merges what was missed
        const base = roundRef.current && roundRef.current.id === msg.id ? cur : [];
        const keys = new Set(base.map((a) => `${a.playerId}:${a.index}`));
        return [...base, ...msg.answers.filter((a) => !keys.has(`${a.playerId}:${a.index}`))];
      });
    };

    channel
      .on('presence', { event: 'sync' }, syncPlayers)
      .on('presence', { event: 'join' }, () => {
        syncPlayers();
        // The host brings anyone who joins mid-round up to date
        const r = roundRef.current;
        const length = r?.raceMs ? LIVE_COUNTDOWN_MS + r.raceMs : r ? roundLengthMs(r.questions.length, r.questionMs) : 0;
        if (self.host && r && Date.now() - r.startedAt < length) {
          channel.send({
            type: 'broadcast',
            event: 'round',
            payload: { from: self.id, id: r.id, questions: r.questions, questionMs: r.questionMs, ...(r.raceMs && { raceMs: r.raceMs }), elapsedMs: Date.now() - r.startedAt, answers: answersRef.current } satisfies RoundMessage,
          });
        }
      })
      .on('presence', { event: 'leave' }, syncPlayers)
      .on('broadcast', { event: 'round' }, ({ payload }) => onRound(payload as RoundMessage))
      .on('broadcast', { event: 'cut' }, ({ payload }) => {
        const c = payload as CutMessage;
        if (!isHostSender(c.from, playersRef.current) || typeof c.shiftMs !== 'number' || c.shiftMs <= 0) return;
        setRound((cur) => (cur && cur.id === c.roundId && !cur.cut.includes(c.index)
          ? { ...cur, startedAt: cur.startedAt - c.shiftMs, cut: [...cur.cut, c.index] }
          : cur));
      })
      .on('broadcast', { event: 'answer' }, ({ payload }) => {
        const a = payload as AnswerMessage;
        const r = roundRef.current;
        if (!r || a.roundId !== r.id) return;
        setAnswers((cur) => (acceptAnswer(a, a.from, cur, r.questions.length)
          ? [...cur, { playerId: a.playerId, index: a.index, choice: a.choice, ms: a.ms }]
          : cur));
      })
      .subscribe(async (s) => {
        if (s === 'SUBSCRIBED') {
          setStatus('joined');
          subscribed.current = true;
          await channel.track(selfRef.current ?? self);
        } else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT') {
          setStatus('error');
        }
      });

    // A guest with no host in the room after a few seconds has the wrong PIN
    const hostTimer = self.host ? undefined : setTimeout(() => {
      const state = channel.presenceState<LivePlayer>();
      const hasHost = Object.values(state).some((metas) => metas[0]?.host);
      if (!hasHost) setNoHost(true);
    }, HOST_WAIT_MS);

    return () => {
      subscribed.current = false;
      if (hostTimer) clearTimeout(hostTimer);
      channel.untrack().catch(() => {});
      supabase().removeChannel(channel).catch(() => {});
      channelRef.current = null;
    };
  }, [pin, meId, meHost]);

  // A name typed after joining updates presence without leaving the room
  useEffect(() => {
    const channel = channelRef.current;
    if (!channel || !subscribed.current || !meId) return;
    channel.track({ id: meId, name: meName ?? '', host: !!meHost }).catch(() => {});
  }, [meId, meName, meHost]);

  /** Host: deal a round to everyone in the room. */
  const startRound = useCallback((questions: LiveQuestion[], questionMs: number = LIVE_QUESTION_MS, raceMs?: number) => {
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    setAnswers([]);
    setRound({ id, questions, questionMs, ...(raceMs && { raceMs }), startedAt: Date.now(), cut: [] });
    channelRef.current?.send({
      type: 'broadcast',
      event: 'round',
      payload: { from: meId, id, questions, questionMs, ...(raceMs && { raceMs }), elapsedMs: 0, answers: [] } satisfies RoundMessage,
    });
  }, [meId]);

  /** Send this player's answer to the current flag. */
  const answer = useCallback((index: number, choice: string, ms: number) => {
    const r = roundRef.current;
    if (!r || !meId) return;
    channelRef.current?.send({
      type: 'broadcast',
      event: 'answer',
      payload: { from: meId, roundId: r.id, playerId: meId, index, choice, ms } satisfies AnswerMessage,
    });
  }, [meId]);

  /** Host: everyone has answered this question, so end it now on every phone. */
  const cutSent = useRef(new Set<string>());
  const endQuestionEarly = useCallback((index: number, shiftMs: number) => {
    const r = roundRef.current;
    const key = `${r?.id}:${index}`;
    if (!r || r.cut.includes(index) || shiftMs <= 0 || cutSent.current.has(key)) return;
    cutSent.current.add(key);
    channelRef.current?.send({
      type: 'broadcast',
      event: 'cut',
      payload: { from: meId, roundId: r.id, index, shiftMs: Math.round(shiftMs) } satisfies CutMessage,
    });
  }, [meId]);

  return { status, players, round, answers, noHost, startRound, answer, endQuestionEarly };
}
