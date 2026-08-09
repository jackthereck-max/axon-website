import { useId, useRef, useState } from 'react';
import { CtaBand, SectionHead } from '../components/Blocks';
import { PageIntro } from '../components/PageIntro';
import { development } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './DevelopmentPage.module.css';

/**
 * The development page.
 *
 * An interface rather than a list: the loop is a five-way selector with a live
 * sample stack beside it, and the stage tracker expands. The visitor can dig
 * into any part of the process without leaving the page.
 *
 * Nothing here names a laboratory, numbers a sample, dates a round or describes
 * an ingredient. None of that is confirmed, and an invented sample number is
 * still an invention even when it is only decoration.
 */
export function DevelopmentPage({ reducedMotion }: { reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.06 });

  return (
    <>
      <PageIntro
        eyebrow={development.hero.eyebrow}
        heading={development.hero.heading}
        subcopy={development.hero.subcopy}
        meta={[development.hero.stage, development.hero.partner, development.hero.product]}
      />

      <div ref={bodyRef}>
        <Loop reducedMotion={reducedMotion} />
        <Stages />
      </div>

      <CtaBand
        heading={development.close.heading}
        body={development.close.body}
        primary={development.close.cta}
        secondary={development.close.secondary}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* The loop                                                                   */
/* -------------------------------------------------------------------------- */

function Loop({ reducedMotion }: { reducedMotion: boolean }) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const steps = development.loop.steps;
  const step = steps[active];

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const delta = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (active + delta + steps.length) % steps.length;
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section className={`section ${styles.loop}`} data-tone="light">
      <div className={`${styles.loopInner} shell`}>
        <SectionHead
          eyebrow={development.loop.eyebrow}
          heading={development.loop.heading}
          intro={development.loop.intro}
        />

        <div className={styles.console}>
          {/* A real tablist, so the five steps are keyboard operable and
              announced as a set rather than as five unrelated buttons. */}
          <div className={styles.tabs} role="tablist" aria-label="The development loop">
            {steps.map((item, index) => (
              <button
                key={item.id}
                id={`${baseId}-tab-${index}`}
                className={styles.tab}
                role="tab"
                type="button"
                aria-selected={index === active}
                aria-controls={`${baseId}-panel-${index}`}
                tabIndex={index === active ? 0 : -1}
                data-active={index === active}
                onClick={() => setActive(index)}
                onKeyDown={onKeyDown}
              >
                <span className={styles.tabIndex}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.tabLabel}>{item.label}</span>
              </button>
            ))}
          </div>

          <div className={styles.panelWrap}>
            <div
              className={styles.panel}
              id={`${baseId}-panel-${active}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${active}`}
              tabIndex={0}
            >
              <h3 className={styles.panelTitle}>{step.title}</h3>
              <p className={styles.panelBody}>{step.body}</p>
              <p className={styles.panelDetail}>{step.detail}</p>
            </div>

            {/* The sample stack. The plate for the selected step lifts and
                clears; the rest sit back. */}
            <div className={styles.stack} data-still={reducedMotion} aria-hidden="true">
              {steps.map((item, index) => (
                <span
                  key={item.id}
                  className={styles.plate}
                  data-active={index === active}
                  data-passed={index < active}
                >
                  <span className={styles.plateLabel}>{item.label}</span>
                  <span className={styles.plateBead} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className={styles.disclaimer}>{development.loop.disclaimer}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Stages                                                                     */
/* -------------------------------------------------------------------------- */

function Stages() {
  const [open, setOpen] = useState<string | null>('refinement');

  return (
    <section className={`section ${styles.stages}`} data-tone="light">
      <div className={`${styles.stagesInner} shell`}>
        <SectionHead
          eyebrow={development.stages.eyebrow}
          heading={development.stages.heading}
          intro={development.stages.intro}
        />

        <ol className={styles.track}>
          {development.stages.items.map((stage) => {
            const expanded = open === stage.id;
            return (
              <li className={styles.stage} key={stage.id} data-status={stage.status} data-reveal>
                <button
                  type="button"
                  className={styles.stageTrigger}
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : stage.id)}
                >
                  <span className={styles.node} aria-hidden="true" />
                  <span className={styles.stageStatus}>
                    {development.stages.labels[stage.status]}
                  </span>
                  <span className={styles.stageTitle}>{stage.title}</span>
                  <span className={styles.stageMarker} data-open={expanded} aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <p className={styles.stageBody}>{stage.body}</p>

                {expanded ? <p className={styles.stageDetail}>{stage.detail}</p> : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
