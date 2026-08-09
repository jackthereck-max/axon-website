# Content to be supplied

Everything on the AXON site that is still a placeholder, what is needed, and
why. Each item appears on the site as visibly marked provisional text, so
nothing here can be mistaken for finished copy by a visitor or by a reviewer.

**Why so many gaps are deliberate.** This site was built to a rule: no invented
ingredients, INCI data, test results, testimonials, review counts, press quotes,
certifications, signup numbers, prices, launch dates or founder biography. Where
a real fact was needed and unknown, a placeholder went in instead of a
plausible-sounding guess. Under Australian Consumer Law a claim that turns out
not to be true is misleading conduct whether or not anyone meant it, and for a
cosmetic the TGA line makes some wrong words a registration problem rather than
a copy problem. A visible gap is cheap. A wrong claim is not.

Where placeholders live: `src/content/axonContent.ts` for the homepage (search
for `P(`), and inline `<span class="placeholder">` in `privacy.html` and
`terms.html`.

---

## 1. Blocking, before a single real email address is collected

These are legal and privacy gates, not copy polish.

| # | What is needed | Where | Why it blocks |
|---|---|---|---|
| 1.1 | Registered legal entity name, ABN or ACN, registered address | `privacy.html`, `terms.html` | A privacy policy that does not name the entity collecting the data is not a privacy policy. |
| 1.2 | Contact email address for privacy requests | `privacy.html` (3 places), `terms.html` | The Australian Privacy Principles give people a right to access, correct and delete their data. They need a route to ask. |
| 1.3 | The form and email platform actually in use, and the country its servers are in | `privacy.html` | Netlify Forms stores submissions in the US. Offshore storage of personal information has to be disclosed. |
| 1.4 | Retention period for email addresses | `privacy.html` | "We keep it forever" is not an acceptable default. |
| 1.5 | Response window for privacy requests | `privacy.html` | Usually 30 days. Confirm what the business will actually commit to. |
| 1.6 | Liability position | `terms.html` | Must be drafted by a lawyer. It **must not** try to exclude the Australian Consumer Law consumer guarantees, because they cannot be excluded and attempting it is itself a breach. |
| 1.7 | Governing state or territory | `terms.html` | Standard, but it has to be the real one. |
| 1.8 | Approval dates for both documents | `privacy.html`, `terms.html` | |
| 1.9 | **Full legal review of both documents** | `privacy.html`, `terms.html` | Both carry a visible "draft, awaiting legal review" banner. Remove it only once a lawyer has signed off. |

---

## 2. Product and formulation

| # | What is needed | Where | Notes |
|---|---|---|---|
| 2.1 | What the formulation is free from, e.g. fragrance, essential oils | Product section, "What we left out" | Only list exclusions true of the **final** formulation. This is the single most-read line for a sensitive-skin buyer. |
| 2.2 | The full INCI list with a plain-English purpose for each ingredient | Product section, ingredient table (5 placeholder rows) | The table component is built and styled. It needs data, not code. **Do not populate it with plausible cosmetic ingredients as a demo** — an invented INCI list is a fabricated factual claim and a labelling compliance risk. Add or remove rows freely; the component takes any number. |
| 2.3 | The fragrance position | FAQ, "Will it be fragrance-free?" | Needs a definite yes or no before launch. Same fact as 2.1, asked the way customers ask it. |
| 2.4 | Price or price range | FAQ, "How much will it cost?" | Do not publish a number until confirmed, and remember the early-access list has been promised founding-member pricing. |
| 2.5 | Animal testing position | FAQ, and trust row | Australia's Industrial Chemicals Act bans the use of new animal test data for cosmetic ingredients, so this can very likely be answered plainly. Confirm it holds across the whole supply chain before publishing it as a trust signal. |
| 2.6 | Where the product is manufactured and filled | Trust row, "Made in Australia" | Country-of-origin claims are specifically enforced by the ACCC. "Made in Australia" has a legal test. If the formulation is manufactured elsewhere and only filled here, the wording has to change. |

---

## 3. The founder

Nothing in this section has been written. A founder's motivation is the one
thing on a site like this that cannot be drafted for them, and inventing a
biography would be both a fabrication and, for a skincare brand, a credibility
risk if it were ever contradicted.

| # | What is needed | Where |
|---|---|---|
| 3.1 | Founder's name | Founder section |
| 3.2 | Founder's role or one-line description | Founder section |
| 3.3 | Pull quote: one short line, in their own words, on why they started AXON | Founder section, set large in the display serif |
| 3.4 | Story paragraph 1: what they were dealing with, what was frustrating about existing routines | Founder section |
| 3.5 | Story paragraph 2: what they decided to make instead, and why one step | Founder section |

**Compliance note on 3.4 and 3.5.** The founder story is the easiest place on
the site to accidentally cross the cosmetic/therapeutic line. Describing a
diagnosed skin condition the product helped with turns AXON into a therapeutic
good requiring ARTG registration. Keep the story to what the product does
cosmetically: moisturises, hydrates, feels comfortable. If the founder has a
medical background, a title is not evidence and must not be used as if it were.

