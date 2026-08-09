import type { ReactNode } from 'react';
import { Button } from './Button';
import styles from './Blocks.module.css';

/**
 * The handful of layouts that recur across pages.
 *
 * Pulled out so a specification list looks the same on the product page as it
 * does on the development page, and so changing that decision once changes it
 * everywhere. Anything used on only one page stays on that page.
 */

/* -------------------------------------------------------------------------- */
/* Section head                                                               */
/* -------------------------------------------------------------------------- */

export function SectionHead({
  eyebrow,
  heading,
  intro,
  children,
  align = 'start',
}: {
  eyebrow?: string;
  heading: string;
  intro?: string;
  children?: ReactNode;
  align?: 'start' | 'centre';
}) {
  return (
    <header className={styles.head} data-align={align}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className={`heading ${styles.headHeading}`} data-reveal-text>
        {heading}
      </h2>
      {intro ? <p className={`lede ${styles.headIntro}`}>{intro}</p> : null}
      {children}
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/* Indexed points                                                             */
/* -------------------------------------------------------------------------- */

export function PointList({
  points,
}: {
  points: readonly { index: string; title: string; body: string }[];
}) {
  return (
    <ol className={styles.points}>
      {points.map((point) => (
        <li className={styles.point} key={point.index} data-reveal>
          <span className={styles.pointIndex} aria-hidden="true">
            {point.index}
          </span>
          <h3 className={styles.pointTitle}>{point.title}</h3>
          <p className={styles.pointBody}>{point.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------------------------------------------------- */
/* Specification list                                                         */
/* -------------------------------------------------------------------------- */

export function SpecList({
  items,
  columns = 2,
}: {
  items: readonly { key: string; value: string }[];
  columns?: 2 | 3;
}) {
  return (
    <dl className={styles.specs} data-columns={columns}>
      {items.map((item) => (
        <div className={styles.spec} key={item.key} data-reveal>
          <dt>{item.key}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* -------------------------------------------------------------------------- */
/* Ritual strip                                                               */
/* -------------------------------------------------------------------------- */

export function RitualStrip({
  steps,
}: {
  steps: readonly { id: string; title: string; note: string }[];
}) {
  return (
    <ol className={styles.ritual}>
      {steps.map((step, index) => (
        <li className={styles.ritualStep} key={step.id} data-last={index === steps.length - 1} data-reveal>
          <span className={styles.ritualIndex} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className={styles.ritualWord}>{step.title}</p>
          <p className={styles.ritualNote}>{step.note}</p>
        </li>
      ))}
    </ol>
  );
}

/* -------------------------------------------------------------------------- */
/* Closing call to action                                                     */
/* -------------------------------------------------------------------------- */

/**
 * The band that ends most pages. Always light, because it sits directly above
 * the footer and two dark blocks in a row make a page look finished twice.
 */
export function CtaBand({
  heading,
  body,
  primary,
  secondary,
}: {
  heading: string;
  body?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className={`section ${styles.cta}`} data-tone="light">
      <div className={`${styles.ctaInner} shell`}>
        <h2 className={`heading ${styles.ctaHeading}`}>{heading}</h2>
        {body ? <p className={`lede ${styles.ctaBody}`}>{body}</p> : null}

        <div className={styles.ctaActions}>
          <Button variant="primary" to={primary.href}>
            {primary.label}
          </Button>
          {secondary ? (
            <Button variant="secondary" to={secondary.href}>
              {secondary.label}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Status line                                                                */
/* -------------------------------------------------------------------------- */

export function StatusLine({ label, value }: { label: string; value: string }) {
  return (
    <p className={styles.status}>
      <span className={styles.statusLabel}>{label}</span>
      <span className={styles.statusValue}>
        <span className={styles.statusDot} aria-hidden="true" />
        {value}
      </span>
    </p>
  );
}
