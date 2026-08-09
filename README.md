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
| `npm run typecheck` | TypeScript only. Runs both projects in non-build mode, which is deliberate: `tsc -b` emitted stray `.js` files next to the sources |

**Review the production build, not the dev server**, when checking anything to
do with rendering without JavaScript, form markup or performance. The dev server
does not prerender.

---

## What is here

One scrolling page plus four standalone pages.

The homepage is one scrolling journey of ten sections. The rhythm is light
clarity, human story, laboratory precision, dark product drama, light
simplicity, and the visitor should not scroll half a viewport without either
learning something or watching something change.

| # | Section | Environment | Component |
|---|---|---|---|
| 1 | Hero: the pack, the promise, the signup | light | `Hero` |
| 2 | Recognition: the shelf they already own, clearing | light | `RecognitionSection` |
| 3 | Founder: why this exists, at full size | light | `FounderSection` |
| 4 | Korean formulation loop: what is happening right now | cool | `FormulationSection` |
| 5 | Product theatre: the object, alone, lit | **dark** | `ProductTheatre` |
| 6 | The brief: what the product is being developed to do | light | `ProductSection` |
| 7 | The routine: three words | white | `RitualSection` |
| 8 | Progress: where development honestly is | light | `DevelopmentSection` |
| 9 | Early access: the ask | **dark** | `EarlyAccessSection` |
| 10 | FAQ and footer | light | `FaqSection`, `Footer` |

Navigation anchors: `#story` (2), `#development` (4), `#product` (5),
`#early-access` (9). `#founder`, `#progress` and `#faq` also resolve.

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

**The environment is light. The product is black.** That contrast is the whole
visual idea: a matte-black block bottle photographed against luminous off-white,
with two deliberate dark rooms along the way for product theatre. There is no
brown, clay, terracotta, rust or sepia anywhere in the system.

| Token | Value | Role |
|---|---|---|
| `--background` | `#F6F7F5` | Page background, luminous off-white |
| `--background-clean` | `#FFFFFF` | The white band under the routine |
| `--background-cool` | `#ECEFEE` | Cool pale grey, the laboratory sections |
| `--surface-glass` | `rgb(255 255 255 / 0.72)` | Frosted glass: header, sample plates |
| `--product-black` | `#050505` | The pack, and the dark rooms |
| `--graphite` | `#17191A` | Elevated surfaces inside a dark room |
| `--text-primary` | `#121415` | Primary text |
| `--text-secondary` | `#62686B` | Secondary text |
| `--silver` | `#AEB4B6` | Secondary text on the dark rooms |
| `--signal` | `#718D99` | Mineral blue. Indicators and active states only |
| `--signal-ink` | `#3F5A66` | The signal blue, darkened until it can carry text |
| `--hairline` | `rgb(18 20 21 / 0.12)` | Borders |

Measured contrast:

| Pair | Ratio | |
|---|---|---|
| `--text-primary` on `--background` | 15.8:1 | pass |
| `--text-primary` on `--background-clean` | 17.4:1 | pass |
| `--text-secondary` on `--background` | 5.1:1 | pass |
| `--signal-ink` on `--background` | 4.9:1 | pass |
| `--silver` on `--product-black` | 9.3:1 | pass, dark rooms |
| `--signal` on anything | 2.6:1 | **never as text** |

**`--signal` is a surface and indicator colour, not a text colour.** Anything
that carries meaning as text uses `--signal-ink` on light and `--signal-light`
on dark. This is the one mistake the palette makes easy.

**Dark rooms.** `.on-dark` is applied per section, never to the page, and flips
every semantic token. Sections also declare `data-tone="light|dark"`, which the
fixed header reads so it never sits as a white bar across the product theatre.

**Type:** Inter carries the site — headlines, body, navigation, forms. Fraunces
is held back for one thing only: the founder's own voice, once, in section 3.
Version markers, stage labels and laboratory annotations are set in a system
monospace stack that downloads nothing. Both web fonts are self-hosted variable
fonts from `public/fonts/` with `font-display: swap`.

Neither font is preloaded, and each has a metric-matched fallback declared in
`src/styles/fonts.css`. Both decisions were measured rather than assumed, and
both are explained in the performance section below.

**Layout:** a 12-column grid, `--shell-max` of 1320px, fluid gutters, and
section padding of `clamp(80px, …, 128px)`. That vertical rhythm is deliberately
tighter than the previous build: empty scroll was its loudest problem.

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

### No placeholders reach the page

The site renders **no** placeholders, and there is no `P()` helper any more. An
earlier build printed internal instructions to visitors. Where a fact is not
confirmed, the site does exactly one of two things:

