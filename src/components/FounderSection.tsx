import { useRef, useState } from 'react';
import { FounderFilmModal } from './FounderFilmModal';
import { founder, t } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './FounderSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Why AXON exists.
 *
 * The founder is central and the claim is not. This section says what he did
 * and why, states his commercial interest plainly, and stops there. A medical
 * title is a reason the project began, not evidence that it works.
 */
export function FounderSection({ reducedMotion }: Props) {
  const ref = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [filmOpen, setFilmOpen] = useState(false);

  useReveal(ref, { reducedMotion, stagger: 0.07 });

  return (
    <section
      ref={ref}
      id="founder"
      className={`section ${styles.section} on-light`}
      data-tone="light"
      aria-labelledby="founder-heading"
    >
      <div className={`shell ${styles.inner}`}>
        <figure className={styles.portrait} data-reveal>
          {/* No portrait has been shot. Rather than a grey box or a stock
              doctor, this is a designed frame that states what belongs here. */}
          <div className={styles.portraitFrame} role="img" aria-label={founder.portraitAlt}>
            <span className={styles.portraitGrain} aria-hidden="true" />
            <span className={styles.portraitMark} aria-hidden="true" />
          </div>
          <figcaption className={styles.portraitNote}>
            Founder portrait to be commissioned. See ASSET-REPLACEMENT.md.
          </figcaption>
        </figure>

        <div className={styles.copy}>
          <p className="eyebrow" data-reveal>
            {founder.eyebrow}
          </p>

          <h2
            id="founder-heading"
            className={styles.quote}
            data-reveal
            data-claim={founder.headline.status}
          >
            <span aria-hidden="true" className={styles.quoteMark}>
              “
            </span>
            {t(founder.headline)}
            <span aria-hidden="true" className={styles.quoteMark}>
              ”
            </span>
          </h2>

          <p className={styles.body} data-reveal data-claim={founder.body.status}>
            {t(founder.body)}
          </p>

          <button
            ref={triggerRef}
            type="button"
            className={styles.filmTrigger}
            onClick={() => setFilmOpen(true)}
            data-reveal
          >
            <span className={styles.filmIcon} aria-hidden="true" />
            <span className={styles.filmLabel}>{founder.filmCta}</span>
            <span className={styles.filmTime}>{founder.filmDuration}</span>
          </button>

          <p className={styles.disclosure} data-reveal data-claim={founder.disclosure.status}>
            {t(founder.disclosure)}
          </p>
        </div>
      </div>

      <FounderFilmModal
        open={filmOpen}
        onClose={() => setFilmOpen(false)}
        returnFocusTo={triggerRef}
      />
    </section>
  );
}
