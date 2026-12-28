import { countryNeighbors } from '../../data/countryNeighbors';
import { countryCapitals } from '../../data/countryCapitals';
import { getFlagByName, getFlagById } from '../../data';
import {
  generatePin, normalisePin, livePinFrom, PIN_LENGTH, pointsFor, phaseAt, standings, dealLiveRound,
  LIVE_COUNTDOWN_MS, LIVE_QUESTION_MS, LIVE_PACE, LIVE_PACE_OLD, paceFor, readPace, LIVE_MAX_POINTS, roundLengthMs,
  LiveQuestion, LivePlayer, correctName, racePhaseAt, livePhaseOf, liveCards, isHalfway, averageMs, phaseKey, raceDeckSize, raceStandings, LIVE_RACE_DECK_MIN, LIVE_RACE_DECK_MAX, factQuestion, impostorLayout, parseLiveSeconds, parseWholeNumber,
  isHostSender, acceptAnswer, answeredByPresent, roundRoster, LiveAnswer, roomNameKey, uniqueRoomName, deviceOf, isRemoved, acceptRemovals, acceptLock, isLockedOut,
} from '../live';
import { BOARD_ANIMALS, boardAnimal, isBoardName } from '../boardNames';

describe('PINs', () => {
  it('are the right length and read cleanly', () => {
    for (let i = 0; i < 200; i++) {
      const pin = generatePin();
      expect(pin).toHaveLength(PIN_LENGTH);
      expect(pin).not.toMatch(/[01OIL]/);
    }
  });
  it('accept typed PINs with spaces and lower case', () => {
    expect(normalisePin(' ab c2d ')).toBe('ABC2D');
    expect(normalisePin('ABCD')).toBeNull();
    expect(normalisePin('ABCD0')).toBeNull();
  });
});

describe('points', () => {
  it('pays more for faster right answers and nothing for wrong ones', () => {
    expect(pointsFor(true, 0)).toBe(LIVE_MAX_POINTS);
    expect(pointsFor(true, LIVE_QUESTION_MS)).toBe(LIVE_MAX_POINTS / 2);
    expect(pointsFor(true, 2000)).toBeGreaterThan(pointsFor(true, 6000));
    expect(pointsFor(false, 0)).toBe(0);
  });
});

describe('the live clock', () => {
  const round = { startedAt: 0, questions: [{}, {}, {}], questionMs: 15000 };

  it('reads a round or a race the way phaseAt and racePhaseAt do', () => {
    expect(livePhaseOf(null, 5000)).toBeNull();
    expect(livePhaseOf(round, 5000)).toEqual(phaseAt(5000, 0, 3, 15000));
    expect(livePhaseOf({ ...round, raceMs: 60000 }, 5000)).toEqual(racePhaseAt(5000, 0, 60000));
  });

  it('changes what the screen shows about once a second, not every tick', () => {
    const keys = new Set<string>();
    let changes = 0;
    let last = '';
    // A whole three-flag round read every 100ms
    const length = roundLengthMs(3, round.questionMs);
    for (let now = 0; now <= length + 1000; now += 100) {
      const k = phaseKey(livePhaseOf(round, now));
      keys.add(k);
      if (k !== last) { changes++; last = k; }
    }
    const ticks = (length + 1000) / 100;
    expect(changes).toBeLessThan(ticks / 8);
    expect(changes).toBeGreaterThanOrEqual(Math.floor(length / 1000));
    expect(keys.has('done')).toBe(true);
  });

  it('tells phases, flags and seconds apart', () => {
    expect(phaseKey(null)).toBe('none');
    expect(phaseKey({ kind: 'done' })).toBe('done');
    expect(phaseKey({ kind: 'question', index: 1, msLeft: 4001, msIn: 0 })).toBe('question:1:5');
    expect(phaseKey({ kind: 'question', index: 1, msLeft: 4000, msIn: 0 })).toBe('question:1:4');
    expect(phaseKey({ kind: 'reveal', index: 1, msLeft: 4000 })).not.toBe(phaseKey({ kind: 'question', index: 1, msLeft: 4000, msIn: 0 }));
    expect(phaseKey({ kind: 'race', msLeft: 2500, msIn: 0 })).toBe('race::3');
  });
});

