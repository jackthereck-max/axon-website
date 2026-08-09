import { useRef } from 'react';
import { ritual } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './RitualSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 7: the routine.
 *
 * Three words across the full width of the page, and almost nothing else. A
 * simple routine explained in four paragraphs stops being a simple routine, so
 * this section argues by how little of it there is: the third panel is mostly
 * air, and that release is the whole point of the product.
 */
export function RitualSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.12, distance: 14 });

  return (
    <section className={styles.section} data-tone="light" ref={rootRef}>
      <p className={`eyebrow ${styles.eyebrow} shell`} data-reveal>
        {ritual.eyebrow}
      </p>

      <ol className={styles.steps}>
        {ritual.steps.map((step, index) => (
          <li className={styles.step} key={step.id} data-reveal data-last={index === 2}>
            <span className={styles.index} aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className={styles.word}>{step.title}</p>
            <p className={styles.note}>{step.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
