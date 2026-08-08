import { useId } from 'react';
import styles from './BottleStill.module.css';

interface Props {
  /** Mineral light sections need a warmer, softer grounding than the dark hero. */
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * The static AXON pack.
 *
 * This is not a placeholder box. It is the composition that runs whenever
 * WebGL is unavailable, whenever the visitor has asked for reduced motion, and
 * as the poster underneath the 3D canvas while it loads. It has to look
 * finished on its own.
 *
 * Concept packaging. Nothing on this label is a claim.
 */
export function BottleStill({ tone = 'dark', className }: Props) {
  const id = useId().replace(/:/g, '');
  const body = `body-${id}`;
  const cap = `cap-${id}`;
  const collar = `collar-${id}`;
  const sheen = `sheen-${id}`;
  const ground = `ground-${id}`;

  return (
    <svg
      className={[styles.svg, className].filter(Boolean).join(' ')}
      /* Deliberately not `data-tone`: that attribute belongs to page sections
         and drives the header colour observer. */
      data-still-tone={tone}
      viewBox="0 0 400 660"
      role="img"
      aria-label="AXON 01 daily face moisturiser, a satin graphite airless pump bottle. Concept packaging."
    >
      <defs>
        {/* Satin graphite. Dark at both edges, one soft turn of light off-centre. */}
        <linearGradient id={body} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0d1013" />
          <stop offset="14%" stopColor="#181d22" />
          <stop offset="34%" stopColor="#2b3238" />
          <stop offset="46%" stopColor="#20262b" />
          <stop offset="72%" stopColor="#14181c" />
          <stop offset="100%" stopColor="#0a0d0f" />
        </linearGradient>

        <linearGradient id={cap} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0b0e11" />
          <stop offset="16%" stopColor="#1b2126" />
          <stop offset="38%" stopColor="#31383e" />
          <stop offset="52%" stopColor="#232930" />
          <stop offset="100%" stopColor="#0a0c0f" />
        </linearGradient>

        {/* Brushed alloy datum line. */}
        <linearGradient id={collar} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4c545b" />
          <stop offset="22%" stopColor="#b6bec6" />
          <stop offset="38%" stopColor="#8c949c" />
          <stop offset="58%" stopColor="#cdd4da" />
          <stop offset="78%" stopColor="#767e86" />
          <stop offset="100%" stopColor="#3e454b" />
        </linearGradient>

        <linearGradient id={sheen} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={ground} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.5" />
          <stop offset="62%" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Contact shadow. The object is grounded, never floating. */}
      <ellipse cx="200" cy="602" rx="128" ry="26" fill={`url(#${ground})`} />

      {/* Cap, flush with the body. */}
      <rect x="122" y="66" width="156" height="112" rx="9" fill={`url(#${cap})`} />
      <rect
        x="122"
        y="66"
        width="156"
        height="112"
        rx="9"
        fill="none"
        stroke="#39414a"
        strokeWidth="0.75"
        opacity="0.7"
      />

      {/* Alloy collar. */}
      <rect x="118" y="176" width="164" height="9" rx="2" fill={`url(#${collar})`} />

      {/* Body. */}
      <rect x="118" y="183" width="164" height="404" rx="12" fill={`url(#${body})`} />
      <rect
        x="118"
        y="183"
        width="164"
        height="404"
        rx="12"
        fill="none"
        stroke="#39414a"
        strokeWidth="0.75"
        opacity="0.55"
      />

      {/* Edge light down the left shoulder. */}
      <rect x="132" y="192" width="26" height="386" rx="13" fill={`url(#${sheen})`} />

      {/* Label. Wordmark, product index, descriptor. No claims. */}
      <text
        x="200"
        y="352"
        textAnchor="middle"
        fill="#f2f0eb"
        fontFamily="var(--font-sans)"
        fontSize="27"
        fontWeight="600"
        letterSpacing="8.5"
        /* Letter-spacing pushes the last glyph right. Nudge back to centre. */
        dx="-4"
      >
        AXON
      </text>

      <line x1="163" y1="372" x2="237" y2="372" stroke="#a7afb7" strokeWidth="0.75" opacity="0.55" />

      <text
        x="200"
        y="398"
        textAnchor="middle"
        fill="#c8ccd0"
        fontFamily="var(--font-sans)"
        fontSize="12"
        fontWeight="500"
        letterSpacing="3"
        dx="-1.5"
      >
        01
      </text>

      <text
        x="200"
        y="432"
        textAnchor="middle"
        fill="#9aa2aa"
        fontFamily="var(--font-sans)"
        fontSize="7.5"
        fontWeight="500"
        letterSpacing="2.6"
        dx="-1.3"
      >
        DAILY FACE MOISTURISER
      </text>
    </svg>
  );
}
