# Content and assets still to be supplied

Everything the AXON site needs from the client, what it is for, and what
currently stands in its place.

**Read this first.** The site no longer renders placeholders. An earlier build
printed internal instructions to visitors (`{{PLACEHOLDER: client to supply...}}`
and `<span class="placeholder">` blocks in the legal pages). That is gone. Where
a fact is not confirmed, the site now does one of exactly two things:

1. leaves the element out entirely, or
2. says in consumer-facing language that it will be shared when confirmed.

This file is the only place the gaps are recorded. It is a repository file and
is never rendered or deployed.

**Why the gaps are deliberate.** No invented ingredients, INCI data, test
results, testimonials, review counts, press quotes, certifications, signup
numbers, prices, launch dates, sample numbers, laboratory names or founder
biography appear anywhere. Under Australian Consumer Law a claim that turns out
not to be true is misleading conduct whether or not anyone meant it, and for a
cosmetic the TGA line makes some wrong words a registration problem rather than
a copy problem. An honest "not confirmed yet" is cheap. A wrong claim is not.

---

## 1. Blocking, before a single real email address is collected

Legal and privacy gates, not copy polish.

| #   | What is needed                                                            | Where                          | Why it blocks                                                                                                                                             |
| --- | ------------------------------------------------------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1 | Registered legal entity name, ABN or ACN, registered address              | `privacy.html`, `terms.html`   | A privacy policy that does not name the entity collecting the data is not a privacy policy. The pages currently say these details will be published before launch. |
| 1.2 | Contact email address for privacy requests                               | `privacy.html` (3 places), `terms.html` | The Australian Privacy Principles give people a right to access, correct and delete their data. They need a route to ask.                            |
| 1.3 | Confirmation of the email platform, if one is added                      | `privacy.html`                 | The policy currently names Netlify Forms and discloses US storage, which is accurate today. Naming a platform such as Kit or Klaviyo must happen before it receives an address. |
| 1.4 | Retention period for email addresses                                     | `privacy.html`                 | "Until you unsubscribe" is stated. A fixed maximum should be set.                                                                                          |
| 1.5 | Response window for privacy requests                                     | `privacy.html`                 | Usually 30 days. Confirm what the business will actually commit to.                                                                                        |
| 1.6 | Full liability clause                                                     | `terms.html`                   | Must be drafted by a lawyer. It **must not** try to exclude the Australian Consumer Law consumer guarantees, because they cannot be excluded and attempting it is itself a breach. The page currently carries a holding clause that preserves them. |
| 1.7 | Governing state or territory                                             | `terms.html`                   | Standard, but it has to be the real one.                                                                                                                    |
| 1.8 | Approval dates for both documents                                        | `privacy.html`, `terms.html`   |                                                                                                                                                              |
| 1.9 | **Full legal review of both documents**                                  | `privacy.html`, `terms.html`   | Both carry a visible "draft" banner written in consumer-facing language. Remove it only once a lawyer has signed off.                                        |

---

## 2. The founder

This is the single highest-value gap on the site. The founder story is now the
third section on the page and is presented at full scale.

| #   | What is needed                          | Where                        | What stands in its place today                                                                                                                                                                     |
| --- | --------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2.1 | **The founder photograph**              | `src/components/FounderSection.tsx`, `founder.portrait.src` | A designed graphite plate carrying three true facts about him, captioned "Founder portrait to come." No stock photograph, no silhouette, no empty image box. Set `src` and `alt` and it drops straight into the same 4:5 frame. |
| 2.2 | Approval of the founder narrative       | `src/content/axonContent.ts`, `founder.body` | Written from the brief supplied. It describes his experience before AXON and never presents it as evidence about the product. It must be read and approved by him before this goes public.        |
| 2.3 | An approved direct quote                | `founder.pull`               | The line currently set in the serif is a paraphrase, deliberately **not** in quotation marks. If he approves a sentence in his own words, use it and add the quotation marks.                        |
| 2.4 | His name and how he wants to be credited | Founder section              | The site currently says "the founder" and "a doctor". No name is invented. Note: do not describe him as a dermatologist unless that is his actual specialty.                                        |
| 2.5 | The founder film                        | `founder.film.src`           | The section shows a designed slate and the honest status "Founder film in production". There is no fake play button. Drop in a file and poster and this becomes a click-to-play player with captions. |

---

## 3. Product and formulation

