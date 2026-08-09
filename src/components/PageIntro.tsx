import type { ReactNode } from 'react';
import { SplitText } from './SplitText';
import styles from './PageIntro.module.css';

interface Props {
  eyebrow: string;
  heading: string;
  subcopy?: string;
  /** Fine annotations under the copy. Fact, set as instrumentation. */
  meta?: readonly { key: string; value: string }[];
  /** The product object, an image, or anything else the page leads with. */
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * The standard opening of an inner page.
 *
 * Every route needs an above-the-fold moment that is unmistakably its own page
 * rather than a section of the homepage, and every route needs exactly one h1.
 * This gives both, and keeps the reveal in CSS so the largest text on each page
 * paints immediately rather than waiting on the motion stack.
 */
export function PageIntro({
  eyebrow,
  heading,
  subcopy,
  meta,
  aside,
  children,
  className,
}: Props) {
  return (
    <section
      className={[styles.intro, aside && styles.withAside, className].filter(Boolean).join(' ')}
      data-tone="light"
    >
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-rise style={{ animationDelay: '.02s' }}>
            {eyebrow}
          </p>

          <h1 className={`heading ${styles.heading}`}>
            <SplitText delay={0.05}>{heading}</SplitText>
          </h1>

          {subcopy ? (
            <p className={`lede ${styles.subcopy}`} data-rise style={{ animationDelay: '.14s' }}>
              {subcopy}
            </p>
          ) : null}

          {children ? (
            <div className={styles.slot} data-rise style={{ animationDelay: '.2s' }}>
              {children}
            </div>
          ) : null}

          {meta ? (
            <dl className={styles.meta} data-rise style={{ animationDelay: '.26s' }}>
              {meta.map((item) => (
                <div key={item.key}>
                  <dt>{item.key}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
    </section>
  );
}
