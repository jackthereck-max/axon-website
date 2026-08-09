import { Fragment } from 'react';
import styles from './SplitText.module.css';

interface Props {
  children: string;
  /** Seconds before the first word starts. */
  delay?: number;
  className?: string;
}

/**
 * A headline split into words at render time, revealed by CSS.
 *
 * This exists specifically for above-the-fold headings. The hero headline is
 * the largest contentful paint element, and hiding it until a JavaScript
 * animation library had downloaded and run pushed LCP out by roughly two
 * seconds on a throttled connection. Splitting during render and animating in
 * CSS means the reveal starts at first paint with nothing to wait for.
 *
 * The words are hidden only inside the keyframe, with `animation-fill-mode:
 * backwards`, so their resting state is fully visible. If the animation never
 * runs, for any reason at all, the headline is simply there.
 *
 * The unsplit string is kept for assistive technology, because a heading
 * chopped into per-word spans is announced badly by some screen readers.
 */
export function SplitText({ children, delay = 0, className }: Props) {
  const words = children.trim().split(/\s+/);

  return (
    <span className={className}>
      <span className="visually-hidden">{children}</span>

      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            <span className={styles.mask}>
              <span
                className={styles.word}
                style={{ animationDelay: `${(delay + index * 0.045).toFixed(3)}s` }}
              >
                {word}
              </span>
            </span>
            {/* The space goes between the masks, never inside one. Inline-block
                elements with no whitespace between them give the browser
                nowhere to break, and the headline would refuse to wrap. */}
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
