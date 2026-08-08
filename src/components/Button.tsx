import { useEffect, useRef, type ReactNode } from 'react';
import { useHasFinePointer } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import styles from './Button.module.css';

/** Magnetic travel is capped at 4px, per the motion system. */
const MAX_PULL = 4;
const PULL_RADIUS = 90;

type Variant = 'primary' | 'secondary' | 'quiet';

interface CommonProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type Props =
  | (CommonProps & { href: string; onClick?: never; type?: never; disabled?: never })
  | (CommonProps & {
      href?: never;
      onClick?: () => void;
      type?: 'button' | 'submit';
      disabled?: boolean;
    });

/**
 * Buttons and link-buttons.
 *
 * On a desktop pointer they lean very slightly toward the cursor when it comes
 * close. Four pixels, no scale, no bounce. It should register as tactile rather
 * than as an animation, and it is switched off entirely for touch and for
 * reduced motion.
 */
export function Button({ variant = 'primary', children, className, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const finePointer = useHasFinePointer();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = element.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = event.clientX - cx;
        const dy = event.clientY - cy;
        const distance = Math.hypot(dx, dy);

        if (distance > PULL_RADIUS + rect.width / 2) {
          element.style.transform = '';
          return;
        }

        const pull = Math.max(0, 1 - distance / (PULL_RADIUS + rect.width / 2));
        element.style.transform = `translate(${(dx / distance || 0) * MAX_PULL * pull}px, ${
          (dy / distance || 0) * MAX_PULL * pull
        }px)`;
      });
    };

    const onLeave = () => {
      element.style.transform = '';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onLeave);
      if (frame) window.cancelAnimationFrame(frame);
      element.style.transform = '';
    };
  }, [finePointer, reducedMotion]);

  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  if ('href' in rest && rest.href) {
    return (
      <a ref={ref} className={classes} href={rest.href}>
        <span className={styles.label}>{children}</span>
      </a>
    );
  }

  const { onClick, type = 'button', disabled } = rest as Extract<Props, { href?: never }>;

  return (
    <button ref={ref} className={classes} type={type} onClick={onClick} disabled={disabled}>
      <span className={styles.label}>{children}</span>
    </button>
  );
}
