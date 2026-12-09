import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CountUp, Replay, RevealOnView } from "@/components/brand/guide/client";
import { ScaledFrame } from "@/components/brand/guide/ScaledFrame";
import { GuideGroup, GuideToc, Specimen } from "@/components/brand/guide/Specimen";
import { GLHomeCopyLab } from "@/components/ground-level/home-copy-lab/GLHomeCopyLab";
import { MotifParallaxLayer } from "@/components/motifs/GlcMotifs";
import { CtvVideo } from "@/components/snow/CtvVideo";
import { BackgroundLoopVideo } from "@/components/ui/BackgroundLoopVideo";
import { btn, glc, tone } from "@/lib/brand/glc-brand";
import { GLC_PROJECT_REEL_LOOP } from "@/lib/site/brand-media";
import { FOUNDATIONS_SUB_SLUGS } from "@/lib/site/foundations-civil-infrastructure-content";
import { buildPageMetadata } from "@/lib/site/metadata";
import { ALL_SERVICES, getAllLocationDefs } from "@/lib/site/registry";
import { getResourceSlugs } from "@/lib/site/resources-content";
import { SNOW_HUB_HERO_LOOP_VIDEO, SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export const metadata: Metadata = buildPageMetadata({
  title: "Live site inventory | Brand guide | Sandbox",
  description: "Every live route and the real components it renders. Not indexed.",
  path: "/sandbox/design-library/brand/live/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return process.env.NODE_ENV === "production" && process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" && !isVercelPreview;
}

type Route = { code: string; path: string; name: string; template: string; brand: string };

function serviceTemplate(slug: string): string {
  if (slug === "excavation-site-preparation") return "components/templates/ExcavationSitePreparationPage.tsx";
  if (slug === "drainage-hardscaping") return "components/templates/DrainageHardscapingPage.tsx";
  if (slug === "foundations-civil-infrastructure") return "components/templates/FoundationsCivilInfrastructureHubPage.tsx";
  if (slug === "snow-removal") return "app/services/snow-removal/page.tsx + components/snow/* (snow-only)";
  if (slug === "hauling-site-clearing-logistics") return "components/templates/ServicePageTemplate.tsx → services/hauling/HaulingGlcDnaLane (glc-dna sections, library H1–H11)";
  return "components/templates/ServicePageTemplate.tsx";
}

function buildRoutes(): Route[] {
  const r: Omit<Route, "code">[] = [
    { path: "/", name: "Homepage", template: "components/ground-level/home-copy-lab/GLHomeCopyLab.tsx", brand: "S1 hero, C13, C8, S10, Q" },
    { path: "/about/", name: "About", template: "components/templates/MarketingPageShell.tsx", brand: "S2, C1" },
    { path: "/contact/", name: "Contact", template: "MarketingPageShell + components/contact/ContactLeadForm.tsx", brand: "F1–F6" },
    { path: "/services/", name: "Services index", template: "components/ground-level/GLFeaturedServicesBento.tsx + seo/ServicesIndexGeoChips", brand: "L5, C12, I5" },
    ...ALL_SERVICES.map((s) => ({ path: `/services/${s.slug}/`, name: s.title, template: serviceTemplate(s.slug), brand: "S1–S10" })),
    ...FOUNDATIONS_SUB_SLUGS.map((s) => ({ path: `/services/foundations-civil-infrastructure/${s}/`, name: `Foundations: ${s}`, template: "components/templates/FoundationsCivilInfrastructureSubPage.tsx", brand: "S2, Q1" })),
    ...getAllLocationDefs().map((l) => ({ path: `/locations/${l.slug}/`, name: l.title, template: "components/templates/LocationPageTemplate.tsx or components/snow/SnowLocationPage.tsx (snow towns)", brand: "S1, Q1, N6" })),
    { path: "/resources/", name: "Resources", template: "app/resources/page.tsx", brand: "C1, T7" },
    ...getResourceSlugs().map((s) => ({ path: `/resources/${s}/`, name: `Resource: ${s}`, template: "app/resources/[slug]/page.tsx", brand: "T1–T8, M4" })),
    { path: "/privacy/", name: "Privacy", template: "app/privacy/page.tsx", brand: "T5–T8" },
    { path: "/terms/", name: "Terms", template: "app/terms/page.tsx", brand: "T5–T8" },
  ];
  return r.map((x, i) => ({ ...x, code: `R${i + 1}` }));
}

const HEROES = [
  { code: "H-1", path: "/", name: "Homepage: From Concept to Creation (GLHero, three-act, reveal choreography, metrics + coverage cluster)" },
  { code: "H-2", path: "/services/hauling-site-clearing-logistics/", name: "Hauling (glc-dna hero-section, library H1)" },
  { code: "H-3", path: "/services/excavation-site-preparation/", name: "Excavation (ExcavationSitePreparationPage)" },
  { code: "H-4", path: "/services/drainage-hardscaping/", name: "Drainage and hardscaping (DrainageHardscapingPage)" },
  { code: "H-5", path: "/services/foundations-civil-infrastructure/", name: "Foundations hub (FoundationsCivilInfrastructureHubPage)" },
  { code: "H-6", path: "/services/site-preparation-grading/", name: "Grading (ServicePageTemplate)" },
  { code: "H-7", path: "/services/snow-removal/", name: "Snow removal (SnowHero, snow-only; this branch's preview version)" },
  { code: "H-8", path: "/about/", name: "About (MarketingPageShell)" },
] as const;

const HOME_SECTIONS = [
  ["P1", "#hero", "Hero", "components/ground-level/GLHero.tsx"],
  ["P2", "#services", "Marquee + featured services bento", "glc-sections/GLMarqueeBand.tsx, ground-level/GLFeaturedServicesBento.tsx"],
  ["P3", "#services-about-divider", "Services / about divider", "home-copy-lab/CopyLabServicesAboutDivider.tsx"],
  ["P4", "#about", "Who we serve", "ground-level/GLWhoWeServe.tsx"],
  ["P5", "#agitator", "Agitator", "home-copy-lab/HomeAgitatorSection.tsx"],
  ["P6", "#capabilities", "Capability rows (library C1)", "home-copy-lab/HomeCapabilityBentoSection.tsx"],
  ["P7", "#proof", "Proof before / after", "home-copy-lab/HomeProofBeforeAfter.tsx"],
  ["P8", "#cta-band", "Final CTA band", "home-copy-lab/HomeFinalCtaSection.tsx"],
  ["P9", "#local-excavation", "Local excavation links", "home-copy-lab/HomeLocalExcavationLinks.tsx"],
  ["P10", "#home-faq", "Home FAQ (with #why, #process, #coverage)", "home-copy-lab/HomeSeoFaqSection.tsx"],
] as const;

const TOC = [
  { id: "g-r", label: "R Routes" },
  { id: "g-h", label: "H Heroes" },
  { id: "g-v", label: "V Videos" },
  { id: "g-k", label: "K Motion" },
  { id: "g-w", label: "W Whole pages" },
  { id: "g-p", label: "P Homepage" },
] as const;

/**
 * Live-site inventory for the brand guide: every route, the components it renders, and the real
 * components running (homepage in place; other pages in scaled iframes). Live pages are not changed.
 */
export default function BrandLivePage() {
  if (sandboxHidden()) notFound();
  const routes = buildRoutes();

  return (
    <div className="glc-brand bg-[color:var(--glc-canvas)] pt-[var(--site-header-offset)] text-[color:var(--glc-ink)]">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {/* eslint-disable-next-line @next/next/no-page-custom-font -- brand fonts load on the guide only until the site-wide rollout */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Condensed:wght@600;700&display=swap" precedence="default" />

      <header className="glc-band-dark glc-on-dark">
        <div className="glc-container">
          <div className="glc-spine">
            <p className="glc-eyebrow text-white">Brand guide · part 2</p>
            <p className="glc-h2 mt-2 text-white">
              <span>Live site inventory</span> <span>real components, every page</span>
            </p>
          </div>
          <p className="glc-lede mt-5 text-white/90">
            What is live today (main branch), so nothing is lost when pages move to the brand system. Live components exist in one tone; their light and dark brand versions are in part 1 (codes in the Brand column).
            The header at the top of this page is the real one: hover Services and Company for the live mega menu rollovers and transitions; scroll for the scrolled state.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/sandbox/design-library/brand/" className={btn("primary", "md")}>Part 1: brand system</a>
            <a href="/sandbox/design-library/hauling/" className={btn("secondary", "md")}>Hauling sections H1–H11 (live components)</a>
          </div>
        </div>
      </header>

      <GuideToc groups={TOC} />

      {/* R ROUTES */}
      <GuideGroup id="g-r" letter="R" title="Every live route" intro="Route → template / component files → matching brand-guide codes. Generated from the registry, so new pages appear here automatically.">
        <div className="overflow-x-auto bg-white px-4 py-6 sm:px-8">
          <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b-4 border-[color:var(--glc-yellow)]">
                {["Code", "Route", "Page", "Template / components", "Brand"].map((h) => (
                  <th key={h} scope="col" className="glc-eyebrow py-3 pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.path} className="border-b border-[color:var(--glc-line)] align-top">
                  <td className="py-2 pr-4 font-semibold">{r.code}</td>
                  <td className="py-2 pr-4"><a className="glc-link font-mono text-[13px]" href={r.path}>{r.path}</a></td>
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4 font-mono text-[12px] text-[color:var(--glc-muted-light)]">{r.template}</td>
                  <td className="py-2 pr-4 text-[13px]">{r.brand}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="glc-small mt-4 text-[color:var(--glc-muted-light)]">Shared on every route: N1 header (components/ui/SiteHeader.tsx), N2/N3 mega menus, N4 mobile drawer, N5 footer (components/layout/site-footer-next-clone.tsx), GrainOverlay.</p>
        </div>
      </GuideGroup>

      {/* H HEROES */}
      <GuideGroup id="g-h" letter="H" title="Every page hero, side by side" intro="The real pages, running, at 1440px wide (scaled to fit). Video, reveal choreography and header all live. Brand equivalent: S1 in part 1.">
        <div className="grid gap-8 bg-white px-4 py-8 sm:px-8 lg:grid-cols-2">
          {HEROES.map((h) => (
            <div key={h.code} className="min-w-0">
              <p className="mb-2 flex flex-wrap items-baseline gap-2">
                <span className="bg-[color:var(--glc-yellow)] px-2 py-0.5 font-[family-name:var(--glc-font-condensed)] text-[14px] font-bold">{h.code}</span>
                <span className="glc-small font-medium">{h.name}</span>
              </p>
              <ScaledFrame src={h.path} title={`${h.name} hero`} width={1440} height={900} />
            </div>
          ))}
        </div>
      </GuideGroup>

      {/* V VIDEOS */}
      <GuideGroup id="g-v" letter="V" title="Videos" intro="Every video in use, with its real scrim, overlay and poster.">
        <Specimen code="V1" title="Snow hero loop (BackgroundLoopVideo + left-weighted scrim)" token="components/ui/BackgroundLoopVideo.tsx · lib/site/snow-removal-media.ts SNOW_HUB_HERO_LOOP_VIDEO" source="Snow page hero (snow-only)" single="dark">
          {() => (
            <div className="relative aspect-video overflow-hidden">
              {SNOW_HUB_HERO_LOOP_VIDEO ? (
                <BackgroundLoopVideo src={SNOW_HUB_HERO_LOOP_VIDEO.src} posterSrc={SNOW_HUB_PAGE_IMAGES.hero.src} posterAlt={SNOW_HUB_PAGE_IMAGES.hero.alt} ariaLabel={SNOW_HUB_PAGE_IMAGES.hero.alt} decorative={false} preload="none" deferVideoMount showOverlay posterSizes="50vw" imageClassName="object-cover" />
              ) : null}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(10_12_11/0.9)_0%,rgb(10_12_11/0.55)_45%,rgb(10_12_11/0.05)_100%)]" />
            </div>
          )}
        </Specimen>
        <Specimen code="V2" title="Project reel loop (homepage / CTA backgrounds)" token="lib/site/brand-media.ts GLC_PROJECT_REEL_LOOP · ambient playback 0.35×" source="Homepage + CTA bands" single="dark">
          {() => (
            <div className="relative aspect-video overflow-hidden">
              <BackgroundLoopVideo src={GLC_PROJECT_REEL_LOOP.src} posterSrc={GLC_PROJECT_REEL_LOOP.posterSrc} posterAlt={GLC_PROJECT_REEL_LOOP.ariaLabel} ariaLabel={GLC_PROJECT_REEL_LOOP.ariaLabel} decorative={false} preload="none" deferVideoMount showOverlay posterSizes="50vw" imageClassName="object-cover" />
            </div>
          )}
        </Specimen>
        <Specimen code="V3" title="CTV segment player (live version, with yellow plate)" token="components/snow/CtvVideo.tsx variant=framed" source="Snow page CTV (snow-only). Brand version without the 'Record-breaking' overlay: I3 in part 1." single="dark">
          {() => <CtvVideo variant="framed" />}
        </Specimen>
      </GuideGroup>

      {/* X MOTION */}
      <GuideGroup id="g-k" letter="K" title="Motion and interaction demos" intro="Each demo replays. Timing tokens noted. With reduce-motion turned on, everything shows in its final state.">
        <Specimen code="K1" title="Hero-stage staggered reveal" token=".hero-stage · eyebrow 0.4s · act 1 0.5s · act 2 0.72s · act 3 0.88s · caption 1.15s · rule 1.2s · CTA row 1.9s · ease var(--ease)" source="app/globals.css hero choreography · homepage + snow heroes" single="dark">
          {() => (
            <Replay>
              <div className="hero-stage relative overflow-hidden bg-[color:var(--glc-ink)] p-6 sm:p-10">
                <p className="hero-eyebrow eyebrow text-white">Commercial construction · Simcoe County</p>
                <p className="three-act-headline mt-3 font-serif uppercase" style={{ minHeight: 0, fontSize: "clamp(40px,6vw,84px)" }}>
                  <span className="three-act-line1 hero-act block">From concept</span>
                  <span className="three-act-line2 hero-act block">to</span>
                  <span className="three-act-line3 hero-act block">creation</span>
                </p>
                <div className="hero-caption mt-5 max-w-[40ch] text-white/90">Caption fades in after the headline.</div>
                <div className="hero-rule mt-4 h-1 w-40 bg-[color:var(--y)]" />
                <div className="hero-cta-row mt-6">
                  <span className="cta-hero-fill inline-flex min-h-12 items-center px-6 text-xs font-semibold uppercase tracking-[0.12em]">Get a quote</span>
                </div>
              </div>
            </Replay>
          )}
        </Specimen>
        <Specimen code="K2" title="Scroll reveal (view-reveal-up)" token=".view-reveal · 0.65s cubic-bezier(0.16,1,0.3,1) · 16px rise · scroll-driven (entry 5% → cover 28%)" source="app/globals.css · service pages" single="light" note="Scroll the page to see each card rise.">
          {() => (
            <div className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="view-reveal glc-card p-6 text-[14px]">Card {n}</div>
              ))}
            </div>
          )}
        </Specimen>
        <Specimen code="K3" title="Intersection reveal (glc-dna .reveal → .visible)" token="0.6s ease-expo · 28px rise · steps of 0.1s" source="components/glc-dna/hooks/use-reveal.ts · hauling + homepage cards" single="light">
          {() => (
            <Replay>
              <div className="grid gap-4 sm:grid-cols-4">
                {[0, 0.1, 0.2, 0.3].map((d) => (
                  <RevealOnView key={d} delay={d}>
                    <div className="glc-card p-6 text-[14px]">Delay {d}s</div>
                  </RevealOnView>
                ))}
              </div>
            </Replay>
          )}
        </Specimen>
        <Specimen code="K4" title="Count-up numerals" token="StatCellAnimated · 1800ms ease-out cubic · starts when visible" source="components/glc-dna/ui/stat-cell-animated.tsx · hauling H1 stats, homepage stats" single="dark">
          {() => (
            <Replay>
              <div className="grid grid-cols-3 gap-6">
                <p className="glc-stat text-white"><CountUp to={24} suffix="/7" /></p>
                <p className="glc-stat text-white"><CountUp to={9} suffix="+ yrs" /></p>
                <p className="glc-stat text-white"><CountUp to={100} suffix="%" /></p>
              </div>
            </Replay>
          )}
        </Specimen>
        <Specimen code="K5" title="Button physics (live classes)" token=".cta-hero-fill / .cta-pop hover translateY(-2px) + deeper shadow · active back to 0 · arrow link gap 8 → 14px" source="app/globals.css · all pages">
          {(t) => (
            <div className="flex flex-wrap gap-3">
              <a href="#" className="cta-hero-fill inline-flex min-h-12 items-center px-6 text-xs font-semibold uppercase tracking-[0.12em]">.cta-hero-fill</a>
              <a href="#" className="cta-pop inline-flex min-h-12 items-center px-6 text-xs font-semibold uppercase tracking-[0.12em]">.cta-pop</a>
              <a href="#" className={`${glc.arrowLink} ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`}>Arrow nudge →</a>
            </div>
          )}
        </Specimen>
        <Specimen code="K6" title="Card hover: lift, yellow border, photo zoom" token="translateY(-4px) 200ms · border to yellow · image scale 1.04–1.06 over 500–700ms" source="Homepage capability rows (P6), services bento, coverage panels" single="light" note="Hover the cards in P2 / P6 below, or C3 / C8 / C13 in part 1.">
          {() => <a href="#p6" className={btn("secondary", "md", "light")}>Jump to P6 capability rows</a>}
        </Specimen>
        <Specimen code="K7" title="Parallax motif layers" token="MotifParallaxLayer · 12s / 16s / 20s alternate drifts" source="components/motifs/GlcMotifs.tsx" single="dark">
          {() => (
            <div className="h-48 overflow-hidden bg-[color:var(--glc-ink)]">
              <MotifParallaxLayer className="h-full w-full" />
            </div>
          )}
        </Specimen>
        <Specimen code="K8" title="Band transitions: seam and rail" token="light band 1px --g200 top seam · dark band 4px yellow top rail (snow) · shard divider (A7)" source="design-system.mdc §2" single="light">
          {() => (
            <div>
              <div className="h-24 bg-[color:var(--glc-canvas)] p-4 text-[13px]">Light band</div>
              <div className="h-24 border-t-4 border-[color:var(--glc-yellow)] bg-[color:var(--glc-ink)] p-4 text-[13px] text-white">Dark band, 4px yellow top rail</div>
              <div className="h-24 border-t border-[color:var(--g200)] bg-[color:var(--glc-canvas)] p-4 text-[13px]">Light band, 1px seam</div>
            </div>
          )}
        </Specimen>
        <Specimen code="K9" title="Mega menu open / close, header scrolled state, mobile drawer" token="glmc-panel-in 0.32s · glmc-item-in 0.42–0.48s staggered · close delay on mouse leave" source="components/layout/glc-recovered-site-header.tsx (live header on this page)" single="light">
          {() => <p className="glc-body">Use the real header above: hover Services or Company; scroll past 40px for the scrolled shadow; narrow the window below 1024px and tap ≡ for the drawer.</p>}
        </Specimen>
        <p className="bg-white px-4 py-4 text-[13px] text-[color:var(--glc-muted-light)] sm:px-8">Not found on any live page: pivot-expand reveals and width-expanding accordion rails (the 400/60px rail in design-system §1 is not in use today).</p>
      </GuideGroup>

      {/* W WHOLE PAGES */}
      <GuideGroup id="g-w" letter="W" title="Whole pages at 1440 and 390" intro="Scroll inside each frame. The phone frames are real 390px pages.">
        <div className="grid gap-10 bg-white px-4 py-8 sm:px-8">
          {[
            ["W1", "/", "Homepage"],
            ["W2", "/services/hauling-site-clearing-logistics/", "Hauling"],
            ["W3", "/services/excavation-site-preparation/", "Excavation"],
            ["W4", "/services/drainage-hardscaping/", "Drainage and hardscaping"],
            ["W5", "/services/foundations-civil-infrastructure/", "Foundations hub"],
            ["W6", "/about/", "About"],
            ["W7", "/contact/", "Contact"],
          ].map(([code, path, name]) => (
            <div key={code} className="grid gap-6 lg:grid-cols-[1fr_300px]">
              <div className="min-w-0">
                <p className="mb-2 flex items-baseline gap-2">
                  <span className="bg-[color:var(--glc-yellow)] px-2 py-0.5 font-[family-name:var(--glc-font-condensed)] text-[14px] font-bold">{code}</span>
                  <span className="glc-small font-medium">{name} · 1440</span>
                </p>
                <ScaledFrame src={path} title={`${name} desktop`} width={1440} height={1400} />
              </div>
              <div className="min-w-0">
                <p className="mb-2 glc-small font-medium">{name} · 390</p>
                <ScaledFrame src={path} title={`${name} phone`} width={390} height={844} />
              </div>
            </div>
          ))}
        </div>
      </GuideGroup>

      {/* P HOMEPAGE IN PLACE */}
      <GuideGroup id="g-p" letter="P" title="Homepage, running in place" intro="The real homepage components (GLHomeCopyLab) rendered below, unchanged. Each section keeps its live id; jump links:">
        <ul className="grid gap-1 bg-white px-4 py-5 sm:grid-cols-2 sm:px-8">
          {HOME_SECTIONS.map(([code, anchor, name, file]) => (
            <li key={code} id={code.toLowerCase()} className="text-[14px]">
              <a href={anchor} className="glc-link font-semibold">{code} {name}</a> <span className="font-mono text-[12px] text-[color:var(--glc-muted-light)]">{file}</span>
            </li>
          ))}
        </ul>
        <GLHomeCopyLab />
      </GuideGroup>
    </div>
  );
}
