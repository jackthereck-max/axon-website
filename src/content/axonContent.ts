/**
 * AXON content truth system.
 *
 * Every public statement on the site lives here so it can be reviewed in one
 * file without reading components. Nothing in this file may be published
 * without the status that sits next to it.
 *
 *   confirmed        directly supplied and approved by the business
 *   provisional      strategic direction, must be phrased as an intent or goal
 *   requiresEvidence cannot be published until substantiated
 *   placeholder      missing name, credential, asset or policy
 *
 * Rules enforced by `publicClaim()` below:
 *   - `confirmed` renders as unqualified fact
 *   - `provisional` renders, but the copy itself must be written as a goal
 *   - `requiresEvidence` never renders publicly
 *   - `placeholder` renders and is visibly flagged in review mode
 *
 * Australian English throughout. No em dashes in public copy.
 */

export type ClaimStatus = 'confirmed' | 'provisional' | 'requiresEvidence' | 'placeholder';

export interface Claim {
  readonly copy: string;
  readonly status: ClaimStatus;
  /** Internal reviewer note. Never rendered. */
  readonly note?: string;
}

const claim = <T extends Claim>(value: T): T => value;

/* -------------------------------------------------------------------------- */
/* Brand                                                                      */
/* -------------------------------------------------------------------------- */

export const brand = {
  name: 'AXON',
  productName: 'AXON 01 Daily Face Moisturiser',
  productShortName: 'AXON 01',
  statusPill: 'IN DEVELOPMENT',
  conceptLabel: 'CONCEPT WEBSITE',
  /**
   * Internal only. Not rendered anywhere in the prototype. The fill size, unit
   * economics and final market position are not approved.
   */
  indicativePriceAud: 49,
} as const;

export const meta = {
  title: 'AXON | One-step face moisturiser in development',
  description:
    'Meet AXON, a one-step face moisturiser being developed for sensitive, dry skin and real schedules. Coming soon in Australia.',
  /** Canonical is deliberately unset. Do not invent a production domain. */
  canonical: null,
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
] as const;

/* -------------------------------------------------------------------------- */
/* Intro film                                                                 */
/* -------------------------------------------------------------------------- */

export const intro = {
  wordmark: brand.name,
  line: claim({
    copy: 'One step. Then get on with your day.',
    status: 'provisional',
    note: 'Working brand line. Not a product performance claim.',
  }),
  skip: 'Skip intro',
  enter: 'Discover',
  /** Total runtime of the canvas sequence in milliseconds. Brief: 8 to 12s. */
  durationMs: 9600,
} as const;

/* -------------------------------------------------------------------------- */
/* Section 1: hero                                                            */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: claim({
    copy: 'A ONE-STEP FACE MOISTURISER, IN DEVELOPMENT',
    status: 'confirmed',
  }),
  headline: claim({
    copy: 'One step. Then get on with your day.',
    status: 'provisional',
  }),
  body: claim({
    copy: 'AXON is being developed for people who want a lighter, simpler way to care for sensitive, dry skin.',
    status: 'confirmed',
  }),
  primaryCta: { label: 'Discover AXON', href: '#the-problem' },
  secondaryCta: { label: 'Watch the founder story', href: '#founder' },
  status: claim({
    copy: 'Coming soon in Australia',
    status: 'confirmed',
    note: 'No date. Do not add a countdown or launch date.',
  }),
} as const;

/* -------------------------------------------------------------------------- */
/* Section 2: the problem is complexity                                       */
/* -------------------------------------------------------------------------- */

export const problem = {
  headline: claim({
    copy: 'Skincare became a full-time job.',
    status: 'confirmed',
  }),
  body: claim({
    copy: 'More steps. More products. More decisions before the day has even started. AXON began with a different question: what if one daily moisturiser was the step you could keep?',
    status: 'confirmed',
    note: 'Category observation only. Names no competitor.',
  }),
} as const;

/* -------------------------------------------------------------------------- */
/* Section 3: intended product experience                                     */
/* -------------------------------------------------------------------------- */

export const brief = {
  eyebrow: 'THE BRIEF',
  headline: claim({
    copy: 'Weightless. Comfortable. Uncomplicated.',
    status: 'provisional',
    note: 'Reads as the development brief, not as achieved performance.',
  }),
  cards: [
    {
      index: '01',
      title: claim({ copy: 'For sensitive, dry skin', status: 'confirmed' }),
      body: claim({
        copy: 'This is the formulation priority while development continues.',
        status: 'confirmed',
      }),
    },
    {
      index: '02',
      title: claim({ copy: 'A finish you can forget', status: 'provisional' }),
      body: claim({
        copy: 'The goal is a lightweight, invisible feel that fits under the rest of your day.',
        status: 'provisional',
      }),
    },
    {
      index: '03',
      title: claim({ copy: 'One serious step', status: 'confirmed' }),
      body: claim({
        copy: 'Apply after cleansing or showering, morning, evening or whenever desired.',
        status: 'confirmed',
      }),
    },
  ],
  disclosure: claim({
    copy: 'Final ingredients, directions and substantiated benefits will be published after formulation and testing are complete.',
    status: 'confirmed',
  }),
} as const;

