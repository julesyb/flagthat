// The package ships as ES modules only; its TypeScript source runs under ts-jest
import { getStateFromPath } from '../../../node_modules/@react-navigation/core/src/getStateFromPath';
import { getPathFromState } from '../../../node_modules/@react-navigation/core/src/getPathFromState';
import { linking } from '../linking';

type Options = Parameters<typeof getStateFromPath>[1];
const options = linking.config as unknown as Options;

/** The route a path opens, with its params. */
function routeOf(path: string) {
  const state = getStateFromPath(path, options);
  const route = state?.routes[state.routes.length - 1];
  return { name: route?.name, params: route?.params as Record<string, unknown> | undefined };
}

function pathOf(name: string, params?: object) {
  return getPathFromState({ routes: [{ name, params }] } as Parameters<typeof getPathFromState>[0], options as Parameters<typeof getPathFromState>[1]);
}

describe('linking', () => {
  const challenge = { mode: 'easy', flags: ['fr', 'de'], hostName: 'Ana', hostResults: [] };

  it('leaves a friend challenge out of a game URL, and a reload plays without it', () => {
    const path = pathOf('Game', { config: { mode: 'easy', category: 'all', questionCount: 10 }, challenge });
    expect(path).not.toContain('object');
    const back = routeOf(path);
    expect(back.name).toBe('Game');
    expect(back.params?.config).toEqual({ mode: 'easy', category: 'all', questionCount: 10 });
    expect(back.params?.challenge).toBeUndefined();
  });

  it('keeps the GeoFacts quiz settings and drops its challenge', () => {
    const path = pathOf('GeoFacts', { difficulty: 'hard', questionCount: 12, challenge, hostChallenge: true });
    expect(path).not.toContain('object');
    const back = routeOf(path);
    expect(back.name).toBe('GeoFacts');
    expect(back.params?.questionCount).toBe(12);
    expect(back.params?.difficulty).toBe('hard');
    expect(back.params?.challenge).toBeUndefined();
    expect(back.params?.hostChallenge).toBeUndefined();
  });

  it.each([
    ['Stats', '/stats'],
    ['Settings', '/settings'],
    ['Browse', '/browse'],
    ['GameSetup', '/games'],
    ['Atlas', '/atlas'],
  ])('%s has its own path', (name, path) => {
    expect(pathOf(name)).toBe(path);
    expect(routeOf(path).name).toBe(name);
  });

  it('opens a country by id and drops an unknown one', () => {
    expect(pathOf('Country', { id: 'fr' })).toBe('/country/fr');
    expect(routeOf('/country/fr').params?.id).toBe('fr');
    expect(routeOf('/country/zz-nope').params?.id).toBe('');
  });

  it('keeps the Results refresh URL independent of round data', () => {
    const path = pathOf('Results', { results: [{ correct: true }], config: { mode: 'easy' } });
    expect(path).toContain('results=');
    expect(path).toContain('config=');
    expect(path).not.toContain('correct');
    const route = routeOf(path);
    expect(route.name).toBe('Results');
    expect(route.params?.results).toBeUndefined();
    expect(route.params?.config).toBeUndefined();
  });

  it('reads Games with friends back as a boolean', () => {
    expect(routeOf('/games?withFriends=true').params?.withFriends).toBe(true);
  });

  it('reads a live PIN in any case', () => {
    expect(routeOf('l/abcde')).toMatchObject({ name: 'Live', params: { pin: 'ABCDE' } });
    expect(routeOf('l/AbCdE')).toMatchObject({ name: 'Live', params: { pin: 'ABCDE' } });
    expect(routeOf('l/ABCDE')).toMatchObject({ name: 'Live', params: { pin: 'ABCDE' } });
  });
});
