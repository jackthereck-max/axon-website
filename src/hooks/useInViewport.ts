import { useEffect, useState, type RefObject } from 'react';

/**
 * Reports when an element first comes near the viewport.
 *
 * Used to defer the WebGL canvas and other heavy media until the shell around
 * them is on screen, so meaningful text and the primary call to action never
 * wait on three.js.
 */
export function useInViewport(
  ref: RefObject<Element | null>,
  { rootMargin = '200px', once = true }: { rootMargin?: string; once?: boolean } = {},
): boolean {
  // Without IntersectionObserver there is nothing to wait for, so the content
  // starts visible rather than never arriving.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, once]);

  return inView;
}
