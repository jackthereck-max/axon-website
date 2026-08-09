import { useEffect, type RefObject } from 'react';
import { loadMotion, splitWords, EASE } from '../lib/motion';

interface RevealOptions {
  reducedMotion: boolean;
  /** Stagger between siblings, in seconds. */
  stagger?: number;
  /** Vertical travel in pixels. Small, so text arrives rather than flies. */
  distance?: number;
}

/**
 * Animates a section as it enters the viewport.
 *
 * Two opt-in attributes, both scoped to the container:
 *
 *   [data-reveal]       fades and rises, staggered against its siblings
 *   [data-reveal-text]  splits into words which rise out of a mask
 *
 * Start states are written here in JavaScript, never in CSS, so a visitor
 * without JavaScript sees finished content rather than an empty page. Under
 * reduced motion the hook returns immediately and nothing is ever hidden.
 *
 * Transform and opacity only. No layout property is animated anywhere.
 */
export function useReveal(
  containerRef: RefObject<HTMLElement | null>,
  { reducedMotion, stagger = 0.08, distance = 20 }: RevealOptions,
): void {
  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;

      const blocks = container.querySelectorAll<HTMLElement>('[data-reveal]');
      const headings = container.querySelectorAll<HTMLElement>('[data-reveal-text]');
      if (blocks.length === 0 && headings.length === 0) return;

      let started = false;
      // Everything this hook hides, tracked by reference. The failsafe below
      // needs the actual word elements, which no selector can reliably reach
      // once they are nested inside their masks.
      const hidden: HTMLElement[] = [...blocks];

      // gsap.context scopes every tween and trigger created inside it, so one
      // revert() cleans up correctly under React strict mode double-mounting.
      const ctx = gsap.context(() => {
        for (const heading of headings) {
          const words = splitWords(heading);
          if (!words) continue;

          hidden.push(...words);
          gsap.set(words, { yPercent: 115, opacity: 0 });
          gsap.to(words, {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: EASE,
            stagger: 0.045,
            onStart: () => {
              started = true;
            },
            scrollTrigger: { trigger: heading, start: 'top 85%', once: true },
          });
        }

        if (blocks.length > 0) {
          gsap.set(blocks, { opacity: 0, y: distance });
          gsap.to(blocks, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: EASE,
            stagger,
            onStart: () => {
              started = true;
            },
            scrollTrigger: { trigger: container, start: 'top 82%', once: true },
          });
        }
      }, container);

      // Hiding content in order to reveal it means a stalled frame clock would
      // leave the section permanently blank. This watches for the section
      // reaching the viewport and, if the reveal still has not run a moment
      // later, drops the animation and shows the content. When ScrollTrigger is
      // healthy it always wins the race and the watcher removes itself.
      let armed = 0;

      const teardown = () => {
        window.removeEventListener('scroll', check);
        window.clearTimeout(armed);
      };

      function check() {
        if (started) {
          teardown();
          return;
        }
        if (armed) return;

        const rect = container!.getBoundingClientRect();
        if (rect.top >= window.innerHeight || rect.bottom <= 0) return;

        armed = window.setTimeout(() => {
          if (!started) gsap.set(hidden, { clearProps: 'all' });
          teardown();
        }, 1500);
      }

      window.addEventListener('scroll', check, { passive: true });
      check();

      cleanup = () => {
        teardown();
        ctx.revert();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [containerRef, reducedMotion, stagger, distance]);
}
