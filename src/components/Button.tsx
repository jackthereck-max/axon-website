import { useEffect, useRef, type ReactNode } from 'react';
import { useHasFinePointer } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Link } from '../router/Router';
import styles from './Button.module.css';

/** Magnetic travel is capped hard. It should read as tactile, not animated. */
const MAX_PULL = 5;
const PULL_RADIUS = 90;

type Variant = 'primary' | 'secondary' | 'quiet';

interface CommonProps {
  variant?: Variant;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}

type Props = CommonProps &
  (
    | { to: string; href?: never; onClick?: never; type?: never; disabled?: never }
    | { to?: never; href: string; onClick?: never; type?: never; disabled?: never }
    | {
        to?: never;
        href?: never;
        onClick?: () => void;
        type?: 'button' | 'submit';
        disabled?: boolean;
      }
  );

/**
 * Buttons, in-app link-buttons and external link-buttons.
 *
 * `to` produces a router Link, so it navigates client-side while still being a
 * real href that can be opened in a new tab. `href` produces a plain anchor for
 * anything that leaves the site.
 *
 * The primary variant leans a few pixels toward a desktop cursor that comes
 * close. No scale, no bounce, and switched off entirely for touch pointers and
 * for reduced motion. Secondary and quiet variants never move: only the main
 * action gets the lift, so the hierarchy stays legible.
 */
export function Button({ variant = 'primary', children, icon, className, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const finePointer = useHasFinePointer();
  const reducedMotion = useReducedMotion();
  const magnetic = variant === 'primary' && finePointer && !reducedMotion;

  useEffect(() => {
    if (!magnetic) return;

    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy);
        const reach = PULL_RADIUS + rect.width / 2;

        if (distance > reach) {
          element.style.transform = '';
          return;
        }

        const pull = Math.max(0, 1 - distance / reach);
        const x = (dx / distance || 0) * MAX_PULL * pull;
        const y = (dy / distance || 0) * MAX_PULL * pull - pull * 2;
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };

    const onDown = () => {
      element.style.transform = '';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      if (frame) window.cancelAnimationFrame(frame);
      element.style.transform = '';
    };
  }, [magnetic]);

  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  const content = (
    <>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
    </>
  );

  if ('to' in rest && rest.to) {
    return (
      <Link className={classes} to={rest.to}>
        {content}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    const external = /^https?:/.test(rest.href);
    return (
      <a
        ref={ref}
        className={classes}
        href={rest.href}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {content}
      </a>
    );
  }

  const { onClick, type = 'button', disabled } = rest as Extract<Props, { onClick?: () => void }>;

  return (
    <button ref={ref} className={classes} type={type} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}

/** Play triangle, for anything that will eventually be a player. */
export function PlayIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
      <path d="M1 1.4a.6.6 0 0 1 .92-.5l9 5.6a.6.6 0 0 1 0 1l-9 5.6a.6.6 0 0 1-.92-.5V1.4Z" />
    </svg>
  );
}
