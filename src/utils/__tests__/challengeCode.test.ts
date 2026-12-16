/**
 * Tests for challenge code encoding/decoding (V3 raw URL format).
 */

// Mock dependencies before importing
jest.mock('../../data', () => ({
  getAllFlags: () => [],
}));
jest.mock('../../data/countryAliases', () => ({
  twinPairs: [],
}));
jest.mock('../gameEngine', () => ({
  shuffleArray: <T>(arr: T[]) => arr,
}));

import { encodeChallenge, decodeChallenge, generateShortCode, ChallengeData, encodeResponse, decodeResponse, ChallengeResponseData, challengeLength, serverCodeOf, encodeDailyShare, decodeDailyShare, generateChallengeShareCard } from '../challengeCode';
import { generateImpostorFlag, mulberry32 } from '../fakeFlags';
import { MAX_CHALLENGE_FLAGS } from '../config';

function makeChallengeData(overrides: Partial<ChallengeData> = {}): ChallengeData {
  return {
    hostName: 'Player1',
    mode: 'easy',
    timeLimit: 15,
    flagIds: ['US', 'FR', 'DE', 'JP', 'BR'],
    hostResults: [
      { correct: true, timeMs: 2000 },
      { correct: false, timeMs: 0 },
      { correct: true, timeMs: 1500 },
      { correct: true, timeMs: 3000 },
      { correct: false, timeMs: 0 },
    ],
    ...overrides,
  };
}

describe('encodeChallenge', () => {
  it('encodes a typical challenge', () => {
    const encoded = encodeChallenge(makeChallengeData());
    expect(encoded).not.toBeNull();
    expect(encoded).toContain('~');
    const parts = encoded!.split('~');
    expect(parts).toHaveLength(6);
    expect(parts[0]).toBe('Player1');
  });

  it('returns null for invalid flag IDs (wrong length)', () => {
    expect(encodeChallenge(makeChallengeData({ flagIds: ['USA', 'FR'] }))).toBeNull();
  });

  it('returns null for unsupported mode', () => {
    expect(encodeChallenge(makeChallengeData({ mode: 'nonexistent' as never }))).toBeNull();
  });

  it('returns null when flagIds.length > MAX_CHALLENGE_FLAGS', () => {
    const flagIds = Array.from({ length: MAX_CHALLENGE_FLAGS + 1 }, () => 'US');
    const hostResults = flagIds.map(() => ({ correct: true, timeMs: 1000 }));
    expect(encodeChallenge(makeChallengeData({ flagIds, hostResults }))).toBeNull();
  });

  it('returns null when hostResults.length !== flagIds.length', () => {
    expect(encodeChallenge(makeChallengeData({
      flagIds: ['US', 'FR'],
      hostResults: [{ correct: true, timeMs: 1000 }],
    }))).toBeNull();
  });

  it('sanitizes hostName (spaces, special chars)', () => {
    const encoded = encodeChallenge(makeChallengeData({ hostName: 'John Doe!!!' }));
    expect(encoded).not.toBeNull();
    expect(encoded!.split('~')[0]).toBe('John_Doe');
  });
});

