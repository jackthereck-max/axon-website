import { useRef } from 'react';
import { EmailForm } from './EmailForm';
import { ProductVisual } from './ProductVisual';
import { earlyAccess } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './EarlyAccessSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 9: early access.
 *
 * The second dark room, and the last thing the visitor sees before the FAQ. The
 * pack is here too, lit the same way it was in the theatre, so the section that
 * asks for the email address is also the section that shows what they are
 * signing up for.
 *
 * No countdown, no invented signup count, no "only 500 places", no testimonial
 * and no founding-member price. None of it is confirmed, and manufactured
 * scarcity on a product that does not exist yet is the fastest way to lose the
 * credibility the rest of the page has spent nine sections building.
 */
export function EarlyAccessSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.07 });

  return (
    <section
      id="early-access"
      className={`section on-dark ${styles.section}`}
      data-tone="dark"
      ref={rootRef}
    >
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className="eyebrow" data-reveal>
            {earlyAccess.eyebrow}
          </p>

          <h2 className={`heading ${styles.heading}`} data-reveal-text>
            {earlyAccess.heading}
          </h2>

          <p className={`lede ${styles.intro}`} data-reveal>
            {earlyAccess.intro}
          </p>

          <div className={styles.form} data-reveal>
            <EmailForm source="early-access" size="large" />
          </div>

          <ul className={styles.points}>
            {earlyAccess.points.map((point) => (
              <li className={styles.point} key={point} data-reveal>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.pack} data-reveal>
          <ProductVisual tone="dark" size="theatre" sweep={!reducedMotion} />
        </div>
      </div>
    </section>
  );
}
