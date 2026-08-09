import { useRef } from 'react';
import { PinnedProduct } from './PinnedProduct';
import { Placeholder } from './Placeholder';
import { product } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './ProductSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * The product.
 *
 * Three jobs in one section, in the order a visitor asks them: what is it, who
 * is it for, and what is actually in it. The ingredient table is built now and
 * populated later, so the client can see the intent and the commitment rather
 * than a promise to be transparent one day.
 */
export function ProductSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion });

  return (
    <section id="the-product" className={`section ${styles.section}`} ref={rootRef}>
      <div className="shell">
        <header className={styles.head}>
          <p className="eyebrow" data-reveal>
            {product.eyebrow}
          </p>
          <h2 className={`heading ${styles.heading}`} data-reveal-text>
            {product.heading}
          </h2>
          <p className="lede" data-reveal>
            {product.intro}
          </p>
        </header>

        <ul className={styles.features}>
          {product.features.map((feature) => (
            <li className={styles.feature} key={feature.index} data-reveal>
              <p className={styles.featureIndex} aria-hidden="true">
                {feature.index}
              </p>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureBody}>
                <Placeholder value={feature.body} />
              </p>
            </li>
          ))}
        </ul>
      </div>

      <PinnedProduct reducedMotion={reducedMotion} />

      <div className="shell">
        <div className={styles.ingredients}>
          <div className={styles.ingredientsHead}>
            <h3 className={`subheading ${styles.ingredientsHeading}`} data-reveal-text>
              {product.ingredients.heading}
            </h3>
            <p className="prose" data-reveal>
              {product.ingredients.body}
            </p>
          </div>

          <div className={styles.tableWrap} data-reveal>
            <p className={styles.tableNote} role="note">
              {product.ingredients.note}
            </p>

            <table className={styles.table}>
              <caption className="visually-hidden">
                {product.ingredients.heading} The formulation is not final, so every row is a
                placeholder.
              </caption>
              <thead>
                <tr>
                  <th scope="col">{product.ingredients.columns.inci}</th>
                  <th scope="col">{product.ingredients.columns.purpose}</th>
                </tr>
              </thead>
              <tbody>
                {product.ingredients.rows.map((row, index) => (
                  <tr key={index}>
                    <td>
                      <Placeholder value={row.inci} />
                    </td>
                    <td>
                      <Placeholder value={row.purpose} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.ritual}>
          <h3 className={`subheading ${styles.ritualHeading}`} data-reveal-text>
            {product.ritual.heading}
          </h3>

          <ol className={styles.steps}>
            {product.ritual.steps.map((step, index) => (
              <li
                className={styles.step}
                key={step.number}
                data-final={index === product.ritual.steps.length - 1}
                data-reveal
              >
                <p className={styles.stepNumber} aria-hidden="true">
                  {step.number}
                </p>
                <h4 className={styles.stepTitle}>{step.title}</h4>
                <p className={styles.stepBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
