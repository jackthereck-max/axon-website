/**
 * AXON content.
 *
 * Every public sentence on the site lives in this file. Components hold no copy
 * of their own, so the whole site can be proofread and compliance-checked here
 * without opening a component.
 *
 * ---------------------------------------------------------------------------
 * Australian cosmetic advertising compliance
 * ---------------------------------------------------------------------------
 * AXON is a cosmetic. A therapeutic claim would make it a therapeutic good
 * requiring ARTG registration, so the copy in this file stays inside cosmetic
 * language.
 *
 * Allowed:  moisturise, hydrate, cleanse, protect, keep skin in good condition,
 *           smooth the appearance of, helps skin look/feel, soften, comfort.
 *
 * Banned:   repairs, heals, treats, restores the skin barrier, anti-inflammatory,
 *           reduces redness or inflammation, regenerates skin cells, treats
 *           eczema / psoriasis / dermatitis / acne, clinically proven,
 *           dermatologist recommended.
 *
 * Also banned, under ACCC greenwashing enforcement: "clean", "green",
 * "eco-friendly", "sustainable" and similar, unless substantiated. Nothing here
 * is substantiated yet, so none of it appears.
 *
 * Nothing in this file may state an ingredient, INCI name, test result,
 * testimonial, review count, press quote, certification, signup number, price
 * or founder biography as fact. Where real content is required and unknown, use
 * the PLACEHOLDER pattern below and list it in CONTENT-TODO.md.
 *
 * Australian English throughout. No em dashes in public copy.
 */

/**
 * Marks copy the client still has to supply.
 *
 * Rendered visibly as a placeholder so it can never be mistaken for finished
 * copy. The text inside must describe what is needed, never invent a
 * plausible-sounding fact to stand in for it.
 */
export const P = (description: string): string => `{{PLACEHOLDER: ${description}}}`;

/** True for any string produced by `P`. Used by components to style it. */
export const isPlaceholder = (value: string): boolean =>
  value.startsWith('{{PLACEHOLDER:') && value.endsWith('}}');

/** The description inside a placeholder token, for display. */
export const placeholderText = (value: string): string =>
  value.replace(/^\{\{PLACEHOLDER:\s*/, '').replace(/\}\}$/, '');

/* -------------------------------------------------------------------------- */
/* Brand and metadata                                                         */
/* -------------------------------------------------------------------------- */

export const brand = {
  name: 'AXON',
  productName: 'AXON 01 Daily Face Moisturiser',
  productShortName: 'AXON 01',
  statusBadge: 'IN DEVELOPMENT',
  tagline: 'One step. Then get on with your day.',
} as const;

export const meta = {
  title: 'AXON | A one-step daily face moisturiser, in development',
  description:
    'AXON is a one-step daily face moisturiser being developed in Australia for sensitive, dry skin. Join the early-access list for updates as we develop it.',
  /** No production domain is confirmed. Update before launch. */
  siteUrl: 'https://axon-skincare.netlify.app',
  ogImage: '/media/og-axon.png',
  locale: 'en_AU',
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const nav = [
  { label: 'The product', href: '#the-product' },
  { label: 'The process', href: '#the-process' },
  { label: 'Founder', href: '#founder' },
  { label: 'Early access', href: '#early-access' },
  { label: 'FAQ', href: '#faq' },
] as const;

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: 'A ONE-STEP FACE MOISTURISER, IN DEVELOPMENT',
  headline: brand.tagline,
  subcopy:
    'AXON is being developed for people who want a lighter, simpler way to care for sensitive, dry skin.',
  secondaryCta: { label: 'Watch the founder story', href: '#founder' },
  statusBadge: brand.statusBadge,
  statusLine: 'Coming soon in Australia',
} as const;

/* -------------------------------------------------------------------------- */
/* Marquee divider                                                            */
/* -------------------------------------------------------------------------- */

export const marquee = 'ONE STEP · DAILY · SENSITIVE SKIN ·';

/* -------------------------------------------------------------------------- */
/* The product                                                                */
/* -------------------------------------------------------------------------- */

