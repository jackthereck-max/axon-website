/**
 * AXON content.
 *
 * Every public sentence on the site lives in this file. Components hold no copy
 * of their own, so the whole site can be proofread and compliance-checked here
 * without opening a component.
 *
 * ---------------------------------------------------------------------------
 * The one rule that governs this file
 * ---------------------------------------------------------------------------
 * Nothing in here may be a placeholder, an instruction to the client, or an
 * invented fact. This is a client preview: it has to read as finished work.
 *
 * Where a fact is not confirmed, the answer is one of exactly two things:
 *
 *   1. Leave the element out entirely.
 *   2. Say, in consumer-facing language, that it will be shared when confirmed.
 *
 * The gap is then recorded in CONTENT-TODO.md, which is a repository file and
 * never rendered. If you find yourself writing "client to supply" in this file,
 * you are writing it in the wrong file.
 *
 * ---------------------------------------------------------------------------
 * Australian cosmetic advertising compliance
 * ---------------------------------------------------------------------------
 * AXON is a cosmetic. A therapeutic claim would make it a therapeutic good
 * requiring ARTG registration, so the copy here stays inside cosmetic language.
 *
 * Allowed:  moisturises, hydrates, helps skin feel soft, helps skin feel
 *           comfortable, helps keep skin in good condition, designed for
 *           sensitive dry skin, helps skin look or feel smoother.
 *
 * Banned:   repairs, heals, treats, restores the skin barrier,
 *           anti-inflammatory, reduces redness, regenerates, night repair,
 *           regeneration, treats eczema / psoriasis / dermatitis / acne,
 *           clinically proven, dermatologist recommended, dermatologist tested,
 *           medical grade, therapeutic.
 *
 * Also banned, under ACCC greenwashing enforcement: "clean", "green",
 * "eco-friendly", "sustainable" and similar, unless substantiated. Nothing here
 * is substantiated yet, so none of it appears.
 *
 * The founder is a doctor. That is biography, not evidence, and the copy never
 * uses it as proof that the product works.
 *
 * Nothing in this file may state an ingredient, INCI name, test result,
 * testimonial, review count, press quote, certification, signup number, price,
 * sample number, laboratory name or launch date as fact.
 *
 * Australian English throughout. No em dashes and no en dashes in public copy.
 */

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
    'AXON 01 is a one-step daily face moisturiser being developed in Australia for sensitive, dry skin. Follow the formula and join the early-access list.',
  /** No production domain is confirmed. Update before launch. */
  siteUrl: 'https://axon-skincare.netlify.app',
  ogImage: '/media/og-axon.png',
  locale: 'en_AU',
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const nav = [
  { label: 'Story', href: '#story' },
  { label: 'Development', href: '#development' },
  { label: 'AXON 01', href: '#product' },
  { label: 'Early access', href: '#early-access' },
] as const;

/* -------------------------------------------------------------------------- */
/* 1. Hero                                                                    */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: 'AXON 01 / IN DEVELOPMENT',
  headline: brand.tagline,
  subcopy:
    'A one-step daily moisturiser being developed for sensitive, dry skin. Less routine. More getting on with your day.',
  primaryCta: 'Join early access',
  secondaryCta: { label: 'See why AXON exists', href: '#story' },
  /** Fine annotations set beside the pack. Fact, not claim. */
  annotations: [
    { key: 'Product', value: 'AXON 01' },
    { key: 'Category', value: 'Daily face moisturiser' },
    { key: 'Steps', value: 'One' },
    { key: 'First market', value: 'Australia' },
  ],
  status: 'Formula in development',
  scrollCue: 'Scroll',
} as const;

/* -------------------------------------------------------------------------- */
/* 2. Recognition                                                             */
/* -------------------------------------------------------------------------- */

