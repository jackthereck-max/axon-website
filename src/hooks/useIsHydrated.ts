import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False during the build-time render and the first client render, true after
 * hydration.
 *
 * Used to build controls that are progressively enhanced: render the state that
 * works without JavaScript, then switch to the interactive one once React has
 * taken over. Going through `useSyncExternalStore` rather than setting state in
 * an effect means the change is part of hydration rather than a second render
 * pass afterwards.
 */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
