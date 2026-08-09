import { useRef } from 'react';
import { founder } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './FounderSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Section 3: the founder.
 *
 * Placed in the first third of the page on purpose. AXON's only real asset
 * right now is why it exists, so the person is not a footnote near the bottom.
 *
 * On the portrait
 * ---------------
 * No founder photograph has been supplied. The four alternatives were all
 * worse: an empty image box, a generic silhouette, a stock photograph of
 * somebody who is not him, or a visible "image description here" placeholder.
 * So the frame is a designed plate carrying the three things that are actually
 * true about him, and it says plainly that the portrait is coming. When the
 * real photograph arrives it drops into this same frame. See CONTENT-TODO.md.
 *
 * On what the copy may say
 * ------------------------
 * His experience before AXON is his story and can be told. It is not evidence.
 * Nothing here claims AXON reduces redness, treats sensitive skin, or works
 * because a doctor made it.
 */
export function FounderSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.07 });

  return (
    <section id="founder" className={`section ${styles.section}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.inner} shell`}>
        <figure className={styles.portrait}>
          <div className={styles.plate} data-reveal>
            {founder.portrait.src ? (
              <img
                className={styles.image}
                src={founder.portrait.src}
                alt={founder.portrait.alt}
                width={900}
                height={1125}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <dl className={styles.plateList}>
                {founder.portrait.plate.map((item) => (
                  <div className={styles.plateRow} key={item.key}>
                    <dt>{item.key}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <figcaption className={styles.caption} data-reveal>
            {founder.portrait.caption}
          </figcaption>
        </figure>

        <div className={styles.copy}>
          <p className="eyebrow" data-reveal>
            {founder.eyebrow}
          </p>

          <h2 className={`heading ${styles.heading}`} data-reveal-text>
            {founder.heading}
          </h2>

          <p className={styles.opening} data-reveal>
            {founder.opening}
          </p>

          <div className={styles.body}>
            {founder.body.map((paragraph, index) => (
              <p key={index} data-reveal>
                {paragraph}
              </p>
            ))}
          </div>

          <p className={`serif ${styles.pull}`} data-reveal>
            {founder.pull}
          </p>
        </div>
      </div>

      {/* The film. There is no file yet, so there is no player and no play
          button that does nothing. */}
      <div className={`${styles.filmWrap} shell`}>
        <div className={styles.film} data-reveal>
          <div className={styles.filmFrame} aria-hidden="true">
            <span className={styles.filmBar} />
            <span className={styles.filmBar} />
            <span className={styles.filmBar} />
          </div>

          <div className={styles.filmCopy}>
            <p className={`mono ${styles.filmStatus}`}>
              <span className={styles.filmDot} aria-hidden="true" />
              {founder.film.status}
            </p>
            <h3 className={styles.filmHeading}>{founder.film.heading}</h3>
            <p className={styles.filmBody}>{founder.film.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
