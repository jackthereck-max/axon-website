import { useEffect, useRef } from 'react';
import { Button } from '../components/Button';
import { DarkChapter } from '../components/DarkChapter';
import { EmailForm } from '../components/EmailForm';
import { SplitText } from '../components/SplitText';
import { ProductObject } from '../components/product/ProductObject';
import { home } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import { loadMotion } from '../lib/motion';
import { Link } from '../router/Router';
import styles from './HomePage.module.css';

/**
 * The homepage.
 *
 * Its job is to introduce the AXON world and send people deeper, not to contain
 * the whole website. Five chapters, each ending in a route out: story, product,
 * development, story again, early access.
 */
export function HomePage({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <HomeHero reducedMotion={reducedMotion} />
      <ProblemChapter reducedMotion={reducedMotion} />
      <EncounterChapter reducedMotion={reducedMotion} />
      <LoopChapter reducedMotion={reducedMotion} />
      <FounderChapter reducedMotion={reducedMotion} />
      <CloseChapter reducedMotion={reducedMotion} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 1: living product hero                                             */
/* -------------------------------------------------------------------------- */

function HomeHero({ reducedMotion }: { reducedMotion: boolean }) {
  const { hero } = home;

  return (
    <section className={styles.hero} data-tone="light">
      <div className={`${styles.heroInner} shell`}>
        <div className={styles.heroCopy}>
          <p className={`eyebrow ${styles.heroEyebrow}`} data-rise style={{ animationDelay: '.02s' }}>
            {hero.eyebrow}
          </p>

          <h1 className={`display ${styles.heroHeadline}`}>
            <SplitText delay={0.06}>{hero.headline}</SplitText>
          </h1>

          <p className={`lede ${styles.heroSub}`} data-rise style={{ animationDelay: '.14s' }}>
            {hero.subcopy}
          </p>

          <div className={styles.heroCapture} data-rise style={{ animationDelay: '.2s' }}>
            <EmailForm source="hero" buttonLabel={hero.primaryCta} />
          </div>

          <div className={styles.heroSecondary} data-rise style={{ animationDelay: '.26s' }}>
            <Button variant="secondary" to={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className={styles.heroProduct}>
          {/* Moving before anything is scrolled. The object is the first thing
              on the site that proves it is not a static template. */}
          <ProductObject
            size="hero"
            tone="light"
            reducedMotion={reducedMotion}
            restY={-24}
            restX={-5}
          />

          <dl className={styles.annotations} data-rise style={{ animationDelay: '.3s' }}>
            {hero.annotations.map((item) => (
              <div key={item.key}>
                <dt>{item.key}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.heroStatus} data-rise style={{ animationDelay: '.34s' }}>
            <span className={styles.statusDot} aria-hidden="true" />
            {hero.status}
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 2: the problem                                                     */
/* -------------------------------------------------------------------------- */

/** Anonymous forms. No brand, no label, no suggestion any real product failed. */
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

function ProblemChapter({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const { problem } = home;

  useReveal(rootRef, { reducedMotion, stagger: 0.1 });

  // The cabinet drains as the chapter is scrolled. Scrubbed, never pinned.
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

        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 72%', end: 'bottom 60%', scrub: 0.8 },
        });

        timeline.fromTo(
          clutter,
          { opacity: 0.9, y: 0, filter: 'blur(0px)' },
          {
            opacity: 0,
            y: (index: number) => (index % 2 === 0 ? -80 : 80),
            filter: 'blur(4px)',
            ease: 'none',
            stagger: { each: 0.08, from: 'edges' },
          },
          0,
        );

        if (pack) {
          timeline.fromTo(
            pack,
            { opacity: 0.25, scale: 0.88 },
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
    <section className={`section ${styles.problem}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.problemInner} shell`}>
        <div className={styles.problemCopy}>
          <p className={styles.chapterMark} data-reveal>
            <span>{problem.chapter}</span>
            {problem.eyebrow}
          </p>

          <h2 className={`heading ${styles.problemHeading}`} data-reveal-text>
            {problem.heading}
          </h2>

          <ol className={styles.beats}>
            {problem.beats.map((beat, index) => (
              <li key={beat} data-reveal>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {beat}
              </li>
            ))}
          </ol>

          <p className={styles.problemClosing} data-reveal>
            {problem.closing}
          </p>

          <div data-reveal>
            <Button variant="quiet" to={problem.cta.href}>
              {problem.cta.label}
            </Button>
          </div>
        </div>

        <div className={styles.cabinet} aria-hidden="true">
          <div className={styles.shelf}>
            {SHELF.map((item) => (
              <span
                key={item.id}
                className={`${styles.form} ${styles[item.form]}`}
                style={{ '--w': `${item.w}px`, '--h': `${item.h}px` } as React.CSSProperties}
                data-clutter
              />
            ))}
          </div>

          <div className={styles.cabinetPack} data-pack>
            <ProductObject
              size="compact"
              tone="light"
              reducedMotion={reducedMotion}
              autoRotate={false}
              pointerLight={false}
              restY={-16}
              restX={-4}
            />
          </div>

          <span className={styles.shelfLine} />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 3: product encounter, the dark room                                */
/* -------------------------------------------------------------------------- */

function EncounterChapter({ reducedMotion }: { reducedMotion: boolean }) {
  const { encounter } = home;

  return (
    <DarkChapter
      chapter={encounter.chapter}
      label={encounter.eyebrow}
      nextLabel="The development loop"
      nextNote="How a version gets from the laboratory to a decision and back again."
      continueTo="home-loop"
    >
      <div className={`${styles.encounterInner} shell`}>
        <div className={styles.encounterProduct}>
          {/* Draggable here as well as on the product page, because this is the
              chapter that invites the visitor to touch it. */}
          <ProductObject
            size="stage"
            tone="dark"
            interactive
            reducedMotion={reducedMotion}
            restY={-30}
            restX={-4}
          />
        </div>

        <div className={styles.encounterCopy}>
          <h2 className={styles.encounterHeading}>{encounter.heading}</h2>
          <p className={styles.encounterBody}>{encounter.body}</p>

          <dl className={styles.affordances}>
            {encounter.affordances.map((item) => (
              <div key={item.key}>
                <dt>{item.key}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <Button variant="primary" to={encounter.cta.href}>
            {encounter.cta.label}
          </Button>
        </div>
      </div>
    </DarkChapter>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 4: the development loop                                            */
/* -------------------------------------------------------------------------- */

function LoopChapter({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const { loop } = home;

  useReveal(rootRef, { reducedMotion, stagger: 0.06 });

  return (
    <section id="home-loop" className={`section ${styles.loop}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.loopInner} shell`}>
        <div className={styles.loopCopy}>
          <p className={styles.chapterMark} data-reveal>
            <span>{loop.chapter}</span>
            {loop.eyebrow}
          </p>

          <h2 className={`heading ${styles.loopHeading}`} data-reveal-text>
            {loop.heading}
          </h2>

          <p className={`lede ${styles.loopBody}`} data-reveal>
            {loop.body}
          </p>

          <p className={styles.stage} data-reveal>
            <span className={styles.stageLabel}>{loop.stage.label}</span>
            <span className={styles.stageValue}>
              <span className={styles.statusDot} aria-hidden="true" />
              {loop.stage.value}
            </span>
          </p>

          <div data-reveal>
            <Button variant="secondary" to={loop.cta.href}>
              {loop.cta.label}
            </Button>
          </div>
        </div>

        {/* A stack of sample cards that keeps cycling on its own. This is one of
            the objects that continues moving when the visitor stops scrolling. */}
        <div className={styles.stack} data-still={reducedMotion} aria-hidden="true">
          {loop.steps.map((step, index) => (
            <span
              key={step}
              className={styles.card}
              style={{ '--i': index, '--n': loop.steps.length } as React.CSSProperties}
            >
              <span className={styles.cardLabel}>{step}</span>
              <span className={styles.cardBead} />
            </span>
          ))}
        </div>

        <ol className={styles.sequence} aria-hidden="true">
          {loop.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 5: founder                                                         */
/* -------------------------------------------------------------------------- */

function FounderChapter({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const { founder } = home;

  useReveal(rootRef, { reducedMotion, stagger: 0.08 });

  return (
    <section className={`section ${styles.founder}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.founderInner} shell`}>
        <div className={styles.founderCopy}>
          <p className={styles.chapterMark} data-reveal>
            <span>{founder.chapter}</span>
            {founder.eyebrow}
          </p>

          <h2 className={`heading ${styles.founderHeading}`} data-reveal-text>
            {founder.heading}
          </h2>

          <p className={`lede ${styles.founderBody}`} data-reveal>
            {founder.body}
          </p>

          <div data-reveal>
            <Button variant="secondary" to={founder.cta.href}>
              {founder.cta.label}
            </Button>
          </div>
        </div>

        {/* The founder photograph has not been supplied, so there is no image
            block here and no placeholder standing where one would be. The
            chapter carries the invitation; the Story page carries the story. */}
        <ul className={styles.founderFacts} data-reveal>
          <li>
            <span>Founder</span>A doctor with sensitive, dry skin
          </li>
          <li>
            <span>Based</span>Australia
          </li>
          <li>
            <span>Working with</span>A Korean cosmetic formulation laboratory
          </li>
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 6: early access                                                    */
/* -------------------------------------------------------------------------- */

function CloseChapter({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<HTMLElement>(null);
  const { close } = home;

  useReveal(rootRef, { reducedMotion, stagger: 0.08 });

  return (
    <section className={`section ${styles.close}`} data-tone="light" ref={rootRef}>
      <div className={`${styles.closeInner} shell`}>
        <p className={styles.chapterMark} data-reveal>
          <span>{close.chapter}</span>
          {close.eyebrow}
        </p>

        <h2 className={`heading ${styles.closeHeading}`} data-reveal-text>
          {close.heading}
        </h2>

        <p className={`lede ${styles.closeBody}`} data-reveal>
          {close.body}
        </p>

        <div className={styles.closeForm} data-reveal>
          <EmailForm source="early-access" size="large" />
        </div>

        <p className={styles.closeLink} data-reveal>
          <Link to={close.cta.href}>{close.cta.label}</Link>
        </p>
      </div>
    </section>
  );
}
