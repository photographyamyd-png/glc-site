---
name: Hauling sandbox DNA sections
overview: For the hauling route only, compose the page from GLC-DNA sandbox sections; allow per-section light/dark inversion via envelopes or scoped lane CSS; preserve anchors, H1, and SEO basement.
todos:
  - id: extract-hauling-view
    content: Branch ServicePageTemplate for hauling; render composed subtree inside div.glc-dna-sandbox + mount GlcDnaLaneStyles once so scoped CSS applies
    status: pending
  - id: sandbox-hero
    content: Map #overview to HeroSection (hero-v2) props derived from SERVICE_DETAILS.hero/hubStats/ctaOverride + hauling images; fix ids/aria for service page
    status: pending
  - id: sandbox-sections
    content: Map scope/field/mid/why/process/faq/area/related/final to sandbox sections per table; adapt props + optional band-light/dark envelopes or layoutVariant for tonal inversion; no new layout primitives
    status: pending
  - id: basement-unchanged-behavior
    content: Keep existing SEO basement details payload and ids under the new wrapper
    status: pending
  - id: qa-push
    content: Lint, verify hauling route + scoped styles, commit, push origin main
    status: pending
isProject: false
---

# Hauling page — GLC-DNA sandbox sections only (scope: hauling)

## Approved template source (authoritative)

Use **only** the section components registered in [`components/glc-dna/GLCDnaSandbox.tsx`](components/glc-dna/GLCDnaSandbox.tsx) and driven by [`lib/glc-dna/home.json`](lib/glc-dna/home.json) prop shapes:

| Sandbox component | File | User reference (examples) |
|-------------------|------|-----------------------------|
| `HeroSection` | [`components/glc-dna/sections/hero-section.tsx`](components/glc-dna/sections/hero-section.tsx) | `#hero`, `hero-v2__canvas`, photo scrim |
| `FeaturedAccordion` | [`components/glc-dna/sections/featured-accordion.tsx`](components/glc-dna/sections/featured-accordion.tsx) | Featured accordion `container`, `data-accent-zone="featured-showcase"` |
| `AboutSection` | [`components/glc-dna/sections/about-section.tsx`](components/glc-dna/sections/about-section.tsx) | `#glc-dna-about`, `ab3__layout`, `ab3__copy`, `ab3__section-break` |
| `ServicesGridSection` | [`components/glc-dna/sections/services-grid-section.tsx`](components/glc-dna/sections/services-grid-section.tsx) | `#glc-dna-services`, `services__header`, `services__grid-wrap`, `service-card` |
| `StatsSection` | [`components/glc-dna/sections/stats-section.tsx`](components/glc-dna/sections/stats-section.tsx) | `#stats`, `stat-cell` |
| `WhySection` | [`components/glc-dna/sections/why-section.tsx`](components/glc-dna/sections/why-section.tsx) | `#why`, `why3__header` |
| `ProcessSection` | [`components/glc-dna/sections/process-section.tsx`](components/glc-dna/sections/process-section.tsx) | `#glc-dna-process`, `proc3__left-panel`, `proc3__steps-panel` |
| `CoverageSection` | [`components/glc-dna/sections/coverage-section.tsx`](components/glc-dna/sections/coverage-section.tsx) | (optional) service area analogue |
| `MarqueeBand` | [`components/glc-dna/sections/marquee-band.tsx`](components/glc-dna/sections/marquee-band.tsx) | (optional) keyword strip |
| `TestimonialsSection` / `CtaBandSection` | same folder | optional if a section maps to social proof / closing CTA |

**Out of scope for “approved sandbox” DNA:** ad-hoc Tailwind compositions that are **not** one of the above components (including re-deriving [`HomeHeroSection`](components/home/HomeHeroSection.tsx) markup) unless you explicitly re-approve — the user’s selection centers **`#glc-dna-sandbox-lane`**.

**Optional reference only:** Copy-lab shells the user also pointed at (`GLHero`, `GLFeaturedServicesBento`, `GLWhoWeServe` under `copy-lab-stack`) are **not** the same registry as `GLCDnaSandbox`; treat them as secondary inspiration only if product confirms they are reuse-approved.

## Critical CSS scoping requirement

Lane styles in [`components/glc-dna/glc-dna-extracted.scoped.css`](components/glc-dna/glc-dna-extracted.scoped.css) are written under **`.glc-dna-sandbox …`** selectors. For these components to look correct on `/services/hauling-site-clearing-logistics/`:

1. Mount **[`GlcDnaLaneStyles`](components/glc-dna/GlcDnaLaneStyles.tsx)** once inside the hauling subtree (client side-effect import of `glc-dna-lane.css` per file comment — do **not** move this to root `layout`).
2. Wrap the entire hauling composition in **`<div className="glc-dna-sandbox" id="hauling-glc-dna-lane">`** (or reuse `glc-dna-sandbox` id only if it does not conflict on pages that render both; prefer a **unique id** + same class for the scoping contract).

No new global CSS: only sizing/spacing tweaks via **existing utility classes on wrappers** or **props** where components already accept layout variants (e.g. [`FeaturedAccordion` `layoutVariant`](components/glc-dna/sections/featured-accordion.tsx) per types in [`lib/glc-dna/types.ts`](lib/glc-dna/types.ts)).

## Tonal inversion (explicitly allowed)

You may **reverse light/dark** relative to the sandbox default for any **approved** section on the hauling page, as long as markup still comes from the same GLC-DNA section components (no bespoke replacement layouts).

**Preferred mechanisms (try in order):**

