import { marquee } from '../content/axonContent';
import styles from './Marquee.module.css';

/**
 * Section divider.
 *
 * A slow horizontal band of the same phrase, repeated. Decorative rhythm rather
 * than information, so the whole strip is hidden from assistive technology and
 * the animation is dropped entirely under reduced motion, where it becomes a
 * static letterspaced rule.
 *
 * Animated with a CSS transform on a single track, so it composites on the GPU
 * and never touches layout.
 */
export function Marquee() {
  // Two identical tracks. The first scrolls exactly its own width, at which
  // point the second is in the same place it started, so the loop is seamless.
  const track = (
    <span className={styles.track}>
      {Array.from({ length: 6 }, (_, index) => (
        <span className={styles.item} key={index}>
          {marquee}
        </span>
      ))}
    </span>
  );

  return (
    <div className={styles.marquee} aria-hidden="true">
      {track}
      {track}
    </div>
  );
}
