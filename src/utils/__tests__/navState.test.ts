import type { NavigationState } from '@react-navigation/native';
import { markResultsRestored } from '../navState';

const state = {
  key: 'stack', index: 2, routeNames: ['Home', 'Game', 'Results'], type: 'stack', stale: false,
  routes: [
    { key: 'h', name: 'Home' },
    { key: 'g', name: 'Game', params: { config: { mode: 'easy' } } },
    { key: 'r', name: 'Results', params: { results: [], config: { mode: 'easy' } } },
  ],
} as unknown as NavigationState;

describe('markResultsRestored', () => {
  it('marks every Results screen restored and keeps its params', () => {
    const out = markResultsRestored(state) as NavigationState;
    expect(out.routes[2].params).toEqual({ results: [], config: { mode: 'easy' }, restored: true });
  });

  it('leaves other screens and the original state alone', () => {
    const out = markResultsRestored(state) as NavigationState;
    expect(out.routes[1]).toEqual(state.routes[1]);
    expect(out.routes[0]).toEqual(state.routes[0]);
    expect(state.routes[2].params).not.toHaveProperty('restored');
  });

  it('passes no state through as none', () => {
    expect(markResultsRestored(undefined)).toBeUndefined();
  });

  it('reaches Results inside a nested navigator', () => {
    const nested = { ...state, routes: [{ key: 'tabs', name: 'Home', state: { ...state, key: 'inner' } }] } as unknown as NavigationState;
    const out = markResultsRestored(nested) as NavigationState;
    expect((out.routes[0].state as NavigationState).routes[2].params).toHaveProperty('restored', true);
  });
});