describe('decodeChallenge', () => {
  it('roundtrips a typical 5-flag challenge', () => {
    const original = makeChallengeData();
    const encoded = encodeChallenge(original)!;
    const result = decodeChallenge(encoded);

    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;

    expect(result.data.mode).toBe(original.mode);
    expect(result.data.timeLimit).toBe(original.timeLimit);
    expect(result.data.flagIds).toEqual(original.flagIds);
    expect(result.data.hostResults.map((r) => r.correct)).toEqual(
      original.hostResults.map((r) => r.correct),
    );
  });

  it('roundtrips a 1-flag challenge', () => {
    const data = makeChallengeData({
      flagIds: ['US'],
      hostResults: [{ correct: true, timeMs: 5000 }],
    });
    const encoded = encodeChallenge(data)!;
    const result = decodeChallenge(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.flagIds).toEqual(['US']);
    expect(result.data.hostResults[0].correct).toBe(true);
  });

  it('roundtrips a 30-flag challenge (max)', () => {
    const flagIds = Array.from({ length: 30 }, (_, i) => String.fromCharCode(65 + (i % 26)) + String.fromCharCode(65 + ((i + 1) % 26)));
    const hostResults = flagIds.map((_, i) => ({ correct: i % 3 !== 0, timeMs: i % 3 !== 0 ? 1000 : 0 }));
    const data = makeChallengeData({ flagIds, hostResults });
    const encoded = encodeChallenge(data)!;
    expect(encoded).not.toBeNull();

    const result = decodeChallenge(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.hostResults.map((r) => r.correct)).toEqual(
      hostResults.map((r) => r.correct),
    );
  });

  it.each([
    [true, 'all-correct'],
    [false, 'all-wrong'],
  ] as const)('roundtrips %s results', (correct, _label) => {
    const flagIds = ['US', 'FR', 'DE', 'JP', 'BR'];
    const hostResults = flagIds.map(() => ({ correct, timeMs: correct ? 2000 : 0 }));
    const data = makeChallengeData({ flagIds, hostResults });
    const encoded = encodeChallenge(data)!;
    const result = decodeChallenge(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.hostResults.every((r) => r.correct === correct)).toBe(true);
  });

  it('returns invalid for corrupted hex', () => {
    const result = decodeChallenge('Player~1~15~USFR~ZZZZ~100');
    expect(result.status).toBe('invalid');
  });

  it('returns invalid for wrong number of parts', () => {
    const result = decodeChallenge('Player~1~15~USFR');
    expect(result.status).toBe('invalid');
  });

  it('returns invalid for odd-length flags', () => {
    const result = decodeChallenge('Player~1~15~USF~1~100');
    expect(result.status).toBe('invalid');
  });

  it('returns invalid for more flags than a challenge holds', () => {
    const flags = 'US'.repeat(MAX_CHALLENGE_FLAGS + 1);
    const result = decodeChallenge(`Player~1~15~${flags}~1~100`);
    expect(result.status).toBe('invalid');
  });

  it.each([
    'https://flagthat.app/c/',
    'http://flagthat.app/c/',
    'flagthat://c/',
  ])('strips URL prefix %s', (prefix) => {
    const data = makeChallengeData({ flagIds: ['US', 'FR'], hostResults: [{ correct: true, timeMs: 1000 }, { correct: false, timeMs: 0 }] });
    const encoded = encodeChallenge(data)!;
    expect(decodeChallenge(`${prefix}${encoded}`).status).toBe('ok');
  });
});

describe('long rounds', () => {
  it('roundtrips a 150-flag Timed Quiz with every answer in place', () => {
    const flagIds = Array.from({ length: 150 }, (_, i) => String.fromCharCode(65 + (i % 26)) + String.fromCharCode(65 + ((i * 7) % 26)));
    const hostResults = flagIds.map((_, i) => ({ correct: (i * 37) % 5 < 2, timeMs: 800 }));
    const encoded = encodeChallenge(makeChallengeData({ mode: 'timeattack', timeLimit: 120, flagIds, hostResults }))!;
    expect(encoded).not.toBeNull();
    const result = decodeChallenge(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.flagIds).toEqual(flagIds);
    expect(result.data.hostResults.map((r) => r.correct)).toEqual(hostResults.map((r) => r.correct));
  });

  it('roundtrips a 150-answer response', () => {
    const details = Array.from({ length: 150 }, (_, i) => i % 3 === 0);
    const encoded = encodeResponse(makeResponseData({ totalFlags: 150, recipientScore: 50, resultDetails: details }));
    const result = decodeResponse(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.resultDetails).toEqual(details);
  });

  it('rejects answers that do not fit the round', () => {
    // Five answers cannot have a bit set above the fifth
    expect(decodeChallenge('Player~1~15~USFRDEJPBR~3f~100').status).toBe('invalid');
  });
});

describe('unsigned bit-packing (>>> 0)', () => {
  it('handles 30 flags all correct without sign corruption', () => {
    const flagIds = Array.from({ length: 30 }, () => 'US');
    const hostResults = flagIds.map(() => ({ correct: true, timeMs: 1000 }));
    const data = makeChallengeData({ flagIds, hostResults });
    const encoded = encodeChallenge(data)!;

    // The hex for 30 bits all-1 should be 3fffffff, not negative
    const hexPart = encoded.split('~')[4];
    expect(hexPart).toBe('3fffffff');
    expect(hexPart).not.toContain('-');

    const result = decodeChallenge(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.hostResults.every((r) => r.correct)).toBe(true);
  });
});

