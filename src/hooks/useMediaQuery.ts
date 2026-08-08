import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a media query without a render-loop or a resize listener.
 *
 * Returns `false` during any non-browser render so the first paint assumes the
 * conservative case: no hover, no fine pointer, no wide viewport.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = (onChange: () => void) => {
    if (typeof window === 'undefined' || !window.matchMedia) return () => {};
    const list = window.matchMedia(query);
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  };

  const getSnapshot = () => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** Desktop pointer. Gates the cursor response and other decorative motion. */
export function useHasFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}

/** Below this the layout is composed for a phone, not squeezed down from one. */
export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 47.9375rem)');
}

/** Tablet and below. Used to shed simultaneous motion layers. */
export function useIsCompact(): boolean {
  return useMediaQuery('(max-width: 63.9375rem)');
}
