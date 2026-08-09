import { useEffect, useRef } from 'react';
import { Button, PlayIcon } from './Button';
import { EmailForm } from './EmailForm';
import { ProductVisual } from './ProductVisual';
import { hero } from '../content/axonContent';
import { loadMotion, splitWords, EASE } from '../lib/motion';
import styles from './Hero.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * The hero.
 *
 * The email field is in the hero on purpose. It is the single change on this
 * site that matters most to the business: the visitor can convert before
 * scrolling, and every section below is a reason to come back to it.
 *
 * The hero reveal runs on a timeline rather than a ScrollTrigger, because it is
 * already in view on load. Everything below the fold uses `useReveal`.
 */
export function Hero({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const root = rootRef.current;
    const headline = headlineRef.current;
    if (!root || !headline) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;

      const words = splitWords(headline);
      const rest = root.querySelectorAll<HTMLElement>('[data-hero-item]');

      ctx = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: EASE } });

        if (words) {
          gsap.set(words, { yPercent: 115, opacity: 0 });
          timeline.to(words, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.05 }, 0.1);
        }

        gsap.set(rest, { opacity: 0, y: 18 });
        timeline.to(rest, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 0.35);
      }, root);
    });

    // If the motion stack is slow or blocked, the hero must not stay hidden.
    const failsafe = window.setTimeout(() => {
      if (cancelled) return;
      const hidden = root.querySelectorAll<HTMLElement>('[data-hero-item]');
      for (const element of hidden) {
        if (getComputedStyle(element).opacity === '0') element.style.opacity = '';
      }
    }, 2000);

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      ctx?.revert();
    };
  }, [reducedMotion]);

  return (
    <section id="top" className={styles.hero} ref={rootRef}>
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-hero-item>
            {hero.eyebrow}
          </p>

          <h1 className={`display ${styles.headline}`} ref={headlineRef}>
            {hero.headline}
          </h1>

          <p className={`lede ${styles.subcopy}`} data-hero-item>
            {hero.subcopy}
          </p>

          <div className={styles.capture} data-hero-item>
            <EmailForm source="hero" />
          </div>

          <div className={styles.secondary} data-hero-item>
            <Button variant="quiet" href={hero.secondaryCta.href} icon={<PlayIcon />}>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <p className={styles.status} data-hero-item>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {hero.statusBadge}
            </span>
            <span className={styles.statusLine}>{hero.statusLine}</span>
          </p>
        </div>

        <div className={styles.product} data-hero-item>
          <ProductVisual variant="hero" />
        </div>
      </div>
    </section>
  );
}