function makeResponseData(overrides: Partial<ChallengeResponseData> = {}): ChallengeResponseData {
  return {
    recipientName: 'Alice',
    shortCode: 'Ab3xQ1',
    recipientScore: 3,
    totalFlags: 5,
    resultDetails: [true, false, true, true, false],
    ...overrides,
  };
}

describe('encodeResponse / decodeResponse', () => {
  it('roundtrips a response with resultDetails', () => {
    const data = makeResponseData();
    const encoded = encodeResponse(data);
    expect(encoded).toContain('R~');

    const result = decodeResponse(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.recipientName).toBe('Alice');
    expect(result.data.shortCode).toBe('Ab3xQ1');
    expect(result.data.recipientScore).toBe(3);
    expect(result.data.totalFlags).toBe(5);
    expect(result.data.resultDetails).toEqual([true, false, true, true, false]);
  });

  it('roundtrips a response without resultDetails (legacy format)', () => {
    const data = makeResponseData({ resultDetails: undefined });
    const encoded = encodeResponse(data);
    // Should have exactly 4 parts after R~
    expect(encoded.slice(2).split('~')).toHaveLength(4);

    const result = decodeResponse(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.resultDetails).toBeUndefined();
  });

  it('skips resultDetails when length mismatches totalFlags', () => {
    const data = makeResponseData({ totalFlags: 5, resultDetails: [true, false, true] });
    const encoded = encodeResponse(data);
    // Should fall back to base format (no hex suffix)
    expect(encoded.slice(2).split('~')).toHaveLength(4);
  });

  it('handles all-correct results', () => {
    const data = makeResponseData({
      totalFlags: 5,
      recipientScore: 5,
      resultDetails: [true, true, true, true, true],
    });
    const encoded = encodeResponse(data);
    const result = decodeResponse(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.resultDetails).toEqual([true, true, true, true, true]);
  });

  it('handles all-wrong results', () => {
    const data = makeResponseData({
      totalFlags: 5,
      recipientScore: 0,
      resultDetails: [false, false, false, false, false],
    });
    const encoded = encodeResponse(data);
    const result = decodeResponse(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.resultDetails).toEqual([false, false, false, false, false]);
  });

  it('handles 30-flag response (max)', () => {
    const details = Array.from({ length: 30 }, (_, i) => i % 2 === 0);
    const data = makeResponseData({ totalFlags: 30, recipientScore: 15, resultDetails: details });
    const encoded = encodeResponse(data);
    const result = decodeResponse(encoded);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.resultDetails).toEqual(details);
  });

  it('strips URL prefix from response codes', () => {
    const data = makeResponseData();
    const encoded = encodeResponse(data);
    const result = decodeResponse(`https://flagthat.app/r/${encoded}`);
    expect(result.status).toBe('ok');
  });

  it('returns invalid for malformed codes', () => {
    expect(decodeResponse('garbage').status).toBe('invalid');
    expect(decodeResponse('R~').status).toBe('invalid');
    expect(decodeResponse('R~name~short~nan~5').status).toBe('invalid');
    expect(decodeResponse('R~name~bad~3~5').status).toBe('invalid'); // shortCode wrong length
  });
});

