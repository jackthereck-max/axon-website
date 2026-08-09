# AXON

Pre-launch website for AXON, a one-step daily face moisturiser in development in
Australia.

The site has one job: **capturing early-access email signups**. Everything else
serves that. Email forms appear on the homepage hero, the dedicated early-access
route and in the footer of every page, all posting to the same list.

This is a **multi-page site**, not a long landing page. Eleven routes plus one
article route per note, each prerendered to its own static HTML file at build
time and then taken over by a small client router, so navigation is instant and
every URL is still a real file.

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

| Route | Page | Its own interactive moment |
|---|---|---|
| `/` | Home | Five chapters that send visitors deeper. Living product hero, a cabinet of clutter that drains as you scroll, a draggable pack in the dark chapter, a self-cycling sample stack |
| `/axon-01` | The product | The largest interactive pack on the site: drag, keyboard, pointer lighting, plus a dark product theatre that visibly continues into the next section |
| `/story` | Founder story | Five numbered chapters with a product fragment drifting behind the type |
| `/development` | Korean formulation loop | A five-way selector wired to a live sample stack, and an expandable stage tracker |
| `/notes` | Development journal | Editorial index; every note is its own route |
| `/notes/<slug>` | A note | Narrow measure, next-note link |
| `/early-access` | Signup | Conversion page: form above the fold and again at the end |
| `/faq` | FAQ | Five categories, jump list, accessible accordions |
| `/thank-you` | Confirmation | Copy and share |
| `/privacy`, `/terms` | Legal | Draft, awaiting legal review |
| anything else | `/404` | Real 404 status, not an SPA fallback |

Primary navigation is AXON 01, Story, Development, Notes, with Early access as a
distinct filled action. The wordmark returns home.

---

## Routing

There is a small router in `src/router/`, written rather than installed. The
site needed eleven routes, client-side transitions and a static file per route;
a routing library would have brought a resolver, nested layouts and loaders for
none of that.

**Every route is prerendered.** `scripts/prerender.mjs` walks the route table in
`src/router/routes.ts` plus the notes in `src/content/notes.ts`, renders the app
once per path, and writes a separate HTML file with its own title, description,
canonical and Open Graph tags. It also generates `sitemap.xml` from the same
list, so the sitemap can never drift from the pages that exist.

That combination is what gives:

- direct load and refresh of any URL, with no SPA fallback and no flash of the
  wrong page while JavaScript boots
- real pages for search engines and for JavaScript-disabled visitors
- forms Netlify's build-time detector can actually find
- instant, animated navigation once the bundle has loaded

`netlify.toml` maps each clean URL to its `.html` file with status 200. There is
no catch-all rewrite: a URL that does not exist returns a real 404.

`sitemap.xml` is generated into `dist/` by the same script. There is no static
copy in `public/`, so it cannot go stale.

The router also handles what a client-side route change silently takes away:
the document title and description, focus moved to the new `h1`, a polite live
region announcing the page, scroll to top on push and restored offset on back,
and the View Transitions API where the browser has it.

---

## It works without JavaScript

This is a hard requirement, not a nice-to-have, and it is easy to break.

**Every route** is prerendered at build time, not just the homepage:
`scripts/prerender.mjs` renders the React app once per path and writes each
result to its own file, then React hydrates that markup instead of creating it.
So all copy and structure exist in the served HTML. This matters for SEO, for resilience, for load performance, and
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

The notes are the one split: the development journal lives in
`src/content/notes.ts`, one object per article. The legal documents are in
`axonContent.ts` too, as structured sections rather than HTML files.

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

What is implemented, page by page:

| Where | What moves |
|---|---|
| Everywhere | The AXON pack as a real object in CSS 3D. It rotates on its own, responds to the pointer with depth and a travelling specular highlight, and is draggable and keyboard operable where the page invites it |
| Home hero | Split-text word reveal, the object turning before anything is scrolled |
| Home, the problem | A scrubbed timeline that drains a cabinet of nine anonymous forms while the AXON pack resolves |
| Home, the dark chapter | A draggable pack, a chapter progress line that fills as you scroll, a moving chevron |
| Home, the loop | Five sample cards cycling on their own, independent of scroll |
| `/axon-01` | The largest pack on the site, draggable and lit by the pointer |
| `/story` | A product fragment drifting behind the type on a scrubbed timeline |
| `/development` | The sample plate for the selected step lifts and clears |
| `/notes` | A drifting object behind the editorial index |
| Route changes | View Transitions cross-fade where supported, focus and announcement always |

### The product object

`src/components/product/ProductObject.tsx`. The original AXON pack is a
rectangular prism: a block body, a block cap, an alloy collar. That is exactly
what CSS 3D transforms describe natively, so the object is built from thirteen
lit faces rather than a WebGL scene.

It genuinely rotates in space, catches a moving specular and can be dragged,
while costing no library, no shader compile, no canvas, no context-loss path and
no second copy of the geometry for a fallback. It is in the prerendered HTML, so
it is on screen at first paint instead of after a three.js chunk downloads,
which keeps it off the LCP critical path. A WebGL scene would buy refraction and
real shadows; on a matte black object there is very little refraction to buy.

One rAF loop writes two custom properties, `--ry` and `--rx`, on one element.
Everything else is a CSS transform reading them. The loop stops when the object
leaves the viewport and never starts under reduced motion.