describe('phaseAt', () => {
  const start = 1_000_000;
  it('counts down, then question, then reveal, then done', () => {
    expect(phaseAt(start, start, 2).kind).toBe('countdown');
    const q0 = phaseAt(start + LIVE_COUNTDOWN_MS + 10, start, 2);
    expect(q0).toMatchObject({ kind: 'question', index: 0 });
    const r0 = phaseAt(start + LIVE_COUNTDOWN_MS + LIVE_QUESTION_MS + 10, start, 2);
    expect(r0).toMatchObject({ kind: 'reveal', index: 0 });
    // A shorter count-in before the next flag
    const answered = start + LIVE_COUNTDOWN_MS + LIVE_QUESTION_MS + LIVE_PACE.revealMs;
    expect(phaseAt(answered, start, 2)).toEqual({ kind: 'countdown', index: 1, msLeft: LIVE_PACE.nextMs });
    expect(phaseAt(answered + LIVE_PACE.nextMs, start, 2)).toMatchObject({ kind: 'question', index: 1, msIn: 0 });
    // The last answer goes straight to the final standings
    expect(phaseAt(start + roundLengthMs(2) - 1, start, 2)).toMatchObject({ kind: 'reveal', index: 1 });
    expect(phaseAt(start + roundLengthMs(2), start, 2).kind).toBe('done');
  });

  it('keeps the timing older builds use when the round is on the old pace', () => {
    // What older builds run: 3, 2, 1, the question, then 4 seconds of answer, for every flag
    const slot = 3000 + LIVE_QUESTION_MS + 4000;
    const at = (t: number) => phaseAt(start + t, start, 3, LIVE_QUESTION_MS, LIVE_PACE_OLD);
    for (const i of [0, 1, 2]) {
      expect(at(i * slot)).toEqual({ kind: 'countdown', index: i, msLeft: 3000 });
      expect(at(i * slot + 3000)).toMatchObject({ kind: 'question', index: i, msIn: 0 });
      expect(at(i * slot + 3000 + LIVE_QUESTION_MS)).toEqual({ kind: 'reveal', index: i, msLeft: 4000 });
    }
    expect(at(3 * slot).kind).toBe('done');
    expect(roundLengthMs(3, LIVE_QUESTION_MS, LIVE_PACE_OLD)).toBe(3 * slot);
  });
});

describe('the pace of a round', () => {
  const player = (id: string, paced?: boolean): LivePlayer => ({ id, name: id, host: false, paced });
  it('is quick only when every phone can follow it', () => {
    expect(paceFor([player('a', true), player('b', true)])).toEqual(LIVE_PACE);
    expect(paceFor([player('a', true), player('b')])).toEqual(LIVE_PACE_OLD);
  });
  it('is the old one when the host sends none, or one that makes no sense', () => {
    expect(readPace({ revealMs: 1000, nextMs: 500 })).toEqual({ revealMs: 1000, nextMs: 500 });
    expect(readPace(undefined)).toEqual(LIVE_PACE_OLD);
    expect(readPace({ revealMs: 1000 })).toEqual(LIVE_PACE_OLD);
    expect(readPace({ revealMs: -1, nextMs: NaN })).toEqual(LIVE_PACE_OLD);
  });
});

