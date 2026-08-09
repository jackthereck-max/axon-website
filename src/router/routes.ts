/**
 * The route table.
 *
 * One source of truth, used by three things that must never disagree: the
 * router at runtime, the prerenderer at build time (which walks this list to
 * decide which HTML files to write), and the sitemap.
 */

export interface RouteMeta {
  /** The URL path. No trailing slash except for the root. */
  path: string;
  /** <title>. Unique per route. */
  title: string;
  /** <meta name="description">. Unique per route. */
  description: string;
  /**
   * Written into the file name at build time. `/` becomes index.html, and
   * `/axon-01` becomes axon-01.html, which Netlify serves at the clean URL.
   */
  file: string;
  /** Excluded from the sitemap. Confirmation and error pages have no business there. */
  noSitemap?: boolean;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    file: 'index.html',
    title: 'AXON | A one-step daily face moisturiser, in development',
    description:
      'AXON 01 is a one-step daily face moisturiser being developed in Australia for sensitive, dry skin. Follow the formula and join the early-access list.',
  },
  {
    path: '/axon-01',
    file: 'axon-01.html',
    title: 'AXON 01 | The product',
    description:
      'AXON 01 is one daily moisturising step, developed for sensitive, dry skin. Turn the pack, read the brief, and see where the formula currently stands.',
  },
  {
    path: '/story',
    file: 'story.html',
    title: 'The story | AXON',
    description:
      'AXON began with one person’s bathroom cabinet full of products that never felt quite right. Why a doctor with sensitive, dry skin started developing one product.',
  },
  {
    path: '/development',
    file: 'development.html',
    title: 'Development | AXON',
    description:
      'Sample, use, note, refine, repeat. How AXON 01 is being developed with a Korean cosmetic formulation laboratory, and exactly where it stands today.',
  },
  {
    path: '/notes',
    file: 'notes.html',
    title: 'Notes | AXON',
    description:
      'Development notes from AXON: why it is one product, why the formula is still changing, and what happens between one sample and the next.',
  },
  {
    path: '/early-access',
    file: 'early-access.html',
    title: 'Early access | AXON',
    description:
      'Follow the formula before the launch. Development updates, a chance to share feedback, and first notice when AXON 01 is ready in Australia.',
  },
  {
    path: '/faq',
    file: 'faq.html',
    title: 'FAQ | AXON',
    description:
      'What AXON 01 is, who it is being developed for, where the formula stands, and when launch information will be shared.',
  },
  {
    path: '/thank-you',
    file: 'thank-you.html',
    title: 'You are on the list | AXON',
    description: 'You have joined the AXON early-access list. Here is what happens next.',
    noSitemap: true,
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy policy | AXON',
    description:
      'How AXON collects, uses and stores the email addresses given to the early-access list.',
  },
  {
    path: '/terms',
    file: 'terms.html',
    title: 'Terms of use | AXON',
    description: 'The terms that apply to using the AXON website.',
  },
  {
    path: '/404',
    file: '404.html',
    title: 'Page not found | AXON',
    description: 'That page does not exist.',
    noSitemap: true,
  },
];

/** Note articles live under /notes and are prerendered from the content layer. */
export const NOTE_ROUTE_PREFIX = '/notes/';

export function routeMeta(path: string): RouteMeta | undefined {
  return ROUTES.find((route) => route.path === path);
}
