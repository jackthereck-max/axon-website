import { useEffect, useRef } from 'react';
import { Button } from './Button';
import { ProductBottle } from './ProductBottle';
import { SignalField, type SignalFieldHandle } from './SignalField';
import { hero, t } from '../content/axonContent';
import styles from './Hero.module.css';

interface Props {
  reducedMotion: boolean;
  /** Set once the intro has left, so the hero arrives instead of being there. */
  ready: boolean;
}

/**
 * The hero.
 *
 * Text and the primary call to action are plain DOM and paint immediately.
 * Everything cinematic behind them is additive: the pack, the settled signal
 * field and the reveal all arrive after the words are already readable.
 */
export function Hero({ reducedMotion, ready }: Props) {
  const fieldRef = useRef<SignalFieldHandle>(null);

  // The field opens already resolved. The noise belongs to the intro; by the
  // time the hero is on screen the signal has done its work.
  useEffect(() => {
    fieldRef.current?.setProgress(1);
  }, []);

  return (
    <section id="top" className={`${styles.hero} on-dark`} data-tone="dark" data-ready={ready}>
      <div className={styles.field} aria-hidden="true">
        <SignalField ref={fieldRef} initialProgress={1} density="low" still={reducedMotion} />
      </div>

      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}>{t(hero.eyebrow)}</p>

          <h1 className={`display ${styles.headline}`}>{t(hero.headline)}</h1>

          <p className={`lede ${styles.body}`}>{t(hero.body)}</p>

          <div className={styles.actions}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button variant="secondary" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <p className={styles.status}>
            <span className={styles.statusRule} aria-hidden="true" />
            {t(hero.status)}
          </p>
        </div>

        <div className={styles.product}>
          <ProductBottle variant="hero" reducedMotion={reducedMotion} tone="dark" />
        </div>
      </div>
    </section>
  );
}
