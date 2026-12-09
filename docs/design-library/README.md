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
| Preview | `/sandbox/design-library/` | Dev + Vercel Preview only |
