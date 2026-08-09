import { useEffect, useRef, useState } from 'react';
import { formulation } from '../content/axonContent';
import styles from './FormulationSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 4: the Korean formulation loop.
 *
 * Five beats, in a circle rather than a line, because that is what the process
 * actually is: a version arrives, it gets used, it gets written up, it goes
 * back, another version arrives.
 *
 * The visual is a stack of sample plates that advances with the reader. The
 * active step is decided by an IntersectionObserver on the step itself rather
 * than by a scroll-linked pin, so there is no pinning to disable on mobile and
 * nothing to trap anybody in.
 *
 * Nothing here names a laboratory, numbers a sample, dates a round or describes
 * an ingredient. None of that is confirmed, and a fabricated sample number is
 * still a fabrication even when it is only decorative.
 */
export function FormulationSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')];
    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = steps.indexOf(entry.target as HTMLElement);
          if (index >= 0) setActive(index);
        }
      },
      // A band across the middle of the viewport. Whatever is in it is what the
      // reader is reading.
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    for (const step of steps) observer.observe(step);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="development"
      className={`section ${styles.section}`}
      data-tone="light"
      ref={rootRef}
    >
      <div className={`${styles.head} shell`}>
        <p className="eyebrow">{formulation.eyebrow}</p>
        <h2 className={`heading ${styles.heading}`}>{formulation.heading}</h2>
        <p className={`lede ${styles.intro}`}>{formulation.intro}</p>

        <ol className={styles.sequence} aria-hidden="true">
          {formulation.steps.map((step, index) => (
            <li
              className={styles.sequenceItem}
              key={step.id}
              data-active={index === active}
              data-done={index < active}
            >
              {step.label}
            </li>
          ))}
        </ol>
      </div>

      <div className={`${styles.inner} shell`}>
        {/* The sample stack. Decorative: every word it carries is repeated in
            the steps beside it. */}
        <div className={styles.stackWrap} aria-hidden="true">
          <div className={styles.stack} data-still={reducedMotion}>
            {formulation.steps.map((step, index) => (
              <div
                className={styles.plate}
                key={step.id}
                data-active={index === active}
                data-passed={index < active}
                style={{ '--i': index } as React.CSSProperties}
              >
                <span className={styles.plateLabel}>{step.label}</span>
                <span className={styles.plateGlass} />
              </div>
            ))}
          </div>

          <p className={styles.stage}>
            <span className={styles.stageLabel}>{formulation.stage.label}</span>
            <span className={styles.stageValue}>
              <span className={styles.stageDot} />
              {formulation.stage.value}
            </span>
          </p>
        </div>

        <ol className={styles.steps}>
          {formulation.steps.map((step, index) => (
            <li
              className={styles.step}
              key={step.id}
              data-step
              data-active={index === active}
            >
              <p className={styles.stepLabel}>
                <span className={styles.stepIndex}>{String(index + 1).padStart(2, '0')}</span>
                {step.label}
              </p>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${styles.footWrap} shell`}>
        <p className={styles.disclaimer}>{formulation.disclaimer}</p>
      </div>
    </section>
  );
}
