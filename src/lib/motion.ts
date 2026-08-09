import type gsapType from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

/**
 * The motion stack, loaded on demand.
 *
 * GSAP, ScrollTrigger and Lenis are all dynamically imported so none of them
 * are in the critical path. Nothing here runs until after first paint, and
 * nothing here is required for the page to be readable, navigable or
 * submittable. If any of it fails to load the site is simply static.
 */

export interface MotionKit {
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}

let kitPromise: Promise<MotionKit> | null = null;

export function loadMotion(): Promise<MotionKit> {
  kitPromise ??= (async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    gsap.registerPlugin(ScrollTrigger);
    return { gsap, ScrollTrigger };
  })();
  return kitPromise;
}

/** Long deceleration, no overshoot. Matches --ease-out in tokens.css. */
export const EASE = 'power3.out';
export const EASE_SOFT = 'power2.out';

/* -------------------------------------------------------------------------- */
/* Smooth scroll                                                              */
/* -------------------------------------------------------------------------- */

interface LenisLike {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: string | number | HTMLElement, options?: Record<string, unknown>) => void;
  on: (event: string, handler: () => void) => void;
}

let lenis: LenisLike | null = null;

/**
 * Starts Lenis and hands its frame loop to GSAP's ticker, so smooth scroll and
 * every ScrollTrigger advance on the same clock. Two independent loops is the
 * usual cause of scroll-linked animation jitter.
 *
 * Native scrolling is never blocked: Lenis eases the scroll position but the
 * wheel, touch, keyboard and scrollbar all still move the page immediately and
 * can interrupt at any time. There is no scrolljacking and no pinned section
 * that traps the visitor.
 */
export async function startSmoothScroll(): Promise<() => void> {
  const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
    import('lenis'),
    loadMotion(),
  ]);

  const instance = new Lenis({
    duration: 1.05,
    // Steep-in, long-out. Catches up quickly then settles without float.
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    // Touch devices keep their native scroll entirely.
    syncTouch: false,
    touchMultiplier: 1,
  }) as unknown as LenisLike;

  lenis = instance;

  instance.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

/** The fixed header's height, read from the token rather than hardcoded. */
function headerOffset(): number {
  const root = document.documentElement;
  const raw = getComputedStyle(root).getPropertyValue('--header-h').trim();
  const rem = parseFloat(getComputedStyle(root).fontSize) || 16;
  const value = parseFloat(raw);
  if (Number.isNaN(value)) return 72;
  return raw.endsWith('rem') ? value * rem : value;
}

/**
 * Scrolls to an in-page anchor through Lenis when it is running, and falls back
 * to the browser's own behaviour when it is not.
 *
 * Everything that moves the page to an anchor has to come through here. Lenis
 * owns the scroll position while it is running, so a native jump (which is what
 * the browser does for `location.hash = '#x'`, for a pasted URL, and for the
 * back button) gets overwritten by Lenis's next frame and the page simply does
 * not move. Routing every anchor through the one function is what stops the two
 * fighting.
 */
export function scrollToAnchor(hash: string, immediate = false): void {
  if (hash.length < 2) return;

  let target: Element | null;
  try {
    target = document.querySelector(hash);
  } catch {
    // A hash that is not a valid selector is not ours to handle.
    return;
  }
  if (!target) return;

  const offset = -headerOffset() - 8;

  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { offset, immediate });
  } else if (immediate) {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: 'auto' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Makes `#anchor` URLs work while Lenis is running.
 *
 * Covers the three cases a click handler does not: a hash typed or pasted into
 * the address bar, a hash link from another page, and the back and forward
 * buttons moving between anchors.
 */
export function watchHashNavigation(): () => void {
  const onHashChange = () => scrollToAnchor(window.location.hash);
  window.addEventListener('hashchange', onHashChange);

  // A hash present at load has already been jumped to natively, before Lenis
  // existed and before the below-the-fold sections had their final height.
  // Re-anchor once, without animation, so the landing position is correct.
  if (window.location.hash.length > 1) {
    requestAnimationFrame(() => scrollToAnchor(window.location.hash, true));
  }

  return () => window.removeEventListener('hashchange', onHashChange);
}

/* -------------------------------------------------------------------------- */
/* Split text                                                                 */
/* -------------------------------------------------------------------------- */

const SPLIT_DONE = 'data-split';

/**
 * Splits an element's text into per-word spans so the words can be staggered
 * independently.
 *
 * The words are wrapped in an overflow-hidden line box, so they rise out of a
 * mask rather than fading in place.
 *
 * Returns the word elements, or null when the element has already been split or
 * has no text to split.
 */
export function splitWords(element: HTMLElement): HTMLElement[] | null {
  if (element.hasAttribute(SPLIT_DONE)) return null;

  const text = element.textContent?.trim();
  if (!text) return null;

  // The original text is kept for assistive technology, because a heading
  // chopped into per-word spans is announced badly by some screen readers.
  const label = document.createElement('span');
  label.className = 'visually-hidden';
  label.textContent = text;

  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');

  const words: HTMLElement[] = [];

  const parts = text.split(/\s+/);

  parts.forEach((word, index) => {
    const mask = document.createElement('span');
    mask.style.display = 'inline-block';
    mask.style.overflow = 'hidden';
    mask.style.verticalAlign = 'top';
    // A descender-safe mask. Without the padding the tails of g, y and p are
    // clipped once the word has landed.
    mask.style.paddingBottom = '0.12em';
    mask.style.marginBottom = '-0.12em';

    const inner = document.createElement('span');
    inner.style.display = 'inline-block';
    inner.style.willChange = 'transform, opacity';
    inner.textContent = word;

    mask.append(inner);
    visual.append(mask);

    // A real space between the masks, not inside them. Inline-block elements
    // with no whitespace between them give the browser nowhere to break, so
    // without this the headline renders as one unwrappable line.
    if (index < parts.length - 1) visual.append(document.createTextNode(' '));

    words.push(inner);
  });

  element.replaceChildren(label, visual);
  element.setAttribute(SPLIT_DONE, 'true');

  return words;
}