/* -------------------------------------------------------------------------- */
/* Section 4: product object                                                  */
/* -------------------------------------------------------------------------- */

export const productObject = {
  label: brand.productShortName,
  headline: claim({ copy: 'The daily face moisturiser', status: 'confirmed' }),
  specs: [
    claim({ copy: 'FACE', status: 'confirmed' }),
    claim({ copy: 'SPF-FREE', status: 'confirmed' }),
    claim({ copy: 'APPROX. 30 mL', status: 'provisional' }),
    claim({ copy: 'AIRLESS PUMP CONCEPT', status: 'provisional' }),
    claim({ copy: 'FORMULA IN DEVELOPMENT', status: 'confirmed' }),
  ],
  body: claim({
    copy: 'The final pack, formula and fragrance position are still being decided. What will not change is the brief: a considered moisturiser for real schedules.',
    status: 'confirmed',
  }),
  dragHint: 'Drag to turn the bottle',
  dragHintKeyboard: 'Use the left and right arrow keys to turn the bottle',
  packagingNote: 'CONCEPT PACKAGING. Not a production pack.',
} as const;

/* -------------------------------------------------------------------------- */
/* Section 5: founder                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Placeholder token. Replace only after written approval of the name, the
 * exact specialist titles and the disclosure wording. Do not invent
 * fellowships, hospitals, universities or laboratory names.
 */
export const FOUNDER_NAME = '[FOUNDER NAME]';

export const founder = {
  eyebrow: 'WHY AXON EXISTS',
  headline: claim({
    copy: 'I wanted something I would actually keep using.',
    status: 'placeholder',
    note: 'Founder quotation. Must be confirmed in the founder’s own words before launch.',
  }),
  body: claim({
    copy: `AXON began with ${FOUNDER_NAME}'s own frustration: persistent redness, uncomfortable skin and routines that did not fit a surgeon's working day. He is leading the product brief and evaluating development samples while formulation specialists in South Korea refine the formula.`,
    status: 'placeholder',
    note: 'Name pending written approval. The rest of the sentence is confirmed context.',
  }),
  disclosure: claim({
    copy: `${FOUNDER_NAME} is a registered medical practitioner and a founder/owner of AXON. His personal experience and involvement in product development are not clinical evidence of product efficacy.`,
    status: 'placeholder',
    note: 'Final disclosure wording requires professional advice. See compliance gate 5.',
  }),
  filmCta: 'Play founder film',
  filmDuration: '00:54',
  portraitAlt: 'Portrait of the AXON founder. Placeholder for the commissioned shoot.',
} as const;

