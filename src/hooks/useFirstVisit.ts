import { useCallback, useState } from 'react';

const STORAGE_KEY = 'axon.intro.seen';

/** Private browsing and locked-down storage settings must not break the page. */
function readSeen(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeSeen(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    /* Storage unavailable. The intro simply plays again next time. */
  }
}

export interface FirstVisit {
  /** Whether the cinematic intro should mount at all. */
  shouldPlayIntro: boolean;
  /** Call when the intro finishes or is skipped. */
  markIntroSeen: () => void;
}

/**
 * Decides whether this visitor sees the opening film.
 *
 * The intro plays once and is then remembered, so a repeat visit lands
 * straight on the hero. Reduced motion skips it outright. `?intro=1` forces a
 * replay, which is how the intro gets demonstrated in a client review without
 * clearing browser storage.
 */
export function useFirstVisit(reducedMotion: boolean): FirstVisit {
  const [shouldPlayIntro, setShouldPlayIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;

    const params = new URLSearchParams(window.location.search);
    if (params.get('intro') === '1') return true;
    if (params.get('intro') === '0') return false;

    if (reducedMotion) return false;
    return !readSeen();
  });

  const markIntroSeen = useCallback(() => {
    writeSeen();
    setShouldPlayIntro(false);
  }, []);

  return { shouldPlayIntro, markIntroSeen };
}
