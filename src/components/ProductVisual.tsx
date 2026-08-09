import { useId } from 'react';
import styles from './ProductVisual.module.css';

interface Props {
  /**
   * The environment the pack is standing in. Light sections need a real contact
   * shadow and a dark silhouette; dark sections need silver rim light or the
   * pack disappears into the background.
   */
  tone?: 'light' | 'dark';
  /** `hero` and `theatre` differ only in how large the pack is allowed to get. */
  size?: 'hero' | 'theatre' | 'inline';
  /** A slow specular sweep across the body. Off for reduced motion. */
  sweep?: boolean;
  className?: string;
}

/**
 * The AXON pack.
 *
 * This is the original block-shaped bottle, recovered from the pre-redesign
 * build (commit e2bd670, src/components/BottleStill.tsx) and rebuilt: the same
 * silhouette and the same proportions, with the lighting reworked so it holds
 * up on a luminous off-white environment as well as in the dark rooms.
 *
 * It is drawn, not photographed, so there is no image request, no layout shift
 * and no second asset for a retina screen. It is a stand-in for the product
 * shoot, not a statement about the finished packaging.
 *
 * SWAP POINT FOR REAL PHOTOGRAPHY
 * -------------------------------
 * When the shoot is delivered, replace the <svg> below with a <picture>,
 * keeping the wrapper, the shadow and the `data-tone` attribute exactly as they
 * are:
 *
 *   <picture>
 *     <source srcSet="/media/axon-01.avif" type="image/avif" />
 *     <source srcSet="/media/axon-01.webp" type="image/webp" />
 *     <img src="/media/axon-01.jpg" alt="" width={800} height={1320} />
 *   </picture>
 *
 * Nothing else on the site needs to change. See CONTENT-TODO.md.
 *
 * Decorative: the pack tells the visitor nothing the surrounding copy does not
 * already say, so it is hidden from assistive technology.
 */
