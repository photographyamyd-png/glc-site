# GLC brand guide (single source of truth)

**Status (2026-12-09):** all 18 style choices (X1–X18) and all content rules (R1–R13) approved by Amy. The 45 new-variant items carry Claude's recommendation and still need her review. Nothing is applied to live pages yet.

**Scope:** this guide governs every page on the site: home, about, contact, the services index, all six service pages (excavation, grading, foundations, drainage and hardscaping, hauling, snow removal), location pages and resource articles. The snow page is one source among many, not the template.

**Visual guide (preview and dev only, noindex, under the robots-disallowed `/sandbox/` path):**

- Part 1, the brand system: `/sandbox/design-library/brand/`
- Part 2, the live-site inventory: `/sandbox/design-library/brand/live/`

**Order of work:** Amy approves the guide, then her choices (group X) become permanent defaults in `app/globals.css` and in this file, then every live page is audited and updated to match. Until then `.cursor/rules/design-system.mdc` still describes the live site, and this file describes the target.

**Code:**

| Piece | File |
|---|---|
| Tokens, class map, section kit, phones | `lib/brand/glc-brand.ts` |
| Contradiction switches (X1–X18) | `lib/brand/choices.ts` |
| Choices panel | `components/brand/guide/ChoicesPanel.tsx` |
| Brand CSS | `app/globals.css`, block "GLC BRAND SYSTEM" (`@layer components`, plus the unlayered X14–X18 switch rules at the end of the file) |
| Shared components | `components/brand/` (primitives, cards, sections, forms, interactive, misc, video-frame) |
| Guide-only helpers | `components/brand/guide/` |

Every item below carries the same code as on the guide page. Examples use all six services and photos from every service folder. "New variant" means that tone does not exist on the live site yet and needs approval.

---

## X: Contradictions and choices

Every place the live site does the same job two or more ways. Each one is a single switch in the **Choices** panel (the yellow button, bottom right; a bottom sheet on phones). Picking an option restyles the whole guide at once, including the live header and footer shown on it. Picks are saved in the browser and can be copied as text with "Copy my picks".

X1–X18 were approved by Amy on 2026-12-09 and are locked (the panel shows them collapsed, with "Unlock to change").

