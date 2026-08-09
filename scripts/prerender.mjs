import { readFile, writeFile, rm, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

/**
 * Renders every route to its own static HTML file at build time.
 *
 * This is what makes the site a real multi-page website rather than a single
 * page app pretending to be one. Each route ends up as a file Netlify serves
 * directly, which means:
 *
 *   - opening or refreshing any URL works with no SPA fallback and no flash of
 *     the wrong page while JavaScript boots
 *   - the copy and structure of every page exist in the served HTML, so the
 *     site works with JavaScript disabled and search engines see real pages
 *   - Netlify's form detector, which scans deployed HTML at build time, can
 *     find the forms
 *   - the largest contentful paint on every route does not wait on a bundle
 *
 * The client router then takes over, so navigation between these files is
 * instant rather than a full document load.
 *
 * Runs after both Vite builds. See the `build` script in package.json.
 */

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const serverDir = resolve(distDir, 'server');
const PLACEHOLDER = '<!--axon-app-->';
const TITLE = /<title>[\s\S]*?<\/title>/;
const DESCRIPTION = /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/;
const CANONICAL = /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/;
const OG_URL = /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/;
const OG_TITLE = /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/;
const OG_DESCRIPTION = /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/;

const SITE_URL = 'https://axon-skincare.netlify.app';

const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const { render, ROUTES, NOTES } = await import(
  new URL(`file://${resolve(serverDir, 'entry-server.js')}`).href
);

const template = await readFile(resolve(distDir, 'index.html'), 'utf8');

if (!template.includes(PLACEHOLDER)) {
  throw new Error(
    `Could not find ${PLACEHOLDER} in dist/index.html. The prerender target has moved.`,
  );
}

/** Every route in the table, plus one file per note article. */
const pages = [
  ...ROUTES.map((route) => ({
    path: route.path,
    file: route.file,
    title: route.title,
    description: route.description,
  })),
  ...NOTES.map((note) => ({
    path: `/notes/${note.slug}`,
    file: `notes/${note.slug}.html`,
    title: `${note.title} | AXON notes`,
    description: note.standfirst,
  })),
];

let written = 0;
let bytes = 0;

for (const page of pages) {
  const url = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
  const title = escape(page.title);
  const description = escape(page.description);

  // Per-route metadata. Every page gets its own title, description, canonical
  // and Open Graph pair, because a set of pages that all claim to be the
  // homepage is worse for sharing and search than no metadata at all.
  const html = template
    .replace(TITLE, `<title>${title}</title>`)
    .replace(DESCRIPTION, `<meta name="description" content="${description}" />`)
    .replace(CANONICAL, `<link rel="canonical" href="${url}" />`)
    .replace(OG_URL, `<meta property="og:url" content="${url}" />`)
    .replace(OG_TITLE, `<meta property="og:title" content="${title}" />`)
    .replace(OG_DESCRIPTION, `<meta property="og:description" content="${description}" />`)
    .replace(PLACEHOLDER, render(page.path));

  const target = resolve(distDir, page.file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');

  written += 1;
  bytes += Buffer.byteLength(html, 'utf8');
}

// The server bundle is a build artefact only. Leaving it in dist would publish
// it to the CDN for no reason.
await rm(serverDir, { recursive: true, force: true });

/* -------------------------------------------------------------------------- */
/* Sitemap                                                                    */
/* -------------------------------------------------------------------------- */

// Generated from the same route table, so it can never drift out of step with
// the pages that actually exist.
const sitemapUrls = [
  ...ROUTES.filter((route) => !route.noSitemap).map((route) => route.path),
  ...NOTES.map((note) => `/notes/${note.slug}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map((path) => `  <url>\n    <loc>${SITE_URL}${path === '/' ? '/' : path}</loc>\n  </url>`)
  .join('\n')}
</urlset>
`;

await writeFile(resolve(distDir, 'sitemap.xml'), sitemap, 'utf8');

console.log(
  `prerender: ${written} routes written (${(bytes / 1024).toFixed(1)} KB total), ` +
    `sitemap lists ${sitemapUrls.length}`,
);
