import { Button, PlayIcon } from './Button';
import { EmailForm } from './EmailForm';
import { ProductVisual } from './ProductVisual';
import { SplitText } from './SplitText';
import { hero } from '../content/axonContent';
import styles from './Hero.module.css';

/**
 * The hero.
 *
 * The email field is in the hero on purpose. It is the single change on this
 * site that matters most to the business: the visitor can convert before
 * scrolling, and every section below is a reason to come back to it.
 *
 * The whole hero reveal is CSS. Nothing above the fold waits on JavaScript,
 * which is what keeps the headline as an immediate paint rather than something
 * that arrives once an animation library has loaded. Everything below the fold
 * uses `useReveal`, where the cost does not land on a Core Web Vital.
 */
export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`${styles.inner} shell`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-rise style={{ animationDelay: '0.02s' }}>
            {hero.eyebrow}
          </p>

          <h1 className={`display ${styles.headline}`}>
            <SplitText delay={0.06}>{hero.headline}</SplitText>
          </h1>

          <p className={`lede ${styles.subcopy}`} data-rise style={{ animationDelay: '0.12s' }}>
            {hero.subcopy}
          </p>

          <div className={styles.capture} data-rise style={{ animationDelay: '0.18s' }}>
            <EmailForm source="hero" />
          </div>

          <div className={styles.secondary} data-rise style={{ animationDelay: '0.24s' }}>
            <Button variant="quiet" href={hero.secondaryCta.href} icon={<PlayIcon />}>
              {hero.secondaryCta.label}
            </Button>
          </div>

          <p className={styles.status} data-rise style={{ animationDelay: '0.3s' }}>
            <span className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {hero.statusBadge}
            </span>
            <span className={styles.statusLine}>{hero.statusLine}</span>
          </p>
        </div>

        <div className={styles.product} data-rise style={{ animationDelay: '0.16s' }}>
          <ProductVisual variant="hero" />
        </div>
      </div>
    </section>
  );
}
