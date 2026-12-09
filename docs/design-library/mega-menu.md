# Header mega menu: design reference

Source of truth (do not edit for library use): `components/layout/glc-recovered-site-header.tsx`, `mega-menu-services.tsx`, `mega-menu-company.tsx`, `mobile-drawer.tsx`, `dispatch-owner-phone-buttons.tsx`; CSS in `app/glc-recovered-mega-extracted.css` and `app/glc-recovered-mega-shell.css` (both imported by `app/globals.css`); tokens `--mega-*` in `app/globals.css`. Easing token: `--ease-expo: cubic-bezier(0.22, 1, 0.36, 1)`.

## Panel layout (desktop, 1025px and up)

- Full-width panel under the nav row (`position:absolute; top:100%`), `padding: 36px 32px 40px`.
- Field: `rgb(10 12 11)` plus photo `--gl-mega-hero-bg-image` (excavation-016.jpg), loaded only when open.
- Edges: `border-top: 3px solid var(--yellow-core)`, `border-bottom: 1px solid rgb(255 255 255 / .12)`, shadow `0 24px 80px rgb(0 0 0 / .35)`.
- Scrim (::after), three layers: yellow radial `ellipse 82% 66% at 72% 40%, rgb(242 183 5 / .045)`; vertical fade `to top, .7 → transparent → .32`; horizontal darkening `to right, .92 → .78 → .28` (≥1024px: `.92 → .64 → transparent`).
- Inner grid: `minmax(200px,240px) 1fr`, gap 48px. ≤1100px: one column, cards in 2 columns, gap 28px. ≤1024px: panel hidden (`display:none`), mobile drawer is used instead.

### Services panel
- Intro glass box (`.gl-mega-panel__intro`): padding 22/24/24, border `1px rgb(255 255 255 / .22)`, left border `3px yellow`, bg `rgb(10 12 11 / .4)`, blur 8px, shadow `inset 0 0 0 1px rgb(255 255 255/.08), 0 20px 60px rgb(0 0 0/.28)`. Kicker (white, with 24×2 yellow dash, rule underneath), 13px/1.65 body at 84% white, then `.btn-primary` at 11px.
- Six service cards in a 3-column grid, gap 10px. Each: number (Barlow Condensed 10px, 0.16em, 42% white), title (Oswald 14px 700 caps, 0.06em), description (13px/1.55, 76% white), "Learn more" link (Barlow Condensed 10px 700, 0.14em, yellow) with arrow.

### Company panel
- Grid `256px 1fr 1fr`, gap 24px 48px (≤1100px: 2 columns, intro full width).
- Columns: title 9px 800 caps 0.2em at 55% white, followed by a hairline to the edge; links 13px 600 at 82% white, 10px vertical padding, 8% white divider.
- Dispatch band (full width): padding 24/32, glass `rgb(10 12 11 / .45)` blur 8px, `1px rgb(255 255 255/.12)` border; title Oswald 18px 600; sub 12px at 74%; owner phone buttons (`variant="mega"`: Terry yellow `.btn-primary`, Ramon outline `.btn-dispatch-secondary`, both with arrows).

## Colours and type
Yellow `--yellow-core #f2b705`, hover gold `--gold` (brand-yellow-mid), charcoal field `rgb(10 12 11)`, white text at 96/88/84/82/76/55/42% steps. Display: Oswald (`--font-display`); labels: Barlow Condensed; body: Source Sans 3 (`--font-body`). Corners square (`--r` = radius token).

## Box-to-button rollover (service card)
At rest: glass `rgb(10 12 11 / .5)`, border `1px rgb(255 255 255/.22)`, left border 2px transparent, inset hairline.
On hover or keyboard focus (`:hover, :focus-visible`), all `0.22s var(--ease-expo)`:
- border and left border → `color-mix(yellow 80%)`
- background → `rgb(10 12 11 / .68)`
- shadow → `inset 0 0 0 1px rgb(255 255 255/.1), 0 12px 32px rgb(0 0 0/.25)`
- `transform: translateY(-2px)`
- description → 88% white (0.2s), link arrow gap 6px → 10px (0.2s)
- outline removed; the yellow border is the focus indicator.

## Other hover / open / close motion
- Trigger ("Services", "Company"): chevron is a rotated 6px border corner at 50% opacity. Hover: bg `--yellow-tint` (yellow 8%), chevron opacity 1. Open: bg `--yellow-tint-md` (14%), chevron rotates 45° → 225° (0.3s ease-expo) and turns yellow. Color/bg 0.22s ease-expo.
- Panel open: opacity 0 → 1, `translateY(-6px) → 0`, visibility (0.3s cubic-bezier(0.22,1,0.36,1)) plus keyframe `glmc-panel-in` 0.32s (`translateY(-10px) scale(.995)` → none).
- Items stagger with `glmc-item-in` (`translateY(10px)`, fade): intro 0.42s at 0.04s; cards 0.42s at 0.04/0.08/0.12/0.16/0.20/0.24s; company columns 0.48s at 0.09s and 0.15s; dispatch 0.48s at 0.22s.
- Close: on mouse leave a 130ms timer closes the panel (cancelled if the pointer re-enters the trigger or panel). Hovering a plain nav link closes it at once.
- Page backdrop: `rgba(14,12,10,.4)` fades in with `body.gl-mega-open` (0.32s); clicking it closes.
- Company links: yellow dash width 0 → 12px (0.22s), gap 10 → 14px and colour → white (0.18s).
- Buttons: `.btn-primary` hover → gold, lift 2px (0.3s ease-expo), shadow `0 8px 24px rgba(242,183,5,.35)`, arrow +4px; active `scale(.98)`. `.btn-dispatch-secondary` hover → yellow border and text, lift 2px.
- Reduced motion: panel and item animations off, transitions 0.01ms, no card lift.

## Mobile drawer (≤1024px)
Full-screen dialog (`role="dialog" aria-modal="true"`), blurred backdrop `rgb(14 12 10/.42)` (button "Close menu"), right-hand panel `min(400px, 100vw-16px)` with 3px yellow top border, safe-area padding, body scroll locked while open. Sections: links (chevron rows), services (rows 60px min, 3px yellow left border, 44px icon box; hover/focus tints yellow, icon turns yellow, 2px yellow focus outline), and dispatch (stacked full-width phone buttons). Each tap closes the drawer.

## Accessibility
Triggers are `<button>`s with `aria-expanded`, `aria-controls`, `aria-haspopup`; click toggles, hover opens. Panels are labelled by their trigger (`aria-labelledby`). Escape closes the mega and the drawer. Phone buttons have `aria-label="Call {name} at {number}"`. Decorative chevrons and numbers are `aria-hidden`.

## Reusable pieces (components/design-library)
- `MegaPanelCard`: the service card with the rollover (uses the header's own `.gl-mega-card*` classes, so it stays in sync).
- `MegaPanelShell`: the panel look as a page section (photo field, scrim, 3px yellow top, glass intro box + card grid).
- `MegaLinkList`: a Company column with the growing yellow dash.
- The dispatch band can be reused with `.gl-mega-dispatch` + `<DispatchOwnerPhoneButtons variant="mega" />`.
