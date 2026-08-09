import { useEffect } from 'react';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { GrainOverlay } from '../components/GrainOverlay';
import { Axon01Page } from '../pages/Axon01Page';
import { DevelopmentPage } from '../pages/DevelopmentPage';
import { EarlyAccessPage } from '../pages/EarlyAccessPage';
import { FaqPage } from '../pages/FaqPage';
import { HomePage } from '../pages/HomePage';
import { LegalPage } from '../pages/LegalPage';
import { NoteArticlePage } from '../pages/NoteArticlePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { NotesPage } from '../pages/NotesPage';
import { StoryPage } from '../pages/StoryPage';
import { ThankYouPage } from '../pages/ThankYouPage';
import { privacy, terms } from '../content/axonContent';
import { noteBySlug } from '../content/notes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { RouteAnnouncer } from '../router/RouteAnnouncer';
import { Router } from '../router/Router';
import { usePath } from '../router/context';
import { NOTE_ROUTE_PREFIX, routeMeta } from '../router/routes';
import { startSmoothScroll } from '../lib/motion';

/**
 * AXON.
 *
 * Eleven routes plus one article route, each prerendered to its own static HTML
 * file at build time and then taken over by the client router. That means every
 * URL is a real file Netlify can serve directly and Netlify's form detector can
 * scan, and navigation between them is still instant and animated once the
 * bundle has loaded.
 *
 * Pages are not code-split. They are almost entirely markup, the whole app is
 * around 25 KB gzipped, and splitting would mean a network round trip on every
 * route change plus a lazy boundary to reconcile against prerendered HTML. One
 * cached bundle that makes every subsequent navigation instant is the better
 * trade at this size. The motion stack is a different matter and is still
 * dynamically imported.
 */

interface ResolvedPage {
  element: React.ReactNode;
  title: string;
}

function resolve(path: string, reducedMotion: boolean): ResolvedPage {
  const meta = routeMeta(path);

  if (path.startsWith(NOTE_ROUTE_PREFIX)) {
    const note = noteBySlug(path.slice(NOTE_ROUTE_PREFIX.length));
    if (note) {
      return {
        element: <NoteArticlePage note={note} reducedMotion={reducedMotion} />,
        title: `${note.title} | AXON notes`,
      };
    }
  }

  const title = meta?.title ?? 'Page not found | AXON';

  switch (path) {
    case '/':
      return { element: <HomePage reducedMotion={reducedMotion} />, title };
    case '/axon-01':
      return { element: <Axon01Page reducedMotion={reducedMotion} />, title };
    case '/story':
      return { element: <StoryPage reducedMotion={reducedMotion} />, title };
    case '/development':
      return { element: <DevelopmentPage reducedMotion={reducedMotion} />, title };
    case '/notes':
      return { element: <NotesPage reducedMotion={reducedMotion} />, title };
    case '/early-access':
      return { element: <EarlyAccessPage reducedMotion={reducedMotion} />, title };
    case '/faq':
      return { element: <FaqPage reducedMotion={reducedMotion} />, title };
    case '/thank-you':
      return { element: <ThankYouPage reducedMotion={reducedMotion} />, title };
    case '/privacy':
      return { element: <LegalPage document={privacy} reducedMotion={reducedMotion} />, title };
    case '/terms':
      return { element: <LegalPage document={terms} reducedMotion={reducedMotion} />, title };
    default:
      return { element: <NotFoundPage />, title };
  }
}

function Shell() {
  const path = usePath();
  const reducedMotion = useReducedMotion();
  const { element, title } = resolve(path, reducedMotion);

  // Smooth scroll is an enhancement and nothing depends on it. Under reduced
  // motion Lenis is never started, so the browser's own scrolling is left
  // completely alone.
  useEffect(() => {
    if (reducedMotion) return;

    let stop: (() => void) | undefined;
    let cancelled = false;

    void startSmoothScroll().then((teardown) => {
      if (cancelled) teardown();
      else stop = teardown;
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [reducedMotion]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <GrainOverlay />
      <RouteAnnouncer title={title} />
      <SiteHeader />

      <main id="main" key={path}>
        {element}
      </main>

      <SiteFooter />
    </>
  );
}

export default function App({ path }: { path: string }) {
  return (
    <Router initialPath={path}>
      <Shell />
    </Router>
  );
}
