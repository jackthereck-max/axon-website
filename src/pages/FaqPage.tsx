import { useId, useRef, useState } from 'react';
import { CtaBand } from '../components/Blocks';
import { PageIntro } from '../components/PageIntro';
import { faq } from '../content/axonContent';
import { useIsHydrated } from '../hooks/useIsHydrated';
import { useReveal } from '../hooks/useReveal';
import { Link } from '../router/Router';
import styles from './FaqPage.module.css';

/**
 * The FAQ.
 *
 * Categorised, with a jump list, and every answer either true today or an
 * honest "not decided yet". No question the client has not settled (fragrance,
 * price, launch date) is answered as though it has been.
 *
 * The accordion is progressive enhancement rather than `<details>`, because the
 * brief needs real buttons with `aria-expanded`. The prerendered markup has
 * every answer open, so a visitor without JavaScript reads the whole page; the
 * panels collapse once React takes over.
 */
export function FaqPage({ reducedMotion }: { reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.04 });

  return (
    <>
      <PageIntro
        eyebrow={faq.hero.eyebrow}
        heading={faq.hero.heading}
        subcopy={faq.hero.subcopy}
      >
        <nav className={styles.jump} aria-label="FAQ categories">
          <ul>
            {faq.categories.map((category) => (
              <li key={category.id}>
                <a className={styles.jumpLink} href={`#${category.id}`}>
                  {category.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <div ref={bodyRef}>
        {faq.categories.map((category) => (
          <Category key={category.id} category={category} />
        ))}
      </div>

      <CtaBand
        heading="Still have a question?"
        body="The development page has the detail behind most of these answers."
        primary={{ label: 'Join early access', href: '/early-access' }}
        secondary={{ label: 'See the development process', href: '/development' }}
      />
    </>
  );
}

type Category = (typeof faq.categories)[number];

function Category({ category }: { category: Category }) {
  const baseId = useId();
  const enhanced = useIsHydrated();
  const [open, setOpen] = useState<number | null>(null);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + category.items.length) % category.items.length;
    document.getElementById(`${baseId}-t${next}`)?.focus();
  };

  return (
    <section className={`section ${styles.category}`} data-tone="light" id={category.id}>
      <div className={`${styles.inner} shell`}>
        <h2 className={styles.categoryHeading} data-reveal>
          <span className={styles.categoryMark} aria-hidden="true" />
          {category.label}
        </h2>

        <ul className={styles.list}>
          {category.items.map((item, index) => {
            const expanded = !enhanced || open === index;
            const triggerId = `${baseId}-t${index}`;
            const panelId = `${baseId}-p${index}`;

            return (
              <li className={styles.item} key={item.q} data-reveal>
                <h3 className={styles.question}>
                  <button
                    id={triggerId}
                    className={styles.trigger}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(open === index ? null : index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                  >
                    <span className={styles.questionText}>{item.q}</span>
                    <span className={styles.marker} data-open={expanded} aria-hidden="true">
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
                  hidden={!expanded}
                >
                  <p className={styles.answer}>{item.a}</p>
                  {item.link ? (
                    <p>
                      <Link className={styles.answerLink} to={item.link.href}>
                        {item.link.label}
                      </Link>
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
