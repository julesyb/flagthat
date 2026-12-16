import { allListSpecs, buildList, guessList, listCode, listGaps, pickList, specFromCode, LIST_MIN, LIST_MAX, LIST_KINDS, LIST_LANGUAGES, LIST_GROUPS } from '../listGame';
import { encodeChallenge, decodeChallenge } from '../challengeCode';

describe('Name them all lists', () => {
  it('only offers lists of a playable size, of every kind', () => {
    const specs = allListSpecs();
    expect(specs.length).toBeGreaterThan(50);
    for (const kind of LIST_KINDS) expect(specs.some((s) => s.kind === kind)).toBe(true);
    for (const s of specs) {
      const list = buildList(s)!;
      expect(list.answers.length).toBeGreaterThanOrEqual(LIST_MIN);
      expect(list.answers.length).toBeLessThanOrEqual(LIST_MAX);
      expect(new Set(list.answers).size).toBe(list.answers.length);
      expect(list.prompt).not.toMatch(/\{|\}/);
    }
  });

  it('round-trips every code', () => {
    for (const s of allListSpecs()) expect(specFromCode(listCode(s))).toEqual(s);
    expect(specFromCode(9001)).toBeNull();
  });

  it('builds the lists from the data', () => {
    const j = buildList({ kind: 'letter', param: 9 })!;
    expect(j.answers).toEqual(expect.arrayContaining(['jm', 'jp', 'jo']));
    const brazil = buildList(specFromCode(listCode({ kind: 'borders', param: (1 * 26) + 17 }))!)!;
    expect(brazil.prompt).toContain('Brazil');
    expect(brazil.answers).toContain('ar');
    expect(brazil.answers).not.toContain('cl');
  });

  it('accepts a name spelled out, or a slip on Enter, and nothing else', () => {
    const list = buildList({ kind: 'letter', param: 9 })!;
    expect(guessList(list, new Set(), 'Jamaica', true)).toEqual({ status: 'found', id: 'jm' });
    expect(guessList(list, new Set(), 'Jamaca', true)).toBeNull();
    expect(guessList(list, new Set(), 'Jamaca')).toEqual({ status: 'found', id: 'jm' });
    expect(guessList(list, new Set(['jm']), 'Jamaica')).toEqual({ status: 'already', id: 'jm' });
    expect(guessList(list, new Set(), 'France')).toEqual({ status: 'notOnList' });
    expect(guessList(list, new Set(), 'Banana')).toEqual({ status: 'notOnList' });
  });

  it('waits for Enter when a longer name could still follow ("Niger" may be "Nigeria")', () => {
    const n = buildList({ kind: 'letter', param: 13 })!;
    expect(guessList(n, new Set(), 'Niger', true)).toBeNull();
    expect(guessList(n, new Set(), 'Niger')).toEqual({ status: 'found', id: 'ne' });
    expect(guessList(n, new Set(), 'Nigeria', true)).toEqual({ status: 'found', id: 'ng' });
  });

  it('takes a slip on Enter as the nearest name on the list', () => {
    const benin = allListSpecs(['borders']).map((spec) => buildList(spec)).find((l) => l?.prompt.includes('Benin'))!;
    expect(benin.answers).toEqual(expect.arrayContaining(['ne', 'ng']));
    expect(guessList(benin, new Set(), 'Nigera')).toEqual({ status: 'found', id: 'ng' });
    expect(guessList(benin, new Set(), 'Nigerr')).toEqual({ status: 'found', id: 'ne' });
  });

  it('picks a list not played lately', () => {
    const first = pickList('landlocked', [], () => 0)!;
    const next = pickList('landlocked', [first.code], () => 0)!;
    expect(next.code).not.toBe(first.code);
  });

  it('once every list is played, deals one of the older half', () => {
    const codes = allListSpecs(['landlocked']).map(listCode);
    // Oldest first: the newest half never comes straight back
    const newer = new Set(codes.slice(Math.ceil(codes.length / 2)));
    for (const r of [0, 0.3, 0.6, 0.99]) {
      expect(newer.has(pickList('landlocked', codes, () => r)!.code)).toBe(false);
    }
  });

  it('travels in a challenge link with the host order', () => {
    const list = pickList('borders', [], () => 0.5)!;
    const code = encodeChallenge({
      hostName: 'Sam', mode: 'list', timeLimit: 15, flagIds: list.answers, seed: list.code,
      hostResults: list.answers.map((_, i) => ({ correct: i % 2 === 0, timeMs: 1000 })),
    })!;
    const back = decodeChallenge(code);
    expect(back.status).toBe('ok');
    if (back.status !== 'ok') return;
    const again = buildList(specFromCode(back.data.seed!)!, back.data.flagIds)!;
    expect(again.answers).toEqual(list.answers);
    expect(again.prompt).toBe(list.prompt);
  });
});

describe('capital, language and group lists', () => {
  it('each new kind has at least ten playable lists', () => {
    for (const kind of ['capital', 'language', 'group'] as const) {
      expect(allListSpecs([kind]).length).toBeGreaterThanOrEqual(10);
    }
  });

  it('every language and group list is playable and names real countries', () => {
    for (const kind of ['language', 'group'] as const) {
      const all = kind === 'language' ? LIST_LANGUAGES : LIST_GROUPS;
      // A retired list (too few countries left to play) keeps its place but is never dealt
      expect(allListSpecs([kind])).toHaveLength(all.filter((e) => !('retired' in e && e.retired)).length);
      all.forEach((entry, i) => {
        if ('retired' in entry && entry.retired) return;
        const list = buildList({ kind, param: i });
        expect(list?.answers.length).toBe(new Set(entry.ids).size);
      });
    }
  });

  it('round-trips through a code', () => {
    const list = buildList({ kind: 'group', param: 4 });
    expect(list && specFromCode(list.code)).toEqual({ kind: 'group', param: 4 });
  });
});

describe('Name them all round time', () => {
  it('times each name from the one before, so the round adds up to the last name', () => {
    const foundAt = new Map([['jp', 1_000 + 12_000], ['jm', 1_000 + 4_000], ['jo', 1_000 + 30_000]]);
    const gaps = listGaps(foundAt, 1_000);
    expect(gaps.get('jm')).toBe(4_000);
    expect(gaps.get('jp')).toBe(8_000);
    expect(gaps.get('jo')).toBe(18_000);
    expect([...gaps.values()].reduce((s, g) => s + g, 0)).toBe(30_000);
    expect(listGaps(new Map(), 1_000).size).toBe(0);
  });
});
