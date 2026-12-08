---
name: Hauling demolition page refactor
overview: "Keep the hauling route on the approved `ServicePageTemplate`; refresh hauling hero copy to the Clean Sites / Clear Timelines / Professional Hauling H1 split (TSX unchanged); update remaining `SERVICE_DETAILS` and slug-scoped layout tweaks below the hero (scope two-up, field cards, basement accordion, CTAs, SEO)."
todos:
  - id: copy-hauling
    content: Rewrite SERVICE_DETAILS hauling in lib/site/copy.ts — hero to Clean Sites / Clear Timelines / Professional Hauling (titleBefore + titleEmphasis + lede + hero.body); then scope, process, subServices, trust, FAQ, ctaOverride, seo; no parallel content module unless a constant is unavoidable
    status: pending
  - id: service-images-hauling
    content: Add optional second Hauling image in lib/site/service-images.ts for proof two-up in scope (only if asset exists)
    status: pending
  - id: template-hauling-branch
    content: In ServicePageTemplate.tsx, slug === hauling-site-clearing-logistics only — adjust grids below hero only (e.g. scope col spans); no hero TSX branches; section headings/eyebrows via small derived labels from copy or inline constants; optional second image in scope; restructure visible vs basement items without new components
    status: pending
  - id: basement-reuse-markup
    content: Append SEO basement using same details/summary pattern as existing #faq (or GLServiceFaq surface=light + brand-canvas wrapper) below #request-site-visit; title Technical Specifications & Project FAQ; DOM retains all long copy from hauling detail
    status: pending
  - id: qa-push
    content: Lint, verify H1/H2 and DOM copy, commit, push origin main
    status: pending
isProject: false
---

# Hauling & Logistics (Demolition) — reuse `ServicePageTemplate` only

## Direction (per your iteration)

Do **not** add a separate hauling route component, bespoke page file, before/after slider, or new contact form. **Refactor into the existing, approved section shells** already used by [`components/templates/ServicePageTemplate.tsx`](components/templates/ServicePageTemplate.tsx), adapting **copy**, **CTAs**, and **slug-scoped presentation** only.

## Hero retention (explicit)

- **`#overview` hero block stays exactly as implemented today** for every primary service, including hauling: same full-bleed `next/image` hero, scrims, glass panel, hub stats row, coverage chips, and CTA row structure in [`ServicePageTemplate.tsx`](components/templates/ServicePageTemplate.tsx) (roughly lines 48–114).
- **No** hauling-only branches inside the hero: no split-screen layout, no `<video>` / iframe hero, no asymmetric column spans applied only to this slug in the hero.
- **Copy (approved):** Update `SERVICE_DETAILS["hauling-site-clearing-logistics"].hero` **only** (same fields as today — no new keys). Map the value line **“Clean Sites. Clear Timelines. Professional Hauling.”** onto the existing H1 split: e.g. **`titleBefore`:** `Clean Sites. Clear Timelines.` · **`titleEmphasis`:** `Professional Hauling.`** Refine **`lede`** and up to **two** **`hero.body`** lines so they support demolition/schedule clarity without bloating the glass panel. Tune **`hubStats`** / **`ctaOverride`** in the same pass so the hero row matches the new hook. **`seoTitle` / `seoDescription`** must stay consistent with the visible H1/lede per [`seo-strategy.mdc`](.cursor/rules/seo-strategy.mdc).

## What stays the same

- [`app/services/[slug]/page.tsx`](app/services/[slug]/page.tsx) continues to render `<ServicePageTemplate service={…} related={…} />` for hauling — **no new branch** to another template.
- Section sequence and **visual language** remain the template’s: hero (`band-dark-field`), scope (`band-light`), field-capabilities (`band-dark`), mid CTA ([`GLCtaBand`](components/ground-level/GLCtaBand.tsx)), why-glc (`band-dark`), process (`band-light`), FAQ (`band-dark` + `<details>`), service-area (`band-light`), related (`band-dark`), final CTA (`band-light` card).
- Primary actions stay **Link / tel** patterns already in the template (e.g. [`cta-hero-fill`](components/templates/ServicePageTemplate.tsx), bottom CTA row) — update **labels** via `ctaOverride` / copy, not a new form.

## Content mapping (original brief → existing sections)

