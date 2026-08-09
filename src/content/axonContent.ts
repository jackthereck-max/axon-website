/**
 * AXON content.
 *
 * Every public sentence on the site lives in this file (and in notes.ts, which
 * holds the development journal). Components carry no copy of their own, so the
 * whole site can be proofread and compliance-checked in one place.
 *
 * ---------------------------------------------------------------------------
 * The rule that governs this file
 * ---------------------------------------------------------------------------
 * Nothing here may be a placeholder, an instruction to the client, or an
 * invented fact. This is a client preview: it has to read as finished work.
 *
 * Where a fact is not confirmed, there are exactly two options:
 *
 *   1. Leave the element out entirely.
 *   2. Say, in consumer-facing language, that it will be shared when confirmed.
 *
 * Gaps are recorded in CONTENT-TODO.md, which is a repository file and is never
 * rendered or deployed. If you are writing "client to supply" in this file, you
 * are writing it in the wrong file.
 *
 * ---------------------------------------------------------------------------
 * Australian cosmetic advertising compliance
 * ---------------------------------------------------------------------------
 * AXON is a cosmetic. A therapeutic claim would make it a therapeutic good
 * requiring ARTG registration, so the copy stays inside cosmetic language.
 *
 * Allowed:  moisturises, hydrates, helps skin feel soft, helps skin feel
 *           comfortable, helps keep skin in good condition, designed for
 *           sensitive dry skin, helps skin look or feel smoother.
 *
 * Banned:   repairs, heals, treats, restores the skin barrier,
 *           anti-inflammatory, reduces redness, regenerates, regeneration,
 *           night repair, daily regeneration, treats eczema / psoriasis /
 *           dermatitis / acne, clinically proven, dermatologist recommended,
 *           dermatologist tested, medical grade, therapeutic.
 *
 * Also banned without substantiation, under ACCC greenwashing enforcement:
 * clean, green, eco-friendly, sustainable.
 *
 * The founder is a doctor. That is biography, not evidence. The copy never uses
 * it as proof the product works, never calls him a dermatologist, and no
 * white-coat or clinical imagery appears anywhere.
 *
 * No ingredient, INCI name, test result, testimonial, review count, press
 * quote, certification, signup number, price, sample number, laboratory name,
 * fill volume or launch date is stated as fact anywhere in this file.
 *
 * Australian English. No em dashes and no en dashes in public copy.
 */

/* -------------------------------------------------------------------------- */
/* Brand                                                                      */
/* -------------------------------------------------------------------------- */

export const brand = {
  name: 'AXON',
  productName: 'AXON 01 Daily Face Moisturiser',
  productShortName: 'AXON 01',
  statusBadge: 'IN DEVELOPMENT',
  tagline: 'One step. Then get on with your day.',
} as const;

