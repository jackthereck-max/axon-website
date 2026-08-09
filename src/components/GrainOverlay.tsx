/**
 * Film grain.
 *
 * An SVG turbulence field fixed over the whole page at 4% opacity. The browser
 * rasterises the filter once into a composited layer, so it never repaints
 * during scroll and costs nothing per frame.
 *
 * Purely decorative: pointer-events off, hidden from assistive technology.
 */
export function GrainOverlay() {
  return (
    <svg className="grain" aria-hidden="true" focusable="false">
      <filter id="axon-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
        {/* Drops the colour out of the noise so it reads as grain, not confetti. */}
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#axon-grain)" />
    </svg>
  );
}
