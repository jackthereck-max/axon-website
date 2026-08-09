import { useRef } from 'react';
import { CtaBand, PointList, RitualStrip, SectionHead, SpecList, StatusLine } from '../components/Blocks';
import { Button } from '../components/Button';
import { DarkChapter } from '../components/DarkChapter';
import { PageIntro } from '../components/PageIntro';
import { ProductObject } from '../components/product/ProductObject';
import { axon01 } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import { Link } from '../router/Router';
import styles from './Axon01Page.module.css';

/**
 * The product page.
 *
 * The most interactive route on the site: the pack is draggable, keyboard
 * operable and lit by the pointer, at the largest size it appears anywhere.
 *
 * Every fact the object carries is also written in the copy below it, so the
 * 3D is never the only way to reach the information.
 */
export function Axon01Page({ reducedMotion }: { reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.06 });

  return (
    <>
      <PageIntro
        eyebrow={axon01.hero.eyebrow}
        heading={axon01.hero.heading}
        subcopy={axon01.hero.subcopy}
        meta={axon01.hero.specs}
        aside={
          <ProductObject
            size="stage"
            tone="light"
            interactive
            reducedMotion={reducedMotion}
            restY={-26}
            restX={-5}
          />
        }
      >
        <p className={styles.descriptor}>{axon01.hero.descriptor}</p>
      </PageIntro>

      <div ref={bodyRef}>
        {/* --- What it is ---------------------------------------------------- */}
        <section className={`section ${styles.what}`} data-tone="light" id="what">
          <div className={`${styles.whatInner} shell`}>
            <SectionHead eyebrow={axon01.what.eyebrow} heading={axon01.what.heading} />
            <div className={styles.whatBody}>
              {axon01.what.body.map((paragraph) => (
                <p key={paragraph} data-reveal>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* --- The intention -------------------------------------------------- */}
        <section className={`section ${styles.intention}`} data-tone="light">
          <div className={`${styles.intentionInner} shell`}>
            <SectionHead eyebrow={axon01.intention.eyebrow} heading={axon01.intention.heading} />
            <PointList points={axon01.intention.points} />
          </div>
        </section>

        {/* --- Dark theatre --------------------------------------------------- */}
        <DarkChapter
          chapter="01"
          label="The object"
          nextLabel="Texture and finish"
          nextNote="What the formula inside it has to feel like in daily use."
          continueTo="texture"
        >
          <div className={`${styles.theatreInner} shell`}>
            <div className={styles.theatreProduct}>
              <ProductObject
                size="stage"
                tone="dark"
                interactive
                reducedMotion={reducedMotion}
                restY={18}
                restX={-3}
              />
            </div>

            <div className={styles.theatreCopy}>
              <h2 className={styles.theatreHeading}>Matte black. Block-shaped. Nothing else on it.</h2>
              <p className={styles.theatreBody}>
                The wordmark, the product index and the descriptor. No benefit claim, no ingredient
                line and no volume, because none of that is confirmed. Turn it over and there is
                nothing hiding on the back.
              </p>
            </div>
          </div>
        </DarkChapter>

        {/* --- Texture and finish --------------------------------------------- */}
        <section className={`section ${styles.texture}`} data-tone="light" id="texture">
          <div className={`${styles.textureInner} shell`}>
            <SectionHead
              eyebrow={axon01.texture.eyebrow}
              heading={axon01.texture.heading}
              intro={axon01.texture.intro}
            />
            <SpecList items={axon01.texture.goals} columns={2} />
          </div>
        </section>

        {/* --- Ingredient transparency ---------------------------------------- */}
        <section className={`section ${styles.ingredients}`} data-tone="light">
          <div className={`${styles.ingredientsInner} shell`}>
            <p className="eyebrow" data-reveal>
              {axon01.ingredients.eyebrow}
            </p>
            <p className={styles.promise} data-reveal>
              {axon01.ingredients.promise}
            </p>
            <p className={styles.promiseBody} data-reveal>
              {axon01.ingredients.body}
            </p>
            <p data-reveal>
              <Link className={styles.inlineLink} to={axon01.ingredients.cta.href}>
                {axon01.ingredients.cta.label}
              </Link>
            </p>
          </div>
        </section>

        {/* --- Packaging ------------------------------------------------------- */}
        <section className={`section ${styles.packaging}`} data-tone="light">
          <div className={`${styles.packagingInner} shell`}>
            <div className={styles.packagingCopy}>
              <SectionHead eyebrow={axon01.packaging.eyebrow} heading={axon01.packaging.heading} />
              <p className={styles.packagingBody} data-reveal>
                {axon01.packaging.body}
              </p>
            </div>
            <div className={styles.packagingObject} data-reveal>
              <ProductObject
                size="inline"
                tone="light"
                reducedMotion={reducedMotion}
                restY={-40}
                restX={-8}
              />
            </div>
          </div>
        </section>

        {/* --- The routine ----------------------------------------------------- */}
        <section className={styles.ritual} data-tone="light">
          <div className="shell">
            <p className="eyebrow" data-reveal>
              {axon01.ritual.eyebrow}
            </p>
          </div>
          <div className="shell">
            <RitualStrip steps={axon01.ritual.steps} />
          </div>
        </section>

        {/* --- Status ---------------------------------------------------------- */}
        <section className={`section ${styles.status}`} data-tone="light">
          <div className={`${styles.statusInner} shell`}>
            <SectionHead eyebrow={axon01.status.eyebrow} heading={axon01.status.heading} />
            <div className={styles.statusBody}>
              <StatusLine label="Current stage" value={axon01.status.stage} />
              <p data-reveal>{axon01.status.body}</p>
              <div data-reveal>
                <Button variant="secondary" to={axon01.status.cta.href}>
                  {axon01.status.cta.label}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <CtaBand
        heading="Follow the formula before the launch."
        body="Development updates as each stage moves, and first notice when AXON 01 is ready."
        primary={{ label: 'Join early access', href: '/early-access' }}
        secondary={{ label: 'Read the FAQ', href: '/faq' }}
      />
    </>
  );
}
