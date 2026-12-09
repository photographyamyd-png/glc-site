# Snow removal page: handoff and working notes

Read this first in any new thread about `/services/snow-removal/`. It replaces scrolling back through old chats.
Keep it current: after each round, update **Current state**, add the preview to **Versions**, and move settled items out of **Open items**.

## How we work

- **Branch:** all snow work is on `seo/snow-hub-local`. Never push or merge to `main` without Amy's explicit OK.
- **Previews:** push the branch after every round without asking (Amy, 2026-12-09). Check the Vercel build is READY before sending the link.
- **Build check:** run `npx next build` (Turbopack, same as Vercel), not only `--webpack`.
- **Design library:** sections Amy likes but doesn't want on a page yet go in `components/design-library/` and show at `/sandbox/design-library/` (preview only, noindex). See `docs/design-library/README.md`.

## Guardrails (do not break)

- H1 stays "Commercial / snow removal / in Barrie & Orillia". No new routes or slugs.
- Areas: Barrie, Orillia, Simcoe County only. Never Innisfil, Wasaga or Midland.
- No client names (no Hydro One, no Tim Hortons). "Insured" with no amount. No invented facts.
- Confirmed facts: WSIB compliant, cameras on all equipment, GPS-logged visits, utility and national-brand clients (unnamed), in business at least 9-10 years.
- Keep the CTV "Record-breaking storm response" segment.
- No Review or AggregateRating schema. No hidden ranking copy.
- Phones verbatim: Terry (705) 619-4902 `tel:+17056194902`, Ramon (249) 989-2233 `tel:+12499892233`.
- Band order DLLDLDLD: never two dark sections next to each other. One H1, 8 FAQs matching the FAQ schema, no sideways scroll at 375/390/768/1440.
- Never use port 3015 locally.

## Current state (commit 4a51e75)

Version 3 layout (video hero, critical-sites block) plus:
- Roboto body text and Roboto Condensed card titles on the snow page only (`.type-trial-f2` in `app/globals.css`, fonts linked in `app/services/snow-removal/page.tsx`).
- Coverage section as three different panels (Barrie photo, Orillia white, Simcoe yellow) with the hauling rising-panel rollover, plus the GLC L-mark and stack lines in the right third (`components/snow/SnowAreas.tsx`).

Amy said this is **not** the version she liked overall. She is reviewing the versions below to pick parts from each.

## Versions (all previews still live; add `/services/snow-removal/`)

| # | What it is | Commit | Preview |
|---|---|---|---|
| 1 | Early revision, mobile polish | 64f54b1 | https://groundlevelcontractinglaunchmay6-1zjp4moe9.vercel.app |
| 2 | Bolder sections: service cards on yellow plates, big numbered process, town cards | 1f2c41a | https://groundlevelcontractinglaunchmay6-dmngjjp1z.vercel.app |
| 3 | Video hero, critical-sites block, one type and button system (Amy asked to return to this) | dd68dfe | https://groundlevelcontractinglaunchmay6-993bjefx4.vercel.app |
| 4 | Redesign Amy rejected as "basic and bla" (icon trust row, glass cards, photo tiles, connected circles) | bf634b8 | https://groundlevelcontractinglaunchmay6-gi3r14hwn.vercel.app |
| 5 | Layered version from the mockup: GLC layer stack, CTV offset plate, dark FAQ panel, staggered process | 8ef20d9 | https://groundlevelcontractinglaunchmay6-al1yp8xj0.vercel.app |
| 6 | Version 3 plus layered hero graphics (L-mark, stack lines, shard edge) | ea54397 | https://groundlevelcontractinglaunchmay6-pl1ot7nbk.vercel.app |
| 7 | Version 6 plus Roboto fonts | 0ccfd20 | https://groundlevelcontractinglaunchmay6-2yb972cx5.vercel.app |
| 8 | Version 3 plus Roboto fonts | 0500f17 | https://groundlevelcontractinglaunchmay6-ft2911j4t.vercel.app |
| 9 | Version 8 plus Coverage as 3 matching dark cards | 04be7a4 | https://groundlevelcontractinglaunchmay6-ckbbzbzov.vercel.app |
| 10 | Version 8 plus Coverage as 3 different panels | 23a5337 | https://groundlevelcontractinglaunchmay6-oj7i35vcz.vercel.app |
| 11 | Version 10 plus logo mark in Coverage (current) | 4a51e75 | https://groundlevelcontractinglaunchmay6-m6dtjbk8u.vercel.app |

To bring back a section from an older version: `git show <commit>:components/snow/<File>.tsx`.

## What Amy has said she likes and dislikes

- **Likes:** depth and layering from the other service pages (GLC L-mark, stack lines, shards, glass panels); the header mega menu; the hauling page (hero, rising-panel cards, motion); the homepage capability rows; the "Why choose" glass band and connected process band (kept in the library).
- **Dislikes:** flat or generic sections; three identical cards in a row; the version 4 redesign; the current body font (Source Sans 3) site-wide.
- **Fonts:** picked Oswald + Roboto (F2) to trial. Only on the snow page so far.

## Open items

- Amy's verdict on which parts to combine from versions 1-11.
- Whether Oswald + Roboto goes site-wide. If yes, self-host the fonts (Google fonts loaded at build time made Vercel builds fail intermittently).
- `industrialS` screenshot image (has a Windows taskbar) is still used in `lib/site/snow-commercial-landing-data.ts`; offer a swap.
- Small inline text links on the snow page are under 24px tap height (existed before this work).
- Delete the extra branch `preview/snow-layered-8ef20d9` once version 5 has been reviewed.

## Brand guide (2026-12-09): approve this before the snow rebuild

- Preview: https://groundlevelcontractinglaunchmay6-b4hlvhiod.vercel.app/sandbox/design-library/brand/ (system) and `/sandbox/design-library/brand/live/` (live-site inventory). Commits 563e39a, f063fc2, ee9e2cb, 757e3a9.
- Written mirror: `docs/brand/BRAND-GUIDE.md` (same numbers). `.cursor/rules/design-system.mdc` points to it as the target source of truth.
- **Choices panel (group X, 18 switches):** every contradiction on the live site is one switch, and flipping it restyles the whole guide. Amy has decided X1 Roboto, X2 Roboto Condensed, X4 48px H2, X5 yellow last line and X12 glass. The rest are proposals. "Copy my picks" gives a text list to paste back.
- Live-page motion demos are now K1–K9, so their codes don't clash with the choices.
- Decisions: one accent (ink plus spine on light bands, because yellow on light fails contrast); square glassmorphism; at most two plates per page; 12px floor. Fonts are on the guide pages only until rollout.
- Next: Amy picks, then the defaults are made permanent, then the snow page is rebuilt on `components/brand/`, then every other page is audited and updated.

### Update 2026-12-09 evening

- Amy approved all 18 style choices (X1–X18). They are locked in `lib/brand/choices.ts`, `docs/brand/BRAND-GUIDE.md` and `.cursor/rules/design-system.mdc`.
- The guide is now site-wide. Examples use all six services and photos from every service folder, and source lines name live pages first. The snow page is one source among many.
- New group R (content and structure rules) is waiting for Amy's picks. It covers sections per page, FAQs per page, cards, words, CTA bands, technical-spec sections, if/then rules and page templates for every page type, plus a PASS/FAIL table per page. Data: `lib/brand/content-rules.ts`.
- 45 new-variant items still need approve or reject.
- On the live inventory page, the routes group is now U (it was R).
