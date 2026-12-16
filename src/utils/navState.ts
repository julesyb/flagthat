import type { NavigationState } from '@react-navigation/native';

/** A navigator's state, as far as this walk needs it: its routes, some holding a nested navigator. */
type StateLike = { routes: readonly { name: string; params?: object; state?: StateLike }[] };

/**
 * The stack as it stands, for drawing again after a language change. Every
 * Results screen in it is marked restored: it shows the same round, but its
 * round was already saved, posted and counted when it first opened, so none
 * of that happens twice.
 */
export function markResultsRestored(state: NavigationState | undefined): NavigationState | undefined {
  return state ? (mark(state as unknown as StateLike) as unknown as NavigationState) : undefined;
}

function mark(state: StateLike): StateLike {
  return {
    ...state,
    routes: state.routes.map((route) => ({
      ...route,
      ...(route.name === 'Results' && { params: { ...route.params, restored: true } }),
      ...(route.state && { state: mark(route.state) }),
    })),
  };
}