describe('standings', () => {
  const qs: LiveQuestion[] = dealLiveRound({ mode: 'medium', category: 'all' }, 3);
  const right = (i: number) => correctName(qs[i])!;
  const wrong = (i: number) => qs[i].options.find((o) => o !== right(i))!;
  const players: LivePlayer[] = [
    { id: 'a', name: 'Ana', host: true },
    { id: 'b', name: 'Ben', host: false },
  ];

  it('deals real questions with the answer among the options', () => {
    expect(qs).toHaveLength(3);
    qs.forEach((q, i) => expect(q.options).toContain(right(i)));
  });

  it('ranks by points and counts only the first answer to each flag', () => {
    const rows = standings(players, [
      { playerId: 'a', index: 0, choice: right(0), ms: 1000 },
      { playerId: 'a', index: 0, choice: wrong(0), ms: 2000 }, // ignored
      { playerId: 'b', index: 0, choice: wrong(0), ms: 500 },
      { playerId: 'b', index: 1, choice: right(1), ms: 4000 },
    ], qs);
    expect(rows[0].player.id).toBe('a');
    expect(rows[0].right).toBe(1);
    expect(rows[0].avgRightMs).toBe(1000);
    expect(rows[1].answered).toBe(2);
    expect(rows[1].avgWrongMs).toBe(500);
    expect(rows[0].avgWrongMs).toBeNull();
    expect(rows[1].rank).toBe(2);
  });

  it('shares a place on equal points and leaves out questions not yet revealed', () => {
    const rows = standings(players, [
      { playerId: 'a', index: 2, choice: right(2), ms: 0 },
    ], qs, 2);
    expect(rows[0].points).toBe(0);
    expect(rows[1].rank).toBe(1);
  });
});

describe('live rounds for other games', () => {
  it('deals capital rounds with a capital as the answer', () => {
    const qs = dealLiveRound({ mode: 'capitalconnection', category: 'all' }, 5);
    expect(qs.length).toBeGreaterThan(0);
    for (const q of qs) {
      expect(q.kind).toBe('capital');
      expect(q.options).toContain(correctName(q));
    }
  });

  it('sends each GeoFacts question by id, so phones agree even when their fact lists differ', () => {
    const qs = dealLiveRound({ mode: 'geofacts', category: 'all' }, 4);
    for (const q of qs) {
      expect(q.factId).toBeTruthy();
      // Another phone: only the id, seed and place matter
      const other = factQuestion({ ...q, factCount: 999 })!;
      expect(other.id).toBe(q.factId);
      expect(String(other.answerIndex)).toBe(q.answer);
    }
  });

  it('deals GeoFacts rounds as seed and position, rebuilt the same on every phone', () => {
    const qs = dealLiveRound({ mode: 'geofacts', category: 'all' }, 4);
    expect(qs).toHaveLength(4);
    qs.forEach((q, i) => {
      expect(q.kind).toBe('fact');
      const built = factQuestion(q)!;
      expect(String(built.answerIndex)).toBe(q.answer);
      expect(q.factIndex).toBe(i);
    });
  });
});

describe('live Neighbors and Flag Impostor', () => {
  it('Neighbors: the answer borders the country and the decoys do not', () => {
    const qs = dealLiveRound({ mode: 'neighbors', category: 'all' }, 6);
    expect(qs).toHaveLength(6);
    for (const q of qs) {
      const borders: string[] = countryNeighbors[q.flagId!];
      expect(q.options).toHaveLength(4);
      for (const name of q.options) {
        const id = getFlagByName(name)!.id;
        expect(borders.includes(id)).toBe(name === q.answer);
      }
    }
  });

  it('Flag Impostor: four slots, the answer is where the seed puts the fake', () => {
    const qs = dealLiveRound({ mode: 'impostor', category: 'all' }, 5);
    expect(qs).toHaveLength(5);
    for (const q of qs) {
      expect(q.realFlags).toHaveLength(3);
      expect(q.answer).toBe(String(impostorLayout(q.fakeSeed!).fakeIndex));
    }
  });

  it('Neighbors: keeps to the picked region', () => {
    const qs = dealLiveRound({ mode: 'neighbors', category: 'europe' }, 5);
    expect(qs).toHaveLength(5);
    for (const q of qs) expect(getFlagById(q.flagId!)!.tags).toContain('europe');
  });

  it('flag rounds keep to the picked region and length', () => {
    const qs = dealLiveRound({ mode: 'medium', category: 'asia' }, 5);
    expect(qs).toHaveLength(5);
    for (const q of qs) expect(getFlagById(q.flagId!)!.tags).toContain('asia');
  });
});