1. **Outer envelope** — wrap the section in existing site bands (`band-light`, `band-dark`, `band-dark-field`) and section padding tokens so the **page rhythm** inverts even when inner BEM blocks keep sandbox fills.
2. **Component props / variants** — use built-in options (e.g. [`FeaturedAccordion` `layoutVariant`](components/glc-dna/sections/featured-accordion.tsx), any surface prop on `CoverageSection` / similar) when they already switch tone.
3. **Scoped override (last resort)** — if inner [`glc-dna-extracted.scoped.css`](components/glc-dna/glc-dna-extracted.scoped.css) colors fight the envelope, add **minimal** extra rules only under the hauling lane root (same element as `class="glc-dna-sandbox"` plus an optional modifier such as `hauling-tone-swap`, or a child wrapper **inside** `#hauling-glc-dna-lane`), colocated with [`glc-dna-lane.css`](components/glc-dna/glc-dna-lane.css) or a hauling-only patch imported beside [`GlcDnaLaneStyles`](components/glc-dna/GlcDnaLaneStyles.tsx). **Do not** attach overrides in root `layout` or `globals.css`.

**Design-system guardrails** ([`design-system.mdc`](.cursor/rules/design-system.mdc)): after inversion, each major section must still show **clear tonal alternation** (no consecutive identical surface read), **≥3 stacked planes** where applicable, and **readable** eyebrow/body/contrast tiers (tri-tonal type). Validate in browser after each inversion.

## Architectural approach

- Refactor [`ServicePageTemplate.tsx`](components/templates/ServicePageTemplate.tsx) so `slug === "hauling-site-clearing-logistics"` renders a **single** composed module (e.g. [`components/services/hauling/HaulingGlcDnaPage.tsx`](components/services/hauling/HaulingGlcDnaPage.tsx)) that **only** imports sandbox sections + maps [`SERVICE_DETAILS`](lib/site/copy.ts) + [`getServiceImage` / `getHaulingScopeProofImage`](lib/site/service-images.ts).
- Remove scattered `isHauling` branches from the generic template once the composed route is stable (keeps non-hauling pages unchanged).

## Proposed section mapping (adapt props; keep stable service anchors)

Map each **service page anchor** to **one sandbox section**. Exact prop strings come from hauling `SERVICE_DETAILS` (transform in a small mapper, not hardcoded marketing).

| Service anchor | Sandbox template | Notes |
|----------------|------------------|--------|
| `#overview` | `HeroSection` | Map hero title/lede/body into `HeroSection` / `home.json`-shaped props; wire **single H1** per service SEO rules; use hauling raster(s) where the hero supports background / panel imagery. Override default section `id` if the component hard-codes `id="hero"` — **must** resolve to `#overview` or add a non-breaking skip link strategy. |
| `#scope` | `AboutSection` | Use `ab3__` editorial split for intro + extended narrative; pull from `intro`, `deliverables`, `trust` excerpts as needed. |
| `#field-capabilities` | `ServicesGridSection` | Pass a **reduced card list** (e.g. pain + capability cards) built from `subServices` / `deliverablesHeading`; use `related` or synthetic cards — **do not** import full mega menu unless you map cards explicitly. |
| `#mid-cta` | `CtaBandSection` or `FeaturedAccordion` | Prefer `CtaBandSection` if it matches mid-page CTA; else accordion variant for compact offer. |
| `#why-glc` | `WhySection` | Map `trust.heading` / paragraphs into `WhyProps` (`headingBefore` / `headingEmphasis` / `headingAfter`, `reasons` array). |
| `#process` | `ProcessSection` | Map `process.steps` to `steps` (`num`, `title`, `desc` from `body`). **Note:** `ProcessSection` currently hardcodes one intro sentence — either extend `ProcessProps` + component to accept `intro` text (small approved change to shared DNA file) or keep static line if product accepts. |
| `#faq` | `FeaturedAccordion` | Map `faq` items + basement-adjacent copy into accordion items; choose `layoutVariant` per types. |
| `#service-area` | `CoverageSection` | Map coverage list + static blurb. |
| `#related-services` | `ServicesGridSection` | Pass `related` services as cards (subset of mega card shape or minimal card props the grid supports). |
| `#request-site-visit` | `CtaBandSection` | Map `ctaOverride` + phone/email from [`homepage-copy`](lib/ground-level/homepage-copy.ts) patterns. |
| `#seo-technical-basement` | **Existing implementation** | Keep current `<details>` basement block and DOM payload; place inside the same `glc-dna-sandbox` wrapper or immediately after with `brand-canvas` if contrast requires (styles are mostly utility-based). |

Adjust the mapping during implementation if a component’s **required props** do not fit (document the swap in the PR). Do **not** invent a new visual system.

## Client components and motion

Several sandbox sections are **`"use client"`** (`WhySection`, `ProcessSection`, `HeroSection`, etc.). The hauling composer can be a client component or split: **server** page passes serializable props into a **client** `HaulingGlcDnaPage` boundary. Respect **`prefers-reduced-motion`** via existing `Reveal` / `motion` patterns inside those components (do not add new animation families).

## SEO and a11y

- Preserve **`#overview` … `#seo-technical-basement`** ids used by internal links and the current FAQ bridge.
- One **H1** on the page; align `seoTitle` / `seoDescription` in [`copy.ts`](lib/site/copy.ts) with visible hero copy per [`seo-strategy.mdc`](.cursor/rules/seo-strategy.mdc).
- Basement: keep full keyword copy in DOM.

## QA and delivery

- `npm run lint` on touched files; load hauling route and confirm **lane styles** apply (why/process/services grids match sandbox).
- Fix unrelated `next build` failures only if they block verification (e.g. known `CommercialSnowPage` issue).
- Commit intentional paths; `git push origin main` per workspace rules.
