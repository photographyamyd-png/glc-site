---
name: SEO Local Ranking
overview: Finish GA4/admin setup, lock canonical domain to groundlevelcontracting.ca, strengthen Barrie/Orillia excavation pages, and build an automated local-SEO toolkit for Canada-wide directory listings and backlink outreach — minimizing manual copy-paste.
todos:
  - id: ga4-admin
    content: "Complete GA4 admin: Realtime verify, link Search Console, mark click_to_call/contact_navigation as conversions"
    status: pending
  - id: canonical-ca
    content: Fix content/site.json + citation script + tests to use https://groundlevelcontracting.ca as canonical origin
    status: pending
  - id: indexing-push
    content: Run push:indexing and GSC sitemap + manual request indexing for excavation geo URLs
    status: pending
  - id: barrie-geo-content
    content: Expand Barrie excavation location page with city-specific copy, FAQ, and SEO basement pattern
    status: pending
  - id: metadata-keywords
    content: Retune geo page titles/H1s for excavation barrie / barrie excavation query variants
    status: pending
  - id: marketing-redirects
    content: "Add next.config redirects: /services/excavation-barrie/ and excavation-orillia/ → geo pages"
    status: pending
  - id: local-seo-toolkit
    content: "Build NAP module + listing-pack generator + directory/backlink registry + CSV tracker (scripts/local-seo/)"
    status: pending
  - id: gbp-citations
    content: "Use generated listing pack to submit top-tier directories; log status in tracker CSV"
    status: pending
  - id: backlink-outreach
    content: "Work through local backlink targets (chambers, trade associations, partners) using outreach templates from toolkit"
    status: pending
  - id: orillia-parity
    content: Apply same geo page depth + resource article for Orillia excavation after Barrie ships
    status: pending
isProject: false
---

# SEO & Local Ranking — Next Steps

See full plan in Cursor plans; key addition: **Part D — Local directories & backlinks (automate what we can)**.

## Part D summary (new)

Most directory/chamber sites require human login — we cannot auto-submit everywhere. We **can** build a repo toolkit so each listing takes ~5 minutes of paste-and-submit instead of retyping NAP from scratch.

### We build in repo (`scripts/local-seo/`)

- **`lib/site/nap.ts`** — single NAP source (`.ca` canonical)
- **`npm run seo:listing-pack`** — markdown/JSON with NAP, 150/300/500-char descriptions, categories, service areas, deep links, image URLs
- **Directory registry** — Tier 1–4: GBP/Bing/Apple/YP/HomeStars → Ontario chambers → Canada-wide (Yelp, Cylex, Hotfrog, etc.) → trade verticals
- **Backlink registry** — chambers, OGCA-style orgs, suppliers, partners, resource outreach targets
- **`seo/listings-tracker.csv`** — pending / submitted / live / verified
- **Outreach email templates** in listing pack
- **Optional later:** `seo:verify-listings` to audit live URLs for NAP drift

### You still click submit (but we prep everything)

Tier 1 first: GBP, Bing, Apple, Yellow Pages CA, Canada411, HomeStars, Houzz.

Then Tier 2 local (Barrie/Orillia chambers, BBB, TrustedPros), Tier 3 Canada-wide batch (5/week), Tier 4 trade directories.

Backlinks: chamber memberships, partner/supplier reciprocal links, resource article outreach — templates provided, you send from your email.

### Weekly rhythm

- 2–3 directory submissions/week from tracker queue
- 1–2 backlink outreach touches/week
- Never re-type phone, address, or descriptions

Full detail: `seo_local_ranking_316e535f.plan.md` in Cursor plans folder.
