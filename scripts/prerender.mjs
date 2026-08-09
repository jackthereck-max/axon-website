import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

/**
 * Renders the homepage to static HTML at build time.
 *
 * This is the whole reason the site works with JavaScript disabled: the copy,
 * the structure and all three email forms exist in the file Netlify serves, and
 * React hydrates that markup rather than creating it. It also means Netlify's
 * form detector can find the form at deploy time, and that the largest
 * contentful paint does not wait on a JavaScript bundle.
 *
 * Runs after both Vite builds. See the `build` script in package.json.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const distIndex = resolve(distDir, 'index.html');
const serverDir = resolve(distDir, 'server');
const PLACEHOLDER = '<!--axon-app-->';

/*
 * The stylesheet is deliberately left as a linked file rather than inlined.
 * Inlining it was measured on the throttled mobile profile and made first
 * contentful paint worse, not better: doubling the size of the document cost
 * more on a bandwidth-limited link than the round trip it saved, and it also
 * gave up caching the styles separately from the markup.
 */

const { render } = await import(new URL(`file://${resolve(serverDir, 'entry-server.js')}`).href);

const template = await readFile(distIndex, 'utf8');

if (!template.includes(PLACEHOLDER)) {
  throw new Error(
    `Could not find ${PLACEHOLDER} in dist/index.html. The prerender target has moved.`,
  );
}

const html = template.replace(PLACEHOLDER, render());
await writeFile(distIndex, html, 'utf8');

// The server bundle is a build artefact only. Leaving it in dist would publish
// it to the CDN for no reason.
await rm(serverDir, { recursive: true, force: true });

const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`prerender: dist/index.html written with the app inlined (${kb} KB)`);
