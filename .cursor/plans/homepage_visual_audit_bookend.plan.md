---
name: Homepage visual audit + FAQ hero bookend
overview: "Audit findings plus a planned refactor: bottom FAQ (`HomeSeoFaqSection`) should visually rhyme with the top `GLHero` (default variant) for a bookend aesthetic, while preserving anchors, DOM/JSON-LD, and V7 tonal rules."
todos:
  - id: faq-hero-atmosphere
    content: "Restyle HomeSeoFaqSection to share GLHero default atmosphere (band-dark-field, bg image, scrims, watermark, bleed/padding shell) — extract shared layout primitive or mirror class stack; avoid full 100dvh at page bottom."
  - id: faq-inner-glass
    content: "Match hero inner glass panel (border-white/10, bg rgb(10_12_11/0.45), shadow, backdrop-blur-md, lg:max-w-4xl, hero-eyebrow + hero-rule); align H2 vs ThreeActHeadline with SEO/a11y decision."
  - id: faq-disclosure-density
    content: "Optional outer <details> or reduced row count for FAQ list; preserve #why/#process/#coverage ids; keep all Q/A in DOM; align HomeFaqJsonLd if visible set changes."
  - id: cta-faq-seam
    content: "If FAQ becomes band-dark-field like HomeFinalCtaSection, add explicit seam (1px + yellow rail) between CTA and FAQ to reduce Visual Flatline (design-system §2)."
  - id: proof-split-followup
    content: "Separate track: split HomeProofBeforeAfter dark proof vs light client-signal (prior audit) if still desired."
  - id: git-no-push-until-approved
    content: "Do not git push (especially to main / production path) until stakeholder explicitly approves; live site safety gate overrides default push-after-work rule for this effort."
---

# Homepage aesthetic plan — audit + FAQ hero bookend

## Context

- Production home: [`app/page.tsx`](app/page.tsx) → [`GLHomeCopyLab`](components/ground-level/home-copy-lab/GLHomeCopyLab.tsx).
- **Top hero:** [`GLHero`](components/ground-level/GLHero.tsx) is used **without** `variant`, so **`variant === "default"`** — full-bleed image, charcoal scrims, `hero-stage band-dark-field`, `ClaudeLogicWatermark`, outer `max-w-[min(100%,var(--max-bleed))]` padding, inner glass `rounded-sm border border-white/10 bg-[rgb(10_12_11/0.45)] … backdrop-blur-md`, stack of `hero-eyebrow` → `ThreeActHeadline` → `ExpandableCopy` → `hero-rule` → stats/shortcuts/CTAs → optional inline marquee.
- **Bottom FAQ today:** [`HomeSeoFaqSection`](components/ground-level/home-copy-lab/HomeSeoFaqSection.tsx) sits on `band-light-drift` with a **faint** field image and a **single centered dark glass card** that already partially echoes hero typography (`hero-eyebrow`, `ExpandableCopy`, `hero-rule`) but **not** the hero’s **field + scrim stack**, **bleed/padding rhythm**, or **ThreeActHeadline** choreography. [`COPY_LAB_HOME_FAQ`](lib/ground-level/home-copy-lab-content.ts) drives content; [`HomeFaqJsonLd`](components/seo/HomeFaqJsonLd.tsx) mirrors flattened FAQ items.

## Prior audit (density) — retained

- **Many FAQ rows:** 12 `<details>` summaries plus 3 cluster subheads — heavy even with exclusive `name="home-faq"` accordion ([`GlcFaqDetailsGrid`](components/faq/GlcFaqDetailsGrid.tsx)).
- **Anchors:** `#why`, `#process`, `#coverage` on cluster headings — used from [`lib/site/copy.ts`](lib/site/copy.ts) / footer-style links; any collapse pattern must keep ids and scroll UX coherent.
- **SEO:** Per [`seo-strategy.mdc`](.cursor/rules/seo-strategy.mdc), ranking copy stays in the DOM; visual collapse is fine if content remains accessible to crawlers/users (e.g. nested `<details>`).

## New requirement — FAQ as hero “bookend”

**Intent:** Refactor **`HomeSeoFaqSection`** so the **same DNA** as the **homepage hero (default `GLHero`)** wraps the FAQ: reader experiences a **consistent top and bottom** frame (bookend), not a light-drift island that feels like a different site.

### DNA to mirror (from `GLHero` default branch)

