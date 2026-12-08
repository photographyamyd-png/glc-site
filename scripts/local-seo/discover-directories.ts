/**
 * Discover Canada-relevant directory candidates for GLC citations.
 * Run: npm run seo:discover-directories
 *
 * Outputs seo/discovered-directories.json — review before merging into directories.ts.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { DIRECTORY_TARGETS } from "./directories";

export type DiscoveredDirectory = {
  id: string;
  name: string;
  url: string;
  signupUrl: string;
  categoryFit: "high" | "medium" | "low";
  dofollowLikelihood: "high" | "medium" | "low" | "unknown";
  loginRequired: boolean;
  cost: "free" | "paid" | "membership" | "unknown";
  notes: string;
  sourceQuery: string;
  inRegistry: boolean;
  urlReachable?: boolean;
  urlStatus?: number;
};

const SEED_QUERIES = [
  "excavation contractor directory Canada",
  "construction business listing Ontario",
  "free business directory Canada dofollow",
  "contractor citations Canada",
  "excavation contractor Barrie Ontario directory",
  "commercial contractor Simcoe County listing",
];

/** Curated candidates vetted for Canada + construction/excavation relevance. */
const CANDIDATE_SEEDS: Omit<
  DiscoveredDirectory,
  "inRegistry" | "urlReachable" | "urlStatus"
>[] = [
  {
    id: "411-ca",
    name: "411.ca",
    url: "https://www.411.ca",
    signupUrl: "https://www.411.ca/business/add",
    categoryFit: "high",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Major Canadian business directory; strong local search presence.",
    sourceQuery: "free business directory Canada dofollow",
  },
  {
    id: "canpages",
    name: "Canpages",
    url: "https://www.canpages.ca",
    signupUrl: "https://www.canpages.ca",
    categoryFit: "high",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Canadian yellow-pages style directory.",
    sourceQuery: "construction business listing Ontario",
  },
  {
    id: "profile-canada",
    name: "ProfileCanada",
    url: "https://www.profilecanada.com",
    signupUrl: "https://www.profilecanada.com/addbusiness.aspx",
    categoryFit: "high",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Business profile with category browsing.",
    sourceQuery: "contractor citations Canada",
  },
  {
    id: "ibegin",
    name: "iBegin",
    url: "https://www.ibegin.com",
    signupUrl: "https://www.ibegin.com/directory/add/",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Local business directory with Canada coverage.",
    sourceQuery: "free business directory Canada dofollow",
  },
  {
    id: "tupalo",
    name: "Tupalo",
    url: "https://www.tupalo.co",
    signupUrl: "https://www.tupalo.co/en/account/signup",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Local discovery platform; add Barrie/Orillia location.",
    sourceQuery: "excavation contractor directory Canada",
  },
  {
    id: "showmelocal",
    name: "ShowMeLocal",
    url: "https://www.showmelocal.com",
    signupUrl: "https://www.showmelocal.com/addbusiness.aspx",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "US/Canada local listings; construction categories available.",
    sourceQuery: "contractor citations Canada",
  },
  {
    id: "ezlocal",
    name: "EZlocal",
    url: "https://www.ezlocal.com",
    signupUrl: "https://www.ezlocal.com/addbusiness/",
    categoryFit: "medium",
    dofollowLikelihood: "low",
    loginRequired: true,
    cost: "free",
    notes: "Local citation; verify Canada address fields.",
    sourceQuery: "free business directory Canada dofollow",
  },
  {
    id: "find-open",
    name: "FindOpen",
    url: "https://ca.findopen.ca",
    signupUrl: "https://ca.findopen.ca",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Canada-focused open directory.",
    sourceQuery: "construction business listing Ontario",
  },
  {
    id: "kompass-ca",
    name: "Kompass Canada",
    url: "https://ca.kompass.com",
    signupUrl: "https://ca.kompass.com/register/",
    categoryFit: "high",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "B2B industrial directory; good for commercial excavation positioning.",
    sourceQuery: "excavation contractor directory Canada",
  },
  {
    id: "dnb-canada",
    name: "Dun & Bradstreet Canada",
    url: "https://www.dnb.com",
    signupUrl: "https://www.dnb.com/duns-number/get-a-duns.html",
    categoryFit: "medium",
    dofollowLikelihood: "low",
    loginRequired: true,
    cost: "free",
    notes: "D-U-N-S / business credit profile; citation value for B2B trust.",
    sourceQuery: "contractor citations Canada",
  },
  {
    id: "foursquare",
    name: "Foursquare",
    url: "https://foursquare.com",
    signupUrl: "https://foursquare.com/venue/add",
    categoryFit: "medium",
    dofollowLikelihood: "low",
    loginRequired: true,
    cost: "free",
    notes: "Location data syndication; service-area business model.",
    sourceQuery: "free business directory Canada dofollow",
  },
  {
    id: "alignable",
    name: "Alignable",
    url: "https://www.alignable.com",
    signupUrl: "https://www.alignable.com/biz",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Small business network; Ontario contractor communities.",
    sourceQuery: "construction business listing Ontario",
  },
  {
    id: "homeguide-ca",
    name: "HomeGuide Canada",
    url: "https://homeguide.com",
    signupUrl: "https://homeguide.com/pro",
    categoryFit: "high",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Contractor marketplace; excavation category.",
    sourceQuery: "excavation contractor directory Canada",
  },
  {
    id: "renovationfind",
    name: "RenovationFind",
    url: "https://www.renovationfind.com",
    signupUrl: "https://www.renovationfind.com/contractors/join",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Canadian contractor directory; site prep/excavation adjacent.",
    sourceQuery: "contractor citations Canada",
  },
  {
    id: "midland-chamber",
    name: "Midland-Penetanguishene & District Chamber of Commerce",
    url: "https://www.midlandchamber.com",
    signupUrl: "https://www.midlandchamber.com",
    categoryFit: "high",
    dofollowLikelihood: "high",
    loginRequired: true,
    cost: "membership",
    notes: "Local chamber backlink; membership may be required.",
    sourceQuery: "commercial contractor Simcoe County listing",
  },
  {
    id: "cca",
    name: "Canadian Construction Association",
    url: "https://www.cca-acc.com",
    signupUrl: "https://www.cca-acc.com",
    categoryFit: "high",
    dofollowLikelihood: "high",
    loginRequired: true,
    cost: "membership",
    notes: "National trade association; explore member/supplier directory.",
    sourceQuery: "construction business listing Ontario",
  },
  {
    id: "localsearch411",
    name: "LocalSearch411",
    url: "https://www.localsearch411.com",
    signupUrl: "https://www.localsearch411.com/add-your-business",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Free business listing with Canada support.",
    sourceQuery: "free business directory Canada dofollow",
  },
  {
    id: "n49",
    name: "n49",
    url: "https://www.n49.com",
    signupUrl: "https://www.n49.com",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Canadian local business directory.",
    sourceQuery: "construction business listing Ontario",
  },
  {
    id: "yalwa-ca",
    name: "Yalwa Canada",
    url: "https://www.yalwa.ca",
    signupUrl: "https://www.yalwa.ca",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Local directory with construction categories.",
    sourceQuery: "free business directory Canada dofollow",
  },
  {
    id: "tuugo-ca",
    name: "Tuugo Canada",
    url: "https://www.tuugo.ca",
    signupUrl: "https://www.tuugo.ca",
    categoryFit: "medium",
    dofollowLikelihood: "medium",
    loginRequired: true,
    cost: "free",
    notes: "Business directory with Ontario listings.",
    sourceQuery: "contractor citations Canada",
  },
];

