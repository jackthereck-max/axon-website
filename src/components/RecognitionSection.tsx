import { useEffect, useRef } from 'react';
import { ProductVisual } from './ProductVisual';
import { recognition } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import { loadMotion } from '../lib/motion';
import styles from './RecognitionSection.module.css';

/**
 * The cabinet. Nine anonymous forms and nothing else: no brand, no label, no
 * suggestion that any particular product failed anybody. They are shapes.
 */
const SHELF = [
  { id: 'a', form: 'tall', w: 34, h: 118 },
  { id: 'b', form: 'tube', w: 26, h: 96 },
  { id: 'c', form: 'jar', w: 46, h: 54 },
  { id: 'd', form: 'pump', w: 36, h: 128 },
  { id: 'e', form: 'tube', w: 24, h: 82 },
  { id: 'f', form: 'tall', w: 30, h: 104 },
  { id: 'g', form: 'jar', w: 40, h: 46 },
  { id: 'h', form: 'pump', w: 32, h: 112 },
  { id: 'i', form: 'tube', w: 28, h: 88 },
] as const;

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 2: recognition.
 *
 * The visitor should see their own bathroom shelf before they see a pitch. The
 * cabinet is full, then it empties as they scroll, and one object is left.
 *
 * Not three feature cards. The transformation is the argument.
 *
 * Under reduced motion, and with JavaScript off, the shelf renders in its
 * authored state: the clutter present but recessive, the AXON pack forward, and
 * all three statements visible. The narrative survives without the motion.
 */
export function RecognitionSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);

  // The statements go through the shared reveal hook rather than a local tween,
  // because that hook carries the failsafe: if a section reaches the viewport
  // and the animation has not run a moment later, the animation is dropped and
  // the content is shown. Copy must never be able to stay invisible.
  useReveal(rootRef, { reducedMotion, stagger: 0.1 });

  useEffect(() => {
    if (reducedMotion) return;

    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        const clutter = gsap.utils.toArray<HTMLElement>('[data-clutter]');
        const pack = root.querySelector<HTMLElement>('[data-pack]');

        // The shelf empties across the section. Scrubbed, so the visitor is
        // driving it, and never pinned, so they are never held in place.
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top 72%',
            end: 'bottom 62%',
            scrub: 0.8,
          },
        });

        timeline.fromTo(
          clutter,
          { opacity: 0.9, y: 0, filter: 'blur(0px)' },
          {
            opacity: 0,
            // Out of frame, alternating, so the shelf drains rather than fades.
            y: (index: number) => (index % 2 === 0 ? -70 : 70),
            filter: 'blur(3px)',
            ease: 'none',
            stagger: { each: 0.08, from: 'edges' },
          },
          0,
        );

        if (pack) {
          timeline.fromTo(
            pack,
            { opacity: 0.28, scale: 0.9 },
            { opacity: 1, scale: 1, ease: 'none', duration: 0.7 },
            0.15,
          );
        }
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reducedMotion]);

  return (
    <section id="story" className={`section ${styles.section}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className="eyebrow" data-reveal>
            {recognition.eyebrow}
          </p>
          <h2 className={`heading ${styles.heading}`} data-reveal-text>
            {recognition.heading}
          </h2>

          <ol className={styles.beats}>
            {recognition.beats.map((beat) => (
              <li className={styles.beat} key={beat.id} data-reveal>
                <span className={styles.beatCount} aria-hidden="true">
                  {beat.count}
                </span>
                <p className={styles.beatLine}>{beat.line}</p>
                <p className={styles.beatNote}>{beat.note}</p>
              </li>
            ))}
          </ol>

          <p className={styles.closing} data-reveal>
            {recognition.closing}
          </p>
        </div>

        <div className={styles.cabinet} aria-hidden="true">
          <div className={styles.shelf}>
            {SHELF.map((item) => (
              <span
                key={item.id}
                className={`${styles.form} ${styles[item.form]}`}
                /* Sizes are given as custom properties so the stylesheet can
                   scale the whole shelf down on a narrow screen without the
                   component knowing anything about breakpoints. */
                style={{ '--w': `${item.w}px`, '--h': `${item.h}px` } as React.CSSProperties}
                data-clutter
              />
            ))}
          </div>

          <div className={styles.pack} data-pack>
            <ProductVisual tone="light" size="inline" />
          </div>

          <span className={styles.shelfLine} />
        </div>
      </div>
    </section>
  );
}
