import { useEffect } from 'react';
import { GrainOverlay } from '../components/GrainOverlay';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { ProductSection } from '../components/ProductSection';
import { ProcessSection } from '../components/ProcessSection';
import { FounderSection } from '../components/FounderSection';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { FaqSection } from '../components/FaqSection';
import { TrustRow } from '../components/TrustRow';
import { Footer } from '../components/Footer';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { startSmoothScroll } from '../lib/motion';

/**
 * AXON, one scrolling page.
 *
 * The order answers the visitor's questions as they occur: what is this and
 * can I sign up, what exactly is the product, is it real and how far along,
 * who is behind it, what do I get for joining, and the things I am still
 * unsure about.
 *
 * There is no page-load gate. The hero, its copy and the email field are in the
 * served HTML and are usable before a single line of our JavaScript runs.
 */
export default function App() {
  const reducedMotion = useReducedMotion();

  // Smooth scroll is an enhancement and nothing depends on it. Under reduced
  // motion Lenis is never started at all, so the browser's own scrolling is
  // left completely alone.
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
      <Header />

      <main id="main">
        <Hero reducedMotion={reducedMotion} />
        <Marquee />
        <ProductSection reducedMotion={reducedMotion} />
        <ProcessSection reducedMotion={reducedMotion} />
        <FounderSection reducedMotion={reducedMotion} />
        <Marquee />
        <EarlyAccessSection reducedMotion={reducedMotion} />
        <FaqSection reducedMotion={reducedMotion} />
        <TrustRow />
      </main>

      <Footer />
    </>
  );
}
