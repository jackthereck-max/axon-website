import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './DarkChapter.module.css';

interface Props {
  /** Chapter number, shown top right, e.g. "02". */
  chapter: string;
  /** What this dark chapter is, in one or two words. */
  label: string;
  /** The name of whatever comes next. This is the promise that the page continues. */
  nextLabel: string;
  /** One line introducing the next chapter. */
  nextNote?: string;
  /** Adds a "Continue" affordance that scrolls the next section into view. */
  continueTo?: string;
  children: ReactNode;
  className?: string;
}

/**
 * A dark section that cannot be mistaken for the end of the page.
 *
 * The problem this solves is specific and was real on the previous build: a
 * large black section in the middle of a light page reads as a footer, and
 * visitors stop scrolling. Black is what the bottom of a website looks like.
 *
 * So a dark chapter here is never just a black rectangle. It always carries,
 * simultaneously:
 *
 *   1. a chapter indicator, so its position in a sequence is visible
 *   2. a progress line that fills as the chapter is scrolled
 *   3. the name of the next chapter, stated in words before it arrives
 *   4. a downward affordance that scrolls to it
 *   5. a gradient out of black into the light background underneath, so the
 *      boundary is a transition rather than an edge
 *
 * On top of that the persistent header stays visible above it, and every dark
 * chapter on this site contains a moving object. That is seven of the ten
 * continuation signals, and the section can only be read as "more follows".
 */
export function DarkChapter({
  chapter,
  label,
  nextLabel,
  nextNote,
  continueTo,
  children,
  className,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const seen = window.innerHeight - rect.top;
      setProgress(Math.max(0, Math.min(1, seen / total)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const onContinue = () => {
    if (!continueTo) return;
    const target = document.getElementById(continueTo);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={rootRef}
      className={`on-dark ${styles.chapter} ${className ?? ''}`}
      data-tone="dark"
      aria-label={label}
    >
      {/* Chapter indicator and progress. Always visible, top of the chapter. */}
      <div className={`${styles.marker} shell`}>
        <p className={styles.markerLabel}>
          <span className={styles.markerNumber}>{chapter}</span>
          {label}
        </p>
        <span className={styles.track} aria-hidden="true">
          <span className={styles.trackFill} style={{ transform: `scaleX(${progress})` }} />
        </span>
      </div>

      <div className={styles.content}>{children}</div>

      {/* The boundary. The gradient dissolves the black into the light section
          underneath, and the copy names what is coming before it gets there. */}
      <div className={styles.outro}>
        <div className={`${styles.next} shell`}>
          {continueTo ? (
            <button type="button" className={styles.continue} onClick={onContinue}>
              <span className={styles.continueLabel}>Continue</span>
              <span className={styles.arrow} aria-hidden="true" />
              <span className={styles.nextName}>{nextLabel}</span>
            </button>
          ) : (
            <p className={styles.continue}>
              <span className={styles.continueLabel}>Next</span>
              <span className={styles.arrow} aria-hidden="true" />
              <span className={styles.nextName}>{nextLabel}</span>
            </p>
          )}

          {nextNote ? <p className={styles.nextNote}>{nextNote}</p> : null}
        </div>

        <div className={styles.fade} aria-hidden="true" />
      </div>
    </section>
  );
}
