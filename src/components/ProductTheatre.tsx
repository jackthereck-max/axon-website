import { useEffect, useRef, useState } from 'react';
import { ProductVisual } from './ProductVisual';
import { theatre } from '../content/axonContent';
import { loadMotion } from '../lib/motion';
import { useIsCompact } from '../hooks/useMediaQuery';
import styles from './ProductTheatre.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 5: product theatre.
 *
 * The dark room. One black object, lit, in a black space, holding still while
 * three sentences arrive against it.
 *
 * The scroll travel is 60vh on top of one viewport: enough for three deliberate
 * beats, short enough that nobody is held in a pinned section wondering whether
 * the page has broken. The hold is CSS `position: sticky`, not a GSAP pin, so
 * the browser is still scrolling the document normally the entire time and
 * there is nothing to unpin if a tween fails.
 *
 * On compact viewports the hold is dropped entirely: the pack sits above the
 * three messages and the section is an ordinary stack. Same under reduced
 * motion, where every message renders at once.
 */
export function ProductTheatre({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const isCompact = useIsCompact();
  const enabled = !reducedMotion && !isCompact;
  const [active, setActive] = useState(0);

  // Only meaningful while the section is held. Derived rather than reset in an
  // effect, so switching to a compact viewport cannot cascade a render.
  const activeIndex = enabled ? active : 0;

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        const pack = root.querySelector<HTMLElement>('[data-pack]');
        const light = root.querySelector<HTMLElement>('[data-light]');

        gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.7,
            onUpdate: ({ progress }) => {
              // Three equal beats. The message and the object change together:
              // the copy is never the only thing that moves.
              const index = Math.min(theatre.messages.length - 1, Math.floor(progress * 3));
              setActive(index);
            },
          },
        })
          .fromTo(
            pack,
            { scale: 0.92, rotate: -5, yPercent: 3 },
            { scale: 1.06, rotate: 5, yPercent: -3, ease: 'none' },
            0,
          )
          // The key light travels across the scene as the object turns.
          .fromTo(light, { xPercent: -18, opacity: 0.6 }, { xPercent: 18, opacity: 1, ease: 'none' }, 0);
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [enabled]);

  return (
    <div
      id="product"
      className={`on-dark ${styles.theatre}`}
      data-tone="dark"
      data-enabled={enabled}
      ref={rootRef}
    >
      <div className={styles.viewport}>
        <div className={styles.light} data-light aria-hidden="true" />

        <div className={`${styles.inner} shell`}>
          <div className={styles.pack} data-pack>
            <ProductVisual tone="dark" size="theatre" sweep={!reducedMotion} />
          </div>

          <div className={styles.messages}>
            <p className={`eyebrow ${styles.eyebrow}`}>{theatre.eyebrow}</p>

            <ul className={styles.list}>
              {theatre.messages.map((message, index) => (
                <li
                  className={styles.message}
                  key={message.id}
                  data-active={!enabled || index === activeIndex}
                >
                  <h2 className={styles.messageTitle}>{message.title}</h2>
                  <p className={styles.messageNote}>{message.note}</p>
                </li>
              ))}
            </ul>

            <ol className={styles.markers} aria-hidden="true">
              {theatre.messages.map((message, index) => (
                <li key={message.id} data-active={enabled && index === activeIndex} />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
