import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '../utils/supabase';
import { LiveAnswer, LivePlayer, LiveQuestion, LivePace, paceFor, readPace, LIVE_QUESTION_MS, LIVE_COUNTDOWN_MS, roundLengthMs, isHostSender, acceptAnswer, acceptRemovals, deviceOf, isRemoved, roomNameKey, acceptLock, isLockedOut } from '../utils/live';

/** Seconds a guest waits for a host before the PIN is called out as empty. */
const HOST_WAIT_MS = 6000;

interface RoundState {
  id: string;
  questions: LiveQuestion[];
  /** Time to answer each question, set by the host. */
  questionMs: number;
  /** A timed race: one clock for the whole deck, each player at their own speed. */
  raceMs?: number;
  /** The gap between flags, the same on every phone. */
  pace: LivePace;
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
  /** Missing from older hosts: they use the old gap. */
  pace?: LivePace;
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

/** The host takes players out: every device removed so far, so late joiners hear it too. */
interface RemoveMessage {
  /** The sender's room id: only the host's removals count. */
  from?: string;
  /** Device ids (room ids without the per-screen tag). */
  removed: string[];
}

/** The host locks the room to the devices in it, or opens it again (allowed: null). */
interface LockMessage {
  from?: string;
  allowed: string[] | null;
}

export type LiveStatus = 'connecting' | 'joined' | 'error' | 'removed' | 'locked';

/** PINs this phone was removed from, so it can't go straight back in. */
const removedFromPins = new Set<string>();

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
  const [removed, setRemoved] = useState<string[]>([]);
  const removedRef = useRef<string[]>([]);
  // Devices a locked room lets in; null while it is open
  const [locked, setLocked] = useState<string[] | null>(null);
  const lockedRef = useRef<string[] | null>(null);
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
  selfRef.current = meId ? { id: meId, name: meName ?? '', host: !!meHost, paced: true } : null;
  const subscribed = useRef(false);

