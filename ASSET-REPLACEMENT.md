# AXON asset replacement manifest

Every heavy asset on this site is currently produced in code. Nothing binary has
been faked: there is no placeholder MP4, no stand-in GLB and no stock
photography anywhere in the repository.

This document lists exactly what to drop in, where, and what the site does today
in its absence. Each item is inert until the real file exists, so assets can
arrive one at a time without a code change.

---

## How the fallbacks work

| Asset | Present | Absent (today) |
|---|---|---|
| Intro film | Muted, inline, autoplaying video | Real-time canvas sequence, same storyboard |
| Founder film | Video with controls and captions | Designed storyboard panel plus draft transcript |
| Product GLB | Loaded model | Procedural bottle built from lathe geometry |
| Founder portrait | Commissioned photograph | Designed portrait frame, labelled as pending |
| Social share image | Real Open Graph card | Meta tag points at a path that does not resolve yet |

The site detects each film with a `HEAD` request before rendering a player, so a
missing file never produces a broken control or a console error.

---

## 1. Opening film

**Where:** `public/media/`
**Used by:** `src/components/IntroFilm.tsx`

| File | Spec |
|---|---|
| `intro-desktop.mp4` | H.264, 1920x1080, 8 to 12s, under 6 MB, no audio track |
| `intro-desktop.webm` | VP9, same cut and duration |
| `intro-mobile.mp4` | H.264, 1080x1350 or 1080x1920, under 3 MB |
| `intro-mobile.webm` | VP9, same cut |
| `intro-poster.avif` | First held frame, 1920x1080, under 120 KB |

Storyboard the cut has to match:

1. `0 to 2s` near-black field, fine alloy lines flickering as noise
2. `2 to 5s` one cool-white signal enters and quiets the field
3. `5 to 8s` the signal traces the bottle silhouette, the object resolves
4. `8 to 12s` the pack holds in light, wordmark and line appear

Requirements: no audio dependency, no text burned into the frame (the wordmark
and line are live DOM so they stay selectable and translatable), and a final
frame that can sit still under the copy.

**Note:** `IntroFilm.tsx` currently references the desktop pair only. When the
mobile cut is delivered, switch the sources on `(max-width: 47.9375rem)` using
the existing `useIsMobile` hook.

---

## 2. Founder film

**Where:** `public/media/`
**Used by:** `src/components/FounderFilmModal.tsx`

| File | Spec |
|---|---|
| `founder-film.mp4` | H.264, 1920x1080, 45 to 60s, stereo audio |
| `founder-film.webm` | VP9 plus Opus, same cut |
| `founder-poster.avif` | Representative frame, 1920x1080 |
| `founder-film.en-au.vtt` | WebVTT captions, Australian English |

Shot list held in `founderFilm.storyboard` in the content file. Shoot in a
neutral studio or a calm real environment. No hospital branding, no identifiable
patients or staff, no unauthorised workplace association.

The transcript in the content layer is a **draft script**, not a quotation.
Replace it with the real transcript once the film is cut, and update the
`status` from `placeholder` at the same time.

---

## 3. Product model

**Where:** `public/models/axon-bottle.glb`

Until this exists, `src/components/BottleScene.tsx` builds the pack from lathe
geometry: a filleted graphite body, a flush cap, one brushed alloy collar and a
curved label drawn to a canvas texture in `src/lib/bottleLabel.ts`.

The real model should carry:

- geometry from the production packaging CAD once the pack is signed off
- clean UVs and physically based materials
- graphite roughness in the 0.48 to 0.62 range to match the current art direction
- a web budget under 2 MB, Draco or Meshopt compressed
- the label as a texture, not as separate floating geometry

Swap in with `useGLTF('/models/axon-bottle.glb')` and delete the `latheProfile`
helper. Keep the lighting rig, the contact shadow and the rotation limits: they
are art direction, not scaffolding.

**Do not** apply a formula colour to the product until the real formula is
approved.

---

## 4. Founder portrait

**Where:** `public/media/founder-portrait.avif` plus a `.jpg` fallback
**Used by:** `src/components/FounderSection.tsx`

- 4:5 portrait, 1600x2000 minimum
- clean negative space on one side for the quotation to sit against
- natural light, calm environment, no clinical setting
- deliver a second frame with generous headroom for narrow viewports

Currently rendered as a designed frame carrying the human warmth accent, with a
visible caption stating it is to be commissioned. Replace the `.portraitFrame`
div with a `<picture>` element and remove the caption.

---

## 5. Social share image

**Where:** `public/media/og-axon.png`
**Referenced by:** `index.html` and `meta.ogImage`

- 1200x630, under 300 KB
- the pack against mineral light, wordmark, no claims
- must not imply the product is on sale

---

## 6. Instagram and policy pages

**Where:** `src/content/axonContent.ts`, the `footer` object

`instagram.href`, and the `href` on `Privacy`, `Terms` and `Contact`, are all
`null`. The footer renders them as visibly marked placeholders rather than as
links to nowhere. Set the real URLs and they become links automatically.

---

## 7. Fonts

Already handled and already local. Instrument Sans and Newsreader are installed
as OFL-licensed npm packages and served from the build output. Nothing is
requested from a third-party font CDN, and no commercial font licence is
implied. If the brand later licenses a custom cut of the wordmark, replace
`src/components/Wordmark.tsx` and keep the tracking values.

---

## Still outstanding before this site can go public

These are content and legal gaps, not asset gaps, and they are marked in the
content layer with a `placeholder` status:

- the founder's name, exact credentials and approved disclosure wording
- the Instagram handle
- privacy policy, terms and contact route
- confirmed fill size, pack specification and fragrance position
- an approved Australian trade mark search result for AXON