async function checkUrl(url: string): Promise<{ ok: boolean; status?: number }> {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 405 || res.status === 403) {
      const getRes = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(8000),
      });
      return { ok: getRes.ok, status: getRes.status };
    }
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false };
  }
}

async function main(): Promise<void> {
  const registryIds = new Set(DIRECTORY_TARGETS.map((d) => d.id));
  const registryUrls = new Set(
    DIRECTORY_TARGETS.map((d) => new URL(d.signupUrl).hostname.replace(/^www\./, "")),
  );

  const discovered: DiscoveredDirectory[] = [];

  for (const seed of CANDIDATE_SEEDS) {
    const hostname = new URL(seed.url).hostname.replace(/^www\./, "");
    const inRegistry = registryIds.has(seed.id) || registryUrls.has(hostname);
    const check = await checkUrl(seed.url);

    discovered.push({
      ...seed,
      inRegistry,
      urlReachable: check.ok,
      urlStatus: check.status,
    });
  }

  const outPath = join(process.cwd(), "seo", "discovered-directories.json");
  const payload = {
    generatedAt: new Date().toISOString(),
    seedQueries: SEED_QUERIES,
    candidateCount: discovered.length,
    notInRegistry: discovered.filter((d) => !d.inRegistry).length,
    candidates: discovered,
  };

  writeFileSync(outPath, JSON.stringify(payload, null, 2));
  console.log(`\nDiscovered ${discovered.length} candidates → ${outPath}`);
  console.log(`Not yet in registry: ${payload.notInRegistry}`);
  console.log(`Seed queries: ${SEED_QUERIES.length}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