| Layer | Hero behavior | FAQ bookend adaptation |
|--------|----------------|-------------------------|
| Section root | `hero-stage band-dark-field`, full-bleed bg `Image`, layered linear + radial scrims | Same **atmosphere stack** on `#home-faq` (reuse classes or a tiny shared `HeroFieldBackdrop` component to avoid drift). |
| Height | `min-h-[100dvh]` + bottom-anchored content | **Do not** copy 100dvh at page bottom — use `section-major` (or modest `min-h-[50svh]` if you want presence) so the footer stays reachable. |
| Watermark | `ClaudeLogicWatermark` bottom-right | Same placement/mode as hero on dark. |
| Outer shell | `max-w-[min(100%,var(--max-bleed))]`, `px-7 sm:px-10 lg:px-20` | Match horizontal rhythm with hero for alignment when scrolling. |
| Inner panel | Glass: `rounded-sm border border-white/10 bg-[rgb(10_12_11/0.45)]`, shadow, `backdrop-blur-md`, `lg:max-w-4xl lg:pt-10` | Already close; align padding/spacing tokens (`mt-[var(--s7)]`, etc.) to hero. |
| Type stack | `hero-eyebrow` → headline → `ExpandableCopy` in `hero-caption` → `hero-rule` | Map FAQ `f.eyebrow` / `f.heading` / `f.intro` into same utilities; decide **H2** (keep for one H2 per major topic if needed) vs splitting heading into [`ThreeActHeadline`](components/ui/ThreeActHeadline.tsx) (may need copy split in `COPY_LAB_HOME_FAQ`). |
| Marquee | Optional `hero-marquee` strip | **Optional** bookend: repeat marquee phrases under FAQ panel (`showMarquee={false}` pattern inverted — only if it doesn’t fight the footer; could use shorter duplicate or static strip). |

### Implementation strategy (when executing)

1. **Prefer extraction over copy-paste:** e.g. export `HeroFieldBackdrop` from `GLHero.tsx` (or `components/ground-level/hero-field-backdrop.tsx`) containing the `Image` + gradient divs + watermark props, used by `GLHero` and `HomeSeoFaqSection`. Keeps bookend from drifting when hero tweaks.
2. **Image source:** Hero default uses prop `imageSrc` defaulting to excavation raster; FAQ today uses `ServiceLabImg` + `getServiceImage("excavation-site-preparation")`. Bookend should pick **one** approach: either align slug with hero for perfect match, or keep FAQ image but **same scrim math** as hero.
3. **Tonal seam:** [`HomeFinalCtaSection`](components/ground-level/home-copy-lab/HomeFinalCtaSection.tsx) is already `band-dark-field`. If FAQ also becomes full `band-dark-field`, you have **back-to-back dark fields** — add an explicit **seam** (1px + 4px yellow rail per [`design-system.mdc`](.cursor/rules/design-system.mdc) §2) at the CTA→FAQ boundary so the transition reads intentional, not flatline.
4. **Density + bookend together:** Outer hero atmosphere addresses “different aesthetic”; **inner** FAQ list can still use the prior plan’s **outer disclosure** or fewer rows so the bookend doesn’t become an enormous dark slab of 12 summaries.

### Out of scope for this slice

- **Proof / client-signal split** (dark upper / light lower) remains a separate optional task unless bundled in same PR.

## Git and release — approval gate (stakeholder)

- **No `git push`** to the remote (and especially not to **`main`**) until you **explicitly approve** after reviewing the work. Live site stays unchanged on the remote until then.
- **Local work** may still use branches or local commits for your preview if you want that workflow; say if you prefer **no commits at all** until approval (only working tree / patch review).
- This gate **supersedes** the repo’s usual “push after significant edits” habit for this engagement only.

## Files likely touched (execution phase)

- [`components/ground-level/home-copy-lab/HomeSeoFaqSection.tsx`](components/ground-level/home-copy-lab/HomeSeoFaqSection.tsx) — main restructure.
- [`components/ground-level/GLHero.tsx`](components/ground-level/GLHero.tsx) — optional extraction of shared backdrop.
- [`lib/ground-level/home-copy-lab-content.ts`](lib/ground-level/home-copy-lab-content.ts) — only if `ThreeActHeadline` needs three lines for FAQ title.
- [`components/seo/HomeFaqJsonLd.tsx`](components/seo/HomeFaqJsonLd.tsx) — only if FAQ inventory changes.

---

_Status: planning only; no implementation until you explicitly ask to execute._