export const product = {
  eyebrow: 'THE PRODUCT',
  heading: 'One product. Considered, not lazy.',
  intro:
    'A single daily moisturiser, developed to do its job and then get out of your way. Here is what it is for, who it is for, and what we are deliberately leaving out.',
  features: [
    {
      index: '01',
      title: 'What it does',
      body: 'Moisturises and hydrates. The brief is skin that feels comfortable and soft through the day, from one step rather than five.',
    },
    {
      index: '02',
      title: "Who it's for",
      body: 'People with sensitive, dry skin who want fewer steps. If your routine has quietly grown to six products, this is being made for you.',
    },
    {
      index: '03',
      title: 'What we left out',
      body: P(
        'specific exclusions the formulation will be free from, for example fragrance or essential oils. Client to confirm once the formula is locked, and only list exclusions that are true of the final formulation',
      ),
    },
  ],
  ingredients: {
    heading: 'Every ingredient, listed in plain English.',
    body: 'When the formulation is final, every ingredient will be published here with its INCI name and what it is actually doing. No proprietary blends, no unnamed complexes.',
    note: 'The formulation is still being finalised. This table is the format the final ingredient list will be published in, not a draft of it.',
    columns: { inci: 'INCI name', purpose: 'What it does' },
    /**
     * Deliberately empty of real data. Rows carry placeholders only. Do not
     * populate these with plausible cosmetic ingredients: an invented INCI list
     * is a fabricated factual claim and a labelling compliance risk.
     */
    rows: [
      { inci: P('INCI name 1'), purpose: P('plain-English purpose, client to supply') },
      { inci: P('INCI name 2'), purpose: P('plain-English purpose, client to supply') },
      { inci: P('INCI name 3'), purpose: P('plain-English purpose, client to supply') },
      { inci: P('INCI name 4'), purpose: P('plain-English purpose, client to supply') },
      { inci: P('INCI name 5'), purpose: P('plain-English purpose, client to supply') },
    ],
  },
  ritual: {
    heading: 'The one-step ritual.',
    steps: [
      { number: '01', title: 'Cleanse', body: 'However you already do it. We are not replacing that.' },
      {
        number: '02',
        title: 'AXON',
        body: 'A small amount over the face, morning or evening, or both if you want to.',
      },
      { number: '03', title: "That's it", body: 'There is no step three. That is the entire point.' },
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* The process                                                                */
/* -------------------------------------------------------------------------- */

export type MilestoneStatus = 'complete' | 'in-progress' | 'upcoming';

export const process = {
  eyebrow: 'THE PROCESS',
  heading: "We're building this in the open.",
  intro:
    'Most brands appear fully formed and never mention the eighteen months before that. We would rather show the work, including the parts that are not finished.',
  statusLabels: {
    complete: 'Complete',
    'in-progress': 'In progress',
    upcoming: 'Upcoming',
  } satisfies Record<MilestoneStatus, string>,
  milestones: [
    {
      id: 'concept',
      title: 'Concept',
      status: 'complete' as MilestoneStatus,
      date: P('date this stage completed'),
      body: 'The decision to make one moisturiser rather than a range, and to develop it for sensitive, dry skin.',
    },
    {
      id: 'brief',
      title: 'Formulation brief',
      status: 'complete' as MilestoneStatus,
      date: P('date this stage completed'),
      body: 'The written brief handed to the formulators: texture, finish, what the product has to feel like, and what it must not contain.',
    },
    {
      id: 'samples',
      title: 'Lab samples',
      status: 'in-progress' as MilestoneStatus,
      date: P('date this stage started'),
      body: P(
        'short note on where sample development currently stands, for example which round of samples is being assessed. Client to supply and update as it changes',
      ),
    },
    {
      id: 'stability',
      title: 'Stability testing',
      status: 'upcoming' as MilestoneStatus,
      date: P('expected date or quarter'),
      body: 'Testing how the formulation holds up over time and across temperatures. This determines the shelf life and the packaging.',
    },
    {
      id: 'packaging',
      title: 'Packaging',
      status: 'upcoming' as MilestoneStatus,
      date: P('expected date or quarter'),
      body: P('short note on packaging decisions still to be made. Client to supply'),
    },
    {
      id: 'launch',
      title: 'Launch',
      status: 'upcoming' as MilestoneStatus,
      date: P('expected launch window. Do not publish a specific date until it is certain'),
      body: 'First release in Australia, to the early-access list before anyone else.',
    },
  ],
  closing: "Join the list and you'll hear about each stage as it happens.",
} as const;

/* -------------------------------------------------------------------------- */
/* Founder                                                                    */
/* -------------------------------------------------------------------------- */

export const founder = {
  eyebrow: 'FOUNDER',
  heading: 'Why AXON exists.',
  /**
   * The founder's name, background and story are not supplied. Do not invent
   * them, and do not infer a profession, a city or a credential from anything
   * elsewhere in the repository.
   */
  name: P("founder's name"),
  role: P("founder's role or one-line description, for example 'Founder, AXON'"),
  pullQuote: P(
    'one line from the founder, in their own words, about why they started AXON. This is set large in the display serif, so it wants to be short',
  ),
  body: [
    P(
      'first paragraph of the founder story: what the founder was dealing with, and what was frustrating about the routines available. Written in the founder\'s own words and approved by them',
    ),
    P(
      'second paragraph: what they decided to make instead, and why one step rather than a range. Keep this to what the product does cosmetically. It must not describe treating a skin condition',
    ),
  ],
  portraitAlt: P('description of the founder portrait, for screen readers'),
  portraitCaption: 'Founder portrait to be commissioned.',
  film: {
    heading: 'The founder story',
    duration: P('film runtime'),
    playLabel: 'Play the founder story',
    posterAlt: P('description of the founder film poster frame, for screen readers'),
    pendingHeading: 'Film not yet shot',
    pendingBody:
      'The founder story film has not been produced. Once it exists, drop the file in and this becomes a click-to-play player with captions.',
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Early access                                                               */
/* -------------------------------------------------------------------------- */

export const earlyAccess = {
  eyebrow: 'EARLY ACCESS',
  heading: 'Be first, and help shape it.',
  intro:
    'The early-access list is small on purpose. It is where the product gets decided, not just announced.',
  benefits: [
    {
      index: '01',
      title: 'First access at launch',
      body: 'The list is emailed before the product is available to anyone else.',
    },
    {
      index: '02',
      title: 'Founding-member pricing',
      body: P(
        'the founding-member offer, for example a discount or a fixed price for the first order. Client to confirm the exact offer before this is published',
      ),
    },
    {
      index: '03',
      title: 'A say in the final product',
      body: 'A short survey while the formulation is still open, on texture, finish and what you want left out.',
    },
  ],
  /**
   * Renders only when a real, verified number is supplied. Leave as null.
   * A hardcoded count is fabricated social proof.
   */
  signupCount: null as number | null,
  signupCountNote: P('signup count. Hidden until a real number is available'),
  signupCountTemplate: (count: number) => `${count.toLocaleString('en-AU')} people on the list`,
} as const;

/* -------------------------------------------------------------------------- */
/* Email capture                                                              */
/* -------------------------------------------------------------------------- */

export const emailForm = {
  label: 'Email address',
  placeholder: 'your@email.com',
  button: 'Join the early-access list',
  buttonBusy: 'Joining...',
  smallPrint: 'No spam. Occasional updates as we develop. Unsubscribe anytime.',
  errors: {
    empty: 'Enter your email address so we know where to send updates.',
    invalid: 'That does not look like an email address. Check it and try again.',
    failed: 'Something went wrong sending that. Try again in a moment.',
  },
} as const;

/* -------------------------------------------------------------------------- */
/* FAQ                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Answers are provisional on purpose. "We are still finalising X" is honest,
 * on-brand for a build-in-public project, and safer than a fabricated answer.
 */
export const faq = {
  eyebrow: 'FAQ',
  heading: 'The questions we actually get.',
  items: [
    {
      q: 'When is it launching?',
      a: "We haven't set a date. The formulation has to be finished and stability tested first, and we would rather be late than ship something we are not happy with. The early-access list hears the date before it is announced anywhere else.",
    },
    {
      q: 'What does "one step" actually mean?',
      a: 'It means one product after cleansing, rather than a serum, an essence, a moisturiser and whatever else. AXON is being developed to moisturise and hydrate in a single application, so the rest of the routine is optional rather than assumed.',
    },
    {
      q: 'Is it suitable for sensitive skin?',
      a: 'Sensitive, dry skin is who we are developing it for, and it is the priority the formulators are working to. We will publish the full ingredient list before launch so you can check it against anything you personally react to. If you have a diagnosed skin condition, talk to your doctor or pharmacist rather than relying on a website.',
    },
    {
      q: 'Will it be fragrance-free?',
      a: P(
        'the fragrance position. This is one of the most common questions for sensitive-skin products and needs a definite answer before launch. Client to confirm',
      ),
    },
    {
      q: 'Where will it ship?',
      a: 'Australia first. We are launching here because it is where we are, and because getting one market right matters more than being everywhere. Other countries will depend on demand and on the regulatory work each one needs.',
    },
    {
      q: 'How much will it cost?',
      a: P(
        'the price or price range. Do not publish a number until it is confirmed, and remember the early-access list has been promised founding-member pricing',
      ),
    },
    {
      q: 'Is it tested on animals?',
      a: P(
        'the animal testing position. Australia bans cosmetic animal testing under the Industrial Chemicals Act, so this can almost certainly be answered plainly, but the client should confirm it applies across their whole supply chain before it is published',
      ),
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Trust row                                                                  */
/* -------------------------------------------------------------------------- */

export const trust = [
  { label: 'Made in Australia', pending: P('confirm where the product is manufactured and filled before publishing this') },
  { label: 'Every ingredient listed', pending: null },
  { label: 'Not tested on animals', pending: P('confirm before publishing') },
] as const;

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export const footer = {
  heading: 'One step. Then get on with your day.',
  blurb: 'A one-step daily face moisturiser, in development in Australia.',
  social: [{ label: 'Instagram', href: 'https://www.instagram.com/axonkosmetica/' }],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
  copyright: (year: number) => `© ${year} AXON. All rights reserved.`,
} as const;

/* -------------------------------------------------------------------------- */
/* Thank you page                                                             */
/* -------------------------------------------------------------------------- */

export const thankYou = {
  title: 'You are on the list | AXON',
  heading: 'You are on the list.',
  body: 'That is the whole signup. No confirmation hoops, no welcome sequence you have to escape from.',
  next: {
    heading: 'What happens next',
    items: [
      'An occasional email as each development stage lands. Not weekly, not automated.',
      'A short survey while the formulation is still open, so you can put your view into it.',
      'First access when AXON goes on sale in Australia.',
    ],
  },
  referral: {
    heading: 'Know someone with the same problem?',
    body: 'Share your link. If they join, we will know it came from you.',
    copyLabel: 'Copy link',
    copiedLabel: 'Copied',
    shareLabel: 'Share',
  },
  back: 'Back to the site',
} as const;