| Intent | Where it lives (existing) |
|--------|---------------------------|
| Hook — “Clean Sites…” + reliability / demolition angle + primary CTA | `#overview` hero — **structure unchanged**; **required** copy updates in `SERVICE_DETAILS.hero` (split as above), `hubStats`, `ctaOverride` as needed |
| Pain — clutter, debris piles, unreliable dump schedules | `#field-capabilities` — retitle via `deliverablesHeading` + reshape **`subServices`** copy (still the same card grid + image strip pattern) so cards read as **problem/urgency** while keeping the same markup |
| Solution — trucks, disposal, clear lines | `#scope` intro + deliverables list + right-column imagery; **`#process`** steps (trim or rewrite to **3–4** steps in copy only; same `ol` / card grid) |
| Proof — two Hauling photos | **`#scope`** right column: use existing **two-up** image layout (two `next/image` frames in one column) **only for this slug**, sourcing primary + secondary paths from [`lib/site/service-images.ts`](lib/site/service-images.ts) once `hauling-002` (or agreed filename) exists |
| Stats / authority | Existing hero **hubStats** strip and/or **`#why-glc`** four-card grid — tune copy in `trust` / stats, not new counters |
| Mid + final CTAs | **`#mid-cta`** `GLCtaBand` + **`#request-site-visit`** band — `ctaOverride` + `GLCtaBand` `content` |
| SEO basement — long keyword copy | New **final** section **after** `#request-site-visit`, **reusing the same `<details>` / `<summary>` interaction model** as the current `#faq` block in the template (lines ~259–288), **or** [`GLServiceFaq`](components/ground-level/GLServiceFaq.tsx) with `surface="light"` plus a wrapper using `bg-[color:var(--brand-canvas)]` to sit visually with the footer. Title: **Technical Specifications & Project FAQ**. Populate summaries/bodies from `SERVICE_DETAILS` hauling: full `subServices` (all paragraphs + closings), `faq`, `intro`, `trust`, `deliverables`, and the static service-area blurb currently hardcoded in the template — so nothing is removed from the DOM. **Shorten** what appears *above* the basement in scope/cards/process so the main surface stays clean. |

## Implementation shape

1. **[`lib/site/copy.ts`](lib/site/copy.ts)** — Update hauling **`hero.*`** to the **Clean Sites / Clear Timelines / Professional Hauling** mapping (H1 split + `lede` + `hero.body`); then the rest of the slug (`hubStats`, process, `subServices`, trust, FAQ, `ctaOverride`, `seoTitle`, `seoDescription`, intros/deliverables as needed). Align metadata with visible H1/lede per [`seo-strategy.mdc`](.cursor/rules/seo-strategy.mdc).

2. **[`lib/site/service-images.ts`](lib/site/service-images.ts)** — optional `haulingSecondary` (or extend the hauling entry with `proofSrc` / `proofAlt`) for the scope **two-up**; asset must exist under `public/images/services/Hauling/`.

3. **[`components/templates/ServicePageTemplate.tsx`](components/templates/ServicePageTemplate.tsx)** — `const isHauling = service.slug === "hauling-site-clearing-logistics"` (or equivalent):
   - **Do not** add hauling conditionals inside **`#overview` hero** (see Hero retention above).
   - **Conditional classes** only **below** the hero: e.g. scope column spans; optional `-mt-*` overlap between adjacent bands if still desired within the same shells.
   - **Conditional content**: scope right column renders **two** images for hauling; field-capabilities may show **fewer** cards above the fold with teasers only if basement holds the rest (still same `<article>` / card markup).
   - **Basement**: one additional `<section>` after `#request-site-visit`, built from hauling `SERVICE_DETAILS` into many `<details>` — copy interaction chrome from existing FAQ in the same file to avoid inventing a new component type.

4. **Design rules** — still obey [`design-system.mdc`](.cursor/rules/design-system.mdc) / [`copy-writing.mdc`](.cursor/rules/copy-writing.mdc): tonal alternation, ≥3 planes per section, mandatory assets, typography locks. Any “accent interrupt” uses **existing** tokens (`var(--y)`, `band-dark`, glass panels) already in the template — no new global utilities unless absolutely necessary.

## Out of scope (explicitly dropped from this plan)

- New template file or route branch dedicated to hauling.
- Client-only before/after slider, new `components/hauling/*`, or standalone mailto form component.
- New `lib/site/hauling-logistics-page-data.ts` unless you later choose to extract strings for readability; **default is copy.ts + template conditionals only**.

## QA and Git

- Lint touched files; confirm one H1, logical H2s, basement copy in page source.
- Commit intentional paths; `git push origin main` per workspace rules (report push failures).
