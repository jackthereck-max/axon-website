# AXON

Pre-launch concept website for AXON, a one-step face moisturiser in development.

This is a **client-ready design prototype**, not a shop. There is no checkout, no
payment provider, no database and no live email service. The early access form
validates and responds locally and sends nothing anywhere.

The creative concept is **Quiet Signal**: one clear signal resolves a noisy
category into one considered daily step. It is abstract brand language taken
from the brand name. Nothing on this site suggests the product acts on nerves,
the brain or any neurological pathway.

---

## Running it

```bash
npm install
```

```bash
npm run dev
```

The dev server prints its URL, normally **http://localhost:5173**.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check and produce the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint across the project |

Requires Node 20 or newer.

### Useful URLs while reviewing

| URL | Purpose |
|---|---|
| `/` | Normal visit. The intro plays once, then is remembered |
| `/?intro=1` | Force the opening film to replay, for demonstrations |
| `/?intro=0` | Skip straight to the hero, the repeat-visit experience |
| `/?review=1` | Outline every `placeholder` and `provisional` statement |

---

## What is here

One long-form page, in this order:

1. **Opening film** first visit only, under ten seconds, skippable from the first frame
2. **Hero** the line, the pack, and what stage the product is at
3. **The problem is complexity** many anonymous silhouettes resolve into one
4. **The brief** what the product is being developed to do, written as intent
5. **The object** the pack, large, turnable through a limited arc
6. **Founder** why the project exists, plus the film and the interest disclosure
7. **Open development** the three stages, with the current one stated
8. **Evidence promise** the four things AXON will publish before it claims anything
9. **Early access** a form that deliberately does not submit
10. **Footer**

---

## The content truth system

**Every public sentence on this site lives in `src/content/axonContent.ts`.**
Components hold no copy of their own. Each statement carries a status:

| Status | Meaning | Rendering |
|---|---|---|
| `confirmed` | Supplied and approved by the business | Renders as plain fact |
| `provisional` | Strategic direction | Renders, and the copy itself is written as a goal |
| `requiresEvidence` | Not substantiated | **Never renders.** `publicClaim()` blocks it |
| `placeholder` | Missing name, credential, asset or policy | Renders, visibly flagged in review mode |

`publicClaim()` (aliased as `t`) is the only gate between the content file and
the DOM. A `requiresEvidence` claim returns an empty string and logs an error in
development, so an unsubstantiated benefit cannot reach a visitor even if
someone wires it into a component by mistake.

The claims the brand may want one day and cannot make now are kept in
`withheldClaims` in the same file, with the test each one would need. They are
parked there on purpose, so they are not quietly reinvented in a component.

### Rules this prototype holds to

- no invented ingredients, credentials, partners, statistics, reviews or testing
- no price is displayed anywhere, and none is in the DOM
- no purchase button, countdown, scarcity cue or fabricated social proof
- no em dashes in public copy, and Australian English throughout
- the founder's medical background is a reason the project began, never evidence
- the interest disclosure is in the reading flow, not hidden in small print

---

## Structure

```
src/
  app/App.tsx              page order and the intro handover
  components/              one component plus one CSS module each
  content/axonContent.ts   every public sentence, with its status
  hooks/                   reduced motion, media queries, focus trap, reveals
  lib/
    motion.ts              GSAP and ScrollTrigger registration
    capabilities.ts        WebGL and media detection
    bottleLabel.ts         the pack label, drawn to a canvas texture
  styles/
    tokens.css             palette, type scale, spacing, motion
    globals.css            reset, layout primitives, focus, reduced motion
```

Vite, React, TypeScript in strict mode, CSS modules, GSAP with ScrollTrigger,
and `@react-three/fiber` for the product. No UI framework and no no-code
platform.

### Light and dark

The site travels from darkness into mineral light. Rather than a theme switch,
each section declares `.on-dark` or `.on-light`, which reassigns the semantic
colour tokens locally. The header reads `data-tone` from whichever section is
passing under it and recolours to match.

---

## Motion

Every movement expresses the same idea: noise becoming calm.

- native scrolling throughout, the wheel and touch are never hijacked
- one dominant movement per viewport
- product rotation follows deliberate scroll keyframes, it never free-spins
- cursor response on the pack is capped at 3 degrees, desktop pointers only
- magnetic travel on controls is capped at 4 px
- text reveals as blocks in roughly 560 ms, never letter by letter
- no fake loading percentage and no gyroscope permission

**Reduced motion** (`prefers-reduced-motion: reduce`) skips the opening film,
renders the pack from the static composition, and removes parallax, cursor
response and scroll-linked rotation. Every section, fact and control stays.

Reveals hide content in order to animate it in, so `useReveal` carries a
failsafe: if a section reaches the viewport and the animation has not run a
moment later, the animation is dropped and the content is shown. A stalled
frame clock can never leave the page blank.

---

## Accessibility

- WCAG 2.2 AA contrast, verified against the rendered DOM rather than assumed
- full keyboard operation, including the timeline tabs and turning the pack
- the pack exposes a slider role with arrow key control as the drag alternative
- focus is trapped in the menu and the film modal, Escape closes both, and focus
  returns to the control that opened them
- 44 px minimum touch targets, checked at 320 px
- the WebGL and signal canvases are decorative and hidden from assistive tech;
  everything they express is also written in the DOM
- captions and a transcript are wired for the founder film

---

## Performance

The hero text and primary call to action never wait on the 3D stack. three.js
sits in its own chunk that is only fetched when the pack's own shell approaches
the viewport, and it degrades to the static composition if WebGL is missing, if
the visitor asked for reduced motion, or if the scene fails to load.

Initial JavaScript is roughly 121 KB gzipped across the app, React and GSAP. The
937 KB three.js chunk is not part of that.

---

## Search engines

Indexing is **off by default**. The build injects `noindex, nofollow` unless
`VITE_NOINDEX=false` is set, which should only happen once the client approves a
public launch.

```bash
VITE_NOINDEX=false npm run build
```

There is no canonical URL, because no production domain is confirmed, and there
is no `Product`, `Offer`, `Review` or `AggregateRating` structured data, because
there is no confirmed product, availability, price or review data to describe.

---

## Before this goes public

See `ASSET-REPLACEMENT.md` for the assets, and note these gates:

- the founder's name, credentials and approved disclosure wording
- Australian trade mark search for AXON in the relevant classes
- AICIS registration for importing the formulation
- cosmetic versus therapeutic positioning review of the final claims
- privacy notice, consent record, sender identification and unsubscribe before
  a single real email address is collected

This repository is a creative and technical prototype. It is not legal advice.