| #   | What is needed                                        | Where                                     | Notes                                                                                                                                                                     |
| --- | ----------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.1 | The full INCI list with a plain-English purpose        | Section 6, "The brief"                    | The site currently promises: "Every ingredient will be published in plain English when the formula is final." There is **no ingredient table on the page**, empty or otherwise. Build it when there is data. **Never** populate it with plausible-sounding ingredients as a demo. |
| 3.2 | What the formulation is free from                      | Section 6                                 | Only list exclusions true of the **final** formulation. This is the single most-read line for a sensitive-skin buyer. The reference images say "fragrance free"; that is **not** confirmed and does not appear anywhere on the site. |
| 3.3 | Texture and finish, once settled                       | Section 6, point 04                       | Currently promised rather than described.                                                                                                                                   |
| 3.4 | Price or price range                                   | Not on the site                           | No price and no "founding-member pricing" is promised anywhere. Add only when confirmed.                                                                                     |
| 3.5 | Animal testing position                                | Not on the site                           | Australia's Industrial Chemicals Act bans the use of new animal test data for cosmetic ingredients, so this can very likely be answered plainly. Confirm it holds across the whole supply chain before publishing it as a trust signal. |
| 3.6 | Where the product is manufactured and filled           | Not on the site                           | Country-of-origin claims are specifically enforced by the ACCC. "Made in Australia" has a legal test. If the formulation is made elsewhere and only filled here, the wording has to change. |
| 3.7 | Fill volume                                            | Product visual                            | The pack carries no volume. The reference images say 30 mL; that is not confirmed, so it is not shown.                                                                       |
| 3.8 | Launch window                                          | FAQ                                       | The FAQ says information will be shared when it is certain. Do not publish a provisional date.                                                                              |

---

## 4. Photography and assets

| #   | What is needed                     | Where                                          | Notes                                                                                                                                                                                       |
| --- | ---------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1 | Product photography                | `src/components/ProductVisual.tsx`             | The pack is drawn in SVG: matte black, silver rim light, crisp white AXON lettering, grounded contact shadow, lit separately for light and dark sections. The swap point is documented at the top of the file: replace the `<svg>` with a `<picture>` and nothing else changes. |
| 4.2 | Confirmation of the packaging      | Same                                           | The site states in two places that the pack shown is a design study and the final packaging is not decided.                                                                                   |
| 4.3 | Social share image                 | `public/media/og-axon.png`, 1200x630            | Referenced by `index.html`. The file does not exist yet, so link previews currently show no image.                                                                                            |
| 4.4 | Production domain                  | `index.html`, `public/sitemap.xml`, `public/robots.txt`, `meta.siteUrl` | Everything currently points at `axon-skincare.netlify.app`.                                                                          |

---

## 5. Deliberately not built

Recorded so nobody adds them back by accident.

- **Referral tracking.** `/thank-you` has a working copy-and-share block, but it shares a plain link. An earlier version generated a `?ref=` code and stored it in `localStorage`; it was removed because nothing could ever attribute a signup to it, and a link that looks tracked while tracking nothing is a claim the site cannot support. Real attribution needs an email platform or referral service behind the form first.
- **Signup counts, countdowns, testimonials, review counts.** No verified numbers exist. Fabricated social proof is misleading conduct.
- **An ingredient table with blank rows.** A table of blanks tells the visitor nothing except that the site is unfinished.
- **Sample numbers, laboratory names, round dates.** The formulation section describes the loop truthfully without inventing instrumentation.

---

## 6. Compliance rules to hold to

Banned everywhere in public copy: repairs, heals, treats, restores the skin
barrier, anti-inflammatory, reduces redness, regenerates, regeneration, night
repair, treats eczema / psoriasis / dermatitis / acne, clinically proven,
dermatologist recommended, dermatologist tested, medical grade, therapeutic.

Also banned without substantiation, under ACCC greenwashing enforcement: clean,
green, eco-friendly, sustainable.

The founder being a doctor is biography. It is never used as evidence that the
product works, and no white-coat or clinical imagery appears anywhere.

Australian English. No em dashes or en dashes in public copy.

---

## 7. Before launch

- [ ] Legal review of `privacy.html` and `terms.html`, then remove both draft banners
- [ ] Founder photograph in, `founder.portrait.src` set
- [ ] Founder narrative approved by the founder
- [ ] Real production domain across `index.html`, `sitemap.xml`, `robots.txt` and `meta.siteUrl`
- [ ] `public/media/og-axon.png` added
- [ ] Build with `VITE_NOINDEX=false` to lift the pre-launch `noindex, nofollow`
- [ ] Confirm the Netlify form named `early-access` is receiving submissions
- [ ] Re-run Lighthouse on the production URL
