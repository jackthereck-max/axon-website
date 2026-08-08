/**
 * Runtime capability checks.
 *
 * The site has to be complete and premium with every media file and WebGL
 * context missing, so these answers decide which fallback runs, never whether
 * content appears.
 */

let webglResult: boolean | null = null;

/**
 * True when a WebGL2 or WebGL context can actually be created.
 *
 * The answer is probed once and cached, so this is safe to call from a render
 * snapshot as well as from an effect.
 */
export function hasWebGL(): boolean {
  if (webglResult !== null) return webglResult;
  if (typeof document === 'undefined') return false;

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ??
      canvas.getContext('webgl') ??
      canvas.getContext('experimental-webgl');
    webglResult = Boolean(gl);

    // Release the probe context immediately. Browsers cap how many are alive.
    if (gl && 'getExtension' in gl) {
      (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    webglResult = false;
  }

  return webglResult;
}

/**
 * A rough device budget. Low-power phones get fewer pixels and fewer lights
 * rather than a different story.
 */
export function devicePixelBudget(isMobile: boolean): [number, number] {
  if (typeof window === 'undefined') return [1, 1.5];
  const dpr = window.devicePixelRatio || 1;
  const cap = isMobile ? 1.6 : 2;
  return [1, Math.min(dpr, cap)];
}

/** Media files are optional in the prototype. Nothing may 404 into a broken player. */
export async function mediaExists(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    if (!response.ok) return false;
    // A dev server that rewrites unknown paths to index.html would otherwise
    // report an HTML document as a working video.
    const type = response.headers.get('content-type') ?? '';
    return !type.includes('text/html');
  } catch {
    return false;
  }
}
