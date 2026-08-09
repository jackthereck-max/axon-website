# AXON

Pre-launch website for AXON, a one-step daily face moisturiser in development in
Australia.

The site has one job: **capturing early-access email signups**. Everything else
serves that. There are three email forms, all posting to the same list, and the
first one is in the hero above the fold.

This is a client preview, not a shop. There is no checkout, no payment provider
and no product for sale.

---

## Running it

```bash
npm install
```

```bash
npm run dev
```

The dev server prints its URL, normally **http://localhost:5173**. Requires Node
20 or newer.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check, build, then prerender the homepage into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint across the project |
| `npm run typecheck` | TypeScript only |

**Review the production build, not the dev server**, when checking anything to
do with rendering without JavaScript, form markup or performance. The dev server
does not prerender.

---

## What is here

One scrolling page plus four standalone pages.

The homepage, in order: hero with inline email capture, the product (feature
grid, ingredient table, the one-step ritual), the process (build-in-public
timeline), the founder, early access, FAQ, trust row, footer.

| Route | File | Notes |
|---|---|---|
| `/` | `index.html` + React app | Prerendered to static HTML at build time |
| `/privacy` | `privacy.html` | Plain HTML. Draft, awaiting legal review |
| `/terms` | `terms.html` | Plain HTML. Draft, awaiting legal review |
| `/thank-you` | `thank-you.html` | Post-signup confirmation and referral share block |
| anything else | `404.html` | Real 404 status, not an SPA fallback |

---

## It works without JavaScript

This is a hard requirement, not a nice-to-have, and it is easy to break.

The homepage is **prerendered at build time**: `scripts/prerender.mjs` renders
the React app to a string and inlines it into `dist/index.html`, then React
hydrates that markup instead of creating it. So all copy and structure exist in
the served HTML. This matters for SEO, for resilience, for load performance, and
because Netlify's form detector scans the deployed HTML at build time and cannot
find a form that only exists after JavaScript runs.

Two consequences worth knowing:

- **The FAQ ships fully expanded.** It collapses on mount. That way the no-JS
  experience is the readable one. See `FaqSection.tsx`.
- **The email forms are real HTML forms** with an `action`, so they submit and
  redirect without JavaScript. The JavaScript path intercepts, validates inline,
  shows a busy state and posts in the background.

To verify, disable JavaScript in DevTools and load the **production preview**.
Every section, every form and every link must still work.

---

## The design token system

**All colour, type, space and motion values live in `src/styles/tokens.css`.**
Components reference the token names and never hardcode a hex value. Change a
token there and it changes everywhere.

The direction is warm apothecary dark: a base that is warm rather than pure
black, a warm off-white for text (never `#FFFFFF`, which halates on a dark
base), and exactly one accent, a muted clay, used sparingly on CTAs, active
states and small rules.

| Token | Value | Role |
|---|---|---|
| `--base` | `#14110F` | Page background |
| `--surface` | `#1C1815` | Elevated sections and cards |
| `--text` | `#F4EFE9` | Primary text |
| `--text-muted` | `#A79E94` | Secondary text |
| `--accent` | `#C4785C` | The single accent. CTAs, active states, rules |
| `--hairline` | `rgb(244 239 233 / 0.10)` | Borders |

Measured contrast, and the one rule that follows from it:

| Pair | Ratio | |
|---|---|---|
| `--text` on `--base` | 16.45:1 | pass |
| `--text` on `--surface` | 15.43:1 | pass |
| `--text-muted` on `--base` | 7.13:1 | pass |
| `--text-muted` on `--surface` | 6.69:1 | pass |
| `--accent` on `--base` | 5.54:1 | pass |
| `--accent` on `--surface` | 5.20:1 | pass |
| `--base` on `--accent` | 5.54:1 | pass, filled buttons |
| `--text` on `--accent` | 2.97:1 | **fails** |

**Never put the warm off-white on the clay.** Filled controls use `--base` for
their label. This is the only failing pair in the system and it is the one
mistake the palette makes easy.

**Type:** Fraunces for display, Inter for body, both self-hosted as variable
fonts from `public/fonts/` with `font-display: swap`. Sizes are a fluid
`clamp()` scale; Fraunces optical size is set per level via
`--fraunces-display`, `-heading` and `-small`.

Neither font is preloaded, and each has a metric-matched fallback declared in
`src/styles/fonts.css`. Both decisions were measured rather than assumed, and
both are explained in the performance section below.

