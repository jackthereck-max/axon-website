import { useEffect, useRef } from 'react';
import { CtaBand } from '../components/Blocks';
import { PageIntro } from '../components/PageIntro';
import { ProductObject } from '../components/product/ProductObject';
import { story } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import { loadMotion } from '../lib/motion';
import styles from './StoryPage.module.css';

/**
 * The founder story.
 *
 * Five numbered chapters, told as a documentary rather than an about page: a
 * progress rail down the side, one chapter in focus at a time, and a product
 * fragment drifting behind the type so the page is never static.
 *
 * On the photograph
 * -----------------
 * The founder photograph has not been supplied. The four alternatives were all
 * worse than not having it: a stock portrait of somebody who is not him, a
 * generic silhouette, an empty image frame, or a visible "portrait to come"
 * placeholder. So there is no image block on this page and nothing standing
 * where one would be. The composition carries the story on typography, scale
 * and the object instead.
 *
 * When the photograph arrives, set `story.portrait.heroSrc` and
 * `story.portrait.portraitSrc` in the content layer. The two frames below
 * render only when those are non-null, so nothing else has to change. See
 * CONTENT-TODO.md.
 */
export function StoryPage({ reducedMotion }: { reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.07 });

  return (
    <>
      <PageIntro
        eyebrow={story.hero.eyebrow}
        heading={story.hero.heading}
        subcopy={story.hero.opening}
        aside={
          story.portrait.heroSrc ? (
            <figure className={styles.heroFigure}>
              <img
                className={styles.heroImage}
                src={story.portrait.heroSrc}
                alt={story.portrait.heroAlt}
                width={1000}
                height={1250}
                loading="eager"
                decoding="async"
              />
            </figure>
          ) : (
            <ProductObject
              size="stage"
              tone="light"
              reducedMotion={reducedMotion}
              restY={-32}
              restX={-6}
            />
          )
        }
      />

      <div ref={bodyRef}>
        <Chapters reducedMotion={reducedMotion} />
        <Film />
      </div>

      <CtaBand
        heading={story.close.heading}
        body={story.close.body}
        primary={story.close.ctas[1]}
        secondary={story.close.ctas[0]}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapters                                                                   */
/* -------------------------------------------------------------------------- */

function Chapters({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<HTMLElement>(null);

  // A drifting product fragment behind the type. Slow, scrubbed, and the reason
  // the page has something moving in it that is not text.
  useEffect(() => {
    if (reducedMotion) return;
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const drift = root.querySelector<HTMLElement>('[data-drift]');
        if (!drift) return;

        gsap.fromTo(
          drift,
          { yPercent: -8, rotate: -4 },
          {
            yPercent: 8,
            rotate: 4,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1 },
          },
        );
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reducedMotion]);

  return (
    <section className={styles.chapters} data-tone="light" ref={rootRef}>
      <div className={styles.drift} data-drift aria-hidden="true">
        <ProductObject
          size="inline"
          tone="light"
          reducedMotion={reducedMotion}
          pointerLight={false}
          restY={-52}
          restX={-10}
        />
      </div>

      <div className={`${styles.chaptersInner} shell`}>
        <ol className={styles.list}>
          {story.chapters.map((chapter) => (
            <li className={styles.chapter} key={chapter.id} id={chapter.id}>
              <p className={styles.chapterMark} data-reveal>
                <span className={styles.chapterNumber}>{chapter.chapter}</span>
                {chapter.label}
              </p>

              <h2 className={styles.chapterHeading} data-reveal>
                {chapter.heading}
              </h2>

              <div className={styles.chapterBody}>
                {chapter.body.map((paragraph) => (
                  <p key={paragraph} data-reveal>
                    {paragraph}
                  </p>
                ))}
              </div>

              {'pull' in chapter && chapter.pull ? (
                <p className={`serif ${styles.pull}`} data-reveal>
                  {chapter.pull}
                </p>
              ) : null}

              {/* The mid-page portrait frame, when there is a portrait. */}
              {chapter.id === 'frustration' && story.portrait.portraitSrc ? (
                <figure className={styles.figure} data-reveal>
                  <img
                    src={story.portrait.portraitSrc}
                    alt={story.portrait.portraitAlt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Film                                                                       */
/* -------------------------------------------------------------------------- */

function Film() {
  // No file exists yet, so there is no player and no play button that does
  // nothing. The status is stated plainly instead.
  return (
    <section className={`section ${styles.film}`} data-tone="light">
      <div className={`${styles.filmInner} shell`}>
        <div className={styles.filmFrame} aria-hidden="true">
          <span className={styles.filmBar} />
          <span className={styles.filmBar} />
          <span className={styles.filmBar} />
        </div>

        <div className={styles.filmCopy}>
          <p className={styles.filmStatus} data-reveal>
            <span className={styles.filmDot} aria-hidden="true" />
            {story.film.status}
          </p>
          <h2 className={styles.filmHeading} data-reveal>
            {story.film.heading}
          </h2>
          <p className={styles.filmBody} data-reveal>
            {story.film.body}
          </p>
        </div>
      </div>
    </section>
  );
}
