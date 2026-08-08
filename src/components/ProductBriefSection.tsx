import { useRef } from 'react';
import { brief, t } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './ProductBriefSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * The brief, not the results.
 *
 * Every card here is written as an intention. The disclosure underneath is not
 * small print tucked away; it sits in the same reading rhythm as the cards
 * because it is part of the same honest statement.
 */
export function ProductBriefSection({ reducedMotion }: Props) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, { reducedMotion, stagger: 0.09 });

  return (
    <section
      ref={ref}
      id="the-product"
      className={`section on-light ${styles.section}`}
      data-tone="light"
      aria-labelledby="brief-heading"
    >
      <div className={`shell ${styles.inner}`}>
        <header className={styles.header}>
          <p className="eyebrow" data-reveal>
            {brief.eyebrow}
          </p>
          <h2
            id="brief-heading"
            className={`heading ${styles.headline}`}
            data-reveal
            data-claim={brief.headline.status}
          >
            {t(brief.headline)}
          </h2>
        </header>

        <ol className={styles.cards}>
          {brief.cards.map((card) => (
            <li key={card.index} className={styles.card} data-reveal>
              <span className={styles.index} aria-hidden="true">
                {card.index}
              </span>
              <h3 className={styles.cardTitle} data-claim={card.title.status}>
                {t(card.title)}
              </h3>
              <p className={styles.cardBody} data-claim={card.body.status}>
                {t(card.body)}
              </p>
            </li>
          ))}
        </ol>

        <p className={styles.disclosure} data-reveal>
          <span className={styles.disclosureRule} aria-hidden="true" />
          {t(brief.disclosure)}
        </p>
      </div>
    </section>
  );
}