describe('time per question', () => {
  it('takes whole seconds from 3 to 200', () => {
    expect(parseLiveSeconds('15')).toBe(15_000);
    expect(parseLiveSeconds(' 10 ')).toBe(10_000);
    expect(parseLiveSeconds('200')).toBe(200_000);
    expect(parseLiveSeconds('201')).toBeNull();
    expect(parseLiveSeconds('2')).toBeNull();
    expect(parseLiveSeconds('')).toBeNull();
    expect(parseLiveSeconds('1.5')).toBeNull();
  });

  it('takes a question count up to what the round can deal', () => {
    expect(parseWholeNumber('10', 1, 45)).toBe(10);
    expect(parseWholeNumber('45', 1, 45)).toBe(45);
    expect(parseWholeNumber('46', 1, 45)).toBeNull();
    expect(parseWholeNumber('0', 1, 45)).toBeNull();
  });

  it('runs the clock and the points on the host time', () => {
    const start = 0;
    const q = 30_000;
    expect(phaseAt(start + LIVE_COUNTDOWN_MS + 20_000, start, 2, q)).toMatchObject({ kind: 'question', index: 0 });
    expect(phaseAt(start + LIVE_COUNTDOWN_MS + q + 10, start, 2, q)).toMatchObject({ kind: 'reveal', index: 0 });
    expect(roundLengthMs(2, q)).toBe(LIVE_COUNTDOWN_MS + 2 * (q + LIVE_PACE.revealMs) + LIVE_PACE.nextMs);
    expect(pointsFor(true, q, q)).toBe(LIVE_MAX_POINTS / 2);
  });
});

describe('averageMs', () => {
  it('covers every answer given, right or wrong', () => {
    expect(averageMs({ right: 2, answered: 3, avgRightMs: 1000, avgWrongMs: 4000 })).toBe(2000);
    expect(averageMs({ right: 0, answered: 1, avgRightMs: null, avgWrongMs: 500 })).toBe(500);
    expect(averageMs({ right: 0, answered: 0, avgRightMs: null, avgWrongMs: null })).toBeNull();
  });
});

describe('isHalfway', () => {
  const shownBefore = (count: number) => Array.from({ length: count }, (_, i) => i).filter((i) => isHalfway(i, count));
  it('comes once, after half the flags', () => {
    expect(shownBefore(10)).toEqual([5]);
    expect(shownBefore(5)).toEqual([3]);
    expect(shownBefore(2)).toEqual([1]);
    expect(shownBefore(1)).toEqual([]);
  });
});

describe('liveCards', () => {
  const qs: LiveQuestion[] = ['France', 'Japan', 'Brazil'].map((n) => ({ flagId: getFlagByName(n)!.id, options: [n, 'Peru'] }));
  it('says how each flag went, with points and who was quicker', () => {
    const cards = liveCards('a', { 0: 'France', 1: 'Peru' }, [
      { playerId: 'a', index: 0, choice: 'France', ms: 1000 }, { playerId: 'b', index: 0, choice: 'France', ms: 2000 },
      { playerId: 'a', index: 1, choice: 'Peru', ms: 500 }, { playerId: 'b', index: 1, choice: 'Japan', ms: 900 },
    ], qs, 10_000);
    expect(cards[0]).toEqual({ choice: 'France', right: true, points: pointsFor(true, 1000, 10_000), ms: 1000, fastest: true });
    expect(cards[1]).toMatchObject({ choice: 'Peru', right: false, points: 0, ms: 500, fastest: false });
    expect(cards[2]).toMatchObject({ choice: undefined, right: false, points: 0, ms: undefined, fastest: false });
  });
  it('is never the fastest with nobody else right', () => {
    const cards = liveCards('a', { 0: 'France' }, [{ playerId: 'a', index: 0, choice: 'France', ms: 1000 }, { playerId: 'b', index: 0, choice: 'Peru', ms: 1500 }], qs, 10_000);
    expect(cards[0].fastest).toBe(false);
  });
  it('times a race answer from the one before it', () => {
    const cards = liveCards('a', { 0: 'France', 1: 'Japan' }, [
      { playerId: 'a', index: 0, choice: 'France', ms: 3000 }, { playerId: 'a', index: 1, choice: 'Japan', ms: 4000 },
      { playerId: 'b', index: 0, choice: 'Peru', ms: 500 }, { playerId: 'b', index: 1, choice: 'Japan', ms: 2500 },
    ], qs, 10_000, true);
    expect(cards.map((c) => c.ms)).toEqual([3000, 1000, undefined]);
    expect(cards[1].fastest).toBe(true);
  });
});