describe('generateShortCode', () => {
  it('returns a 6-character code', () => {
    const code = generateShortCode(makeChallengeData());
    expect(code).toHaveLength(6);
  });

  it('is deterministic for same input', () => {
    const data = makeChallengeData();
    expect(generateShortCode(data)).toBe(generateShortCode(data));
  });

  it('produces different codes for different inputs', () => {
    const code1 = generateShortCode(makeChallengeData({ hostName: 'Alice' }));
    const code2 = generateShortCode(makeChallengeData({ hostName: 'Bob' }));
    expect(code1).not.toBe(code2);
  });

  it('tells two GeoFacts rounds apart by their seed', () => {
    const geo = (seed: number) => makeChallengeData({ mode: 'geofacts', flagIds: [], seed, questionCount: 5 });
    expect(generateShortCode(geo(1))).not.toBe(generateShortCode(geo(2)));
    const sent = geo(7);
    const decoded = decodeChallenge(encodeChallenge(sent)!);
    expect(decoded.status).toBe('ok');
    if (decoded.status !== 'ok') return;
    expect(generateShortCode(decoded.data)).toBe(generateShortCode(sent));
  });

  it('keeps the code of a flag round as it was', () => {
    // Codes already saved on phones must still match after an update
    const data = makeChallengeData({ hostName: 'Alice' });
    expect(generateShortCode({ ...data, seed: 99 })).toBe(generateShortCode(data));
  });
});

describe('short code survives the trip through a link', () => {
  // The host saves the code from the name they typed; the friend computes it
  // from the name decoded out of the link. They must agree, or the reply is lost.
  it.each(['Jules B', 'José', '小明', 'Anne-Marie O\'Neil'])('matches for "%s"', (hostName) => {
    const sent = makeChallengeData({ hostName });
    const decoded = decodeChallenge(encodeChallenge(sent)!);
    expect(decoded.status).toBe('ok');
    if (decoded.status !== 'ok') return;
    expect(generateShortCode(decoded.data)).toBe(generateShortCode(sent));
  });
});

describe('Flag Impostor challenges', () => {
  const flagIds = ['fr', 'de', 'it', 'jp', 'kr', 'cn'];
  const data: ChallengeData = {
    hostName: 'Ana', mode: 'impostor', timeLimit: 15, flagIds, seed: 123456789,
    hostResults: [{ correct: true, timeMs: 2000 }, { correct: false, timeMs: 3000 }],
  };

  it('carries three real flags per round and the seed', () => {
    const code = encodeChallenge(data)!;
    expect(code).toContain('.');
    const back = decodeChallenge(code);
    if (back.status !== 'ok') throw new Error('did not decode');
    expect(back.data.flagIds).toEqual(flagIds);
    expect(back.data.seed).toBe(123456789);
    expect(challengeLength(back.data)).toBe(2);
    expect(back.data.hostResults.map((r) => r.correct)).toEqual([true, false]);
  });

  it('refuses an impostor link without a seed, and a seed on other modes', () => {
    expect(encodeChallenge({ ...data, seed: undefined })).toBeNull();
    const quiz = encodeChallenge({ ...data, mode: 'medium', flagIds: ['fr', 'de'], seed: undefined })!;
    expect(decodeChallenge(`${quiz.split('~').slice(0, 3).join('~')}~frde.abc~2~20`).status).toBe('invalid');
  });

  it('the same seed makes the same fakes', () => {
    const a = mulberry32(42); const b = mulberry32(42);
    expect(JSON.stringify(generateImpostorFlag(a))).toBe(JSON.stringify(generateImpostorFlag(b)));
  });
});

