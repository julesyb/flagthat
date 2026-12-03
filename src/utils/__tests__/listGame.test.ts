import { allListSpecs, buildList, guessList, listCode, pickList, specFromCode, LIST_MIN, LIST_MAX, LIST_KINDS } from '../listGame';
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

  it('picks a list not played lately', () => {
    const first = pickList('landlocked', [], () => 0)!;
    const next = pickList('landlocked', [first.code], () => 0)!;
    expect(next.code).not.toBe(first.code);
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
