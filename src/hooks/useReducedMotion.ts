import { useMediaQuery } from './useMediaQuery';

/**
 * True when the visitor has asked the system for less motion.
 *
 * Everywhere this is true the site must still deliver the whole story: the
 * intro is skipped, the hero renders from a static composition, parallax,
 * cursor response and scroll-linked rotation are removed, and every section,
 * fact and control stays available.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
