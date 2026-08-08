import { CanvasTexture, LinearFilter, SRGBColorSpace } from 'three';

/**
 * Draws a string with real letter spacing, one glyph at a time.
 *
 * `ctx.letterSpacing` is still uneven across browsers, and the wordmark depends
 * on its tracking, so the spacing is measured and placed here instead.
 */
function drawTracked(
  ctx: CanvasRenderingContext2D,
  text: string,
  centreX: number,
  y: number,
  tracking: number,
): void {
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total = widths.reduce((sum, w) => sum + w, 0) + tracking * (chars.length - 1);

  let x = centreX - total / 2;
  chars.forEach((char, index) => {
    ctx.fillText(char, x, y);
    x += widths[index] + tracking;
  });
}

/**
 * Builds the AXON 01 label as a texture.
 *
 * Wordmark, product index and descriptor only. There is no benefit claim, no
 * ingredient and no pseudo-scientific small print on this pack, because none of
 * that is confirmed. Concept packaging.
 */
export function createLabelTexture(): CanvasTexture {
  const width = 1024;
  const height = 880;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return new CanvasTexture(canvas);

  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  const sans =
    "'Instrument Sans Variable', 'Instrument Sans', ui-sans-serif, system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

  // Wordmark.
  ctx.fillStyle = '#f2f0eb';
  ctx.font = `600 132px ${sans}`;
  drawTracked(ctx, 'AXON', width / 2, 430, 30);

  // Datum line under the wordmark, echoing the alloy collar above it.
  ctx.strokeStyle = 'rgba(190, 197, 204, 0.6)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 150, 486);
  ctx.lineTo(width / 2 + 150, 486);
  ctx.stroke();

  // Product index.
  ctx.fillStyle = '#c9cdd2';
  ctx.font = `500 54px ${sans}`;
  drawTracked(ctx, '01', width / 2, 566, 10);

  // Descriptor.
  ctx.fillStyle = '#9aa2aa';
  ctx.font = `500 30px ${sans}`;
  drawTracked(ctx, 'DAILY FACE MOISTURISER', width / 2, 646, 9);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}
