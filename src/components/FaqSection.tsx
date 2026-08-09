import { useEffect, useId, useRef, useState } from 'react';
import { Placeholder } from './Placeholder';
import { faq } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './FaqSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * FAQ accordion.
 *
 * Progressive enhancement rather than a details/summary element, because the
 * brief needs real buttons with `aria-expanded`. The server-rendered markup has
 * every answer open, so a visitor without JavaScript reads the whole FAQ. On
 * mount the panels collapse and the accordion behaviour takes over.
 *
 * Keyboard: each header is a real button, so Tab, Enter and Space all work
 * without any key handling of ours. Arrow keys move between headers, which is
 * the one behaviour a plain button list does not give for free.
 */
export function FaqSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const baseId = useId();
  const [enhanced, setEnhanced] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useReveal(rootRef, { reducedMotion, stagger: 0.05 });

  // Collapsing only after mount keeps the hydrated output identical to the
  // prerendered HTML, and means the no-JS experience is the open one.
  useEffect(() => setEnhanced(true), []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!delta) return;

    event.preventDefault();
    const next = (index + delta + faq.items.length) % faq.items.length;
    rootRef.current?.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]')[next]?.focus();
  };

  return (
    <section id="faq" className={`section ${styles.section}`} ref={rootRef}>
      <div className="shell">
        <div className={styles.layout}>
          <header className={styles.head}>
            <p className="eyebrow" data-reveal>
              {faq.eyebrow}
            </p>
            <h2 className={`heading ${styles.heading}`} data-reveal-text>
              {faq.heading}
            </h2>
          </header>

          <ul className={styles.list}>
            {faq.items.map((item, index) => {
              const open = !enhanced || openIndex === index;
              const triggerId = `${baseId}-t${index}`;
              const panelId = `${baseId}-p${index}`;

              return (
                <li className={styles.item} key={item.q} data-reveal>
                  <h3 className={styles.question}>
                    <button
                      className={styles.trigger}
                      id={triggerId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      data-faq-trigger
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                    >
                      <span className={styles.questionText}>{item.q}</span>
                      <span className={styles.marker} data-open={open} aria-hidden="true">
                        <span />
                        <span />
                      </span>
                    </button>
                  </h3>

                  <div
                    className={styles.panel}
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!open}
                  >
                    <p className={styles.answer}>
                      <Placeholder value={item.a} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
