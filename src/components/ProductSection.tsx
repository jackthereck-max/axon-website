import { useRef } from 'react';
import { product } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './ProductSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 6: the brief.
 *
 * Back into the light immediately after the dark room. This is the section that
 * has to be the most careful with language: it describes what the product is
 * being developed to do, in cosmetic terms, without ever crossing into a
 * therapeutic claim or naming an ingredient that does not exist yet.
 *
 * The ingredient table is deliberately absent rather than present and empty. A
 * table of blank rows tells the visitor nothing except that the site is
 * unfinished. One sentence committing to publish the list is worth more, and it
 * is a promise the brand can actually keep.
 */
export function ProductSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.06 });

  return (
    <section className={`section ${styles.section}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.inner} shell`}>
        <div className={styles.head}>
          <p className="eyebrow" data-reveal>
            {product.eyebrow}
          </p>
          <h2 className={`heading ${styles.heading}`} data-reveal-text>
            {product.heading}
          </h2>
          <p className={`lede ${styles.intro}`} data-reveal>
            {product.intro}
          </p>
        </div>

        <ol className={styles.points}>
          {product.points.map((point) => (
            <li className={styles.point} key={point.index} data-reveal>
              <span className={styles.pointIndex} aria-hidden="true">
                {point.index}
              </span>
              <h3 className={styles.pointTitle}>{point.title}</h3>
              <p className={styles.pointBody}>{point.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${styles.promiseWrap} shell`}>
        <p className={styles.promise} data-reveal>
          {product.ingredientPromise}
        </p>
      </div>
    </section>
  );
}
