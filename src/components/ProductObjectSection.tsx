import { useRef } from 'react';
import { ProductBottle } from './ProductBottle';
import { productObject, t } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import { useHasFinePointer } from '../hooks/useMediaQuery';
import styles from './ProductObjectSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * The object, large and tactile against mineral light.
 *
 * The pack turns through a limited arc as the section is read, and can be
 * nudged by hand or by keyboard within the same arc. It never free-spins,
 * because a considered object does not behave like a toy.
 */
export function ProductObjectSection({ reducedMotion }: Props) {
  const ref = useRef<HTMLElement>(null);
  const finePointer = useHasFinePointer();
  useReveal(ref, { reducedMotion });

  const interactive = !reducedMotion;

  return (
    <section
      ref={ref}
      id="the-object"
      className={`section on-light ${styles.section}`}
      data-tone="light"
      aria-labelledby="object-heading"
    >
      <div className={`shell ${styles.inner}`}>
        <div className={styles.stage}>
          <ProductBottle
            variant="object"
            reducedMotion={reducedMotion}
            tone="light"
            interactive={interactive}
          />

          {interactive ? (
            <p className={styles.hint}>
              {finePointer ? productObject.dragHint : productObject.dragHintKeyboard}
            </p>
          ) : null}
        </div>

        <div className={styles.copy}>
          <p className={styles.label} data-reveal>
            {productObject.label}
          </p>

          <h2 id="object-heading" className={`heading ${styles.headline}`} data-reveal>
            {t(productObject.headline)}
          </h2>

          <ul className={styles.specs} data-reveal>
            {productObject.specs.map((spec) => (
              <li key={spec.copy} className={styles.spec} data-claim={spec.status}>
                {t(spec)}
              </li>
            ))}
          </ul>

          <p className={styles.body} data-reveal>
            {t(productObject.body)}
          </p>

          <p className={styles.concept} data-reveal>
            {productObject.packagingNote}
          </p>
        </div>
      </div>
    </section>
  );
}