export function ProductVisual({ tone = 'light', size = 'hero', sweep = false, className }: Props) {
  const uid = useId().replace(/:/g, '');
  const body = `pv-body-${uid}`;
  const cap = `pv-cap-${uid}`;
  const collar = `pv-collar-${uid}`;
  const specular = `pv-spec-${uid}`;
  const ground = `pv-ground-${uid}`;
  const bodyClip = `pv-clip-${uid}`;
  const sweepGrad = `pv-sweep-${uid}`;

  return (
    <div
      className={[styles.wrap, styles[size], className].filter(Boolean).join(' ')}
      data-tone={tone}
      aria-hidden="true"
    >
      <svg className={styles.svg} viewBox="0 0 400 700" role="presentation" focusable="false">
        <defs>
          {/* Satin black. Dark at both edges, one soft turn of light off centre,
              and a hard bright edge on the left shoulder where the key light
              catches it. */}
          <linearGradient id={body} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--pv-edge-cool)" />
            <stop offset="6%" stopColor="var(--pv-shade)" />
            <stop offset="26%" stopColor="var(--pv-mid)" />
            <stop offset="44%" stopColor="var(--pv-face)" />
            <stop offset="74%" stopColor="var(--pv-shade)" />
            <stop offset="94%" stopColor="var(--pv-deep)" />
            <stop offset="100%" stopColor="var(--pv-edge-warm)" />
          </linearGradient>

          <linearGradient id={cap} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--pv-edge-cool)" />
            <stop offset="8%" stopColor="var(--pv-deep)" />
            <stop offset="30%" stopColor="var(--pv-mid)" />
            <stop offset="50%" stopColor="var(--pv-face)" />
            <stop offset="78%" stopColor="var(--pv-deep)" />
            <stop offset="100%" stopColor="var(--pv-edge-warm)" />
          </linearGradient>

          {/* Brushed alloy datum line between the cap and the body. */}
          <linearGradient id={collar} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4c545b" />
            <stop offset="18%" stopColor="#c6ced5" />
            <stop offset="38%" stopColor="#8c949c" />
            <stop offset="58%" stopColor="#d7dee3" />
            <stop offset="80%" stopColor="#767e86" />
            <stop offset="100%" stopColor="#3e454b" />
          </linearGradient>

          <linearGradient id={specular} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="52%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={sweepGrad} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <radialGradient id={ground} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="var(--pv-shadow)" stopOpacity="var(--pv-shadow-core)" />
            <stop offset="55%" stopColor="var(--pv-shadow)" stopOpacity="var(--pv-shadow-mid)" />
            <stop offset="100%" stopColor="var(--pv-shadow)" stopOpacity="0" />
          </radialGradient>

          <clipPath id={bodyClip}>
            <rect x="118" y="183" width="164" height="404" rx="12" />
          </clipPath>
        </defs>

        {/* Contact shadow. The object is grounded, never floating. */}
        <ellipse cx="200" cy="600" rx="132" ry="24" fill={`url(#${ground})`} />

        {/* Cap, flush with the body. */}
        <rect x="122" y="66" width="156" height="112" rx="9" fill={`url(#${cap})`} />
        {/* Top face of the cap: a thin lighter band, so it reads as a solid
            block seen slightly from above rather than a flat rectangle. */}
        <rect x="126" y="68" width="148" height="7" rx="3.5" fill="var(--pv-top)" opacity="0.85" />
        <rect
          x="122"
          y="66"
          width="156"
          height="112"
          rx="9"
          fill="none"
          stroke="var(--pv-rim)"
          strokeWidth="1"
          opacity="var(--pv-rim-alpha)"
        />

        {/* Alloy collar. */}
        <rect x="118" y="176" width="164" height="9" rx="2" fill={`url(#${collar})`} />

        {/* Body. */}
        <rect x="118" y="183" width="164" height="404" rx="12" fill={`url(#${body})`} />

        <g clipPath={`url(#${bodyClip})`}>
          {/* Edge light down the left shoulder. */}
          <rect x="122" y="183" width="30" height="404" fill={`url(#${specular})`} />
          {/* The moving studio reflection. Transform only. */}
          {sweep ? (
            <rect
              className={styles.sweep}
              x="0"
              y="183"
              width="150"
              height="404"
              fill={`url(#${sweepGrad})`}
            />
          ) : null}
        </g>

        <rect
          x="118"
          y="183"
          width="164"
          height="404"
          rx="12"
          fill="none"
          stroke="var(--pv-rim)"
          strokeWidth="1"
          opacity="var(--pv-rim-alpha)"
        />

        {/* Label. Wordmark, product index, descriptor. No claims on this pack. */}
        <text
          x="200"
          y="352"
          textAnchor="middle"
          fill="var(--pv-mark)"
          fontFamily="var(--font-sans)"
          fontSize="30"
          fontWeight="600"
          letterSpacing="7"
          /* Letter-spacing pushes the last glyph right. Nudge back to centre. */
          dx="-3.5"
        >
          AXON
        </text>

        <line
          x1="166"
          y1="372"
          x2="234"
          y2="372"
          stroke="var(--pv-mark)"
          strokeWidth="0.8"
          opacity="0.5"
        />

        <text
          x="200"
          y="399"
          textAnchor="middle"
          fill="var(--pv-mark-2)"
          fontFamily="var(--font-sans)"
          fontSize="13"
          fontWeight="500"
          letterSpacing="3"
          dx="-1.5"
        >
          01
        </text>

        <text
          x="200"
          y="433"
          textAnchor="middle"
          fill="var(--pv-mark-3)"
          fontFamily="var(--font-sans)"
          fontSize="7.5"
          fontWeight="500"
          letterSpacing="2.6"
          dx="-1.3"
        >
          DAILY FACE MOISTURISER
        </text>

        {/* No fill volume, no ingredient line and no benefit claim on this pack.
            None of it is confirmed, and an invented figure on a product visual
            is still an invented figure. */}
      </svg>
    </div>
  );
}
