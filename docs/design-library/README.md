# GLC design library (saved sections)

Saved by Amy's request on 2026-12-09 so these styles are not lost. Not routed on the live site.

`snow-mockup/index.html` is the full snow page design mockup. Sections Amy wants kept for later use:

- **Why choose Ground Level** (`<section class="dark grain glow">`): dark photo band, accent-shard divider above, large GLC L-mark watermark, angled yellow stack lines, centred title with side rules and one yellow word, three outlined glass icon cards with cut corners.
- **How a commercial snow contract works** (`<section class="proc grain">`): dark band, GLC mark + stack lines, four yellow icon circles joined by a dashed yellow line (vertical on phones), shard-up divider below.
- **Hero layers** (`<header class="hero grain glow">`): GLC mark bottom-right, angled stack lines, grain, warm yellow glow, accent-shard divider under the hero. Applied to the live snow hero.

Motif geometry comes from the site's own assets: `public/images/Logos/claude-logic-mark.svg`, `public/images/Accents-and-Motifs/watermarks/glc-wm-03-horizontal-stack.svg`, `glc-accent-shards-01.svg`.

## React versions (built from the mockup)

- `components/design-library/WhyChooseGlassBand.tsx`: Why choose Ground Level (props for copy, cards, photo).
- `components/design-library/ProcessConnectedBand.tsx`: How a commercial snow contract works (props for copy and steps).
- `components/design-library/GlcLayers.tsx`: the shared layers (grain, glow, stack lines, L-mark, shard divider). The live snow hero uses these.
- Preview: `/sandbox/design-library/` (dev and Vercel Preview only, noindex, robots-disallowed, not in the sitemap, not linked).

## Everything in the library

| Piece | Where | Notes |
|---|---|---|
| Snow page mockup | `docs/design-library/snow-mockup/index.html` | Full static mockup with font switcher |
| Why choose Ground Level band | `components/design-library/WhyChooseGlassBand.tsx` | Props for copy, cards, photo |
| Connected process band | `components/design-library/ProcessConnectedBand.tsx` | Props for copy and steps |
| GLC layers | `components/design-library/GlcLayers.tsx` | Grain, glow, stack lines, L-mark, shard divider (used by live snow hero) |
| Line icons | `components/design-library/GlcLineIcon.tsx` | Icons used by the two bands |
| Mega menu card | `components/design-library/MegaPanelCard.tsx` | Box-to-button rollover, header's own classes |
| Mega panel shell | `components/design-library/MegaPanelShell.tsx` | Dark photo panel + glass intro + grid |
| Mega link column | `components/design-library/MegaLinkList.tsx` | Company list with growing yellow dash |
| Mega menu spec | `docs/design-library/mega-menu.md` | Layout, tokens, type, every transition, drawer, a11y |
| C1 Capability rows (homepage) | `components/ground-level/home-copy-lab/HomeCapabilityBentoSection.tsx` | Live homepage #capabilities: thumbnail rows, lift + yellow border + photo zoom on hover; shown on /sandbox/design-library/ |
| Font pairings F1-F3 | `components/design-library/FontPairingCard.tsx`, `/sandbox/design-library/fonts/` | Subheading + body font comparison: Inter, Roboto, Barlow (Oswald headings kept) |
| Hauling page sections H1-H11 | `components/design-library/HaulingSectionsLibrary.tsx` | Same live components and props, labelled |
| Preview | `/sandbox/design-library/` and `/sandbox/design-library/hauling/` | Dev + Vercel Preview only |

## Hauling page sections (from /services/hauling-site-clearing-logistics/)

Rendered by the same components as the live page, so motion and hover match exactly. Change them in the library by passing new props, never by editing the live page.

- **H1 Hero**: big stacked headline with yellow lines, rolling background photo, glass stat cards (Tons / Hours / Sites), coverage chips, angled CTA buttons.
- **H2 Scope intro with photo**: copy, four scope points and a CTA beside a tall photo with an overlapping stat badge.
- **H3 Visual divider band**: two full-bleed photos side by side between sections.
- **H4 Field services card grid (dark)**: numbered dark cards with icons and "Learn more" links on a light inset panel.
- **H5 Mid-page CTA band**: dark angled band with a big heading, phone number and email button.
- **H6 Why choose cards with hover fill**: big yellow heading, numbered rows that reveal on scroll and fill on hover, giant faint GLC letters.
- **H7 Process steps**: dark left panel with heading and big step number, three steps with yellow markers on the right.
- **H8 FAQ service card grid**: FAQ questions as numbered dark cards.
- **H9 Coverage area**: service-area section.
- **H10 Related services grid**: same card grid as H4 for the other service lines.
- **H11 Final CTA band**: closing dark CTA band with phone and email.

Note: the live hauling hero's rolling background is a few pixels wider than the screen (8px at 390, 14px at 1440), so the page can nudge sideways. The library copy shows the same thing; fix it in the library version when critiquing H1.


## Brand guide

The numbered brand guide is the single source for the site-wide system: `/sandbox/design-library/brand/` (system, with the Choices panel for every contradiction) and `/sandbox/design-library/brand/live/` (live-site inventory). Written mirror: [`docs/brand/BRAND-GUIDE.md`](../brand/BRAND-GUIDE.md). Shared code: `lib/brand/`, `components/brand/`.
