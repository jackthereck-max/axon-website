import { useRef, useState } from 'react';
import { process, t } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './DevelopmentTimeline.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Open development.
 *
 * Three stages, with the current one stated rather than implied. Verify is
 * deliberately last and deliberately unfinished: the testing has not happened,
 * so the site says what the testing will decide instead of what it found.
 */
export function DevelopmentTimeline({ reducedMotion }: Props) {
  const ref = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>(process.currentStageIndex);

  useReveal(ref, { reducedMotion, stagger: 0.07 });

  // Roving tab focus, so the timeline is operable entirely from the keyboard.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const last = process.stages.length - 1;
    let next: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = active === last ? 0 : active + 1;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = active === 0 ? last : active - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;

    event.preventDefault();
    setActive(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  const activeStage = process.stages[active];

  return (
    <section
      ref={ref}
      id="the-process"
      className={`section on-light ${styles.section}`}
      data-tone="light"
      aria-labelledby="process-heading"
    >
      <div className={`shell ${styles.inner}`}>
        <header className={styles.header}>
          <p className="eyebrow" data-reveal>
            {process.eyebrow}
          </p>
          <h2 id="process-heading" className={`heading ${styles.headline}`} data-reveal>
            {t(process.headline)}
          </h2>

          <p className={styles.status} data-reveal>
            <span className={styles.statusLabel}>{process.currentStageLabel}</span>
            <span className={styles.statusRule} aria-hidden="true" />
            <span className={styles.statusValue}>{process.currentStageValue}</span>
          </p>
        </header>

        <div className={styles.timeline} data-reveal>
          <div
            ref={tabsRef}
            className={styles.track}
            role="tablist"
            aria-label="Development stages"
            onKeyDown={onKeyDown}
          >
            {/* The signal, travelling as far as the work has actually got. */}
            <span
              className={styles.trackLine}
              style={{
                '--reached': `${(process.currentStageIndex / (process.stages.length - 1)) * 100}%`,
              } as React.CSSProperties}
              aria-hidden="true"
            />

            {process.stages.map((stage, index) => {
              const isCurrent = index === process.currentStageIndex;
              const isDone = index < process.currentStageIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  id={`stage-tab-${stage.id}`}
                  aria-selected={index === active}
                  aria-controls={`stage-panel-${stage.id}`}
                  tabIndex={index === active ? 0 : -1}
                  className={styles.node}
                  data-state={isCurrent ? 'current' : isDone ? 'done' : 'upcoming'}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.dot} aria-hidden="true" />
                  <span className={styles.nodeNumber}>{stage.number}</span>
                  <span className={styles.nodeTitle}>{t(stage.title)}</span>
                  {isCurrent ? <span className={styles.nodeNow}>Current</span> : null}
                </button>
              );
            })}
          </div>

          <div
            id={`stage-panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`stage-tab-${activeStage.id}`}
            className={styles.panel}
            tabIndex={0}
          >
            <p className={styles.panelBody}>{t(activeStage.body)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
