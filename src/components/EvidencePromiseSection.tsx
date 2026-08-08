import { useRef } from 'react';
import { evidence, t } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './EvidencePromiseSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * What AXON will publish.
 *
 * The most distinctive section on the site, and the least decorated. Four
 * things the brand has committed to publishing, each marked as outstanding.
 * They are promises with a date attached to nothing, which is the honest state.
 */
export function EvidencePromiseSection({ reducedMotion }: Props) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { reducedMotion, stagger: 0.06 });

  return (
    <section
      ref={ref}
      id="evidence"
      className={`section on-light ${styles.section}`}
      data-tone="light"
      aria-labelledby="evidence-heading"
    >
      <div className={`shell ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="evidence-heading" className={`heading ${styles.headline}`} data-reveal>
            {t(evidence.headline)}
          </h2>
          <p className={`lede ${styles.body}`} data-reveal>
            {t(evidence.body)}
          </p>
        </div>

        <ul className={styles.tiles}>
          {evidence.tiles.map((tile) => (
            <li key={tile.title} className={styles.tile} data-reveal>
              <span className={styles.tilePending}>{evidence.pendingLabel}</span>
              <h3 className={styles.tileTitle}>{tile.title}</h3>
              <p className={styles.tileBody}>{tile.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
