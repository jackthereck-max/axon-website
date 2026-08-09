/**
 * Film grain.
 *
 * A fixed layer of tiled noise over the whole page at 4% opacity. The noise
 * itself is a small SVG turbulence tile carried as a background image in
 * globals.css, so it costs one 180px rasterisation rather than a viewport-sized
 * filter, and it never repaints during scroll.
 *
 * Purely decorative: pointer-events off, and nothing for assistive technology
 * to announce.
 */
export function GrainOverlay() {
  return <div className="grain" aria-hidden="true" />;
}