describe('timed race with friends', () => {
  const race = 60_000;
  it('counts in, then runs one clock for the whole deck', () => {
    expect(racePhaseAt(1000, 1000, race)).toEqual({ kind: 'countdown', index: 0, msLeft: LIVE_COUNTDOWN_MS });
    expect(racePhaseAt(1000 + LIVE_COUNTDOWN_MS + 5000, 1000, race)).toEqual({ kind: 'race', msLeft: race - 5000, msIn: 5000 });
    expect(racePhaseAt(1000 + LIVE_COUNTDOWN_MS + race, 1000, race)).toEqual({ kind: 'done' });
  });
  it('deals more flags than anyone can answer, within what a broadcast carries', () => {
    expect(raceDeckSize(10_000)).toBe(LIVE_RACE_DECK_MIN);
    expect(raceDeckSize(60_000)).toBe(120);
    expect(raceDeckSize(600_000)).toBe(LIVE_RACE_DECK_MAX);
  });
  it('ranks by most right, then by who got there first', () => {
    const qs: LiveQuestion[] = ['France', 'Japan', 'Brazil'].map((n) => ({ flagId: getFlagByName(n)!.id, options: [n, 'Peru'] }));
    const ps: LivePlayer[] = [{ id: 'a', name: 'Ann', host: true }, { id: 'b', name: 'Bo', host: false }, { id: 'c', name: 'Cy', host: false }];
    const rows = raceStandings(ps, [
      // Ann: two right, the second at 4s; Bo: two right, the second at 3s; Cy: one right of three
      { playerId: 'a', index: 0, choice: 'France', ms: 1000 }, { playerId: 'a', index: 1, choice: 'Japan', ms: 4000 },
      { playerId: 'b', index: 0, choice: 'France', ms: 2000 }, { playerId: 'b', index: 1, choice: 'Japan', ms: 3000 },
      { playerId: 'c', index: 0, choice: 'Peru', ms: 500 }, { playerId: 'c', index: 1, choice: 'Japan', ms: 900 }, { playerId: 'c', index: 2, choice: 'Peru', ms: 1300 },
      // A repeat of an answered flag never counts twice
      { playerId: 'c', index: 0, choice: 'France', ms: 1400 },
    ], qs);
    expect(rows.map((r) => [r.player.name, r.right, r.rank])).toEqual([['Bo', 2, 1], ['Ann', 2, 2], ['Cy', 1, 3]]);
    expect(rows[0].points).toBe(2);
    // Time per answer is the gap since the last one
    expect(rows[1].avgRightMs).toBe(2000);
    expect(rows[2].answered).toBe(3);
    expect(rows[2].avgWrongMs).toBe(450);
  });
});

