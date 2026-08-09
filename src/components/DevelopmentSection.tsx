import { useRef } from 'react';
import { development } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './DevelopmentSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 8: development progress.
 *
 * A tracker, not a timeline. Six stages on one rail, each with a status and a
 * single line, so the whole state of the project reads in about five seconds.
 *
 * No stage carries a date. Every date this project could publish today would be
 * a guess, and a published guess is a promise. Status carries a text label as
 * well as a colour, because colour alone is not an accessible signal.
 */
export function DevelopmentSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.05 });

  return (
    <section id="progress" className={`section ${styles.section}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.head} shell`}>
        <p className="eyebrow" data-reveal>
          {development.eyebrow}
        </p>
        <h2 className={`heading ${styles.heading}`} data-reveal-text>
          {development.heading}
        </h2>
        <p className={`lede ${styles.intro}`} data-reveal>
          {development.intro}
        </p>
      </div>

      <div className={`${styles.trackWrap} shell`}>
        <ol className={styles.track}>
          {development.stages.map((stage) => (
            <li className={styles.stage} key={stage.id} data-status={stage.status} data-reveal>
              <span className={styles.node} aria-hidden="true" />
              <p className={styles.status}>{development.statusLabels[stage.status]}</p>
              <h3 className={styles.title}>{stage.title}</h3>
              <p className={styles.body}>{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
