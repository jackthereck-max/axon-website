import { brand } from '../content/axonContent';
import styles from './ProductVisual.module.css';

interface Props {
  /** `hero` is the smaller inline pack, `feature` the large pinned one. */
  variant?: 'hero' | 'feature';
  className?: string;
}

/**
 * The AXON pack.
 *
 * Illustrated entirely in CSS: no image request, no layout shift, and it scales
 * to any viewport without a second asset. It is a stand-in for photography, not
 * a claim about the finished packaging.
 *
 * SWAP POINT FOR REAL PHOTOGRAPHY
 * -------------------------------
 * When the product shoot is delivered, replace the contents of `.stage` below
 * with a single <picture>, keeping the wrapper, the ground shadow and the float
 * class exactly as they are:
 *
 *   <picture>
 *     <source srcSet="/media/axon-01.avif" type="image/avif" />
 *     <source srcSet="/media/axon-01.webp" type="image/webp" />
 *     <img src="/media/axon-01.jpg" alt="" width={720} height={900} />
 *   </picture>
 *
 * Nothing else on the site needs to change. See CONTENT-TODO.md.
 *
 * Decorative: the pack tells the visitor nothing the surrounding copy does not
 * already say, so it is hidden from assistive technology.
 */
export function ProductVisual({ variant = 'hero', className }: Props) {
  return (
    <div
      className={[styles.wrap, styles[variant], className].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      <div className={styles.stage}>
        <div className={styles.float}>
          <div className={styles.bottle}>
            <div className={styles.cap} />
            <div className={styles.collar} />
            <div className={styles.body}>
              <div className={styles.gloss} />
              <div className={styles.label}>
                <span className={styles.labelMark}>AXON</span>
                <span className={styles.labelRule} />
                <span className={styles.labelLine}>{brand.productShortName.replace('AXON ', '')}</span>
                <span className={styles.labelFoot}>DAILY FACE MOISTURISER</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.shadow} />
      </div>
    </div>
  );
}