describe('GeoFacts challenges', () => {
  const data: ChallengeData = {
    hostName: 'Ana', mode: 'geofacts', timeLimit: 0, flagIds: [], seed: 987654, questionCount: 3,
    hostResults: [{ correct: true, timeMs: 1000 }, { correct: true, timeMs: 2000 }, { correct: false, timeMs: 3000 }],
  };

  it('carries the question count and seed, no flags', () => {
    const code = encodeChallenge(data)!;
    expect(code).toContain('~q3.');
    const back = decodeChallenge(code);
    if (back.status !== 'ok') throw new Error('did not decode');
    expect(back.data.mode).toBe('geofacts');
    expect(back.data.seed).toBe(987654);
    expect(challengeLength(back.data)).toBe(3);
    expect(back.data.hostResults.map((r) => r.correct)).toEqual([true, true, false]);
  });

  it('carries each question by key, and for Mixed which are typed', () => {
    const geoKeys = ['ab123', '00zzz', 'k9k9k'];
    const back = decodeChallenge(encodeChallenge({ ...data, geoKeys, geoDifficulty: 'mixed', geoTyped: [true, false, true] })!);
    if (back.status !== 'ok') throw new Error('did not decode');
    expect(back.data.geoKeys).toEqual(geoKeys);
    expect(back.data.geoTyped).toEqual([true, false, true]);
    expect(back.data.seed).toBe(987654);
    expect(challengeLength(back.data)).toBe(3);
  });

  it('a link of keys fits the server for the longest round', () => {
    const n = 300;
    const long: ChallengeData = {
      ...data, questionCount: n, geoKeys: Array.from({ length: n }, (_, i) => i.toString(36).padStart(5, 'a')),
      geoDifficulty: 'mixed', geoTyped: Array.from({ length: n }, (_, i) => i % 2 === 0),
      hostResults: Array.from({ length: n }, () => ({ correct: true, timeMs: 5000 })),
    };
    const code = encodeChallenge(long)!;
    expect(code.length).toBeLessThanOrEqual(2400);
    expect(decodeChallenge(code).status).toBe('ok');
  });

  it('refuses keys that are the wrong length or count', () => {
    expect(encodeChallenge({ ...data, geoKeys: ['ab12', 'abcde', 'abcde'] })).toBeNull();
    expect(encodeChallenge({ ...data, geoKeys: ['abcde'] })).toBeNull();
    const code = encodeChallenge({ ...data, geoKeys: ['ab123', '00zzz', 'k9k9k'] })!;
    expect(decodeChallenge(code.replace('k9k9k', 'k9k9')).status).toBe('invalid');
  });

  it('carries the difficulty, Mixed included', () => {
    for (const geoDifficulty of ['easy', 'medium', 'hard', 'mixed'] as const) {
      const back = decodeChallenge(encodeChallenge({ ...data, geoDifficulty })!);
      if (back.status !== 'ok') throw new Error('did not decode');
      expect(back.data.geoDifficulty).toBe(geoDifficulty);
      expect(back.data.difficulty).toBeUndefined();
    }
  });

  it('carries the topic beside the difficulty', () => {
    const back = decodeChallenge(encodeChallenge({ ...data, geoDifficulty: 'hard', geoTopic: 'nature' })!);
    if (back.status !== 'ok') throw new Error('did not decode');
    expect(back.data.geoDifficulty).toBe('hard');
    expect(back.data.geoTopic).toBe('nature');
    const all = decodeChallenge(encodeChallenge({ ...data, geoTopic: 'all' })!);
    if (all.status !== 'ok') throw new Error('did not decode');
    expect(all.data.geoTopic).toBeUndefined();
  });

  it('refuses a GeoFacts link without a seed', () => {
    expect(encodeChallenge({ ...data, seed: undefined })).toBeNull();
  });
});

describe('serverCodeOf', () => {
  it('reads a six-letter code, typed or in a link', () => {
    expect(serverCodeOf('9Q53EE')).toBe('9Q53EE');
    expect(serverCodeOf(' 9q53ee ')).toBe('9Q53EE');
    expect(serverCodeOf('https://flagthat.app/c/9Q53EE')).toBe('9Q53EE');
    expect(serverCodeOf('flagthat://c/9Q53EE/')).toBe('9Q53EE');
  });

  it('leaves long codes, live PINs and confusable letters alone', () => {
    expect(serverCodeOf('Sam~0~15~frde~c0~123')).toBeNull();
    expect(serverCodeOf('ABCDE')).toBeNull();
    expect(serverCodeOf('ABCDE0')).toBeNull();
    expect(serverCodeOf('ABCDEI')).toBeNull();
  });
});

