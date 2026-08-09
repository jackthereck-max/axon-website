import { useEffect, useRef } from 'react';
import { Button } from './Button';
import { EmailForm } from './EmailForm';
import { ProductVisual } from './ProductVisual';
import { SplitText } from './SplitText';
import { hero } from '../content/axonContent';
import { useHasFinePointer } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import styles from './Hero.module.css';

/** Depth response is capped hard. The pack acknowledges the cursor, it does not
    follow it. */
const MAX_SHIFT_PX = 10;
const MAX_TILT_DEG = 2.2;

/**
 * The hero.
 *
 * One screen. Off-white environment, the black pack as the anchor, and the
 * email field in view before anything is scrolled, because that signup is the
 * single change on this site that matters most to the business.
 *
 * The whole reveal is CSS. Nothing above the fold waits on JavaScript, which is
 * what keeps the headline as an immediate paint rather than something that
 * arrives once an animation library has loaded. The only JavaScript here is the
 * pack's depth response, which is an enhancement on top of a finished frame.
 */
export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const finePointer = useHasFinePointer();
  const reducedMotion = useReducedMotion();
  const depth = finePointer && !reducedMotion;

  useEffect(() => {
    if (!depth) return;

    const stage = stageRef.current;
    if (!stage) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        stage.style.transform =
          `translate3d(${(-nx * MAX_SHIFT_PX).toFixed(2)}px, ${(-ny * MAX_SHIFT_PX * 0.6).toFixed(2)}px, 0) ` +
          `rotate(${(nx * MAX_TILT_DEG).toFixed(2)}deg)`;
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) window.cancelAnimationFrame(frame);
      stage.style.transform = '';
    };
  }, [depth]);

  return (
    <section id="top" className={styles.hero} data-tone="light">
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-rise style={{ animationDelay: '0.02s' }}>
            {hero.eyebrow}
          </p>

          <h1 className={`display ${styles.headline}`}>
            <SplitText delay={0.06}>{hero.headline}</SplitText>
          </h1>

          <p className={`lede ${styles.subcopy}`} data-rise style={{ animationDelay: '0.14s' }}>
            {hero.subcopy}
          </p>

          <div className={styles.capture} data-rise style={{ animationDelay: '0.2s' }}>
            <EmailForm source="hero" buttonLabel={hero.primaryCta} />
          </div>

          <div className={styles.secondary} data-rise style={{ animationDelay: '0.26s' }}>
            <Button variant="quiet" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className={styles.product}>
          <div className={styles.stage} ref={stageRef}>
            <ProductVisual tone="light" size="hero" sweep />
          </div>

          {/* Fine annotations beside the pack. Every one is a fact about the
              product, set as instrumentation rather than marketing. */}
          <dl className={styles.annotations} data-rise style={{ animationDelay: '0.3s' }}>
            {hero.annotations.map((item) => (
              <div className={styles.annotation} key={item.key}>
                <dt>{item.key}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <p className={styles.status} data-rise style={{ animationDelay: '0.34s' }}>
            <span className={styles.statusDot} aria-hidden="true" />
            {hero.status}
          </p>
        </div>
      </div>

      <div className={styles.cue} aria-hidden="true">
        <span className={styles.cueLabel}>{hero.scrollCue}</span>
        <span className={styles.cueLine} />
      </div>
    </section>
  );
}