| # | Choice | The contradiction today | Options (where used today) | Default |
|---|---|---|---|---|
| X1 | Body font | Every live page uses Source Sans 3; the snow rebuild and this guide use Roboto. | **Roboto** (snow rebuild, this guide) · Source Sans 3 (home, about, contact, all service pages) | Roboto — **approved Dec 9** |
| X2 | Label, eyebrow and button font | Eyebrows are Barlow Condensed; buttons mix Barlow and Source Sans; the guide uses Roboto Condensed. | **Roboto Condensed** (snow card titles, this guide) · Barlow Condensed (eyebrows everywhere, homepage buttons) | Roboto Condensed — **approved Dec 9** |
| X3 | H1 weight | 400 on home, excavation and live snow; 600 on about, contact and four service pages; 700 on hauling. | **700** (hauling) · 600 (about, contact, grading, drainage, foundations, services) · 400 (home, excavation, live snow) | 700 — **approved Dec 9** |
| X4 | H2 size on desktop | 18 combinations from 18px to 58px. | 36px (home, excavation, drainage, grading) · **48px** (this guide) · 56px (snow rebuild, hauling CTA bands) | 48px — **approved Dec 9** |
| X5 | Heading accent | Snow uses three at once. | **Yellow last line** (home hero, hauling, snow process/CTV/quote) · yellow highlighter bar (snow services, coverage, FAQ) · none (several service H2s) | Yellow last line — **approved Dec 9** |
| X6 | Eyebrow mark | Hauling and homepage eyebrows start with a yellow dash; snow and the guide don't. | **Plain, spine carries the yellow** (snow, guide) · yellow dash before (hauling, homepage) | Plain — **approved Dec 9** |
| X7 | Body line spacing | 37 size and spacing combinations, 1.43 to 1.82. | 1.5 (homepage cards, drainage) · **1.65** (snow rebuild, guide) · 1.72 (most service pages) | 1.65 — **approved Dec 9** |
| X8 | Button label size | 11, 12 and 13px; 11px breaks the 12px floor. | 12px (homepage, service pages) · 13px (hauling, foundations) · **14px** (guide) | 14px — **approved Dec 9** |
| X9 | Button heights | 32, 40, 41, 44, 45, 48, 50, 52 and 72px. | Compact 48/44 (home, about, contact) · **Standard 56/48** (snow rebuild, guide) | ~~56/48~~ → **48/44 compact, Dec 10** (Amy: 56px Roboto buttons on solid slabs read blocky and flat next to the excavation hero) |
| X10 | Button corners | Mostly square; pills on home proof, drainage, grading. | **Square** (most of the site) · pill (home proof, drainage, grading) | Square — **approved Dec 9** |
| X11 | Light card style | Border, shadow or yellow plate. | **Thin border** (snow coverage, guide) · soft shadow (homepage service cards) · yellow offset plate (snow #3) | Border — **approved Dec 9** |
| X12 | Dark card style | Glass on home, excavation, drainage; solid panels on hauling, foundations, snow. | **Frosted glass** (home, excavation, drainage) · solid charcoal panel (hauling, foundations, snow) | Glass, square corners — **approved Dec 9** |
| X13 | Section padding (desktop) | Home and service sections 96 top / 112 bottom; snow rebuild 80. | **80px** (snow rebuild, guide) · 96px (homepage, service pages) | 80px — **approved Dec 9** |
| X14 | Main menu labels | About, Process, Coverage, Proof are all caps (600); Services and Company are mixed case (700) because they are buttons. | **All caps, one weight** · mixed case, one weight · leave as today | All caps — **approved Dec 9** |
| X15 | Stat number size | White everywhere, three sizes. | Compact 30px (snow hero) · **Medium 44px** (guide) · Large 80px (homepage stats band) | 44px — **approved Dec 9** |
| X16 | Card hover | Lift on homepage and snow; border only on hauling; none on several service pages. | **Lift 4px and zoom the photo** · yellow border, no movement · none | Lift — **approved Dec 9** |
| X17 | Section heading alignment | Mostly left on a yellow spine; homepage proof, FAQ and CTA headings centred. | **Left with spine** (snow, hauling, guide) · centred, no spine (homepage proof, FAQ, CTA) | Left with spine — **approved Dec 9** |
| X18 | Scroll reveal | Homepage sections rise and fade in; most service pages don't animate. | **Rise and fade** (homepage, guide) · fade only (not used) · none (most service pages) | Rise and fade — **approved Dec 9** |

How a switch works: each option sets CSS variables (`--glc-font-body`, `--glc-h1-weight`, `--glc-h2-max`, `--glc-body-lh`, `--glc-btn-fs`, `--glc-btn-h-lg/md`, `--glc-btn-radius`, `--glc-section-pad`, `--glc-stat-max`) or a data attribute on `<html>` (`data-glc-accent`, `-eyebrow`, `-card`, `-darkcard`, `-navcase`, `-hover`, `-heading`, `-reveal`). To add a new contradiction, add an entry to `BRAND_CHOICES` and a CSS rule keyed on its variable or attribute. Then add a row here.

---

## Approved rules (Amy, 2026-12-09)

Also approved: main menu labels all caps in one weight (X14) · stat numbers 44px (X15) · card hover lifts 4px and zooms the photo (X16) · section headings left-aligned on the yellow spine (X17) · sections rise and fade in on scroll (X18).

Oswald 700 caps headlines (H1 weight 700) · Roboto body, line height 1.65 · Roboto Condensed for labels, eyebrows and buttons · H2 48px on desktop · yellow last line is the only heading accent · plain eyebrows, the yellow spine carries the colour · buttons 14px labels, 56px large / 48px medium, square corners · light cards: thin 1px border · dark cards: frosted glass, square · desktop section padding 80px.

## New variants to approve

Every item badged "New variant — needs approval" (a tone that doesn't exist on the live site yet) has Approve / Reject buttons on the item itself and is also listed in the Choices panel under "New variants to approve". Approved panes get a green outline; rejected panes are dimmed and marked "Rejected — won't be used". "Copy my picks" lists approved, rejected and still-to-review variants. Each item shows Claude's recommendation: reject the off-tone section variants (S1 light, S2 dark, S3 dark, S4 light, S5 dark, S6 light, S7 dark, S8 light, S9 light, S10 light) because page templates fix every section's tone; reject C2 glass on light (glass is dark-only, X12); approve every other component variant, because components must work on both bands. The panel has an "Accept all Claude recommendations" button. Verdicts are recorded here once Amy sends them.

## Fixed decisions (already approved)

- **One accent.** Yellow `#F2B705` last line on dark bands. On light bands the last line stays ink and the yellow spine carries the accent, because yellow on `#FAFAFA` is 1.8:1 and fails contrast. The highlighter bar is retired unless X5 says otherwise.
- **Glassmorphism stays.** Dark cards are frosted glass with square corners (no cut corners).
- **Yellow offset plates:** at most two per page (hero action panel plus one featured photo).
- **12px floor** for all text, chips and captions included.
- **Phones verbatim:** Terry (705) 619-4902 `tel:+17056194902`, Ramon (249) 989-2233 `tel:+12499892233`. Call buttons always show name and number.
- **Towns:** Barrie, Orillia, Simcoe County only. No client names. "Insured" with no dollar amount. No banned claims (90 min, 2 hours, zero missed SLAs, 200+, guaranteed, early pricing, record-breaking).
- **Fonts:** Oswald (display), Roboto (body), Roboto Condensed (labels). For now they load on the guide pages only, through a Google Fonts `<link>`, not `next/font`, because `next/font` additions broke Vercel Turbopack builds before (04be7a4). They switch on site-wide at rollout.

---

## R: Content and structure rules (approved by Amy, 2026-12-09)

These apply to every page and every future page build is checked against them. Amy approved every rule exactly as listed on 2026-12-09; the guide's "Site today vs these rules" table shows PASS / FAIL per page and updates when a pick changes. Data: `lib/brand/content-rules.ts`.

| # | Rule | Options | Approved |
|---|---|---|---|
| R1 | Sections per service page, fixed order: Hero (D) → Who we serve / proof (L) → Process (D) → Service cards (L) → Media / proof (D) → Coverage (L) → Quote (D) → FAQ (L) | 7 / 8 / 10 | 8 |
| R2 | Homepage sections | 8 / 9 / 10 | 9 |
| R3 | About and contact: minimum sections | 3–5 / 2–4 / 1 is fine | 3–5 |
| R4 | FAQs per page: accordion, all closed at first, unique to each page, FAQ schema = visible questions | 5 / 6 / 8 | 5 |
| R4b | FAQ answer length | 40 / 60 / 80 words | 60 |
| R5 | Cards per grid, multiples of 3 | 3 / 6 / 9 | 6 |
| R6 | Process steps | 3 / 4 / 5 | 4 |
| R7 | Hero: H1 ≤ 8 words, sub-line ≤ 25 words, 1 primary + 1 secondary button plus the call buttons, trust row ≤ 4 items | Approve / Reject | Approve |
| R8 | Section intro ≤ 2 sentences, longer moves to a split layout with a photo | Approve / Reject | Approve |
| R9 | Card copy: title ≤ 6 words, text ≤ N words | 15 / 20 / 30 | 20 |
| R10 | Visible words per service page; phone page length ≤ 9,000px | 700 / 900 / 1,200 | 900 |
| R11 | ≤ 2 full-width CTA bands per page (mid-page and final quote); one primary button per section | Approve / Reject | Approve |
| R12 | Long "technical specifications & project FAQ" sections | Move to a resources article and link / Remove / Keep collapsed | Move and link |
| R13a–j | If/then: long intro → split layout · more than 6 items → keep best 6, link a sub-page · list over 5 bullets → cards or cut · two same-tone neighbours → reorder or flip · no image → GLC motif layer · long FAQ answer → shorten and link · unapproved claim → remove · towns: Barrie, Orillia, Simcoe County only · photo used elsewhere → pick another · video → poster, muted, no sound autoplay, pauses for reduced motion | Approve / Reject each | Approve |

### Site today vs these rules (measured 2026-12-09, before the rollout)

| Page | Sections | FAQs | Words | Phone length | Result |
|---|---|---|---|---|---|
| Home | 9 | 19 | 1,150 | 13,737px | Fail (FAQs, length) |
| About | 1 | 0 | 95 | short | Fail (too thin) |
| Contact | 1 | 0 | 103 | short | Fail (too thin) |
| Services index | 3 | 0 | 271 | short | Pass |
| Excavation | 8 | 9 | 659 | 10,598px | Fail (FAQs, length) |
| Grading | 9 | 5 | 656 | 12,295px | Fail (sections, length) |
| Foundations | 9 | 5 | 935 | 13,081px | Fail (sections, words, length) |
| Drainage & hardscaping | 20 | 8 | 4,348 | 32,832px | Fail (all four) |
| Hauling | 11 | 9 | 1,019 | 16,348px | Fail (all four) |
| Snow (this branch) | 8 | 8 | 1,084 | 11,915px | Fail (FAQs, words, length) |

### Page templates

- **Home:** Hero (D) → Services grid (L) → Why choose (D) → Capability rows (L) → Process (D) → Proof and projects (L) → Media (D) → FAQ (L) → Final quote / CTA (D).
- **Service page (one template for all six services):** Hero (D) → Who we serve / proof (L) → Process (D) → Service cards (L) → Media / proof (D) → Coverage (L) → Quote (D) → FAQ (L).
- **About:** Hero (D) → Our story and the owners (L) → Why choose (D) → Coverage (L) → CTA band (D).
- **Contact:** Hero with both call buttons (D) → Quote form and phones (L) → Coverage (D) → FAQ (L).
- **Services index:** Hero (D) → Six service cards (L) → Why choose (D) → FAQ (L) → CTA band (D).
- **Location page:** Hero (D) → Services in this area (L) → Local projects / proof (D) → Coverage and nearby areas (L) → Quote (D) → Local FAQ (L).
- **Resource article:** Article header and body (L) → Related services and CTA (D). Long FAQs and technical specifications live here (R12).

---
## Part 1: brand system (`/sandbox/design-library/brand/`)

### A: Foundations
| Code | Item | Token / component | Source |
|---|---|---|---|
| A1 | Colours | `--glc-yellow` #F2B705 · `--glc-yellow-hover` #C99804 · `--glc-ink` #1E1C1A · `--glc-panel` #2E2B28 · `--glc-canvas` #FAFAFA · `--glc-white` · `--glc-line` rgb(30 28 26/.12) · `--glc-glass` rgb(10 12 11/.45) | design-system.mdc tokens |
| A2 | Corners, borders, rails | radius 0 · 1px line · 4px yellow rail (`glc-rail-top`, `glc-rail-left`, `glc-spine`) | §8 depth |
| A3 | Shadows | `--glc-shadow-card`, `--glc-shadow-raised` | Snow FAQ, hero panel |
| A4 | Grain and warm glow | GlcGrain 6% · GlcGlow yellow radial 16% | Snow mockup hero |
| A5 | L-mark watermark | dark 0.22 · light 0.18 | Homepage, snow coverage #11 |
| A6 | Stack lines | GlcStackLines, rotate −14° | Snow mockup, coverage #11 |
| A7 | Accent shard divider | GlcShard down / up | Snow #6 hero edge |

### T: Typography
| Code | Item | Token | Source |
|---|---|---|---|
| T1 | H1, three lines, last line accent | `glc-h1` · Oswald `var(--glc-h1-weight)` caps · clamp(46px, 6.4vw, 92px) · lh 0.92 | Snow hero + homepage three-act |
| T2 | H2 on the spine, with eyebrow | `glc-spine` + `glc-eyebrow` + `glc-h2` · clamp(32px, 3.4vw, 48px) · lh 1.02 | SectionHeading |
| T3 | H3 / card titles | `glc-h3` Roboto Condensed 600 caps 20→24px · `--sm` 18→20px | Cards, steps |
| T4 | Eyebrow | `glc-eyebrow` Roboto Condensed 600 caps 13px, 0.08em | Every section |
| T5 | Lede | `glc-lede` Roboto 18px/1.6, max 65ch | Section intros |
| T6 | Body, small | `glc-body` 16px / `var(--glc-body-lh)` · `glc-small` 14px · floor 12px | Paragraphs |
| T7 | Links | `glc-link` · `glc-arrow-link` | Coverage, quote links |
| T8 | Lists | `glc-list` 10×3px yellow dash | New |
| T9 | Stat numerals | `glc-stat` Oswald 700 · up to `var(--glc-stat-max)` | Trust row, stat cards |

### B: Buttons and calls
| Code | Item | Token | Source |
|---|---|---|---|
| B1 | Primary large 56px | `btn('primary','lg')` | Snow #3 |
| B2 | Primary medium 48px | `btn('primary','md')` | Section CTAs |
| B3 | Secondary outline lg/md | `btn('secondary', size, tone)` | Snow #3 |
| B4 | States | `.is-hover` / `.is-focus`; focus = ink ring + 3px yellow outline | New |
| B5 | Call buttons large | `CallButtons size=lg` | Snow hero panel |
| B6 | Call buttons medium | `CallButtons size=md` | Snow quote + FAQ |
| B7 | Arrow link | `ArrowLink` | Coverage, hauling H4 |
| B8 | Sticky page nav | `PageNav` | Snow (SnowPageNav) |
| B9 | Mobile call bar | `MobileCallBar` 56px | Snow (MobileCallBar) |

### C: Cards and info cards
| Code | Item | Component | Source |
|---|---|---|---|
| C1 | Content card | `ContentCard` | Homepage + snow |
| C2 | Glass panel (square) | `glc-glass` blur 12px | Why-choose band, mega intro |
| C3 | Photo service card | `PhotoServiceCard` 16:9, top rail, whole card links | Snow #3 |
| C4 | Proof / icon card | `ProofCard` | Snow mockup |
| C5 | Stat card | `StatCard` | Hauling H1, homepage stats |
| C6 | Testimonial | `TestimonialCard` (placeholder until a quote is approved) | Homepage |
| C7 | CTA card | `CtaCard` | Snow hero panel |
| C8 | Capability row | `CapabilityRow` | Homepage #capabilities |
| C9 | Field service card | `FieldCard` | Hauling H4 |
| C10 | Why-choose row | `WhyRow`, yellow hover fill | Hauling H6 |
| C11 | FAQ card | `FaqCard` | Hauling H8 |
| C12 | Photo tile | `PhotoTile` | Snow coverage, bento |
| C13 | Service icon card | `ServiceIconCard` | Homepage services grid |

### N: Navigation (live components)
| Code | Item | File |
|---|---|---|
| N1 | Header: utility bar + main nav | `components/layout/glc-recovered-site-header.tsx` |
| N2 | Services mega menu (open) | `components/layout/mega-menu-services.tsx` |
| N3 | Company mega menu (open) | `components/layout/mega-menu-company.tsx` |
| N4 | Mobile drawer (open) | `components/layout/mobile-drawer.tsx` |
| N5 | Footer | `components/layout/site-footer-next-clone.tsx` |
| N6 | Breadcrumbs | `Breadcrumbs` |

### F: Forms
F1 text input · F2 select · F3 textarea · F4 error state (`aria-invalid` + `glc-field-error`) · F5 submit (primary lg, full width) · F6 quote form card (`QuoteFormCard`, snow #3).

### I: Interactive
I1 FAQ accordion (`FaqAccordion`, native `<details>`) · I2 tabs (`BrandTabs`) · I3 CTV video frame (`VideoFrame` / `BrandVideoFrame`) · I4 image on yellow plate (`glc-plate`, max two per page) · I5 chips and badges (`glc-chip`, 12px).

### Q: FAQ variants (each open and closed, light and dark)
Q1 plain list · Q2 card grid (hauling H8) · Q3 sticky side panel (snow #4).

### L: Layout structures (each with desktop and the 390px stacking order)
L1 centred header + 3-column grid · L2 split 50/50 · L3 12-column 6/6 and 7/5 · L4 staggered / offset panel · L5 bento · L6 full-bleed image + glass panel · L7 rail / stepper · L8 list + sticky side panel · L9 CTA band · L10 two-photo divider band.

### G: Grid and spacing
| Code | Item | Token |
|---|---|---|
| G1 | Column grid | 4 cols phones / 12 cols md+ · container 1320 · bleed 1440 |
| G2 | Spacing scale | `GLC_SPACE` 8…112 · section padding 56 phones / `var(--glc-section-pad)` desktop |
| G3 | Section rhythm | `SECTION_KIT` tones + `assertAlternatingTones()` |

### S: Section types (both tones each)
| Code | Section | Default tone | Source |
|---|---|---|---|
| S1 | Hero | dark | Homepage GLHero and service-page heroes; layered graphics from snow preview #6 |
| S2 | Split proof (Who we serve) | light | Homepage GLWhoWeServe; layout from the snow mockup |
| S3 | Card grid (Services) | light | Homepage services bento, service-page grids; card style from snow #3 |
| S4 | Process | dark | Hauling and foundations process bands; layout from the snow mockup |
| S5 | Coverage | light | Service-page coverage; panels from snow #11 |
| S6 | Media feature (video) | dark | Homepage project reel, CTV segment |
| S7 | FAQ with side panel | light | Home and service-page FAQs; side panel from snow #4 |
| S8 | Quote | dark | Contact page and service-page quote sections |
| S9 | Why choose (glass band) | dark | Homepage #why band; glass version from the snow mockup |
| S10 | Mid-page CTA band | dark | Hauling H5 |

### M: More reusable pieces
M1 dividers · M2 marquee / trust strip · M3 data table · M4 pull quote · M5 icon set (`GlcLineIcon`) · M6 image treatments (scrims, hover zoom, square crop).

---

## Part 2: live-site inventory (`/sandbox/design-library/brand/live/`)

- **U:** every live route (services, foundations sub-pages, locations, resources) with its template file and the brand codes that replace it.
- **H:** every page hero side by side at 1440 (H-1 homepage "From Concept to Creation", H-2 hauling, H-3 excavation, H-4 drainage, H-5 foundations hub, H-6 grading, H-7 snow (snow-only), H-8 about).
- **V:** videos with scrims and posters. V1 snow hero loop (snow-only) · V2 project reel loop · V3 CTV player (snow-only).
- **K:** motion demos with replay and timing tokens. K1 hero-stage stagger · K2 view-reveal-up · K3 intersection reveal · K4 count-up · K5 button physics · K6 card hover · K7 parallax motifs · K8 band seams and rails · K9 mega menu, scrolled header, drawer. All respect reduced motion. (Renamed from X to K so the codes don't clash with the choices.)
- **W:** whole pages at 1440 and 390 (W1 home, W2 hauling, W3 excavation, W4 drainage, W5 foundations, W6 about, W7 contact).
- **P:** the homepage running in place, with P1–P10 marking its sections (hero, marquee + bento, divider, who we serve, agitator, capability rows, proof, final CTA, local links, FAQ).

---

## Known gaps (to fix at rollout)

- The live utility bar uses 11px text, and `font-label` micro sizes appear site-wide; both are under the 12px floor.
- `components/snow/snow-ui.ts` duplicates brand tokens until the snow page is rebuilt on `components/brand/`.
- Pivot-expand and width rails from the old spec are not in use on any live page.


## Amendment, Dec 10 (Amy, from the snow page test)

The snow hero action box looked "blocky and flat" beside the live excavation hero. Cause: the guide took the snow rebuild's own kit (56px buttons in body Roboto, a solid charcoal slab on a yellow offset plate) instead of the site's real hero kit. Rules now:

- **Buttons:** `cta-hero-fill` / `cta-outline-light`, condensed label font (`font-label`), 13px, 48px in heroes and forms, 44px in sections.
- **Dark panels and tiles:** frosted glass only, darkened Dec 10 (Amy): panels `rgb(10 12 11 / .72)`, stat tiles, inputs and call buttons `/ .70`, cards on dark bands `/ .62`, hover `/ .82` (was `.45` and white 6%); `backdrop-blur`, 1px `white/10-16` border, yellow border on hover. No solid slabs, no yellow offset plates.
- **Stats:** glass tiles, Oswald number in yellow, `.eyebrow` label (as GLHero).
- **Coverage / tags:** outlined `.eyebrow` chips (`border white/15`, `bg white/6%`).
- **Section backgrounds:** GLC layers (grain, glow, stack lines, L-mark, shard dividers) on dark bands; warm yellow wash + GLC mark + stack lines on light bands.

## Retired Dec 10 (Amy: "clunky big blocks and fonts"; "white box with just yellow layer")

Removed from the guide and the snow page. Use the site's original components instead:

| Retired | Use instead (source) |
|---|---|
| Boxed FAQ rows with square yellow +/x toggles, 17px question text | Site FAQ grid `GlcFaqDetailsGrid` (homepage `#home-faq`): one thin-line panel, yellow left edge, small chevrons |
| White cards on a yellow offset plate (`glc-plate`), solid yellow cards | Homepage card: 1px `--g200` line, `bg-white/90`, soft shadow, lift 4px + yellow/45 border + photo zoom on hover (X11 now "soft shadow") |
| 56px section headings with the yellow highlighter bar | Site section head: yellow spine, `.eyebrow`, Oswald 30/36px bold caps; yellow last line only on dark bands |
| Solid charcoal / cream form panels with a yellow top bar | Frosted glass panel (GLHero), glass inputs, `.eyebrow` labels |
| Dark CTA slab strips inside light sections | Light `panel-machined` row with a yellow button |
