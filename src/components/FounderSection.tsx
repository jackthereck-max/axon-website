import { useRef } from 'react';
import { Placeholder } from './Placeholder';
import { FounderFilm } from './FounderFilm';
import { founder } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './FounderSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Founder.
 *
 * Portrait beside the narrative, with one line pulled out and set large in the
 * display serif. Every word of the story is a placeholder: a founder's
 * motivation is the one thing on a site like this that absolutely cannot be
 * written for them.
 */
export function FounderSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion });

  return (
    <section id="founder" className={`section ${styles.section}`} ref={rootRef}>
      <div className="shell">
        <div className={styles.layout}>
          <div className={styles.portraitColumn} data-reveal>
            <div className={styles.portraitFrame}>
              {/* SWAP POINT: replace this frame with a <picture> once the
                  portrait is shot. Keep the wrapper and the aspect ratio so
                  nothing shifts. See CONTENT-TODO.md. */}
              <div className={styles.portraitInner}>
                <p className={styles.portraitAlt}>
                  <Placeholder value={founder.portraitAlt} />
                </p>
              </div>
            </div>
            <p className={styles.portraitCaption}>{founder.portraitCaption}</p>
          </div>

          <div className={styles.narrative}>
            <p className="eyebrow" data-reveal>
              {founder.eyebrow}
            </p>

            <h2 className={`heading ${styles.heading}`} data-reveal-text>
              {founder.heading}
            </h2>

            <blockquote className={styles.quote} data-reveal>
              <p>
                <Placeholder value={founder.pullQuote} />
              </p>
            </blockquote>

            <div className={styles.body} data-reveal>
              {founder.body.map((paragraph, index) => (
                <p key={index}>
                  <Placeholder value={paragraph} />
                </p>
              ))}
            </div>

            <p className={styles.attribution} data-reveal>
              <span className={styles.name}>
                <Placeholder value={founder.name} />
              </span>
              <span className={styles.role}>
                <Placeholder value={founder.role} />
              </span>
            </p>
          </div>
        </div>

        <div className={styles.film} data-reveal>
          <FounderFilm />
        </div>
      </div>
    </section>
  );
}