**Layout:** a 12-column grid, `--shell-max` of 1280px, fluid gutters, and
section padding of `clamp(96px, …, 176px)`.

The font files in `public/fonts/` are the latin subsets copied from the
OFL-licensed `@fontsource-variable` packages, which stay in `package.json` as
their provenance. They are served from `public/` rather than through the bundler
so their paths stay stable, which is what makes preloading possible.

---

## Where to change copy

**Every public sentence on the homepage is in `src/content/axonContent.ts`.**
Components hold no copy of their own, so the whole site can be proofread and
compliance-checked in one file.

The legal pages are the exception: `privacy.html` and `terms.html` are plain
HTML and their text is in the files themselves.

### Placeholders

Content the client still owes is wrapped in `P('description of what is needed')`
and renders as visibly marked provisional text. Never replace a placeholder with
a plausible-sounding guess to make the page look finished. Every one is listed
in [CONTENT-TODO.md](CONTENT-TODO.md).

### The claim rules

AXON is a cosmetic. A therapeutic claim would make it a therapeutic good
requiring ARTG registration, so the copy stays inside cosmetic language. The
allowed verbs, the banned terms and the ACCC greenwashing rules are documented
at the top of `src/content/axonContent.ts` and repeated in CONTENT-TODO.md
section 8. Read them before editing copy.

---

## How the Netlify form works

All three forms post to a single Netlify form named **`early-access`**.

- **Detection:** Netlify scans the deployed HTML at build time for
  `data-netlify="true"`. This only works because the homepage is prerendered.
- **Spam:** a honeypot field named `company-website`, hidden from people and
  from screen readers, declared via `netlify-honeypot`. Netlify discards
  anything that fills it in.
- **Attribution:** a hidden `source` field records which form converted, so
  hero / early-access / footer can be compared.
- **Without JavaScript:** the form posts natively and Netlify redirects to
  `/thank-you`.
- **With JavaScript:** submission is intercepted, the email is validated inline,
  the button shows a busy state, the body is posted with `fetch`, then the
  browser navigates to `/thank-you`.
- **One field only.** No name, no "how did you hear about us". Every extra field
  costs conversions.

Submissions appear in the Netlify dashboard under Forms. **Netlify collects
addresses but sends nothing** — connecting a real email platform is a pre-launch
task.

To change the form name, update `FORM_NAME` in `src/components/EmailForm.tsx`.

---

## Motion

Lenis for smooth scroll, GSAP with ScrollTrigger for scroll-linked animation.
Both are dynamically imported, so neither is in the critical path and neither is
required for the page to be readable, navigable or submittable.

What is implemented: split-text word reveals on the hero and each section
heading, a pinned product section where the pack scales and rotates a few
degrees while its callouts arrive, fade-and-rise on section entry, a slow
marquee divider, a nav that condenses on scroll, and a capped magnetic pull on
primary buttons only.

The rules it holds to:

- `prefers-reduced-motion: reduce` is fully honoured. Lenis is never started,
  ScrollTriggers are never created, and everything renders in its final state.
- No scrolljacking. Pinning lasts one viewport; wheel, touch and keyboard always
  move the page immediately.
- Transform and opacity only. No layout property is animated anywhere.
- No autoplaying audio or video, no cursor follower, no page-load gate.
- Pinning and the magnetic pull are dropped on compact viewports and touch
  pointers.

Reveals hide content in order to animate it in, so `useReveal` carries a
failsafe: if a section reaches the viewport and the animation has not run a
moment later, the animation is dropped and the content is shown. A stalled frame
clock can never leave the page blank.

**The hero is different, deliberately.** Its reveal is pure CSS
(`SplitText.tsx`, `Hero.module.css`) and never touches GSAP. Two rules govern
it, and both exist for measured reasons:

1. **It starts at first paint.** Driving the hero from GSAP meant the headline
   stayed hidden until a 49 KB chunk had downloaded and run, which pushed LCP
   out by about two seconds on a throttled connection.
2. **It moves but never fades.** Browsers do not count a zero-opacity element as
   painted, so fading in the largest text on the page delays LCP by exactly the
   length of the fade. The headline words rise out of a clipping mask instead,
   which hides them just as well and costs nothing.

Every hero animation also uses `animation-fill-mode: backwards`, so the hidden
state exists only while the animation is running. The resting state is visible.
If the animation never runs at all, the hero is simply there.

---

## Performance notes

The non-obvious decisions, all of which were measured on Lighthouse's throttled
mobile profile. Re-measure before changing any of them.

