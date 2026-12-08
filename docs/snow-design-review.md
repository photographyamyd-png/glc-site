# Snow removal hub — design review

Page: `/services/snow-removal/` (branch `seo/snow-hub-local`, commit `3fd2aa2`).
Method: screenshots of every section at 390px and 1440px, computed-style measurements
(padding, type sizes, button sizes) per section, and a comparison with the homepage hero
and `.cursor/rules/design-system.mdc`. **Suggestions only: no page code was changed.**

Effort: **S** = under an hour, **M** = a few hours, **L** = a day or more.

---

## Top 5 highest-impact changes

| # | Change | Why it matters | Effort |
|---|--------|----------------|--------|
| 1 | **One heading scale for every section H2** | H2s render at 56, 64, 56, 56, 34, 52 and 36px on desktop (32–36px on phone), and one uses weight 600 while the rest use 700. That drift is the main reason the page reads as "assembled" rather than designed. | S |
| 2 | **One button system** (2 styles × 3 sizes) | Buttons are 44, 48, 52, 60 and 64px tall, with three different call-button looks (outline in the hero, yellow fill in the quote section, yellow/charcoal in the mobile bar) and a black submit button. A single system makes every action look like it belongs to the same company. | S–M |
| 3 | **Spend the yellow "offset plate" in fewer places; drop numbers that aren't steps** | The yellow offset plate appears on the hero panel, the critical-sites photo, all six service cards, the FAQ photo and (in ink) the town cards. Used everywhere, it stops signalling importance. The 01–06 numbers on services and 01–08 on FAQs suggest a sequence that isn't there; only "How it works" is a real sequence. | M |
| 4 | **Shorten the phone page** | On a phone the services section alone is 3,194px tall (six full photo cards), and the whole page runs past 12,000px. Compact service cards (smaller photo, no repeated "Get a quote" link, since the whole card already links) would cut roughly 1,200px. | M |
| 5 | **Make the hero headline and footage read stronger** | The first H1 line ("Commercial") is a thin, grey weight-200 line over dark video, so the eye skips it. The hero video is a vertical phone clip, so on desktop it's cropped, soft and mostly hidden by the dark overlay. A horizontal clip (or a brighter still on desktop) plus a solid-white first line would make the first screen hit like the homepage hero. | S (type) / M (footage) |

---

## Proposed type scale (all sections)

| Role | Font | Size (phone → desktop) | Weight / tracking / leading | Tailwind |
|------|------|------------------------|-----------------------------|----------|
| H1 (three-act) | Oswald | 46 → 96px (keep) | 700 lines 2–3; line 1 at 600 white, not 200 grey | existing `.snow-hero-copy` clamp |
| Section H2 | Oswald | 32 → 56px | 700, uppercase, `leading-[1]`, `tracking-[-0.02em]` | `text-[clamp(2rem,4.2vw,3.5rem)]` |
| Card / step H3 | Oswald | 20 → 24px | 700, uppercase, `tracking-[0.02em]`, `leading-tight` | `text-xl sm:text-2xl` |
| Hero callout ("Contractor didn't show up…") | Oswald | 24 → 30px | 700, yellow | keep |
| Section lede | Source Sans 3 | 17px | 400, `leading-[1.6]`, max ~65 characters | `text-[17px] leading-[1.6] max-w-[40rem]` |
| Body / card text | Source Sans 3 | 15 → 16px | 400, `leading-[1.65]` | `text-[15px] sm:text-base leading-[1.65]` |
| Eyebrow | Barlow Condensed | 13px | `.eyebrow` (keep) | `eyebrow text-ink` / `eyebrow text-white` |
| Button label | Source Sans 3 | 12px (13px on large buttons) | 600, uppercase, `tracking-[0.12em]` | — |
| Smallest UI text | — | **never below 12px** | — | CTV chips are currently 9px |

Today the H3 tracking alone takes four different values (-0.8px, -0.6px, 0.24px, 0.48px), and the
body text runs at 15, 16, 17 and 18px with line heights from 1.375 to 1.72.

## Proposed spacing scale

