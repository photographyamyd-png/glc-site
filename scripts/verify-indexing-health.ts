/**
 * Live indexing health checks (substitute for manual GSC pre-flight).
 * Run: SITE_URL=https://groundlevelcontracting.ca npm run seo:verify-indexing
 */
const APEX = (
  process.env.SITE_URL?.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://groundlevelcontracting.ca"
).replace(/\/$/, "");

const WWW = APEX.replace(/^https:\/\//, "https://www.");

const PRIORITY_PATHS = [
  "/",
  "/services/excavation-site-preparation/",
  "/locations/excavation-site-preparation-barrie-ontario/",
  "/locations/excavation-site-preparation-orillia-ontario/",
  "/contact/",
];

async function head(url: string): Promise<{ status: number; location?: string }> {
  const res = await fetch(url, { method: "HEAD", redirect: "manual" });
  return {
    status: res.status,
    location: res.headers.get("location") ?? undefined,
  };
}

async function main(): Promise<void> {
  console.log("\n=== GLC Indexing Health Check ===\n");
  console.log(`Apex: ${APEX}\n`);

  const sitemap = await head(`${APEX}/sitemap.xml`);
  console.log(`sitemap.xml     → ${sitemap.status}${sitemap.status === 200 ? " OK" : " FAIL"}`);

  const robots = await head(`${APEX}/robots.txt`);
  console.log(`robots.txt      → ${robots.status}${robots.status === 200 ? " OK" : " FAIL"}`);

  try {
    const wwwHome = await head(`${WWW}/`);
    const ok = wwwHome.status >= 301 && wwwHome.status <= 308;
    console.log(
      `www redirect    → ${wwwHome.status}${ok ? ` → ${wwwHome.location ?? "?"}` : " (fix www SSL/redirect in Vercel)"}`,
    );
  } catch (err) {
    console.log(`www redirect    → FAIL (${err instanceof Error ? err.message : err})`);
  }

  const homeRes = await fetch(`${APEX}/`);
  const homeHtml = await homeRes.text();
  const hasNoindex = /noindex/i.test(homeHtml);
  const canonical = homeHtml.match(/rel="canonical"\s+href="([^"]+)"/)?.[1];
  const gscVerify = homeHtml.includes("google-site-verification");

  console.log(`homepage        → ${homeRes.status}${hasNoindex ? " NOINDEX!" : " indexable"}`);
  console.log(`canonical       → ${canonical ?? "missing"}`);
  console.log(`GSC verify meta → ${gscVerify ? "present" : "missing"}`);

  console.log("\n--- Priority URLs (GSC URL Inspection) ---");
  for (const path of PRIORITY_PATHS) {
    const url = `${APEX}${path === "/" ? "/" : path}`;
    const r = await head(url);
    console.log(`  ${r.status} ${url}`);
  }

  console.log("\n--- Manual GSC steps ---");
  console.log(`1. Property: ${APEX}/`);
  console.log(`2. Sitemaps → submit: ${APEX}/sitemap.xml`);
  console.log("3. Pages → review Not indexed reasons");
  console.log("4. URL Inspection → Request indexing on priority URLs above\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
