/**
 * Generate copy-paste listing pack for directory submissions.
 * Run: npm run seo:listing-pack
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  getListingCategories,
  getListingDescriptions,
  getGbpDescription,
  getGbpDescriptionFallback,
  getGbpDescriptionMaxLength,
  getListingImageUrls,
  getMoneyPageLinks,
  getNap,
} from "@/lib/site/nap";
import { getSiteUrl } from "@/lib/site/metadata";
import { DIRECTORY_TARGETS } from "./directories";
import { BACKLINK_TARGETS, OUTREACH_TEMPLATES } from "./backlink-targets";
import {
  TRACKER_PATH,
  getPendingDirectoryIds,
  migrateTrackerSchema,
  seedTrackerRows,
} from "./tracker";

function ensureTrackerCsv(): void {
  migrateTrackerSchema();

  const directoryEntries = DIRECTORY_TARGETS.map((d) => ({
    id: d.id,
    type: "directory" as const,
    platform: d.platform,
  }));

  const backlinkEntries = BACKLINK_TARGETS.map((b) => ({
    id: b.id,
    type: "backlink" as const,
    platform: b.name,
  }));

  seedTrackerRows([...directoryEntries, ...backlinkEntries]);
}

function main(): void {
  const nap = getNap();
  const desc = getListingDescriptions();
  const gbpDesc = getGbpDescription();
  const gbpFallback = getGbpDescriptionFallback();
  const gbpMaxLen = getGbpDescriptionMaxLength();
  const images = getListingImageUrls();
  const siteUrl = getSiteUrl();
  const categories = getListingCategories();
  const links = getMoneyPageLinks();

  ensureTrackerCsv();
  const pending = getPendingDirectoryIds();

  const pack = `# Ground Level Contracting — Listing Pack
Generated: ${new Date().toISOString()}
Website: ${siteUrl}

## NAP (use exactly on every listing)

Name:    ${nap.name}
Slogan:  ${nap.slogan}
Legal:   ${nap.legalName}
Phone:   ${nap.phone}
Email:   ${nap.email}
Address: ${nap.fullAddress}
Web:     ${nap.website}

## Descriptions

### Short (~150 chars)
${desc.short}

### Medium (~300 chars)
${desc.medium}

### Long (~500 chars)
${desc.long}

### Google Business Profile (${gbpMaxLen} chars max — use only on GBP)
${gbpDesc}

_Char count: ${gbpDesc.length} / ${gbpMaxLen}. Factual copy only — no phone, URLs, or promotional offers in this field._

**If Google rejects the description again**, use this shorter fallback (${gbpFallback.length} chars):

${gbpFallback}

**Do not include in GBP description:** phone numbers, website URLs, "free estimates," pricing, or repeated city+service keyword pairs.

## Categories (pick best match per platform)
${categories.map((c) => `- ${c}`).join("\n")}

## Service areas
${nap.areaServed.join(", ")}

## Deep links
${links.map((l) => `- ${l.label}: ${siteUrl}${l.path === "/" ? "/" : l.path}`).join("\n")}

## Images
- Logo/hero: ${images.hero}

---

## Next directories to submit (pending in tracker)
${pending
  .slice(0, 5)
  .map((id) => {
    const d = DIRECTORY_TARGETS.find((t) => t.id === id);
    return d ? `- [Tier ${d.tier}] ${d.platform}: ${d.signupUrl}` : `- ${id}`;
  })
  .join("\n") || "(tracker empty or all submitted)"}

Run \`npm run seo:pilot-session -- --id=canada411\` for a guided pilot workflow.

\`\`\`bash
npm run seo:next-listing
\`\`\`

---

## Outreach templates

### Chamber
${OUTREACH_TEMPLATES.chamberShort}

### Partner link
${OUTREACH_TEMPLATES.partnerLink}

### Resource pitch
${OUTREACH_TEMPLATES.resourcePitch}
`;

  const outPath = join(process.cwd(), "seo", "listing-pack.md");
  writeFileSync(outPath, pack);
  console.log(`\nListing pack written: ${outPath}`);
  console.log(`Tracker: ${TRACKER_PATH}`);
  console.log(`Registry: ${DIRECTORY_TARGETS.length} directories`);
  console.log(`Pending directories: ${pending.length}\n`);
}

main();