1. leaves the element out entirely, or
2. says in consumer-facing language that it will be shared when confirmed.

Every gap is recorded in [CONTENT-TODO.md](CONTENT-TODO.md), which is a
repository file and is never rendered. If you find yourself writing "client to
supply" in `axonContent.ts`, you are writing it in the wrong file. Never replace
a gap with a plausible-sounding guess to make the page look finished.

### The claim rules

AXON is a cosmetic. A therapeutic claim would make it a therapeutic good
requiring ARTG registration, so the copy stays inside cosmetic language. The
allowed verbs, the banned terms and the ACCC greenwashing rules are documented
at the top of `src/content/axonContent.ts` and repeated in CONTENT-TODO.md
section 6. Read them before editing copy.

The founder is a doctor. That is biography, not evidence: the copy never uses it
as proof the product works, never calls him a dermatologist, and no white-coat
or clinical imagery appears anywhere.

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

What is implemented, section by section:

| Where | What moves |
|---|---|
| Hero | Split-text word reveal, a capped pointer-driven depth shift on the pack (10px, 2.2 degrees), a slow specular sweep down the bottle, a pulsing status dot, a scroll cue |
| Recognition | A scrubbed timeline that drains the cabinet: nine anonymous forms blur and drift out of frame as the AXON pack resolves, with the three statements arriving in turn |
| Founder | Mask reveal on the heading, staggered rise on the narrative |
| Formulation loop | A sticky sample stack whose active plate lifts and clears, driven by an `IntersectionObserver` band across the middle of the viewport |
| Product theatre | One viewport held by CSS `position: sticky` with 60vh of travel; the pack scales and turns while the key light travels across the scene and three messages cross over |
| Elsewhere | Fade-and-rise on section entry, a header that condenses and reads the tone underneath it, a capped magnetic pull on primary buttons only |

The rules it holds to:

- `prefers-reduced-motion: reduce` is fully honoured. Lenis is never started,
  ScrollTriggers are never created, sticky holds are released, and everything
  renders in its final visible state with the whole narrative intact.
- **No GSAP pinning anywhere.** The one held section uses `position: sticky`, so
  the browser is scrolling the document normally the entire time and there is
  nothing to unpin if a tween fails. Nothing is held for more than 60vh of
  travel.
- No scrolljacking. Wheel, touch and keyboard always move the page immediately.
- Transform and opacity only. No layout property is animated anywhere.
- No autoplaying audio or video, no cursor follower, no particles, no page-load
  gate.
- The held section and the magnetic pull are dropped on compact viewports and
  touch pointers.

### Anchors and Lenis

Lenis owns the scroll position while it is running, so a native jump gets
overwritten by its next frame and the page does not move. Everything that moves
the page to an anchor therefore goes through `scrollToAnchor()` in
`src/lib/motion.ts`: the header and footer links call it directly, and
`watchHashNavigation()` covers the three cases a click handler cannot — a hash
pasted into the address bar, a hash link arriving from another page, and the
back and forward buttons. The header offset is read from `--header-h` rather
than hardcoded.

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
index.html                 homepage shell, meta, JSON-LD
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

The grain overlay, the product illustration, the cabinet forms and the sequence
markers are decorative and hidden from assistive technology. Development status
is carried by a text label as well as a colour, because colour alone is not an
accessible signal.

Under reduced motion the whole narrative survives: nothing stays transparent or
displaced, the sticky holds are released, and every message in the product
theatre renders at once instead of one at a time.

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

- [ ] **Legal review** of `privacy.html` and `terms.html`, and remove the draft
      banner from both
- [ ] Supply the legal entity name, ABN/ACN and a contact email address
- [ ] **The founder photograph.** Set `founder.portrait.src` and `.alt`; it drops
      into the existing 4:5 frame and the designed plate steps aside
- [ ] Have the founder read and approve the narrative in section 3
- [ ] **Connect a real email platform** so the list can actually be emailed and
      unsubscribe works as the privacy policy promises
- [ ] Deliver the remaining assets: product photography, founder film, OG share
      image
- [ ] Replace the placeholder domain in `index.html`, `sitemap.xml`,
      `robots.txt` and `meta.siteUrl`
- [ ] **Remove `noindex`** (`VITE_NOINDEX=false`) and change `robots.txt` to
      `Allow: /`
- [ ] Publish the ingredient list once the formula is final, honouring the
      promise the site makes in section 6
- [ ] Confirm country-of-origin, fragrance and animal-testing positions before
      publishing any of them

This repository is a creative and technical deliverable. It is not legal advice.
