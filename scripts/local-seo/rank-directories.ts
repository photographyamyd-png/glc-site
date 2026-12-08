/**
 * Rank discovered directory candidates for GLC citation priority.
 * Run: npm run seo:rank-directories
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DIRECTORY_TARGETS } from "./directories";
import type { DiscoveredDirectory } from "./discover-directories";

const DISCOVERED_PATH = join(process.cwd(), "seo", "discovered-directories.json");
const OUT_PATH = join(process.cwd(), "seo", "directory-candidates-ranked.md");

type RankedCandidate = DiscoveredDirectory & {
  score: number;
  recommendation: "add_to_registry" | "review" | "skip" | "already_in_registry";
  reasons: string[];
};

function scoreCandidate(c: DiscoveredDirectory): RankedCandidate {
  const reasons: string[] = [];
  let score = 0;

  if (c.inRegistry) {
    return {
      ...c,
      score: 0,
      recommendation: "already_in_registry",
      reasons: ["Already in directories.ts registry"],
    };
  }

  if (c.urlReachable === false) {
    reasons.push("URL unreachable during discovery check");
    score -= 20;
  } else if (c.urlReachable === true) {
    score += 10;
    reasons.push("URL reachable");
  }

  if (c.categoryFit === "high") {
    score += 30;
    reasons.push("High construction/excavation category fit");
  } else if (c.categoryFit === "medium") {
    score += 18;
    reasons.push("Medium category fit");
  } else {
    score += 5;
    reasons.push("Low category fit");
  }

  if (c.dofollowLikelihood === "high") {
    score += 20;
    reasons.push("Likely dofollow backlink");
  } else if (c.dofollowLikelihood === "medium") {
    score += 12;
    reasons.push("Possible dofollow backlink");
  } else if (c.dofollowLikelihood === "low") {
    score += 4;
    reasons.push("Low dofollow likelihood");
  }

  if (c.cost === "free") {
    score += 15;
    reasons.push("Free listing");
  } else if (c.cost === "membership") {
    score += 8;
    reasons.push("Membership may be required");
    score -= 5;
  } else if (c.cost === "paid") {
    score -= 10;
    reasons.push("Paid listing — lower priority");
  }

  if (c.loginRequired) {
    score -= 3;
    reasons.push("Login required (assisted agent workflow)");
  }

  const hostname = new URL(c.url).hostname;
  if (hostname.endsWith(".ca")) {
    score += 12;
    reasons.push("Canadian TLD");
  } else if (hostname.includes("canada") || c.name.toLowerCase().includes("canada")) {
    score += 8;
    reasons.push("Canada-focused platform");
  }

  score = Math.max(0, Math.min(100, score));

  let recommendation: RankedCandidate["recommendation"];
  if (score >= 55) recommendation = "add_to_registry";
  else if (score >= 35) recommendation = "review";
  else recommendation = "skip";

  return { ...c, score, recommendation, reasons };
}

function main(): void {
  if (!existsSync(DISCOVERED_PATH)) {
    console.error(`Missing ${DISCOVERED_PATH}. Run: npm run seo:discover-directories`);
    process.exit(1);
  }

  const data = JSON.parse(readFileSync(DISCOVERED_PATH, "utf8")) as {
    generatedAt: string;
    candidates: DiscoveredDirectory[];
  };

  const ranked = data.candidates
    .map(scoreCandidate)
    .sort((a, b) => b.score - a.score);

  const addToRegistry = ranked.filter((r) => r.recommendation === "add_to_registry");
  const review = ranked.filter((r) => r.recommendation === "review");
  const skip = ranked.filter((r) => r.recommendation === "skip");
  const inRegistry = ranked.filter((r) => r.recommendation === "already_in_registry");

  const lines: string[] = [
    "# Directory candidates — ranked for GLC",
    "",
    `Generated: ${new Date().toISOString()}`,
    `Source: \`seo/discovered-directories.json\` (${data.generatedAt})`,
    `Registry size: ${DIRECTORY_TARGETS.length} directories`,
    "",
    "## Summary",
    "",
    `| Bucket | Count |`,
    `|--------|-------|`,
    `| Add to registry (score ≥ 55) | ${addToRegistry.length} |`,
    `| Review (35–54) | ${review.length} |`,
    `| Skip (< 35) | ${skip.length} |`,
    `| Already in registry | ${inRegistry.length} |`,
    "",
    "## Top recommendations (add to registry)",
    "",
  ];

  for (const r of addToRegistry) {
    lines.push(
      `### ${r.name} (\`${r.id}\`) — score ${r.score}`,
      "",
      `- **Signup:** ${r.signupUrl}`,
      `- **Cost:** ${r.cost} | **Category fit:** ${r.categoryFit} | **Dofollow:** ${r.dofollowLikelihood}`,
      `- **Reasons:** ${r.reasons.join("; ")}`,
      r.notes ? `- **Notes:** ${r.notes}` : "",
      "",
    );
  }

  lines.push("## Review queue", "");
  for (const r of review) {
    lines.push(
      `- **${r.name}** (\`${r.id}\`) — score ${r.score}: ${r.signupUrl}`,
    );
  }

  lines.push("", "## Full ranked list", "", "| Score | ID | Platform | Recommendation |", "|------:|----|----------|----------------|");
  for (const r of ranked) {
    lines.push(`| ${r.score} | ${r.id} | ${r.name} | ${r.recommendation} |`);
  }

  writeFileSync(OUT_PATH, lines.filter((l) => l !== undefined).join("\n"));
  console.log(`\nRanked report written: ${OUT_PATH}`);
  console.log(`Add to registry: ${addToRegistry.length} | Review: ${review.length}\n`);
}

main();