export const site = {
  /** No production domain is confirmed. Update before launch. */
  url: 'https://axon-skincare.netlify.app',
  ogImage: '/media/og-axon.png',
  locale: 'en_AU',
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

/** Real routes. Nothing in the primary navigation is an in-page anchor. */
export const nav = [
  { label: 'AXON 01', href: '/axon-01' },
  { label: 'Story', href: '/story' },
  { label: 'Development', href: '/development' },
  { label: 'Notes', href: '/notes' },
] as const;

export const navCta = { label: 'Early access', href: '/early-access' } as const;

export const footerNav = {
  product: [
    { label: 'AXON 01', href: '/axon-01' },
    { label: 'Development', href: '/development' },
    { label: 'FAQ', href: '/faq' },
  ],
  brand: [
    { label: 'The story', href: '/story' },
    { label: 'Notes', href: '/notes' },
    { label: 'Early access', href: '/early-access' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export const footer = {
  heading: 'One step. Then get on with your day.',
  blurb: 'A one-step daily face moisturiser, in development in Australia.',
  note: 'The pack shown on this site is a design study. AXON 01 is in development and is not available for sale.',
  social: [{ label: 'Instagram', href: 'https://www.instagram.com/axonkosmetica/' }],
  copyright: (year: number) => `© ${year} AXON. All rights reserved.`,
} as const;

/* -------------------------------------------------------------------------- */
/* Email capture                                                              */
/* -------------------------------------------------------------------------- */

export const emailForm = {
  label: 'Email address',
  placeholder: 'your@email.com',
  button: 'Join the development list',
  buttonShort: 'Join early access',
  buttonBusy: 'Joining',
  smallPrint: 'Occasional development updates. No spam. Unsubscribe anytime.',
  errors: {
    empty: 'Enter your email address so we know where to send updates.',
    invalid: 'That does not look like an email address. Check it and try again.',
    failed: 'Something went wrong sending that. Try again in a moment.',
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Home                                                                       */
/* -------------------------------------------------------------------------- */

export const home = {
  hero: {
    eyebrow: 'AXON 01 / IN DEVELOPMENT',
    headline: brand.tagline,
    subcopy:
      'A one-step daily moisturiser being developed for sensitive, dry skin. Less routine. More getting on with your day.',
    primaryCta: 'Join early access',
    secondaryCta: { label: 'Explore AXON 01', href: '/axon-01' },
    annotations: [
      { key: 'Product', value: 'AXON 01' },
      { key: 'Category', value: 'Daily face moisturiser' },
      { key: 'Steps', value: 'One' },
      { key: 'First market', value: 'Australia' },
    ],
    status: 'Formula in development',
  },

  problem: {
    chapter: '01',
    eyebrow: 'THE PROBLEM',
    heading: 'Skincare became a routine. He wanted one product.',
    beats: [
      'He tried product after product.',
      'The routine kept getting longer.',
      'None of it was the one product he actually wanted.',
    ],
    closing: 'So he stopped looking for it and started developing it.',
    cta: { label: 'Read the founder story', href: '/story' },
  },

  encounter: {
    chapter: '02',
    eyebrow: 'THE OBJECT',
    heading: 'One object. Turn it over.',
    body: 'Matte black, block-shaped, with the wordmark cut in white. Move it, light it, look closely. The pack is a design study while the formula is being finished.',
    /** Each control is a real, honest description of what the visitor can do. */
    affordances: [
      { key: 'Drag', value: 'Turn the pack in any direction' },
      { key: 'Move', value: 'Light travels across the surface' },
      { key: 'Keys', value: 'Arrow keys turn it, Home resets' },
    ],
    cta: { label: 'Discover AXON 01', href: '/axon-01' },
  },

  loop: {
    chapter: '03',
    eyebrow: 'THE LOOP',
    heading: 'Sample. Use. Note. Refine. Repeat.',
    body: 'A version arrives from the laboratory, gets used in an ordinary routine, and goes back with notes. Then it happens again.',
    steps: ['Sample', 'Use', 'Note', 'Refine', 'Repeat'],
    stage: { label: 'Current stage', value: 'Formula refinement' },
    cta: { label: 'See how AXON is being developed', href: '/development' },
  },

  founder: {
    chapter: '04',
    eyebrow: 'FOUNDER',
    heading: 'It started with what he could not find.',
    body: 'A doctor with sensitive, dry skin, a cabinet full of products that never felt quite right, and a category that rarely spoke to men without turning skincare into a performance.',
    cta: { label: 'Why AXON exists', href: '/story' },
  },

  close: {
    chapter: '05',
    eyebrow: 'EARLY ACCESS',
    heading: 'Follow the formula before the launch.',
    body: 'Development updates as each stage moves, a chance to shape the product while the formula is still open, and first notice when AXON 01 is ready.',
    cta: { label: 'See what you get', href: '/early-access' },
  },
} as const;

/* -------------------------------------------------------------------------- */
/* AXON 01 product page                                                       */
/* -------------------------------------------------------------------------- */

export const axon01 = {
  hero: {
    eyebrow: 'AXON 01 / IN DEVELOPMENT',
    heading: 'AXON 01',
    descriptor: 'Daily Face Moisturiser',
    subcopy:
      'One moisturising step after cleansing, developed for sensitive, dry skin. Turn the pack. The formula inside it is still being refined.',
    specs: [
      { key: 'Product', value: 'AXON 01' },
      { key: 'Category', value: 'Daily face moisturiser' },
      { key: 'Steps', value: 'One, after cleansing' },
      { key: 'Developed for', value: 'Sensitive, dry skin' },
      { key: 'Stage', value: 'Formula refinement' },
      { key: 'First market', value: 'Australia' },
    ],
  },

  what: {
    eyebrow: 'WHAT IT IS',
    heading: 'A single daily moisturiser, and nothing else.',
    body: [
      'AXON 01 is one product. It is applied after you cleanse, in the morning, in the evening, or both if you want to. It moisturises and hydrates, and it is being developed so that skin feels comfortable and soft through the day.',
      'There is no companion serum, no essence, no step that only works if you bought the next one. That is a deliberate constraint on the formula rather than a marketing position: it has to do the job on its own.',
    ],
  },

  intention: {
    eyebrow: 'THE INTENTION',
    heading: 'One step, done properly.',
    points: [
      {
        index: '01',
        title: 'Light enough for every day',
        body: 'Something you would use each morning without thinking about it, not a product you save for a good night’s sleep.',
      },
      {
        index: '02',
        title: 'Comfortable on sensitive, dry skin',
        body: 'Developed to moisturise and to help skin feel comfortable and soft through the day. That is the target it is being measured against.',
      },
      {
        index: '03',
        title: 'Simple enough to become automatic',
        body: 'One moisturising step after cleansing. No sequence to learn, and nothing that assumes the rest of a routine.',
      },
      {
        index: '04',
        title: 'Honest about the details',
        body: 'Texture, finish and the full formulation are published here once they are confirmed, in plain English.',
      },
    ],
  },

  texture: {
    eyebrow: 'TEXTURE AND FINISH',
    heading: 'What it has to feel like.',
    intro:
      'These are the goals the formula is being developed against, not measurements of a finished product.',
    goals: [
      { key: 'Weight', value: 'Light enough to disappear into daily use' },
      { key: 'Spread', value: 'Even, without dragging on dry skin' },
      { key: 'Finish', value: 'Comfortable rather than tacky' },
      { key: 'Settling', value: 'Ready before you need to leave' },
      { key: 'All day', value: 'Still comfortable in the afternoon' },
      { key: 'Fragrance', value: 'To be confirmed before launch' },
    ],
  },

  ingredients: {
    eyebrow: 'TRANSPARENCY',
    promise: 'Every ingredient will be published in plain English when the formula is final.',
    body: 'Not a summary, not the interesting three, and no unnamed proprietary complex standing in for the rest. The formula is still being revised, so publishing a list now would mean publishing one that changes.',
    cta: { label: 'Read why', href: '/notes/publishing-the-ingredients-plainly' },
  },

  packaging: {
    eyebrow: 'PACKAGING',
    heading: 'The pack shown here is a design study.',
    body: 'The final packaging is not decided. What is shown on this site is the design direction: matte black, block-shaped, with the wordmark in white. Materials, closure, volume and the finished artwork are all still open.',
  },

  ritual: {
    eyebrow: 'THE ROUTINE',
    steps: [
      { id: 'cleanse', title: 'Cleanse', note: 'However you already do it.' },
      { id: 'axon', title: 'AXON', note: 'One step, over the face.' },
      { id: 'done', title: 'Done', note: 'There is no step three.' },
    ],
  },

  status: {
    eyebrow: 'STATUS',
    heading: 'Where AXON 01 is today.',
    stage: 'Formula refinement',
    body: 'Versions arriving from the laboratory, being used daily, documented and returned for revision. Stability work, packaging and launch preparation come after that.',
    cta: { label: 'See the full development picture', href: '/development' },
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Story page                                                                 */
/* -------------------------------------------------------------------------- */

export const story = {
  hero: {
    eyebrow: 'THE STORY',
    heading: 'It started with what he could not find.',
    opening:
      'AXON did not begin with a product range. It began with one person’s bathroom cabinet full of products that never felt quite right.',
  },

  /**
   * The founder photograph has not been supplied. Rather than a stock portrait,
   * a silhouette or a visible placeholder, the photographic blocks are omitted
   * and the page is composed to stand without them. Setting `src` here brings
   * the real image into the hero, and `portraitSrc` into the mid-page frame.
   * See CONTENT-TODO.md.
   */
  portrait: {
    heroSrc: null as string | null,
    heroAlt: '',
    portraitSrc: null as string | null,
    portraitAlt: '',
  },

  chapters: [
    {
      id: 'frustration',
      chapter: '01',
      label: 'The frustration',
      heading: 'His skin never quite settled.',
      body: [
        'The founder is a doctor with sensitive, dry skin. He tried numerous products and worked through the routines that were supposed to be the answer. His face could still feel uncomfortable, and it often looked red.',
        'None of it changed in a way that felt worth the effort it took. That is a very ordinary experience, and it is the one the whole project starts from.',
      ],
    },
    {
      id: 'category',
      chapter: '02',
      label: 'The category',
      heading: 'Six steps and a vocabulary to learn.',
      body: [
        'What frustrated him was not only the skin. It was the shape of the category: a routine that kept growing, a language you have to decode before you can buy anything, and very little of it spoken to men in a way that did not turn skincare into a performance.',
        'The products were not the problem individually. The accumulation was.',
      ],
    },
    {
      id: 'one-product',
      chapter: '03',
      label: 'The decision',
      heading: 'One product he would actually use.',
      body: [
        'So the brief got narrower rather than wider. Not a range. Not a system. One product he would genuinely want to use every day, developed for skin like his, simple enough that using it never becomes a decision.',
        'A range would have reproduced the original problem in a new set of bottles.',
      ],
      pull: 'One product he would actually want to use every day.',
    },
    {
      id: 'laboratory',
      chapter: '04',
      label: 'The laboratory',
      heading: 'Working with a Korean formulation laboratory.',
      body: [
        'Developing a cosmetic formula properly is not something you do alone at a kitchen bench, so the work is being done with a Korean cosmetic formulation laboratory. They hold the formulation expertise. The brief, and the judgement about whether a version is right, stays with him.',
        'That relationship is the reason this site can be specific about where things are without inventing anything: there is a real process producing real versions.',
      ],
    },
    {
      id: 'refinement',
      chapter: '05',
      label: 'The loop',
      heading: 'And it is still not finished.',
      body: [
        'Each version arrives, gets used in his normal routine, and gets written up: how it spreads, how it sits after ten minutes, whether it is comfortable all day, and whether he wants to reach for it again tomorrow. Those notes go back, the formula is adjusted, and another version comes.',
        'This is product development, not a clinical study, and nothing about it is presented as evidence of a result. It ends when the product is right rather than when a calendar says so, which is why there is no launch date on this website.',
      ],
    },
  ],

  film: {
    eyebrow: 'FILM',
    status: 'Founder film in production',
    heading: 'The founder film',
    body: 'A short film on why AXON exists, and what a one-step routine actually has to do. It will be published here when it is finished.',
    src: null as string | null,
  },

  close: {
    heading: 'The formula is still being refined.',
    body: 'The development list is where the next version, and the one after it, get reported.',
    ctas: [
      { label: 'See the development process', href: '/development' },
      { label: 'Join early access', href: '/early-access' },
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Development page                                                           */
/* -------------------------------------------------------------------------- */

export type StageStatus = 'complete' | 'active' | 'upcoming';

export const development = {
  hero: {
    eyebrow: 'DEVELOPMENT',
    heading: 'The formula is not finished. That is the point.',
    subcopy:
      'Each version is used in daily life, documented and returned to the laboratory for refinement. This page is where that process is reported.',
    stage: { key: 'Current stage', value: 'Formula refinement' },
    partner: { key: 'Formulation', value: 'A Korean cosmetic formulation laboratory' },
    product: { key: 'Product', value: 'AXON 01, one daily moisturiser' },
  },

  loop: {
    eyebrow: 'THE LOOP',
    heading: 'Sample. Use. Note. Refine. Repeat.',
    intro: 'Select a step to see what happens in it.',
    steps: [
      {
        id: 'sample',
        label: 'Sample',
        title: 'A version arrives',
        body: 'The laboratory sends a new version of the formula, made to the current brief.',
        detail:
          'Each version is a deliberate change against the last one, not a new starting point. That is what makes the notes coming back from daily use worth anything: one thing moves at a time.',
      },
      {
        id: 'use',
        label: 'Use',
        title: 'It goes into a normal routine',
        body: 'The founder uses it himself, the way anyone would use it. Every morning, on his own skin, in real conditions.',
        detail:
          'Ordinary conditions on purpose. A formula assessed only under ideal circumstances tells you how it behaves under ideal circumstances, which is not where anyone actually lives.',
      },
      {
        id: 'note',
        label: 'Note',
        title: 'Texture, finish, feel, usability',
        body: 'How it spreads. How it sits after ten minutes. Whether it is comfortable all day, and whether he wants to reach for it again tomorrow.',
        detail:
          'These are the things a specification does not capture. A laboratory can hit a specification; whether a person keeps using the result is a different question.',
      },
      {
        id: 'refine',
        label: 'Refine',
        title: 'The notes go back',
        body: 'Those observations return to the laboratory, and the formulators adjust the formula against them.',
        detail:
          'The work in between is deciding which observations are about the formula, which are about the weather, and which are about having used it wrong. Only the first kind should change anything.',
      },
      {
        id: 'repeat',
        label: 'Repeat',
        title: 'And again',
        body: 'A revised version comes back, and the loop starts over.',
        detail:
          'It ends when the answer to "would you use this again tomorrow" stops having a qualification attached to it. That has not happened yet.',
      },
    ],
    disclaimer:
      'This is one person using samples in daily life and describing how they feel to use. It is product development, not a clinical study, and nothing here is presented as evidence of a result.',
  },

  stages: {
    eyebrow: 'STAGES',
    heading: 'In development, not pretending to be finished.',
    intro:
      'No stage carries a date. Every date this project could publish today would be a guess, and a published guess is a promise.',
    labels: {
      complete: 'Complete',
      active: 'In progress',
      upcoming: 'Upcoming',
    } satisfies Record<StageStatus, string>,
    items: [
      {
        id: 'concept',
        title: 'Concept',
        status: 'complete' as StageStatus,
        body: 'One moisturiser rather than a range, developed for sensitive, dry skin.',
        detail:
          'The decision that shapes everything after it. A range would have reproduced the problem AXON exists to solve.',
      },
      {
        id: 'brief',
        title: 'Formulation brief',
        status: 'complete' as StageStatus,
        body: 'The written brief handed to the laboratory: texture, finish, and what the product has to feel like in daily use.',
        detail:
          'Written in terms of the experience rather than the chemistry, because the experience is the thing being judged.',
      },
      {
        id: 'refinement',
        title: 'Formula refinement',
        status: 'active' as StageStatus,
        body: 'Versions arriving, being used daily, documented and returned for revision.',
        detail:
          'Where the project is now. The loop above describes exactly what this stage consists of.',
      },
      {
        id: 'stability',
        title: 'Stability and compatibility work',
        status: 'upcoming' as StageStatus,
        body: 'How the formula holds up over time, and how it behaves in its packaging.',
        detail:
          'This cannot start meaningfully until the formula stops changing, which is why it comes after refinement rather than alongside it.',
      },
      {
        id: 'packaging',
        title: 'Packaging',
        status: 'upcoming' as StageStatus,
        body: 'The pack shown on this site is a design study. The final packaging is not decided.',
        detail:
          'Materials, closure and volume are open. The design direction, matte black and block-shaped, is settled.',
      },
      {
        id: 'launch',
        title: 'Launch preparation',
        status: 'upcoming' as StageStatus,
        body: 'First release in Australia, to the early-access list before anyone else.',
        detail:
          'Launch information will be shared when it is certain, and the development list hears it first.',
      },
    ],
  },

  close: {
    heading: 'Follow the formula.',
    body: 'Each stage above is reported to the development list as it moves.',
    cta: { label: 'Join early access', href: '/early-access' },
    secondary: { label: 'Read the development notes', href: '/notes' },
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Early access page                                                          */
/* -------------------------------------------------------------------------- */

export const earlyAccess = {
  hero: {
    eyebrow: 'EARLY ACCESS',
    heading: 'Follow the formula before the launch.',
    subcopy:
      'Get meaningful development updates, opportunities to share feedback, and first notice when AXON 01 is ready.',
  },
  points: [
    {
      index: '01',
      title: 'Development updates that say something',
      body: 'An email as each stage actually moves, written by the founder. Not weekly, not automated, and not a newsletter about skincare in general.',
    },
    {
      index: '02',
      title: 'A say while the formula is still open',
      body: 'The formula is being revised now. The list is asked about texture, finish and feel while that is still true rather than after it is settled.',
    },
    {
      index: '03',
      title: 'First notice when it is ready',
      body: 'AXON 01 launches in Australia first, and the list hears before anyone else.',
    },
  ],
  privacy: {
    heading: 'One field, and that is the whole signup.',
    body: 'Your email address, used to send you development updates and nothing else. No name, no phone number, no "how did you hear about us". Every email has an unsubscribe link.',
    cta: { label: 'Read the privacy policy', href: '/privacy' },
  },
  honesty: {
    heading: 'What this is not.',
    body: 'There is no price, no discount and no offer attached to joining, because none of that is decided. There is no countdown, no limited number of places and no signup counter, because inventing them would be the fastest way to lose the point of this site.',
  },
  close: {
    heading: 'Still deciding?',
    body: 'The development page shows exactly where the formula stands.',
    cta: { label: 'See the development process', href: '/development' },
  },
} as const;

/* -------------------------------------------------------------------------- */
/* FAQ page                                                                   */
/* -------------------------------------------------------------------------- */

export interface FaqItem {
  q: string;
  a: string;
  /** Optional route the answer points at. */
  link?: { label: string; href: string };
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

/* Typed rather than `as const`: the page maps over these and needs `link` to
   exist as an optional property on every item, not only on the ones that have
   it. */
export const faq: {
  hero: { eyebrow: string; heading: string; subcopy: string };
  categories: FaqCategory[];
} = {
  hero: {
    eyebrow: 'FAQ',
    heading: 'The questions worth answering now.',
    subcopy:
      'Answers that are true today. Where something is not decided, that is what it says, rather than a placeholder answer that sounds decided.',
  },
  categories: [
    {
      id: 'product',
      label: 'Product',
      items: [
        {
          q: 'What is AXON 01?',
          a: 'A one-step daily face moisturiser, currently in development. One product, used after cleansing, developed to moisturise and to help skin feel comfortable through the day.',
          link: { label: 'See the product', href: '/axon-01' },
        },
        {
          q: 'What does one step actually mean?',
          a: 'One product after you cleanse, rather than a serum, an essence, a moisturiser and whatever else. It does not replace cleansing, and it does not stop you using anything else you rely on. It means the moisturising step is one application, and the rest of a routine becomes optional instead of assumed.',
          link: { label: 'Read the note', href: '/notes/what-one-step-means' },
        },
        {
          q: 'Will there be more products?',
          a: 'There is one product, and one is the point. AXON 01 has to work on its own rather than lean on a companion product, which is a constraint on the formula rather than a marketing position.',
          link: { label: 'Read the note', href: '/notes/why-axon-is-one-product' },
        },
        {
          q: 'Is the packaging final?',
          a: 'No. What is shown on this site is a design study: matte black, block-shaped, wordmark in white. Materials, closure, volume and finished artwork are all still open.',
        },
      ],
    },
    {
      id: 'development',
      label: 'Development',
      items: [
        {
          q: 'Where is development up to?',
          a: 'Formula refinement. Versions come from a Korean cosmetic formulation laboratory, get used in daily life, and go back with notes on texture, finish and comfort. Stability and compatibility work, packaging and launch preparation come after that.',
          link: { label: 'See the full picture', href: '/development' },
        },
        {
          q: 'Who is actually making it?',
          a: 'The formulation work is being done with a Korean cosmetic formulation laboratory. The brief, and the judgement about whether a version is right, sits with the founder.',
        },
        {
          q: 'Is the founder testing it on himself?',
          a: 'He uses each version in his own daily routine and documents how it feels to use. That is product development, not a clinical study, and nothing about it is presented as evidence of a result.',
          link: { label: 'Read the note', href: '/notes/why-the-formula-is-still-changing' },
        },
        {
          q: 'Why is it taking a while?',
          a: 'Because the loop ends when the product is right rather than when a date arrives. Each version is a deliberate change against the last, used for long enough to judge properly, then revised.',
        },
      ],
    },
    {
      id: 'ingredients',
      label: 'Ingredients',
      items: [
        {
          q: 'Are the ingredients final?',
          a: 'Not yet. The formula is still being revised, so publishing a list now would mean publishing one that changes.',
        },
        {
          q: 'Will you publish the full ingredient list?',
          a: 'Yes. Every ingredient will be published here in plain English when the formula is final, with a line explaining what each one is doing. Not a summary, not the interesting three, and no unnamed proprietary complex standing in for the rest.',
          link: { label: 'Read the note', href: '/notes/publishing-the-ingredients-plainly' },
        },
        {
          q: 'Will it be fragrance-free?',
          a: 'That is not confirmed. It is one of the details that will be stated plainly once the formula is final, rather than promised now.',
        },
      ],
    },
    {
      id: 'skin',
      label: 'Sensitive and dry skin',
      items: [
        {
          q: 'Who is it being developed for?',
          a: 'People with sensitive, dry skin who want a lighter, simpler routine. It is being developed by a founder with that skin, for daily use rather than for a special occasion.',
        },
        {
          q: 'Will it suit my skin?',
          a: 'Nobody can answer that from a website, and this one is not going to try. What AXON can do is publish the complete ingredient list before launch so you can check it against anything you already know you react to.',
        },
        {
          q: 'I have a diagnosed skin condition. Is this for me?',
          a: 'AXON 01 is a cosmetic moisturiser. It is not a treatment for any condition and nothing on this site is medical advice. If you have a diagnosed skin condition, your doctor or pharmacist is the right place to take that question.',
        },
      ],
    },
    {
      id: 'launch',
      label: 'Launch and early access',
      items: [
        {
          q: 'When will you share launch information?',
          a: 'When it is certain. There is no launch date to announce, and putting a provisional one on a website is how a development project starts making promises it has not earned. The early-access list hears first.',
        },
        {
          q: 'Where will it launch first?',
          a: 'Australia. Getting one market right matters more than being in several, and it is where AXON is being developed.',
        },
        {
          q: 'How much will it cost?',
          a: 'Not decided, so there is no price on this site and no discount attached to joining the list.',
        },
        {
          q: 'What does joining early access actually get me?',
          a: 'Development updates as each stage moves, a chance to share feedback while the formula is still open, and first notice when AXON 01 is ready in Australia.',
          link: { label: 'See early access', href: '/early-access' },
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Thank you                                                                  */
/* -------------------------------------------------------------------------- */

export const thankYou = {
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
  share: {
    heading: 'Know someone with the same problem?',
    body: 'Share the site with them.',
    copyLabel: 'Copy link',
    copiedLabel: 'Copied',
    shareLabel: 'Share',
  },
  explore: {
    heading: 'While you are here',
    links: [
      { label: 'See AXON 01', href: '/axon-01' },
      { label: 'Read the story', href: '/story' },
      { label: 'Development notes', href: '/notes' },
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* 404                                                                        */
/* -------------------------------------------------------------------------- */

export const notFound = {
  code: '404',
  heading: 'There is no step three here either.',
  body: 'That page does not exist. It may have moved, or the link may have been mistyped.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'AXON 01', href: '/axon-01' },
    { label: 'The story', href: '/story' },
    { label: 'Development', href: '/development' },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Legal pages                                                                */
/* -------------------------------------------------------------------------- */

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export const privacy = {
  heading: 'Privacy policy',
  lede: 'AXON collects one thing from this website: the email address you give us if you join the early-access list. This page explains what happens to it.',
  banner: {
    title: 'Draft policy',
    body: 'AXON is in development and this policy is still being reviewed. It describes how the early-access list is actually handled today. The final version, including the registered entity details and a contact address, will be published before launch.',
  },
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        'This website is operated by the business trading as AXON, referred to here as "AXON", "we" and "us". Registered entity details will be published here before launch.',
      ],
    },
    {
      heading: 'What we collect',
      paragraphs: [
        'If you join the early-access list, we collect your email address and which form on the site you used, so we know which part of the site is working. That is the entire form: there is no name field, no phone number and no "how did you hear about us".',
        'Our host also processes the technical information any web server receives when you load a page, including your IP address, browser type and the pages you visited. We do not run analytics, advertising pixels or third-party tracking scripts on this site.',
      ],
    },
    {
      heading: 'Why we collect it',
      paragraphs: [
        'To email you about the development of AXON and to tell you when the product is available. We do not use your address for anything else, and we do not sell, rent or trade it.',
      ],
    },
    {
      heading: 'Where it is stored',
      paragraphs: [
        'Form submissions are handled by Netlify Forms, our website host, which stores them on servers in the United States. This means your email address may be stored or processed outside Australia. If an email platform is added later, it will be named here before it receives any address.',
      ],
    },
    {
      heading: 'How long we keep it',
      paragraphs: [
        'Until you unsubscribe. A fixed retention period will be set and published here before launch.',
      ],
    },
    {
      heading: 'Unsubscribing',
      paragraphs: [
        'Every email we send has an unsubscribe link, and one click is enough. A contact address for privacy requests will be published here before launch.',
      ],
    },
    {
      heading: 'Accessing or correcting your information',
      paragraphs: [
        'Under the Australian Privacy Principles you can ask us what personal information we hold about you, ask us to correct it, and ask us to delete it. The contact address for those requests, and the time we commit to responding within, will be published here before launch.',
      ],
    },
    {
      heading: 'Cookies',
      paragraphs: [
        'This site sets no advertising or analytics cookies and runs no third-party tracking scripts.',
      ],
    },
    {
      heading: 'Complaints',
      paragraphs: [
        'If you think we have mishandled your personal information, contact us first, at the address published here before launch. If you are not satisfied with our response, you can complain to the Office of the Australian Information Commissioner at oaic.gov.au.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'If this policy changes we will update this page, and the final approved version will carry the date it was approved.',
      ],
    },
  ] satisfies LegalSection[],
} as const;

export const terms = {
  heading: 'Terms of use',
  lede: 'These terms cover using this website. There is nothing for sale here yet, so there are no sale terms: those will be written when AXON actually launches.',
  banner: {
    title: 'Draft terms',
    body: 'AXON is in development and nothing is for sale here, so these terms cover using the website only. The final version, including registered entity details and separate terms of sale, will be published before launch.',
  },
  sections: [
    {
      heading: 'Who these terms are with',
      paragraphs: [
        'This website is operated by the business trading as AXON, referred to here as "AXON", "we" and "us". Registered entity details will be published here before launch. By using the site you agree to these terms.',
      ],
    },
    {
      heading: 'The product is in development',
      paragraphs: [
        'AXON 01 Daily Face Moisturiser does not exist as a finished product yet. Everything on this site describes a product being developed. The formulation, the ingredients, the packaging, the price and the launch date are not final and may change. Nothing on this site is an offer to sell, and joining the early-access list does not reserve a product, guarantee a price or create a contract.',
      ],
    },
    {
      heading: 'Not medical advice',
      paragraphs: [
        'AXON is a cosmetic product for moisturising and hydrating skin. Nothing on this site is medical advice and nothing here is intended to diagnose, treat, cure or prevent any condition. If you have a skin condition or you are unsure whether a product suits you, speak to your doctor or pharmacist.',
      ],
    },
    {
      heading: 'The early-access list',
      paragraphs: [
        'Joining the list means you are agreeing to receive emails from us about AXON’s development and launch. You can unsubscribe at any time using the link in any email. How we handle your address is set out in our privacy policy.',
        'The list carries no offer, no price and no discount. If an early-access offer is made later, its terms will be published here in full before it is advertised anywhere.',
      ],
    },
    {
      heading: 'Our content',
      paragraphs: [
        'The text, design, images and code on this site belong to us or are used with permission. You may read, share and link to the site. You may not copy it for a competing commercial purpose.',
      ],
    },
    {
      heading: 'Accuracy',
      paragraphs: [
        'We write this site carefully and update it as the product develops, but we do not promise it is complete or free of errors at any given moment. Where the site says something is not yet decided, it genuinely is not yet decided.',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        'Nothing in these terms excludes, restricts or modifies any consumer guarantee, right or remedy you have under the Australian Consumer Law, which cannot be excluded. Otherwise, this site is provided as it is, and we are not liable for loss arising from relying on information here that the site itself describes as not yet final. A full liability clause will be published with the final terms.',
      ],
    },
    {
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by Australian law. The state or territory whose laws apply will be confirmed with the final terms.',
      ],
    },
    {
      heading: 'Contact',
      paragraphs: [
        'A contact address for questions about these terms will be published here before launch. In the meantime, AXON can be reached through the Instagram account linked in the footer.',
      ],
    },
    {
      heading: 'Changes',
      paragraphs: [
        'We may update these terms. The current version is always the one on this page, and the final approved version will carry the date it was approved.',
      ],
    },
  ] satisfies LegalSection[],
} as const;