describe('who the room listens to', () => {
  const host: LivePlayer = { id: 'h.1', name: 'Host', host: true };
  const guest: LivePlayer = { id: 'g.1', name: 'Guest', host: false };
  const room = [host, guest];

  it('takes rounds and early ends only from the host', () => {
    expect(isHostSender('h.1', room)).toBe(true);
    expect(isHostSender('g.1', room)).toBe(false);
    expect(isHostSender('x.1', room)).toBe(false);
    // No sender: counts for nothing
    expect(isHostSender(undefined, room)).toBe(false);
    expect(isHostSender(null, room)).toBe(false);
  });

  it('takes an answer only from the player it names, once, for a flag in the round', () => {
    const a = { playerId: 'g.1', index: 2, choice: 'France', ms: 1200 };
    expect(acceptAnswer(a, 'g.1', [], 10)).toBe(true);
    expect(acceptAnswer(a, 'h.1', [], 10)).toBe(false);
    expect(acceptAnswer(a, undefined, [], 10)).toBe(false);
    expect(acceptAnswer(a, 'g.1', [{ ...a, choice: 'Chad' }], 10)).toBe(false);
    expect(acceptAnswer({ ...a, index: 10 }, 'g.1', [], 10)).toBe(false);
    expect(acceptAnswer({ ...a, index: -1 }, 'g.1', [], 10)).toBe(false);
    expect(acceptAnswer({ ...a, ms: Number.NaN }, 'g.1', [], 10)).toBe(false);
    expect(acceptAnswer({ ...a, choice: 3 }, 'g.1', [], 10)).toBe(false);
  });

  it('counts answers only from players still in the room', () => {
    const answers: LiveAnswer[] = [
      { playerId: 'h.1', index: 0, choice: 'a', ms: 1 },
      { playerId: 'gone.1', index: 0, choice: 'a', ms: 1 },
      { playerId: 'h.1', index: 1, choice: 'a', ms: 1 },
    ];
    expect(answeredByPresent(answers, 0, room)).toBe(1);
  });

  it('keeps a player who answered and then left in the final standings', () => {
    const gone: LivePlayer = { id: 'gone.1', name: 'Gone', host: false };
    const quiet: LivePlayer = { id: 'quiet.1', name: 'Quiet', host: false };
    const answers: LiveAnswer[] = [{ playerId: 'gone.1', index: 0, choice: 'a', ms: 1 }];
    const roster = roundRoster(room, [host, guest, gone, quiet, gone], answers);
    expect(roster.map((p) => p.id)).toEqual(['h.1', 'g.1', 'gone.1']);
  });
});

describe('removing a player', () => {
  const host: LivePlayer = { id: 'phost.1', name: 'Host', host: true };
  const guest: LivePlayer = { id: 'pguest.a1', name: 'Guest', host: false };
  const room = [host, guest];

  it('names the device, not the screen', () => {
    expect(deviceOf('pguest.a1')).toBe('pguest');
    expect(deviceOf('pguest')).toBe('pguest');
    // The same phone from a new screen is still out
    expect(isRemoved('pguest.zz9', ['pguest'])).toBe(true);
    expect(isRemoved('pother.a1', ['pguest'])).toBe(false);
    expect(isRemoved('pguest.a1', [])).toBe(false);
  });

  it('takes removals only from the host', () => {
    expect(acceptRemovals({ from: 'phost.1', removed: ['pguest'] }, room)).toEqual(['pguest']);
    expect(acceptRemovals({ from: 'pguest.a1', removed: ['pguest'] }, room)).toEqual([]);
    expect(acceptRemovals({ from: 'pstranger.1', removed: ['pguest'] }, room)).toEqual([]);
    // Unlike rounds, a removal with no sender counts for nothing
    expect(acceptRemovals({ removed: ['pguest'] }, room)).toEqual([]);
    expect(acceptRemovals({ from: 'phost.1', removed: 'pguest' }, room)).toEqual([]);
  });

  it('never removes the host and drops anything that is not a device id', () => {
    expect(acceptRemovals({ from: 'phost.1', removed: ['phost', 'pguest', 'pguest', 3, '', 'x'.repeat(65)] }, room)).toEqual(['pguest']);
  });
});

describe('live capitals rounds', () => {
  it('never offer Israel or Palestine as the wrong answer to the other', () => {
    for (let i = 0; i < 40; i++) {
      for (const q of dealLiveRound({ mode: 'capitalconnection', category: 'asia' }, 20)) {
        const id = q.flagId;
        if (id !== 'il' && id !== 'ps') continue;
        const rival = id === 'il' ? 'ps' : 'il';
        expect(q.options).not.toContain(countryCapitals[rival]);
      }
    }
  });
});

