import { useEffect, useRef } from 'react';
import { ProductVisual } from './ProductVisual';
import { loadMotion } from '../lib/motion';
import { useIsCompact } from '../hooks/useMediaQuery';
import styles from './PinnedProduct.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Callouts revealed alongside the pack.
 *
 * These describe what the product is being developed to do, in cosmetic terms
 * only. Nothing here may become a performance claim.
 */
const callouts = [
  { label: 'One step', body: 'Applied after cleansing. Nothing layered on top required.' },
  { label: 'Lightweight', body: 'Developed to sit comfortably under whatever comes next.' },
  { label: 'For sensitive, dry skin', body: 'The brief the formulators are working to.' },
  { label: 'Fully listed', body: 'Every ingredient published before launch.' },
] as const;

/**
 * The pinned product moment.
 *
 * The pack holds still in the middle of the viewport while the visitor scrolls
 * past it, scaling and rotating a few degrees as its callouts arrive one at a
 * time. It is one viewport of pinning, which is long enough to read as
 * deliberate and short enough that nobody feels trapped in it.
 *
 * Pinning is dropped entirely on compact viewports, where it costs more than it
 * gives, and under reduced motion. In both cases the pack and every callout
 * render in their final state as a normal stacked section.
 */
export function PinnedProduct({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const isCompact = useIsCompact();
  const enabled = !reducedMotion && !isCompact;

  useEffect(() => {
    if (!enabled) return;

    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void loadMotion().then(({ gsap }) => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        const pack = root.querySelector<HTMLElement>('[data-pack]');
        const items = root.querySelectorAll<HTMLElement>('[data-callout]');

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=100%',
            pin: true,
            // Not `pinSpacing: false`: the placeholder space is what stops the
            // section below jumping up over the pinned one.
            scrub: 0.6,
            anticipatePin: 1,
          },
        });

        if (pack) {
          timeline.fromTo(
            pack,
            { scale: 0.94, rotate: -3 },
            { scale: 1.04, rotate: 3, ease: 'none' },
            0,
          );
        }

        gsap.set(items, { opacity: 0, y: 16 });
        timeline.to(
          items,
          { opacity: 1, y: 0, duration: 0.25, stagger: 0.2, ease: 'power2.out' },
          0.05,
        );
      }, root);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [enabled]);

  return (
    <div className={styles.pinned} ref={rootRef} data-enabled={enabled}>
      <div className={`${styles.inner} shell`}>
        <div className={styles.pack} data-pack>
          <ProductVisual variant="feature" />
        </div>

        <ul className={styles.callouts}>
          {callouts.map((callout) => (
            <li className={styles.callout} key={callout.label} data-callout>
              <h3 className={styles.calloutLabel}>{callout.label}</h3>
              <p className={styles.calloutBody}>{callout.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
