import { useEffect, type RefObject } from 'react';
import { setupGsap, EASE } from '../lib/motion';

interface RevealOptions {
  reducedMotion: boolean;
  /** Stagger between siblings, in seconds. */
  stagger?: number;
  /** Vertical travel in pixels. Kept small so text arrives rather than flies. */
  distance?: number;
}

/**
 * Reveals `[data-reveal]` elements inside a container as it enters the
 * viewport.
 *
 * The starting state is written by this hook, not by CSS, so if JavaScript
 * never runs the content is simply visible. Under reduced motion the hook does
 * nothing at all and every element keeps its natural state.
 *
 * Reveals are masked fades of 300 to 600ms. Paragraphs move as blocks, never
 * letter by letter.
 */
export function useReveal(
  containerRef: RefObject<HTMLElement | null>,
  { reducedMotion, stagger = 0.08, distance = 18 }: RevealOptions,
): void {
  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    const targets = container.querySelectorAll<HTMLElement>('[data-reveal]');
    if (targets.length === 0) return;

    const gsap = setupGsap();
    let started = false;

    // gsap.context scopes every tween and trigger created inside it so a single
    // revert() cleans up correctly under React strict mode double-mounting.
    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: distance });

      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.56,
        ease: EASE,
        stagger,
        onStart: () => {
          started = true;
        },
        scrollTrigger: {
          trigger: container,
          start: 'top 78%',
          once: true,
        },
      });
    }, container);

    // Hiding content in order to reveal it means a stalled animation frame
    // clock would leave the section permanently blank. This watches for the
    // section reaching the viewport and, if the reveal still has not run a
    // moment later, drops the animation and shows the content. When
    // ScrollTrigger is healthy it always wins this race and the watcher
    // removes itself without touching anything.
    let armed = 0;

    const teardown = () => {
      window.removeEventListener('scroll', check);
      window.clearTimeout(armed);
    };

    const check = () => {
      if (started) {
        teardown();
        return;
      }
      if (armed) return;

      const rect = container.getBoundingClientRect();
      if (rect.top >= window.innerHeight || rect.bottom <= 0) return;

      armed = window.setTimeout(() => {
        if (!started) gsap.set(targets, { clearProps: 'opacity,transform' });
        teardown();
      }, 1200);
    };

    window.addEventListener('scroll', check, { passive: true });
    check();

    return () => {
      teardown();
      ctx.revert();
    };
  }, [containerRef, reducedMotion, stagger, distance]);
}