export const recognition = {
  eyebrow: 'THE PROBLEM',
  heading: 'Skincare became a routine. He wanted one product.',
  /** Each beat replaces the one before it as the cabinet clears. */
  beats: [
    {
      id: 'tried',
      count: '01',
      line: 'He tried product after product.',
      note: 'Cleansers, serums, essences, creams. Some of them twice.',
    },
    {
      id: 'stacked',
      count: '02',
      line: 'The routine kept getting longer.',
      note: 'Five minutes became ten. The shelf filled up. The problem did not go away.',
    },
    {
      id: 'missing',
      count: '03',
      line: 'None of it was the one product he actually wanted.',
      note: 'Something simple enough to use every day without thinking about it.',
    },
  ],
  closing: 'So he stopped looking for it and started developing it.',
} as const;

/* -------------------------------------------------------------------------- */
/* 3. Founder                                                                 */
/* -------------------------------------------------------------------------- */

export const founder = {
  eyebrow: 'FOUNDER',
  heading: 'It started with what he could not find.',
  opening:
    'AXON did not begin with a product range. It began with one person’s bathroom cabinet full of products that never felt quite right.',
  body: [
    'The founder is a doctor with sensitive, dry skin. His face could still feel uncomfortable and often look red, and none of the routines he worked through changed that in a way that felt worth the effort.',
    'What frustrated him was not only the skin. It was the shape of the category. Six steps, a vocabulary you have to learn, and very little of it spoken to men in a way that did not turn skincare into a performance.',
    'So the brief became narrow on purpose. One product he would genuinely want to use every day, developed for skin like his, simple enough that using it never becomes a decision.',
    'That work is now underway with a Korean cosmetic formulation laboratory. The formula is not finished, and it is being revised, which is why this site shows the development rather than a launch.',
  ],
  /** Set in the serif. The founder speaks once, in his own register. */
  pull: 'One product he would actually want to use every day.',
  /**
   * No founder photograph has been supplied, and inventing one, casting a stock
   * model, or drawing a silhouette would all be worse than not having it. The
   * portrait frame renders as a designed plate until the real photograph lands.
   * See CONTENT-TODO.md.
   */
  portrait: {
    src: null as string | null,
    alt: '',
    /** Consumer-facing, and true. */
    caption: 'Founder portrait to come.',
    /** The annotations that stand in the frame in the meantime. */
    plate: [
      { key: 'Founder', value: 'A doctor with sensitive, dry skin' },
      { key: 'Based', value: 'Australia' },
      { key: 'Working with', value: 'A Korean cosmetic formulation laboratory' },
    ],
  },
  film: {
    heading: 'The founder film',
    status: 'Founder film in production',
    body: 'A short film on why AXON exists, and what a one-step routine actually has to do. It will be published here when it is finished.',
    /** Nothing to play yet, so the poster is not a fake play button. */
    src: null as string | null,
  },
} as const;

/* -------------------------------------------------------------------------- */
/* 4. Formulation loop                                                        */
/* -------------------------------------------------------------------------- */

export const formulation = {
  eyebrow: 'THE LOOP',
  heading: 'The formula is not finished. That is the point.',
  intro:
    'Each version is used in daily life, documented and returned to the laboratory for refinement.',
  /** Five beats, in order. The sequence label is one word per step. */
  steps: [
    {
      id: 'sample',
      label: 'Sample',
      title: 'A version arrives',
      body: 'The laboratory sends a new version of the formula, made to the current brief.',
    },
    {
      id: 'use',
      label: 'Use',
      title: 'It goes into a normal routine',
      body: 'The founder uses it himself, the way anyone would use it. Every morning, on his own skin, in real conditions.',
    },
    {
      id: 'note',
      label: 'Note',
      title: 'Texture, finish, feel, usability',
      body: 'How it spreads. How it sits after ten minutes. Whether it is comfortable all day, and whether he wants to reach for it again tomorrow.',
    },
    {
      id: 'refine',
      label: 'Refine',
      title: 'The notes go back',
      body: 'Those observations return to the laboratory, and the formulators adjust the formula against them.',
    },
    {
      id: 'repeat',
      label: 'Repeat',
      title: 'And again',
      body: 'A revised version comes back, and the loop starts over. It ends when the product is right, not when the calendar says so.',
    },
  ],
  stage: {
    label: 'Current stage',
    value: 'Formula refinement',
  },
  /** An honest limit on what personal use is and is not. */
  disclaimer:
    'This is one person using samples in daily life and describing how they feel to use. It is product development, not a clinical study, and nothing here is presented as evidence of a result.',
} as const;