describe('live room names', () => {
  it('keeps a made-up name as it is', () => {
    expect(roomNameKey('otter-42', 'p1')).toBe('otter-42');
  });
  it("shows an older build's typed name as a made-up one, the same each time", () => {
    for (const typed of ['Sam Smith', 'Mrs Jones', 'fuck you', 'otter-69', 'beaver-3']) {
      const key = roomNameKey(typed, 'abc.123');
      expect(isBoardName(key)).toBe(true);
      expect(roomNameKey(typed, 'abc.123')).toBe(key);
    }
  });
  it('keeps a player with no name joining', () => {
    expect(roomNameKey('', 'p1')).toBe('');
    expect(roomNameKey(undefined, 'p1')).toBe('');
    expect(roomNameKey(42, 'p1')).toBe('');
  });
  const p = (id: string, name: string): LivePlayer => ({ id, name, host: false });
  it('keeps my name when nobody else has it', () => {
    expect(uniqueRoomName('otter-42', 'b', [p('a', 'fox-1'), p('b', 'otter-42')])).toBe('otter-42');
  });
  it('lets the first id keep a shared name', () => {
    expect(uniqueRoomName('otter-42', 'a', [p('a', 'otter-42'), p('b', 'otter-42')])).toBe('otter-42');
  });
  it('gives the other player an animal nobody in the room has', () => {
    const room = [p('a', 'otter-42'), p('b', 'otter-42'), p('c', 'panda-1')];
    for (let i = 0; i < 50; i++) {
      const next = uniqueRoomName('otter-42', 'b', room);
      expect(isBoardName(next)).toBe(true);
      expect(['otter', 'panda']).not.toContain(boardAnimal(next));
    }
  });
  it('never has two of the same animal, even with different numbers', () => {
    expect(boardAnimal(uniqueRoomName('otter-7', 'b', [p('a', 'otter-42'), p('b', 'otter-7')]))).not.toBe('otter');
    expect(uniqueRoomName('otter-7', 'a', [p('a', 'otter-7'), p('b', 'otter-42')])).toBe('otter-7');
  });
  it('gives a full room of players one animal each', () => {
    let room: LivePlayer[] = BOARD_ANIMALS.map((_, i) => p(`p${String(i).padStart(2, '0')}`, 'otter-42'));
    // Everyone settles the way the lobby does: one pass per presence update
    for (let pass = 0; pass < room.length; pass++) {
      room = room.map((me) => ({ ...me, name: uniqueRoomName(me.name, me.id, room) }));
    }
    expect(new Set(room.map((x) => boardAnimal(x.name))).size).toBe(BOARD_ANIMALS.length);
  });
  it('lets animals repeat only once every animal is taken, names still differ', () => {
    const room = BOARD_ANIMALS.map((a, i) => p(`p${String(i).padStart(2, '0')}`, `${a}-1`));
    const next = uniqueRoomName('otter-1', 'z', [...room, p('z', 'otter-1')]);
    expect(isBoardName(next)).toBe(true);
    expect(room.map((x) => x.name)).not.toContain(next);
  });
});

describe('locking a room', () => {
  const host: LivePlayer = { id: 'hostdev.aa', name: 'otter-1', host: true };
  const kid: LivePlayer = { id: 'kiddev.bb', name: 'panda-2', host: false };
  it('only counts from the host', () => {
    expect(acceptLock({ from: kid.id, allowed: ['kiddev'] }, [host, kid])).toBeUndefined();
    expect(acceptLock({ allowed: ['kiddev'] }, [host, kid])).toBeUndefined();
    expect(acceptLock({ from: host.id, allowed: 'x' }, [host, kid])).toBeUndefined();
  });
  it("locks to the devices named, always with the host's own", () => {
    expect(acceptLock({ from: host.id, allowed: ['kiddev'] }, [host, kid])?.sort()).toEqual(['hostdev', 'kiddev']);
  });
  it('opens again with null', () => {
    expect(acceptLock({ from: host.id, allowed: null }, [host, kid])).toBeNull();
  });
  it('keeps out anyone not in the room when it was locked, by device', () => {
    expect(isLockedOut('newdev.cc', ['hostdev', 'kiddev'])).toBe(true);
    expect(isLockedOut('kiddev.zz', ['hostdev', 'kiddev'])).toBe(false);
    expect(isLockedOut('newdev.cc', null)).toBe(false);
  });
});

describe('livePinFrom', () => {
  it('upper-cases a PIN from a link', () => {
    expect(livePinFrom('abcde')).toBe('ABCDE');
    expect(livePinFrom(' ab cde ')).toBe('ABCDE');
  });
  it('upper-cases one that is not a PIN too, so it finds no game rather than another room', () => {
    expect(livePinFrom('abc')).toBe('ABC');
  });
});