export const founderFilm = {
  title: 'The founder story',
  /**
   * Reviewable storyboard transcript. This is not an attributed final
   * quotation and must not be presented as one.
   */
  transcript: claim({
    copy: 'I did not set out to start a skincare brand. I was trying product after product, and I still saw redness and irritation in the mirror. Most routines also asked for more time and more steps than I could realistically give them. AXON began with that frustration. We are working with formulation specialists in South Korea and refining each version with a simple goal: one lightweight moisturiser I would actually want to use after a shower and before work. It is still in development. When it is ready, we will show you what is in it, how it was tested and what the evidence supports.',
    status: 'placeholder',
    note: 'Draft script for the shoot. Subject to the founder’s own wording and legal review.',
  }),
  transcriptHeading: 'Transcript',
  transcriptNote:
    'Draft storyboard script for the planned shoot. Not a final attributed quotation.',
  missingMediaHeading: 'Founder film not yet shot',
  missingMediaBody:
    'This is the storyboard for the planned 45 to 60 second film. Replace the placeholder with the commissioned footage listed in ASSET-REPLACEMENT.md.',
  storyboard: [
    { time: '00:00', shot: 'Close founder portrait, neutral studio, natural light.' },
    { time: '00:12', shot: 'Ordinary morning routine after showering. No product branding.' },
    { time: '00:24', shot: 'Hands handling an unlabelled development sample.' },
    { time: '00:36', shot: 'Macro formulation and texture footage.' },
    { time: '00:48', shot: 'Restrained product CGI, resolving to the bottle in light.' },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 6: development process                                             */
/* -------------------------------------------------------------------------- */

export const process = {
  eyebrow: 'OPEN DEVELOPMENT',
  headline: claim({ copy: 'Observe. Refine. Repeat.', status: 'confirmed' }),
  currentStageLabel: 'CURRENT STAGE',
  currentStageValue: 'FORMULA REFINEMENT',
  /** Zero-based index into `stages`. */
  currentStageIndex: 1,
  stages: [
    {
      id: 'define',
      number: '01',
      title: claim({ copy: 'Define', status: 'confirmed' }),
      body: claim({
        copy: 'A lightweight one-step brief for sensitive, dry skin and long working days.',
        status: 'confirmed',
      }),
    },
    {
      id: 'formulate',
      number: '02',
      title: claim({ copy: 'Formulate', status: 'confirmed' }),
      body: claim({
        copy: 'Development with formulation laboratories in South Korea.',
        status: 'confirmed',
      }),
    },
    {
      id: 'verify',
      number: '03',
      title: claim({ copy: 'Verify', status: 'confirmed' }),
      body: claim({
        copy: 'Final safety, stability, compatibility and consumer/efficacy testing will determine the claims AXON can make.',
        status: 'confirmed',
      }),
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 7: evidence promise                                                */
/* -------------------------------------------------------------------------- */

export const evidence = {
  headline: claim({ copy: 'No proof by association.', status: 'confirmed' }),
  body: claim({
    copy: 'A medical title should not substitute for evidence. Before launch, AXON intends to publish the final ingredient list, clear directions, relevant test methods and only the benefits those results support.',
    status: 'confirmed',
  }),
  tiles: [
    { title: 'Full INCI list', body: 'Every ingredient, in order, once the formula is locked.' },
    { title: 'How to use', body: 'Plain directions for the finished product.' },
    { title: 'Testing summary', body: 'The test methods used and what they did and did not show.' },
    { title: 'Who made it', body: 'The manufacturer and importer details required at launch.' },
  ],
  pendingLabel: 'To be published',
} as const;

/* -------------------------------------------------------------------------- */
/* Section 8: early access                                                    */
/* -------------------------------------------------------------------------- */

export const earlyAccess = {
  headline: claim({ copy: 'Follow the formula, not the hype.', status: 'confirmed' }),
  body: claim({
    copy: 'Join early access for development updates and launch information.',
    status: 'confirmed',
  }),
  fieldLabel: 'Email address',
  placeholder: 'you@example.com',
  button: 'Keep me informed',
  consent:
    'By signing up, you agree to receive AXON product and launch emails. You can unsubscribe at any time. See Privacy.',
  prototypeNote: 'Demo only. Submissions are not stored.',
  successHeading: 'You are on the list.',
  successBody:
    'In the real build this is where the confirmation would go. Nothing has been sent or stored.',
  successReset: 'Enter another address',
  errors: {
    empty: 'Enter an email address so we know where to send updates.',
    invalid: 'That does not look like an email address. Check it and try again.',
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

export const footer = {
  statement: claim({
    copy: 'In development in Australia with formulation laboratories in South Korea.',
    status: 'confirmed',
    note: 'Origin language gate. Never say Australian made.',
  }),
  instagram: {
    label: 'Instagram',
    href: 'https://www.instagram.com/axonkosmetica/',
    placeholder: '[INSTAGRAM URL]',
  },
  links: [
    { label: 'Privacy', href: null },
    { label: 'Terms', href: null },
    { label: 'Contact', href: null },
  ],
  copyright: (year: number) => `© ${year} AXON. All rights reserved.`,
  conceptLabel: brand.conceptLabel,
  linkPendingTitle: 'Page not written yet. Placeholder for the approved policy.',
} as const;

/* -------------------------------------------------------------------------- */
/* Claims that must never render                                              */
/* -------------------------------------------------------------------------- */

/**
 * Held here on purpose. These are the statements the brand may want one day and
 * cannot make now. Keeping them visible in the content layer stops them being
 * reinvented in a component. `publicClaim()` refuses to render them.
 */
export const withheldClaims = {
  allDayComfort: claim({
    copy: 'Comfort lasting all workday.',
    status: 'requiresEvidence',
    note: 'Needs a consumer use study with predefined endpoints.',
  }),
  barrierSupport: claim({
    copy: 'Supports the skin barrier.',
    status: 'requiresEvidence',
    note: 'Needs instrumental TEWL measurement.',
  }),
  nonComedogenic: claim({
    copy: 'Non-comedogenic.',
    status: 'requiresEvidence',
    note: 'Needs specific comedogenicity testing. Also a restricted term.',
  }),
  sunscreenCompatible: claim({
    copy: 'Layers under sunscreen without pilling.',
    status: 'requiresEvidence',
    note: 'Needs compatibility and pilling evaluation under common AU sunscreens.',
  }),
} as const;

/* -------------------------------------------------------------------------- */
/* Render guard                                                               */
/* -------------------------------------------------------------------------- */

/**
 * The single gate between the content layer and the page.
 *
 * Anything marked `requiresEvidence` returns an empty string so it cannot reach
 * the DOM, and shouts in the dev console. In production it fails quietly rather
 * than breaking the page for a visitor.
 */
export function publicClaim(value: Claim): string {
  if (value.status === 'requiresEvidence') {
    if (import.meta.env.DEV) {
      console.error(
        `[axon/content] Blocked a requiresEvidence claim from rendering: "${value.copy}"`,
      );
    }
    return '';
  }
  return value.copy;
}

/** Convenience alias used across components. */
export const t = publicClaim;

/**
 * Review mode. `?review=1` outlines every placeholder and provisional statement
 * so the client can see what still needs approval. Off by default.
 */
export function isReviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).has('review');
}