/* -------------------------------------------------------------------------- */
/* 5. Product theatre                                                         */
/* -------------------------------------------------------------------------- */

export const theatre = {
  eyebrow: 'AXON 01',
  /** Three messages, revealed against a visible change in the product. */
  messages: [
    { id: 'one-step', title: 'One daily step', note: 'Applied after cleansing. Nothing layered on top required.' },
    {
      id: 'sensitive',
      title: 'Developed for sensitive, dry skin',
      note: 'The brief the formulators are working to.',
    },
    {
      id: 'refining',
      title: 'The formula is still being refined',
      note: 'Version by version, until it is right.',
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 6. Product experience                                                      */
/* -------------------------------------------------------------------------- */

export const product = {
  eyebrow: 'THE BRIEF',
  heading: 'One product. Considered from every angle.',
  intro:
    'A single daily moisturiser, developed to do its job and then get out of your way. This is the brief the formulators are working to.',
  points: [
    {
      index: '01',
      title: 'Light enough for every day',
      body: 'It has to be something you would use each morning without thinking about it, not a product you save for a good night’s sleep.',
    },
    {
      index: '02',
      title: 'Comfortable on sensitive, dry skin',
      body: 'Developed to moisturise and to help skin feel comfortable and soft through the day. That is the target it is being measured against.',
    },
    {
      index: '03',
      title: 'Simple enough to become automatic',
      body: 'One moisturising step after cleansing. No sequence to learn and nothing that only works if you also bought the other four.',
    },
    {
      index: '04',
      title: 'Honest about the details',
      body: 'Texture, finish and the full formulation will be published here once they are confirmed, in plain English.',
    },
  ],
  /**
   * The ingredient table stays hidden until real information exists. This is a
   * commitment, not a table of blanks.
   */
  ingredientPromise:
    'Every ingredient will be published in plain English when the formula is final.',
} as const;

/* -------------------------------------------------------------------------- */
/* 7. Ritual                                                                  */
/* -------------------------------------------------------------------------- */

export const ritual = {
  eyebrow: 'THE ROUTINE',
  steps: [
    { id: 'cleanse', title: 'Cleanse', note: 'However you already do it.' },
    { id: 'axon', title: 'AXON', note: 'One step, over the face.' },
    { id: 'done', title: 'Done', note: 'There is no step three.' },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 8. Development progress                                                    */
/* -------------------------------------------------------------------------- */

export type StageStatus = 'complete' | 'active' | 'upcoming';

export const development = {
  eyebrow: 'PROGRESS',
  heading: 'In development, not pretending to be finished.',
  intro:
    'Where AXON 01 actually is today. This updates as each stage moves, and no stage carries a date until that date is certain.',
  statusLabels: {
    complete: 'Complete',
    active: 'In progress',
    upcoming: 'Upcoming',
  } satisfies Record<StageStatus, string>,
  stages: [
    {
      id: 'concept',
      title: 'Concept',
      status: 'complete' as StageStatus,
      body: 'One moisturiser rather than a range, developed for sensitive, dry skin.',
    },
    {
      id: 'brief',
      title: 'Formulation brief',
      status: 'complete' as StageStatus,
      body: 'The written brief handed to the laboratory: texture, finish, and what the product has to feel like in daily use.',
    },
    {
      id: 'refinement',
      title: 'Formula refinement',
      status: 'active' as StageStatus,
      body: 'Versions arriving, being used daily, documented and returned for revision.',
    },
    {
      id: 'stability',
      title: 'Stability and compatibility work',
      status: 'upcoming' as StageStatus,
      body: 'How the formula holds up over time, and how it behaves in its packaging.',
    },
    {
      id: 'packaging',
      title: 'Packaging',
      status: 'upcoming' as StageStatus,
      body: 'The pack shown on this site is a design study. The final packaging is not decided.',
    },
    {
      id: 'launch',
      title: 'Launch preparation',
      status: 'upcoming' as StageStatus,
      body: 'First release in Australia, to the early-access list before anyone else.',
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* 9. Early access                                                            */
/* -------------------------------------------------------------------------- */

export const earlyAccess = {
  eyebrow: 'EARLY ACCESS',
  heading: 'Follow the formula before the launch.',
  intro:
    'Get meaningful development updates, opportunities to share feedback, and first notice when AXON 01 is ready.',
  /** Three things the list actually gets. Nothing here is an unconfirmed offer. */
  points: [
    'Development updates as each stage moves, written by the founder.',
    'A say in the product while the formula is still open, on texture, finish and feel.',
    'First notice when AXON 01 is ready in Australia.',
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Email capture                                                              */
/* -------------------------------------------------------------------------- */

export const emailForm = {
  label: 'Email address',
  placeholder: 'your@email.com',
  button: 'Join the development list',
  buttonHero: 'Join early access',
  buttonBusy: 'Joining',
  smallPrint: 'Occasional development updates. No spam. Unsubscribe anytime.',
  errors: {
    empty: 'Enter your email address so we know where to send updates.',
    invalid: 'That does not look like an email address. Check it and try again.',
    failed: 'Something went wrong sending that. Try again in a moment.',
  },
} as const;

/* -------------------------------------------------------------------------- */
/* 10. FAQ                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Every answer is either true today or an honest "not confirmed yet". No
 * question is answered with a fabricated fact, and no question the client has
 * not decided (fragrance, animal testing, manufacturing, price, date) is
 * answered as though it has been.
 */
export const faq = {
  eyebrow: 'FAQ',
  heading: 'The questions worth answering now.',
  items: [
    {
      q: 'What is AXON 01?',
      a: 'A one-step daily face moisturiser, currently in development. One product, used after cleansing, developed to moisturise and to help skin feel comfortable through the day.',
    },
    {
      q: 'What does one step actually mean?',
      a: 'One product after you cleanse, rather than a serum, an essence, a moisturiser and whatever else. The rest of a routine becomes optional instead of assumed.',
    },
    {
      q: 'Who is it being developed for?',
      a: 'People with sensitive, dry skin who want a lighter, simpler routine. It is being developed by a founder with that skin, for daily use rather than for a special occasion.',
    },
    {
      q: 'Where is development up to?',
      a: 'Formula refinement. Versions come from a Korean cosmetic formulation laboratory, get used in daily life, and go back with notes on texture, finish and comfort. Stability work, packaging and launch preparation come after that.',
    },
    {
      q: 'Are the ingredients final?',
      a: 'Not yet. The formula is still being revised, so publishing an ingredient list now would mean publishing one that changes. Every ingredient will be listed here in plain English once the formula is final.',
    },
    {
      q: 'When will you share launch information?',
      a: 'When it is certain. There is no launch date to announce, and putting a provisional one on a website is how a development project starts making promises it has not earned. The early-access list hears first.',
    },
    {
      q: 'Where will it launch first?',
      a: 'Australia. Getting one market right matters more than being in several, and it is where AXON is being developed.',
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export const footer = {
  heading: 'One step. Then get on with your day.',
  blurb: 'A one-step daily face moisturiser, in development in Australia.',
  note: 'The product shown on this site is a design study. AXON 01 is in development and is not available for sale.',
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
      'A chance to share feedback while the formula is still open.',
      'First notice when AXON 01 is ready in Australia.',
    ],
  },
  referral: {
    heading: 'Know someone with the same problem?',
    body: 'Share the site with them.',
    copyLabel: 'Copy link',
    copiedLabel: 'Copied',
    shareLabel: 'Share',
  },
  back: 'Back to the site',
} as const;