  useEffect(() => {
    if (!meId) return;
    if (removedFromPins.has(pin)) { setStatus('removed'); return; }
    const self: LivePlayer = { id: meId, name: selfRef.current?.name ?? '', host: !!meHost, paced: true };
    const channel = supabase().channel(`flagthat-live-${pin}`, {
      config: { broadcast: { self: true }, presence: { key: meId } },
    });
    channelRef.current = channel;

    const syncPlayers = () => {
      const state = channel.presenceState<LivePlayer>();
      const list = Object.values(state)
        .map((metas) => metas[0])
        .filter((p): p is LivePlayer & { presence_ref: string } => !!p && typeof p.id === 'string')
        // Made-up names only: a typed name from an older build shows as a made-up one
        .map(({ id, name, host, paced }) => ({ id, name: roomNameKey(name, id), host, paced: paced === true }));
      playersRef.current = list;
      setPlayers(list);
      if (list.some((p) => p.host)) setNoHost(false);
      // A round that came in before the host's presence did
      const waiting = pendingRound.current;
      if (waiting && isHostSender(waiting.from, list)) {
        pendingRound.current = null;
        applyRound(waiting);
      }
      // A removal that came in before the host's presence did
      const waitingRemoval = pendingRemoval.current;
      if (waitingRemoval && list.some((p) => p.id === waitingRemoval.from && p.host)) {
        pendingRemoval.current = null;
        onRemove(waitingRemoval);
      }
      // A lock that came in before the host's presence did
      const waitingLock = pendingLock.current;
      if (waitingLock && list.some((p) => p.id === waitingLock.from && p.host)) {
        pendingLock.current = null;
        onLock(waitingLock);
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

    /*
     * The host removed someone: drop them from the room and their answers from
     * the standings. A phone that finds itself removed leaves the room.
     */
    let gone = false;
    const pendingRemoval: { current: RemoveMessage | null } = { current: null };
    const onRemove = (msg: RemoveMessage) => {
      const list = acceptRemovals(msg, playersRef.current);
      if (list.length > 0) applyRemovals(list);
      else if (typeof msg.from === 'string' && !playersRef.current.some((p) => p.id === msg.from)) pendingRemoval.current = msg;
    };
    const applyRemovals = (list: string[]) => {
      const next = [...new Set([...removedRef.current, ...list])];
      if (next.length !== removedRef.current.length) {
        removedRef.current = next;
        setRemoved(next);
        setAnswers((cur) => cur.filter((a) => !isRemoved(a.playerId, next)));
      }
      if (!gone && isRemoved(self.id, next)) {
        gone = true;
        removedFromPins.add(pin);
        setStatus('removed');
        channelRef.current = null;
        channel.untrack().catch(() => {});
        supabase().removeChannel(channel).catch(() => {});
      }
    };

    /*
     * The host locked the room: anyone not in it when it was locked is turned
     * away, and a phone that finds itself locked out leaves.
     */
    const pendingLock: { current: LockMessage | null } = { current: null };
    const onLock = (msg: LockMessage) => {
      const allowed = acceptLock(msg, playersRef.current);
      if (allowed === undefined) {
        if (typeof msg.from === 'string' && !playersRef.current.some((p) => p.id === msg.from)) pendingLock.current = msg;
        return;
      }
      lockedRef.current = allowed;
      setLocked(allowed);
      if (allowed) setAnswers((cur) => cur.filter((a) => !isLockedOut(a.playerId, allowed)));
      if (!gone && isLockedOut(self.id, allowed)) {
        gone = true;
        setStatus('locked');
        channelRef.current = null;
        channel.untrack().catch(() => {});
        supabase().removeChannel(channel).catch(() => {});
      }
    };

    const applyRound = (msg: RoundMessage) => {
      const next: RoundState = { id: msg.id, questions: msg.questions, questionMs: msg.questionMs ?? LIVE_QUESTION_MS, ...(msg.raceMs && { raceMs: msg.raceMs }), pace: readPace(msg.pace), startedAt: Date.now() - msg.elapsedMs, cut: [] };
      setRound((cur) => (cur && cur.id === msg.id ? cur : next));
      setAnswers((cur) => {
        // A new round clears old answers; a resync merges what was missed
        const base = roundRef.current && roundRef.current.id === msg.id ? cur : [];
        // Relayed by the host, so each answer is checked as if its player sent it
        const sent: Partial<LiveAnswer>[] = Array.isArray(msg.answers) ? msg.answers : [];
        return sent.reduce<LiveAnswer[]>((acc, a) => (
          typeof a.playerId === 'string'
          && !isRemoved(a.playerId, removedRef.current)
          && !isLockedOut(a.playerId, lockedRef.current)
          && acceptAnswer(a, a.playerId, acc, msg.questions.length)
            ? [...acc, { playerId: a.playerId, index: a.index, choice: a.choice, ms: a.ms }]
            : acc
        ), base);
      });
    };

    channel
      .on('presence', { event: 'sync' }, syncPlayers)
      .on('presence', { event: 'join' }, () => {
        syncPlayers();
        // The host tells anyone who joins who is out, so a removed phone can't slip back in
        if (self.host && removedRef.current.length > 0) {
          channel.send({ type: 'broadcast', event: 'remove', payload: { from: self.id, removed: removedRef.current } satisfies RemoveMessage });
        }
        // ...and, in a locked room, that it is locked, so a newcomer is turned away
        if (self.host && lockedRef.current) {
          channel.send({ type: 'broadcast', event: 'lock', payload: { from: self.id, allowed: lockedRef.current } satisfies LockMessage });
        }
        // The host brings anyone who joins mid-round up to date
        const r = roundRef.current;
        const length = r?.raceMs ? LIVE_COUNTDOWN_MS + r.raceMs : r ? roundLengthMs(r.questions.length, r.questionMs, r.pace) : 0;
        if (self.host && r && Date.now() - r.startedAt < length) {
          channel.send({
            type: 'broadcast',
            event: 'round',
            payload: { from: self.id, id: r.id, questions: r.questions, questionMs: r.questionMs, ...(r.raceMs && { raceMs: r.raceMs }), pace: r.pace, elapsedMs: Date.now() - r.startedAt, answers: answersRef.current } satisfies RoundMessage,
          });
        }
      })
      .on('presence', { event: 'leave' }, syncPlayers)
      .on('broadcast', { event: 'round' }, ({ payload }) => onRound(payload as RoundMessage))
      .on('broadcast', { event: 'remove' }, ({ payload }) => onRemove(payload as RemoveMessage))
      .on('broadcast', { event: 'lock' }, ({ payload }) => onLock(payload as LockMessage))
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
        if (!r || a.roundId !== r.id || (typeof a.playerId === 'string' && (isRemoved(a.playerId, removedRef.current) || isLockedOut(a.playerId, lockedRef.current)))) return;
        setAnswers((cur) => (acceptAnswer(a, a.from, cur, r.questions.length)
          ? [...cur, { playerId: a.playerId, index: a.index, choice: a.choice, ms: a.ms }]
          : cur));
      })
      .subscribe(async (s) => {
        if (gone) return;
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
    channel.track({ id: meId, name: meName ?? '', host: !!meHost, paced: true }).catch(() => {});
  }, [meId, meName, meHost]);

  /** Host: deal a round to everyone in the room. */
  const startRound = useCallback((questions: LiveQuestion[], questionMs: number = LIVE_QUESTION_MS, raceMs?: number) => {
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const pace = paceFor(playersRef.current);
    setAnswers([]);
    setRound({ id, questions, questionMs, ...(raceMs && { raceMs }), pace, startedAt: Date.now(), cut: [] });
    channelRef.current?.send({
      type: 'broadcast',
      event: 'round',
      payload: { from: meId, id, questions, questionMs, ...(raceMs && { raceMs }), pace, elapsedMs: 0, answers: [] } satisfies RoundMessage,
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

  /** Host: take a player out of the room and the standings, and keep their phone out of this PIN. */
  const removePlayer = useCallback((playerId: string) => {
    if (!meId || !meHost || deviceOf(playerId) === deviceOf(meId)) return;
    const next = [...new Set([...removedRef.current, deviceOf(playerId)])];
    removedRef.current = next;
    setRemoved(next);
    setAnswers((cur) => cur.filter((a) => !isRemoved(a.playerId, next)));
    channelRef.current?.send({
      type: 'broadcast',
      event: 'remove',
      payload: { from: meId, removed: next } satisfies RemoveMessage,
    });
  }, [meId, meHost]);

  /** Host: lock the room to the devices in it now, or open it again. */
  const setRoomLocked = useCallback((on: boolean) => {
    if (!meId || !meHost) return;
    const allowed = on ? [...new Set([deviceOf(meId), ...playersRef.current.filter((p) => !isRemoved(p.id, removedRef.current)).map((p) => deviceOf(p.id))])] : null;
    lockedRef.current = allowed;
    setLocked(allowed);
    channelRef.current?.send({ type: 'broadcast', event: 'lock', payload: { from: meId, allowed } satisfies LockMessage });
  }, [meId, meHost]);

  // Removed and locked-out players are out of the room on this phone, even if their own phone never left
  const inRoom = useMemo(
    () => (removed.length > 0 || locked ? players.filter((p) => !isRemoved(p.id, removed) && !isLockedOut(p.id, locked)) : players),
    [players, removed, locked],
  );

  return { status, players: inRoom, round, answers, noHost, startRound, answer, endQuestionEarly, removePlayer, locked: locked !== null, setRoomLocked };
}
