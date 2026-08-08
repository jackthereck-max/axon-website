import { useCallback, useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { IntroFilm } from '../components/IntroFilm';
import { Hero } from '../components/Hero';
import { ProblemSection } from '../components/ProblemSection';
import { ProductBriefSection } from '../components/ProductBriefSection';
import { ProductObjectSection } from '../components/ProductObjectSection';
import { FounderSection } from '../components/FounderSection';
import { DevelopmentTimeline } from '../components/DevelopmentTimeline';
import { EvidencePromiseSection } from '../components/EvidencePromiseSection';
import { EarlyAccessSection } from '../components/EarlyAccessSection';
import { Footer } from '../components/Footer';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useFirstVisit } from '../hooks/useFirstVisit';
import { isReviewMode } from '../content/axonContent';
import { refreshAfterFonts } from '../lib/motion';

/**
 * AXON, one page.
 *
 * The order is the argument: a category that got noisy, one brief, one object,
 * the person who started it, the process he is actually in, what will be
 * published before any claim is made, and only then a way to stay in touch.
 */
export default function App() {
  const reducedMotion = useReducedMotion();
  const { shouldPlayIntro, markIntroSeen } = useFirstVisit(reducedMotion);
  const [review] = useState(isReviewMode);

  // A visitor who turns reduced motion on mid-sequence should be let out of it.
  useEffect(() => {
    if (reducedMotion && shouldPlayIntro) markIntroSeen();
  }, [reducedMotion, shouldPlayIntro, markIntroSeen]);

  useEffect(() => {
    document.documentElement.dataset.review = String(review);
    refreshAfterFonts();
  }, [review]);

  const onIntroFinish = useCallback(() => {
    markIntroSeen();
    // Land at the top of the hero rather than wherever the browser restored to.
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [markIntroSeen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      {shouldPlayIntro ? <IntroFilm onFinish={onIntroFinish} /> : null}

      <main id="main">
        <Hero reducedMotion={reducedMotion} ready={!shouldPlayIntro} />
        <ProblemSection reducedMotion={reducedMotion} />
        <ProductBriefSection reducedMotion={reducedMotion} />
        <ProductObjectSection reducedMotion={reducedMotion} />
        <FounderSection reducedMotion={reducedMotion} />
        <DevelopmentTimeline reducedMotion={reducedMotion} />
        <EvidencePromiseSection reducedMotion={reducedMotion} />
        <EarlyAccessSection reducedMotion={reducedMotion} />
      </main>

      <Footer />
    </>
  );
}