- **Neither font is preloaded.** Both are `font-display: swap`, so text paints
  immediately in the fallback and no font is ever on the critical path.
  Preloading the 67 KB display font made things worse: it competed with the
  render-blocking stylesheet for the same early bandwidth without being needed
  to paint anything.
- **Metric-matched fallbacks** (`Fraunces Fallback`, `Inter Fallback` in
  `fonts.css`) re-cut a local system font to each web font's own metrics. The
  font swap was the entire layout shift on the site: 0.11, against a budget of
  0.1. With the fallbacks it is 0.003. They download nothing, because `local()`
  only ever uses a font already on the machine. **Remeasure the ratios if either
  web font is replaced** — the method is in the comment above them.
- **The stylesheet is linked, not inlined.** Inlining it into the prerendered
  HTML was tried and made first contentful paint worse: doubling the document
  size cost more on a bandwidth-limited link than the round trip it saved.
- **`content-visibility: auto` was tried and removed.** It shortened FCP by
  about 230 ms but left LCP unchanged, and LCP is the budget that matters.
  Against no measurable gain it put the in-page nav at risk, because a cold-load
  anchor jump would be aimed using placeholder heights rather than real ones.
  The reasoning is kept as a comment in `globals.css` so it is not re-tried
  blind.
- **The motion stack is dynamically imported** and never appears in the document
  head, so it cannot block the first paint.

---

## Structure

```
index.html                 homepage shell, meta, JSON-LD, font preload
privacy.html               \
terms.html                  |  plain HTML pages, no framework
thank-you.html              |
404.html                   /
scripts/prerender.mjs      renders the app into dist/index.html at build time
src/
  entry-client.tsx         hydrates the prerendered markup
  entry-server.tsx         build-time render
  app/App.tsx              page order
  components/              one component plus one CSS module each
  content/axonContent.ts   every public sentence on the homepage
  hooks/                   reduced motion, media queries, focus trap, reveals
  lib/motion.ts            Lenis, GSAP loading, split text
  pages/                   the small scripts for the static pages
  styles/
    tokens.css             every design token
    globals.css            reset, layout primitives, grain, focus
    fonts.css              self-hosted @font-face, plus metric-matched fallbacks
    page.css               layout for the static pages
```

Vite, React 19, TypeScript in strict mode, CSS modules. No UI framework.

---

## Accessibility

Built to WCAG 2.1 AA. Verified: every text and control pair meets 4.5:1 or 3:1
as applicable (table above), visible focus on everything interactive, a
skip-to-content link, full keyboard operation including the accordion, the nav
and every form, real `<label>` elements with `aria-describedby` on errors, and
44px minimum touch targets.

The FAQ accordion uses real buttons with `aria-expanded` and adds arrow-key
navigation between headers. Split headlines keep an unsplit copy for screen
readers, because a heading chopped into per-word spans is announced badly.

The grain overlay and the product illustration are decorative and hidden from
assistive technology.

---

## Search engines

Indexing is **off by default**. The build injects `noindex, nofollow` unless
`VITE_NOINDEX=false` is set, and `robots.txt` disallows everything.

```bash
VITE_NOINDEX=false npm run build
```

`sitemap.xml` lists the homepage and the two legal pages only. The thank-you and
404 pages are deliberately excluded.

JSON-LD describes `Organization` and `Product`. There is no `Offer`, price,
availability, `Review` or `AggregateRating`, because none of that exists yet.

---

## Pre-launch checklist

Full detail in [CONTENT-TODO.md](CONTENT-TODO.md). The short version:

- [ ] **Legal review** of `privacy.html` and `terms.html`, and remove the "draft,
      awaiting legal review" banner from both
- [ ] Supply the legal entity name, ABN/ACN and a contact email address
- [ ] **Swap every placeholder** for real content, especially the ingredient
      list, the fragrance position, the founder story and the founding-member
      offer
- [ ] **Connect a real email platform** so the list can actually be emailed and
      unsubscribe works as the privacy policy promises
- [ ] Deliver the assets: product photography, founder portrait, founder film,
      OG share image
- [ ] Replace the placeholder domain in `index.html`, `sitemap.xml`,
      `robots.txt` and `meta.siteUrl`
- [ ] **Remove `noindex`** (`VITE_NOINDEX=false`) and change `robots.txt` to
      `Allow: /`
- [ ] Confirm the country-of-origin and animal-testing claims in the trust row
      before publishing them
- [ ] Decide whether referral tracking needs a real backend before launch

This repository is a creative and technical deliverable. It is not legal advice.
