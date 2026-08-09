import { useRef } from 'react';
import { PointList, SectionHead } from '../components/Blocks';
import { Button } from '../components/Button';
import { EmailForm } from '../components/EmailForm';
import { PageIntro } from '../components/PageIntro';
import { ProductObject } from '../components/product/ProductObject';
import { earlyAccess } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './EarlyAccessPage.module.css';

/**
 * The early-access page.
 *
 * A conversion page rather than another section: the form is above the fold and
 * repeated at the end, with the reasons to join in between.
 *
 * No countdown, no invented signup count, no "only 500 places", no testimonial
 * and no founding-member price. None of it is confirmed, and manufactured
 * scarcity on a product that does not exist yet would undo the credibility the
 * rest of the site is built on. The page says so out loud, in the honesty
 * section, because saying it is more persuasive than the scarcity would be.
 */
export function EarlyAccessPage({ reducedMotion }: { reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.07 });

  return (
    <>
      <PageIntro
        eyebrow={earlyAccess.hero.eyebrow}
        heading={earlyAccess.hero.heading}
        subcopy={earlyAccess.hero.subcopy}
        aside={
          <ProductObject
            size="stage"
            tone="light"
            reducedMotion={reducedMotion}
            restY={-28}
            restX={-5}
          />
        }
      >
        <div className={styles.heroForm}>
          <EmailForm source="early-access" size="large" />
        </div>
      </PageIntro>

      <div ref={bodyRef}>
        <section className={`section ${styles.points}`} data-tone="light">
          <div className={`${styles.pointsInner} shell`}>
            <SectionHead eyebrow="WHAT YOU GET" heading="Three things, and no others." />
            <PointList points={earlyAccess.points} />
          </div>
        </section>

        <section className={`section ${styles.split}`} data-tone="light">
          <div className={`${styles.splitInner} shell`}>
            <div className={styles.card} data-reveal>
              <h2 className={styles.cardHeading}>{earlyAccess.privacy.heading}</h2>
              <p className={styles.cardBody}>{earlyAccess.privacy.body}</p>
              <Button variant="quiet" to={earlyAccess.privacy.cta.href}>
                {earlyAccess.privacy.cta.label}
              </Button>
            </div>

            <div className={styles.card} data-reveal>
              <h2 className={styles.cardHeading}>{earlyAccess.honesty.heading}</h2>
              <p className={styles.cardBody}>{earlyAccess.honesty.body}</p>
            </div>
          </div>
        </section>

        <section className={`section ${styles.close}`} data-tone="light">
          <div className={`${styles.closeInner} shell`}>
            <h2 className={`heading ${styles.closeHeading}`} data-reveal-text>
              Join the development list.
            </h2>
            <div className={styles.closeForm} data-reveal>
              <EmailForm source="footer" size="large" />
            </div>

            <p className={styles.closeNote} data-reveal>
              {earlyAccess.close.body}
            </p>
            <div data-reveal>
              <Button variant="secondary" to={earlyAccess.close.cta.href}>
                {earlyAccess.close.cta.label}
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