describe('Map Quiz challenges', () => {
  it('keeps the map through the link', () => {
    const data = makeChallengeData({ mode: 'medium', displayMode: 'map', difficulty: 'hard' });
    const result = decodeChallenge(encodeChallenge(data)!);
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.displayMode).toBe('map');
    expect(result.data.difficulty).toBe('hard');
  });

  it('keeps the map without a difficulty', () => {
    const encoded = encodeChallenge(makeChallengeData({ displayMode: 'map' }))!;
    expect(encoded.endsWith('~m')).toBe(true);
    const result = decodeChallenge(encoded);
    expect(result.status === 'ok' && result.data.displayMode).toBe('map');
    expect(result.status === 'ok' && result.data.difficulty).toBeFalsy();
  });

  it('adds nothing for a flag round, so the link is as before', () => {
    const plain = encodeChallenge(makeChallengeData());
    expect(encodeChallenge(makeChallengeData({ displayMode: 'flag' }))).toBe(plain);
    const result = decodeChallenge(plain!);
    expect(result.status === 'ok' && result.data.displayMode).toBeFalsy();
  });

  it('still reads older links with a difficulty and no map', () => {
    const result = decodeChallenge('Player~1~15~USFR~2~100~2');
    expect(result.status).toBe('ok');
    if (result.status !== 'ok') return;
    expect(result.data.difficulty).toBe('hard');
    expect(result.data.displayMode).toBeUndefined();
  });
});

describe('names in any script', () => {
  it('keeps accented and Chinese names through a challenge link', () => {
    for (const hostName of ['José', '小明', 'Zoë Ng', 'Анна']) {
      const encoded = encodeChallenge(makeChallengeData({ hostName }))!;
      expect(encoded).not.toContain('~~');
      // Nothing in the name can split the link apart
      expect(encoded.split('~')).toHaveLength(6);
      const result = decodeChallenge(encoded);
      expect(result.status).toBe('ok');
      if (result.status !== 'ok') continue;
      expect(result.data.hostName).toBe(hostName.replace(/\s+/g, '_'));
    }
  });

  it('decodes a name that arrives already decoded (from a deep link)', () => {
    const encoded = encodeChallenge(makeChallengeData({ hostName: 'José' }))!;
    const result = decodeChallenge(decodeURIComponent(encoded));
    expect(result.status === 'ok' && result.data.hostName).toBe('José');
  });

  it('still drops separators and symbols', () => {
    const encoded = encodeChallenge(makeChallengeData({ hostName: 'a~b.c%d!' }))!;
    const result = decodeChallenge(encoded);
    expect(result.status === 'ok' && result.data.hostName).toBe('abcd');
  });

  it('cuts long names by letter, never in half', () => {
    const encoded = encodeChallenge(makeChallengeData({ hostName: '😀'.repeat(3) + '字'.repeat(20) }))!;
    const result = decodeChallenge(encoded);
    expect(result.status === 'ok' && Array.from(result.data.hostName).length).toBe(15);
  });

  it('gives host and friend the same short code', () => {
    const data = makeChallengeData({ hostName: '小明' });
    const result = decodeChallenge(encodeChallenge(data)!);
    expect(result.status === 'ok' && generateShortCode(result.data)).toBe(generateShortCode(data));
  });

  it('keeps names in responses', () => {
    const encoded = encodeResponse({ recipientName: 'José', shortCode: 'ABCDEF', recipientScore: 3, totalFlags: 5 });
    const result = decodeResponse(encoded);
    expect(result.status === 'ok' && result.data.recipientName).toBe('José');
  });

  it('rejects a broken escape', () => {
    expect(decodeChallenge('Jos%E9~1~15~USFR~2~100').status).toBe('invalid');
  });
});

describe('daily share names', () => {
  it('keeps a name in any script', () => {
    const result = decodeDailyShare(encodeDailyShare({ name: 'Zoë', date: '2026-12-01', score: 7, totalTimeMs: 51200 }));
    expect(result.status === 'ok' && result.data.name).toBe('Zoë');
    // Older links still read
    expect(decodeDailyShare('D~Sam~2026-12-01~7~512').status).toBe('ok');
  });
});

describe('challenge share card', () => {
  const results = [{ correct: true, timeMs: 12_700 }, { correct: true, timeMs: 2_200 }, { correct: false, timeMs: 1_900 }];
  it('shows a pace per answer', () => {
    expect(generateChallengeShareCard(results, 'Ana', 'https://flagthat.app/c/ABCDEF', 'medium')).toContain('5.6s avg');
  });
  it('shows the round time for Name them all', () => {
    const card = generateChallengeShareCard(results, 'Ana', 'https://flagthat.app/c/ABCDEF', 'list');
    expect(card).toContain('16.8s total');
    expect(card).not.toContain('avg');
  });
});
