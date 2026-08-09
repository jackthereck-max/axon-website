import { useRef } from 'react';
import { Placeholder } from './Placeholder';
import { process } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './ProcessSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Build in public.
 *
 * A vertical timeline of the real stages of getting a cosmetic to market. Each
 * milestone carries a status, and status is stated in words as well as colour,
 * so it does not depend on hue to be understood.
 */
export function ProcessSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.06 });

  return (
    <section id="the-process" className={`section ${styles.section}`} ref={rootRef}>
      <div className="shell">
        <header className={styles.head}>
          <p className="eyebrow" data-reveal>
            {process.eyebrow}
          </p>
          <h2 className={`heading ${styles.heading}`} data-reveal-text>
            {process.heading}
          </h2>
          <p className="lede" data-reveal>
            {process.intro}
          </p>
        </header>

        <ol className={styles.timeline}>
          {process.milestones.map((milestone) => (
            <li className={styles.milestone} key={milestone.id} data-status={milestone.status} data-reveal>
              <div className={styles.marker} aria-hidden="true">
                <span className={styles.dot} />
              </div>

              <div className={styles.content}>
                <p className={styles.status}>{process.statusLabels[milestone.status]}</p>
                <h3 className={styles.title}>{milestone.title}</h3>
                <p className={styles.date}>
                  <Placeholder value={milestone.date} />
                </p>
                <p className={styles.body}>
                  <Placeholder value={milestone.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.closing} data-reveal>
          {process.closing}
        </p>
      </div>
    </section>
  );
}