| Use | Phone | Desktop | Token |
|-----|-------|---------|-------|
| Section top/bottom padding | 56px | 80px | `py-14 lg:py-20` (current `snow-band` value) |
| Eyebrow → H2 | 8px | 8px | `mt-2` |
| H2 → lede | 24px | 24px | `mt-6` |
| Header block → content grid | 40px | 48px | `mt-10 lg:mt-12` |
| Card grid gap | 24px | 24–32px | `gap-6 lg:gap-8` |
| Content → section CTA | 32px | 40px | `mt-8 lg:mt-10` |

CTV and Quote don't use `snow-band`, so they get 72/96px (phone) and 96/112px (desktop) padding
instead of 56/80. They feel slower and heavier than the rest of the page.

## Proposed button system

| Style | Use | Class |
|-------|-----|-------|
| **Primary** (yellow fill) | "Get a free quote", one per section | `cta-hero-fill` |
| **Secondary** (outline) | Call Terry / Call Ramon, "Watch the segment" | `cta-outline-light` on dark, ink outline on light |

| Size | Height | Use |
|------|--------|-----|
| Large | 56px | Hero and form submit |
| Medium | 48px | Section CTAs, call buttons |
| Small | 44px | Sticky page nav only |

Calls should always show the number (as in the hero) so the buttons work for people reading on
a desktop too. The quote form submit should be yellow primary, not black, because it's the page's
main action.

---

## Section-by-section findings

### Site header + sticky page nav
- **Problem:** At desktop the top bar, the main header and the sticky "Who we serve / Services /…"
  bar stack to about 170px of chrome. The page-nav "Get a quote" has its own drop shadow and sits
  slightly lower than the other links.
- **Why:** It takes 20% of a laptop screen and competes with the content.
- **Fix:** Once the page nav becomes sticky, collapse the top contact strip (or hide the site
  header on scroll-down and show it on scroll-up). Give the page-nav CTA the Small button size and
  no shadow. **M**

### Hero
- **Problem:** H1 line 1 is weight 200 in grey. The vertical video is cropped and blurred on
  desktop. The callout, sub-copy and CTA panel are good, but the panel's title, the callout and the
  H1 all compete at similar weights.
- **Why:** The homepage hero works because it has one clear focal point (the big
  "CONCEPT / TO CREATION") with calm supporting text.
- **Fix:**
  - Set line 1 to white, weight 600, `opacity-100`.
  - Supply a horizontal clip, or use the poster on `lg` and the video only on phones.
  - Drop the panel title one size (`text-xl sm:text-2xl`) so the H1 stays dominant.
  - Lighten the right-hand side of the scrim further (`rgb(10_12_11/0.05)` at 100%) so the
    footage actually shows. **S / M**

### Who we serve (critical sites)
- **Problem:** The H2 wraps as "Snow removal for critical / sites / in Barrie and Orillia",
  leaving a one-word line. The photo sits below all the text on phones.
- **Why:** Orphans look unfinished, and on a phone the section is a long wall of text.
- **Fix:**
  - Add `text-wrap: balance` (`[text-wrap:balance]`) to all H2s.
  - On phones, put the photo first at `aspect-[16/9]` without the yellow plate.
  - The three proof points could become a 3-column row on desktop with a small line icon each
    (camera, clock, thermometer) instead of stacked bars. **S–M**

### Services (six cards)
- **Problem:**
  - The 01–06 numbers aren't a sequence.
  - Each card repeats "Get a quote", even though the whole card already links to the quote form.
  - The body is 18px with tight 1.375 leading (the rest of the page is 15–17px at 1.6).
  - It sits right after the critical-sites section, and both are light: only a faint gradient
    separates them.
- **Fix:**
  - Remove the number chips.
  - Keep the short yellow badge ("Storms don't wait") on every card, or on none.
  - Remove the per-card link text and keep the card link.
  - Body text: `text-[15px] sm:text-base leading-[1.65]`.
  - Use `aspect-[16/9]` photos on phones.
  - Separate it from the section above with a full-width hairline or a light concrete tone
    (`bg-[#efede9]`). **M**

