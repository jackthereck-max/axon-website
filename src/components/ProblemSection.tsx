import { useEffect, useRef } from 'react';
import { BottleStill } from './BottleStill';
import { problem, t } from '../content/axonContent';
import { setupGsap } from '../lib/motion';
import styles from './ProblemSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/** Scatter for the noise. Fixed values, so the composition is art directed. */
const GHOSTS = [
  { x: -38, y: -22, scale: 0.42, rotate: -9, delay: 0 },
  { x: 34, y: -30, scale: 0.36, rotate: 7, delay: 0.04 },
  { x: -21, y: 24, scale: 0.5, rotate: 4, delay: 0.08 },
  { x: 44, y: 18, scale: 0.46, rotate: -6, delay: 0.02 },
  { x: -47, y: 4, scale: 0.31, rotate: 12, delay: 0.1 },
  { x: 15, y: 34, scale: 0.29, rotate: -3, delay: 0.06 },
  { x: 25, y: -6, scale: 0.55, rotate: 2, delay: 0.12 },
  { x: -12, y: -36, scale: 0.34, rotate: -12, delay: 0.14 },
  { x: 50, y: -12, scale: 0.26, rotate: 5, delay: 0.16 },
] as const;

/**
 * The complexity problem.
 *
 * A shelf of anonymous silhouettes collapses into one pack as the section is
 * read. Nothing here is a real competitor. They are abstract volumes, and no
 * brand is named or criticised.
 */
export function ProblemSection({ reducedMotion }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const gsap = setupGsap();

    const ctx = gsap.context(() => {
      const ghosts = stage.querySelectorAll<HTMLElement>('[data-ghost]');
      const resolved = stage.querySelector<HTMLElement>('[data-resolved]');

      gsap.set(ghosts, { opacity: 0.55 });
      gsap.set(resolved, { opacity: 0, scale: 0.92 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 62%',
          end: 'bottom 72%',
          scrub: 0.9,
        },
      });

      // The many slide in toward the centre and dissolve.
      timeline.to(
        ghosts,
        {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 0.5,
          opacity: 0,
          ease: 'none',
          stagger: { each: 0.03, from: 'random' },
        },
        0,
      );

      // The one arrives underneath them.
      timeline.to(resolved, { opacity: 1, scale: 1, ease: 'none', duration: 0.6 }, 0.25);
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="the-problem"
      className={`${styles.section} on-dark`}
      data-tone="dark"
      aria-labelledby="problem-heading"
    >
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <h2 id="problem-heading" className={`heading ${styles.headline}`}>
            {t(problem.headline)}
          </h2>
          <p className={`lede ${styles.body}`}>{t(problem.body)}</p>
        </div>

        <div ref={stageRef} className={styles.stage} data-static={reducedMotion} aria-hidden="true">
          {GHOSTS.map((ghost, index) => (
            <span
              key={index}
              data-ghost
              className={styles.ghost}
              style={{
                transform: `translate(${ghost.x}%, ${ghost.y}%) rotate(${ghost.rotate}deg) scale(${ghost.scale})`,
              }}
            />
          ))}

          <div data-resolved className={styles.resolved}>
            <BottleStill tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
