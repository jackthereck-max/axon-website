import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { RouterContext, normalise, useRouter } from './context';

/**
 * A small router, written rather than installed.
 *
 * The site needs eleven routes, client-side transitions, and a static HTML file
 * per route so Netlify can serve every URL directly and detect the forms. That
 * is a narrow set of requirements, and a routing library would bring a resolver,
 * nested layouts, loaders and a matcher for none of them. This is the whole
 * behaviour the site actually uses:
 *
 *   - `<Link>` intercepts left clicks and pushes history
 *   - back and forward work through `popstate`
 *   - the document title and description update per route
 *   - scroll goes to the top on a push, and is restored on a pop
 *   - focus moves to the new page's heading, so keyboard users are not left
 *     halfway down the previous document
 *   - the route change is announced to screen readers
 *   - the View Transitions API animates the swap where the browser has it
 *
 * There is no route matching beyond an exact path plus one dynamic segment for
 * notes, because there is nothing else to match.
 */

interface StartViewTransition {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
}

interface Props {
  /** The path to render. Supplied at build time; read from the URL in the browser. */
  initialPath: string;
  children: ReactNode;
}

export function Router({ initialPath, children }: Props) {
  const [path, setPath] = useState(initialPath);
  const [navigating, setNavigating] = useState(false);
  /** Scroll offsets by history key, so a back button returns to where it left. */
  const scrollPositions = useRef(new Map<string, number>());
  const skipScrollRef = useRef(false);

  const apply = useCallback((next: string) => {
    const doc = document as Document & StartViewTransition;

    // The View Transitions API gives a real cross-fade between two documents
    // for free. Where it is missing the swap is instant, which is correct: a
    // hand-rolled fallback that hides the new page while animating would make
    // the site slower for the browsers that can least afford it.
    //
    // It is skipped when the document is hidden, because the browser cannot
    // capture a snapshot of a page it is not painting and rejects the
    // transition. Under reduced motion it is skipped too: a cross-fade between
    // two full pages is exactly the kind of movement that setting asks not to
    // see.
    const canTransition =
      typeof doc.startViewTransition === 'function' &&
      !document.hidden &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canTransition) {
      setPath(next);
      return;
    }

    setNavigating(true);
    const transition = doc.startViewTransition!(() => {
      setPath(next);
    });

    // `finished` rejects when a transition is interrupted by the next one,
    // which is normal during fast navigation and is not an error. Swallowing it
    // here is what keeps the console clean; the DOM update has already happened
    // either way.
    void transition.finished.catch(() => undefined).then(() => setNavigating(false));
  }, []);

  const navigate = useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const next = normalise(to);
      const hash = to.includes('#') ? to.slice(to.indexOf('#')) : '';

      if (next === normalise(window.location.pathname)) {
        // Same page. Only the hash, if any, has anything to do.
        if (hash) window.location.hash = hash;
        return;
      }

      // Remember where we were, so coming back lands in the right place.
      scrollPositions.current.set(window.history.state?.key ?? 'initial', window.scrollY);

      const key = String(Date.now());
      if (options?.replace) {
        window.history.replaceState({ key }, '', to);
      } else {
        window.history.pushState({ key }, '', to);
      }

      apply(next);
    },
    [apply],
  );

  // Back and forward.
  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const next = normalise(window.location.pathname);
      const key = (event.state as { key?: string } | null)?.key;
      const remembered = key ? scrollPositions.current.get(key) : undefined;

      // A pop restores the previous scroll offset rather than jumping to the
      // top, which is what a browser does for a real document.
      if (remembered !== undefined) {
        skipScrollRef.current = true;
        requestAnimationFrame(() => window.scrollTo(0, remembered));
      }

      apply(next);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [apply]);

  // The browser's own scroll restoration fights ours on a client-side push.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      const previous = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      return () => {
        window.history.scrollRestoration = previous;
      };
    }
    return undefined;
  }, []);

  // Scroll to the top of a newly pushed page, but never on a restore.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (skipScrollRef.current) {
      skipScrollRef.current = false;
      return;
    }
    window.scrollTo(0, 0);
  }, [path]);

  const value = useMemo(() => ({ path, navigate, navigating }), [path, navigate, navigating]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

interface LinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  /** Applied in addition to `className` when this link points at the current page. */
  activeClassName?: string;
  onClick?: () => void;
  'aria-label'?: string;
}

/**
 * An in-app link.
 *
 * It is a real `<a href>` with a real URL, so it opens in a new tab, can be
 * copied, is crawlable and works with JavaScript off. The click handler is only
 * an enhancement on top of that.
 */
export function Link({
  to,
  children,
  className,
  activeClassName,
  onClick,
  'aria-label': ariaLabel,
}: LinkProps) {
  const { path, navigate } = useRouter();
  const target = normalise(to);
  const active = target === path || (target !== '/' && path.startsWith(`${target}/`));

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Modified clicks belong to the browser: new tab, new window, download.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.button !== 0) return;

    event.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a
      href={to}
      className={[className, active && activeClassName].filter(Boolean).join(' ')}
      aria-current={active ? 'page' : undefined}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