### How it works (dark)
- **Problem:** This is the strongest section. Its numbered rail is the right use of numbers.
  The only gap: the step text is 15px at 85% white, slightly dim on the textured background.
- **Fix:** Use `text-white/90` for the step text, and give the rail's 04 marker the same end cap
  as the others. **S**

### Service area (town cards)
- **Problem:**
  - The H2 breaks as "Barrie, / Orillia / and Simcoe County".
  - The yellow highlighter under only the last line is the only place this treatment appears
    besides the critical-sites heading, so the page has two heading styles.
  - The ink shadow plates differ from the yellow plates elsewhere.
  - The link text under each card is 12px condensed caps, long and hard to read.
- **Fix:**
  - Balance the H2 wrap.
  - Choose one H2 accent for the whole page: either the yellow second line (as in "How it works")
    or the highlighter, not both.
  - Use one plate colour.
  - Make the link text sentence case at 15px, e.g. "Snow removal in Barrie". **S**

### CTV (dark)
- **Problem:**
  - Inside the dark band it's a bordered dark panel holding another bordered video frame: three
    nested boxes.
  - There are 9px chip labels ("Media alert").
  - Two blue rules and a red bar compete with the brand yellow.
  - The overlay text "Record-breaking storm response" is a claim the page can't back up.
- **Why:** It's the busiest object on the page, and anything that reads as an exaggeration
  undercuts the trust the rest of the page builds.
- **Fix:**
  - Remove the outer panel border and background so the text sits directly on the band.
  - Keep the CTV red date bar and drop the blue rules.
  - Set chips at 12px minimum.
  - Replace "Record-breaking storm response" with the plain segment title and date, unless the
    CTV story itself uses that phrase. **M**

### FAQ
- **Problem:** The 01–08 numbers aren't a sequence. The sticky left column with photo, plate and
  button is heavy beside a long list. The open-state toggle (black ×) and closed state (yellow +)
  use opposite colours.
- **Fix:**
  - Remove the numbers.
  - Make the photo smaller or remove it on desktop (the H2 and button are enough).
  - Keep the toggle yellow in both states, rotating the icon only. **S**

### Quote (dark)
- **Problem:**
  - The background photo is visibly pixelated at desktop size, because the source is too small
    for full-bleed.
  - It has three call treatments ("Call now" label plus two yellow buttons without numbers) and a
    black submit button.
  - The left column's yellow rule runs the full height of the copy.
  - The "about page / contact page" sentence with yellow inline links pulls attention away from
    the form.
- **Fix:**
  - Use a higher-resolution photo (at least 2000px wide) or a heavier blur/scrim.
  - Use the button system above: outline call buttons with numbers and a yellow 56px submit.
  - Limit the yellow rule to the heading block.
  - Move the cross-links to a quiet line under the form. **S–M**

### Mobile call bar
- **Problem:** The bar (Terry / Ramon / Quote) sits on top of content and the Next.js dev badge in
  screenshots. The Quote cell is white, which doesn't match the yellow and charcoal call cells.
- **Fix:** Make the Quote cell yellow and Terry charcoal (or all three charcoal with yellow text),
  and keep `pb-20` on `main` (already present) so the last content clears the bar. **S**

### Imagery
- Every section now uses a different photo.
- Night shots dominate the middle of the page (critical sites, CTV, quote). Alternating day and
  night would help rhythm.
- The duplicates and screen grabs listed earlier are still excluded.

### Motion
- Hover lift and photo zoom on every card is the generic default. Keep it on the service and town
  cards (they're links), and remove it from anything that isn't clickable.
- The hero entrance sequence is the one orchestrated moment. Keep it.

---

## Suggested order to apply

1. Type scale + `text-wrap: balance` + H2 accent choice (Top 5 #1). S
2. Button system across hero, sections, quote, mobile bar (#2). S–M
3. Remove non-sequence numbers, cut offset plates to hero panel + service cards (#3). M
4. Compact service cards and the mobile layout of "Who we serve" (#4). M
5. Hero line-1 weight and scrim; a horizontal clip when available (#5). S / M
6. CTV declutter, quote photo swap, spacing on CTV and Quote. M
