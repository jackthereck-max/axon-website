import { useEffect, useRef, useState } from 'react';
import { usePath } from './context';
import { ROUTES } from './routes';

/**
 * Everything a real page load gives a visitor for free, and a client-side route
 * change silently takes away.
 *
 * Three separate problems, all invisible to a mouse user and all disqualifying
 * for anyone else:
 *
 *   1. The document title never changes, so tab lists and history are useless
 *      and a screen reader announces the wrong page.
 *   2. Focus stays wherever the link was, which on a footer link means the next
 *      Tab press starts at the bottom of a page the visitor has not seen.
 *   3. Nothing is announced at all, so a screen-reader user has no idea the page
 *      changed.
 *
 * The live region is polite and carries only the page name. The heading is
 * focused with `preventScroll`, because the router has already decided where the
 * page should be scrolled to and focus must not overrule it.
 */
export function RouteAnnouncer({ title }: { title: string }) {
  const path = usePath();
  const [message, setMessage] = useState('');
  const first = useRef(true);

  useEffect(() => {
    const meta = ROUTES.find((route) => route.path === path);
    const description = meta?.description;

    document.title = title;

    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!tag && description) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.append(tag);
    }
    if (tag && description) tag.content = description;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = new URL(path, window.location.origin).href;

    // The first render is a real page load. The browser has already announced
    // it and focus is already at the top, so doing any of this again would only
    // interrupt.
    if (first.current) {
      first.current = false;
      return;
    }

    const heading = document.querySelector<HTMLElement>('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }

    // Cleared first, so navigating twice to routes with similar names still
    // produces a change the live region will announce.
    setMessage('');
    const timer = window.setTimeout(() => setMessage(`${title}. Page loaded.`), 60);
    return () => window.clearTimeout(timer);
  }, [path, title]);

  return (
    <div className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}