It is `role="img"` with a description, and `role="slider"` with arrow keys, Home
to reset and an announced value wherever it is interactive. Every fact it
carries is also written in the copy beside it, so 3D is never the only route to
the information.

### Dark sections never look like the end

A large black section in the middle of a light page reads as a footer, and
visitors stop scrolling. It was the loudest failure of the previous build.

`DarkChapter` makes that impossible. Every dark chapter carries, at the same
time: a chapter indicator, a progress line that fills as it is scrolled, the
name of the next chapter stated in words before it arrives, a downward
affordance that scrolls to it, and a gradient dissolving the black into the
light section underneath. The persistent header stays above it and every dark
chapter contains a moving object. The footer is deliberately light, so it never
resembles one of them.

The rules it holds to:

- `prefers-reduced-motion: reduce` is fully honoured. Lenis is never started,
  ScrollTriggers are never created, view transitions are skipped, the object
  holds its pose instead of turning, the sample cards stack instead of cycling,
  and everything renders in its final visible state with the whole narrative
  intact.
- **No GSAP pinning anywhere, and no pinned overlay that can survive a route
  change.** Every scroll-linked effect is a scrubbed tween or CSS `sticky`, both
  of which are torn down with the page.
- No scrolljacking. Wheel, touch and keyboard always move the page immediately.
- Transform and opacity only. No layout property is animated anywhere.
- No autoplaying audio or video, no cursor follower, no particles, no fake
  molecular diagrams, no page-load gate.
- Drag and the magnetic pull are dropped on touch pointers.

### Anchors and Lenis

Lenis owns the scroll position while it is running, so a native jump gets
overwritten by its next frame and the page does not move. The few in-page
anchors left on the site (the FAQ jump list, the dark-chapter continue button)
go through `scrollToAnchor()` in `src/lib/motion.ts`, and `watchHashNavigation()`
covers a hash pasted into the address bar or arriving from another page. The
header offset is read from `--header-h` rather than hardcoded.

Primary navigation no longer uses anchors at all: every item is a route.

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

- **Pages are not code-split.** They are almost entirely markup, the app bundle
  is around 31 KB gzipped, and splitting would put a network round trip on every
  route change plus a lazy boundary to reconcile against prerendered HTML. One
  cached bundle that makes every subsequent navigation instant is the better
  trade at this size. The motion stack is still dynamically imported.
- **The product object is CSS, not WebGL.** It renders in the prerendered HTML
  and is on screen at first paint, so the most visually prominent element on
  every page is never waiting on a script. See the motion section.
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
index.html                 the single shell: meta, JSON-LD, root node
scripts/prerender.mjs      renders every route into its own dist/*.html, and
                           generates sitemap.xml from the same route table
src/
  entry-client.tsx         hydrates the prerendered markup for the current path
  entry-server.tsx         build-time render, plus the tables prerender walks
  app/App.tsx              route table to page components
  router/
    routes.ts              every route, its file name, title and description
    Router.tsx             history, links, view transitions
    context.ts             router context and hooks
    RouteAnnouncer.tsx     title, focus and screen-reader announcement
  pages/                   one component per route
  components/
    product/ProductObject  the CSS 3D pack, shared by every page
    DarkChapter            dark section with built-in continuation
    Blocks.tsx             the layouts that recur across pages
    SiteHeader/SiteFooter  persistent chrome
  content/
    axonContent.ts         every public sentence except the notes
    notes.ts               the development journal
  hooks/                   reduced motion, media queries, focus trap, reveals
  lib/motion.ts            Lenis, GSAP loading, split text
  styles/
    tokens.css             every design token
    globals.css            reset, layout primitives, grain, focus
    fonts.css              self-hosted @font-face, plus metric-matched fallbacks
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

Every route gets its own `<title>`, description, canonical URL and Open Graph
pair, written by the prerenderer from the route table. `sitemap.xml` is
generated from that same table, so it lists every real page and nothing else;
the thank-you and 404 routes are marked `noSitemap` and excluded.

JSON-LD describes `Organization` and `Product`. There is no `Offer`, price,
availability, `Review` or `AggregateRating`, because none of that exists yet.

---

## Pre-launch checklist

Full detail in [CONTENT-TODO.md](CONTENT-TODO.md). The short version:

- [ ] **Legal review** of `/privacy` and `/terms`, and remove the draft banner
      from both
- [ ] Supply the legal entity name, ABN/ACN and a contact email address
- [ ] **The founder photograph.** Set `story.portrait.heroSrc` and
      `.portraitSrc`; both frames appear and nothing else changes. Until then
      the site renders no image block and no placeholder at all
- [ ] Have the founder read and approve the narrative in section 3
- [ ] **Connect a real email platform** so the list can actually be emailed and
      unsubscribe works as the privacy policy promises
- [ ] Deliver the remaining assets: product photography, founder film, OG share
      image
- [ ] Replace the placeholder domain in `SITE_URL` (`scripts/prerender.mjs`),
      `site.url` and `robots.txt`. Canonicals, Open Graph URLs and the sitemap
      all derive from it
- [ ] **Remove `noindex`** (`VITE_NOINDEX=false`) and change `robots.txt` to
      `Allow: /`
- [ ] Publish the ingredient list once the formula is final, honouring the
      promise the site makes in section 6
- [ ] Confirm country-of-origin, fragrance and animal-testing positions before
      publishing any of them

This repository is a creative and technical deliverable. It is not legal advice.
