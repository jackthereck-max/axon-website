import { useEffect } from 'react';
import { DevelopmentSection } from '../components/DevelopmentSection';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { FormulationSection } from '../components/FormulationSection';
import { FounderSection } from '../components/FounderSection';
import { GrainOverlay } from '../components/GrainOverlay';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ProductSection } from '../components/ProductSection';
import { ProductTheatre } from '../components/ProductTheatre';
import { RecognitionSection } from '../components/RecognitionSection';
import { RitualSection } from '../components/RitualSection';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { startSmoothScroll, watchHashNavigation } from '../lib/motion';

/**
 * AXON, one scrolling page.
 *
 * The rhythm, in order: light clarity, human story, laboratory precision, dark
 * product drama, light simplicity. The visitor should never scroll half a
 * viewport without either learning something or watching something change.
 *
 *   1  Hero              light   the product, the promise, the signup
 *   2  Recognition       light   the shelf they already own, clearing
 *   3  Founder           light   why this exists, at full size
 *   4  Formulation loop  cool    what is actually happening right now
 *   5  Product theatre   dark    the object, alone, lit
 *   6  The brief         light   what the product is being developed to do
 *   7  The routine       white   three words
 *   8  Progress          light   where development honestly is
 *   9  Early access      dark    the ask
 *  10  FAQ and footer    light   the rest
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

  // Hash URLs, the back button and forward button. Registered whether or not
  // smooth scroll is running, because the fixed header still has to be cleared
  // when it is not.
  useEffect(watchHashNavigation, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <GrainOverlay />
      <Header />

      <main id="main">
        <Hero />
        <RecognitionSection reducedMotion={reducedMotion} />
        <FounderSection reducedMotion={reducedMotion} />
        <FormulationSection reducedMotion={reducedMotion} />
        <ProductTheatre reducedMotion={reducedMotion} />
        <ProductSection reducedMotion={reducedMotion} />
        <RitualSection reducedMotion={reducedMotion} />
        <DevelopmentSection reducedMotion={reducedMotion} />
        <EarlyAccessSection reducedMotion={reducedMotion} />
        <FaqSection reducedMotion={reducedMotion} />
      </main>

      <Footer />
    </>
  );
}