---

## 4. Development timeline

The timeline component takes a status of `complete`, `in-progress` or
`upcoming` per milestone and is already wired. It needs real dates and notes.

| # | What is needed | Where |
|---|---|---|
| 4.1 | Date the concept stage completed | Process, "Concept" |
| 4.2 | Date the formulation brief completed | Process, "Formulation brief" |
| 4.3 | Date lab samples started, plus a short note on where sample development stands | Process, "Lab samples" (currently the in-progress stage) |
| 4.4 | Expected date or quarter for stability testing | Process, "Stability testing" |
| 4.5 | Expected date or quarter for packaging, plus a note on decisions still open | Process, "Packaging" |
| 4.6 | Expected launch window | Process, "Launch" |

Do not publish a specific launch date until it is certain. A missed date on a
build-in-public page is more damaging than no date, and the whole positioning
rests on being straight about where things are.

---

## 5. The early-access offer

| # | What is needed | Where | Notes |
|---|---|---|---|
| 5.1 | The exact founding-member offer | Early access, benefit 02, and `terms.html` | A discount? A fixed price? Limited quantity or time? An offer that is not honoured exactly as advertised is misleading conduct. |
| 5.2 | Signup count, **only when real** | Early access | The slot is built and renders nothing while `earlyAccess.signupCount` is `null`. Set it to a real number and it appears. Leave it null rather than estimating. Fabricated social proof is both a legal risk and, on a list this size, obvious. |

---

## 6. Assets

| # | Asset | Where it goes | What happens without it today |
|---|---|---|---|
| 6.1 | Product photography | `public/media/`, swapped into `src/components/ProductVisual.tsx` | A CSS-illustrated bottle renders. The swap point is documented in the component: replace the contents of `.stage` with a `<picture>` and keep the wrapper, ground shadow and float class. Nothing else changes. |
| 6.2 | Founder portrait, 4:5, min 1600x2000, plus alt text | `public/media/`, swapped into `src/components/FounderSection.tsx` | A marked placeholder frame renders with a caption saying the portrait is to be commissioned. |
| 6.3 | Founder story film (mp4 + webm), poster frame, and WebVTT captions | `public/media/`, set the paths in `FILM` at the top of `src/components/FounderFilm.tsx` | A "film not yet shot" panel renders. Set the paths and it becomes a click-to-play player with captions. Autoplay is never used, and the video element is not created until the visitor presses play. |
| 6.4 | Open Graph share image, 1200x630, under 300 KB | `public/media/og-axon.png` | The meta tag points at a path that does not resolve yet, so link previews show no image. Must not imply the product is on sale. |
| 6.5 | Film runtime | `src/content/axonContent.ts`, `founder.film.duration` | Only shown once a film exists. |

---

## 7. Before launch: technical switches

| # | What to change | Where |
|---|---|---|
| 7.1 | Remove `noindex, nofollow` | Build with `VITE_NOINDEX=false`. The meta tag is injected by `vite.config.ts`. |
| 7.2 | Change `robots.txt` from `Disallow: /` to `Allow: /` | `public/robots.txt` |
| 7.3 | Replace the placeholder domain everywhere | `index.html` (canonical, OG, Twitter, JSON-LD), `public/sitemap.xml`, `public/robots.txt`, and `meta.siteUrl` in `src/content/axonContent.ts`. Currently `https://axon-skincare.netlify.app`. |
| 7.4 | Connect a real email platform | The forms post to Netlify Forms, which collects addresses but sends nothing. Before launch, connect Kit, Klaviyo or similar so the list can actually be emailed, and so unsubscribe works as the privacy policy promises. |
| 7.5 | Persistent referral tracking | `/thank-you` generates a `?ref=` link and the share UI is fully wired, but nothing is stored. Attributing a signup to whoever shared the link needs a backend: the email platform's own referral feature, or a service like SparkLoop or GrowSurf. Until then the link works but the credit does not. |
| 7.6 | Add `Offer` structured data | `index.html` JSON-LD currently describes `Organization` and `Product` only. Price and availability are deliberately absent because they do not exist. Add them when they do. |

---

## 8. Words that must never appear

Kept here so they are not quietly reintroduced by a future copy edit. AXON is a
cosmetic. Any of these turns it into a therapeutic good requiring ARTG
registration, or attracts ACCC greenwashing enforcement.

**Therapeutic claims — banned:** repairs, heals, treats, restores the skin
barrier, anti-inflammatory, reduces redness, reduces inflammation, regenerates
skin cells, treats eczema, treats psoriasis, treats dermatitis, treats acne,
clinically proven, dermatologist recommended.

**Unsubstantiated sustainability — banned:** clean, green, eco-friendly,
sustainable, and anything similar, unless it is specific and substantiated.

**Allowed:** moisturise, hydrate, cleanse, protect, keep skin in good condition,
smooth the appearance of, helps skin look or feel, soften, comfort.

The full rule set is documented at the top of `src/content/axonContent.ts`,
which is where every public sentence on the homepage lives.
