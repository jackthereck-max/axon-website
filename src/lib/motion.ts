import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

/**
 * Registers GSAP plugins exactly once.
 *
 * ScrollTrigger is only ever used to schedule and scrub. It never takes over
 * the wheel or touch input, so scrolling stays native and interruptible.
 */
export function setupGsap(): typeof gsap {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return gsap;
}

export { ScrollTrigger };

/** Long deceleration, no overshoot. Matches --ease-out in tokens.css. */
export const EASE = 'power3.out';
export const EASE_SOFT = 'power2.out';

/**
 * Recalculates trigger positions once fonts have settled, which is the usual
 * cause of a reveal firing at the wrong scroll position on first load.
 */
export function refreshAfterFonts(): void {
  if (typeof document === 'undefined' || !('fonts' in document)) return;
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}
