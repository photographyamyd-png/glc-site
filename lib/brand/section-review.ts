/**
 * Amy's section review (2026-12-09): every live section pattern, her pick and note,
 * where the real section lives, and what was fixed. The guide at
 * /sandbox/design-library/brand/sections/ renders each one from the live page itself.
 */
export type Pick = "keep" | "fix" | "drop";
export type SectionPattern = {
  code: string;
  group: string;
  name: string;
  pick: Pick;
  amyNote?: string;
  /** Live page that shows it, and how to find it there ("#id", "h:Heading", "header", "footer"). */
  path: string;
  target: string;
  usedOn: string;
  file: string;
  /** What changed for the guide, or what is still to do at page rollout. */
  fix?: string;
  done?: boolean;
};

const F = "/services/foundations-civil-infrastructure/";
const HA = "/services/hauling-site-clearing-logistics/";
const GR = "/services/site-preparation-grading/";
const EX = "/services/excavation-site-preparation/";
const DR = "/services/drainage-hardscaping/";
const SN = "/services/snow-removal/";

export const SECTION_PATTERNS: SectionPattern[] = [
  { code: "N1", group: "Site-wide", name: "Header, utility bar and mega menu", pick: "fix", path: "/", target: "header", usedOn: "Every page", file: "components/layout/glc-recovered-site-header.tsx", fix: "Midland removed from the utility bar and menu text; menu all caps one weight (X14).", done: true },
  { code: "N2", group: "Site-wide", name: "Footer", pick: "fix", path: GR, target: "footer", usedOn: "Every page", file: "components/layout/site-footer-next-clone.tsx", fix: "Towns limited to Barrie, Orillia and Simcoe County.", done: true },
  { code: "H1", group: "Heroes", name: "Homepage hero, three-line headline over photo", pick: "fix", amyNote: "Shorten sub headings content", path: "/", target: "#hero", usedOn: "Home", file: "components/home/HomeHeroSection.tsx" },
  { code: "H2", group: "Heroes", name: "Service hero with video and three-line headline", pick: "fix", path: EX, target: "#hero", usedOn: "Excavation, Foundations, Drainage", file: "components/ui/ThreeActHeadline.tsx + page templates", fix: "At rollout: one shared version for every service page (replaces H5 on Grading)." },
  { code: "H3", group: "Heroes", name: "Layered hero with photo planes", pick: "fix", path: HA, target: "#overview", usedOn: "Hauling", file: "components/glc-dna/sections/hero-section.tsx", fix: "At rollout: unconfirmed stat numbers replaced with confirmed facts." },
  { code: "H4", group: "Heroes", name: "Snow hero with video", pick: "fix", path: SN, target: "#chapter-hero", usedOn: "Snow", file: "components/templates/CommercialSnowPage.tsx", fix: "At rollout: headline styled like H2, banned timing claim removed." },
  { code: "S1", group: "Service cards", name: "Services bento with tabs; numbered timeline on phone", pick: "fix", amyNote: "Create both options and in light or dark theme", path: "/", target: "#services", usedOn: "Home, Services index", file: "components/ground-level/GLFeaturedServicesBento.tsx" },
  { code: "S2", group: "Service cards", name: "Dark numbered service grid with icons", pick: "fix", amyNote: "Keep but create smaller versions as well for multi purpose use as well as dark or light versions", path: F, target: "#glc-dna-services", usedOn: "Foundations, Hauling", file: "components/glc-dna/sections/services-grid-section.tsx" },
  { code: "S3", group: "Service cards", name: "Related services photo cards", pick: "fix", path: GR, target: "#related-services", usedOn: "Grading, Excavation, Drainage, Hauling", file: "ServicePageTemplate / GradingConversionLane", fix: "At rollout: one 'Other services' band, 3 cards, photo zoom." },
  { code: "S4", group: "Service cards", name: "Capability rows with thumbnails", pick: "fix", amyNote: "Alternate dark to light or add a section background graphic to offset the plain white style", path: "/", target: "#capabilities", usedOn: "Home", file: "components/ground-level/home-copy-lab/HomeCapabilityBentoSection.tsx" },
  { code: "A1", group: "Story and value", name: "About split with watermark and stat badge", pick: "fix", path: "/", target: "#about", usedOn: "Home, Hauling", file: "components/ground-level/GLWhoWeServe.tsx", fix: "At rollout: badge shows a confirmed fact only." },
  { code: "A2", group: "Story and value", name: "Problem band", pick: "fix", path: "/", target: "#agitator", usedOn: "Home, Grading, Excavation, Drainage, Snow", file: "components/ground-level/home-copy-lab/HomeAgitatorSection.tsx", fix: "At rollout: this home version becomes the one problem band." },
  { code: "A3", group: "Story and value", name: "Why-choose list with ghost numbers", pick: "keep", path: F, target: "#why", usedOn: "Foundations, Hauling", file: "components/glc-dna/sections/why-section.tsx" },
  { code: "A4", group: "Story and value", name: "Process with left panel and big step counter", pick: "keep", path: F, target: "#glc-dna-process", usedOn: "Foundations, Hauling", file: "components/glc-dna/sections/process-section.tsx" },
  { code: "A5", group: "Story and value", name: "Animated stats band", pick: "fix", path: F, target: "#stats", usedOn: "Foundations", file: "components/glc-dna/sections/stats-section.tsx", fix: "At rollout: confirmed facts only." },
  { code: "A6", group: "Story and value", name: "Solution split: text with photos", pick: "fix", path: GR, target: "#grading-solution", usedOn: "Grading, Excavation", file: "GradingConversionLane / ExcavationSitePreparationArticle", fix: "At rollout: one light and one dark version." },
  { code: "A8", group: "Story and value", name: "Intro value with sticky side panel", pick: "fix", path: DR, target: "#intro-value", usedOn: "Drainage", file: "components/templates/DrainageHardscapingPage.tsx (iv1)", fix: "At rollout: shared with A6." },
  { code: "A9", group: "Story and value", name: "Dark 6-card service grid with rotated watermark", pick: "fix", path: DR, target: "#drainage-services", usedOn: "Drainage", file: "components/templates/DrainageHardscapingPage.tsx", fix: "At rollout: card style shared with S2." },
  { code: "A11", group: "Story and value", name: "Trust band: why choose, licensed and insured", pick: "fix", amyNote: "Compress and shorten", path: DR, target: "h:Why Choose Ground Level", usedOn: "Drainage", file: "components/templates/DrainageHardscapingPage.tsx" },
  { code: "P1", group: "Proof", name: "Before and after drag slider", pick: "keep", path: "/", target: "#proof", usedOn: "Home, Grading, Drainage", file: "components/ground-level/home-copy-lab/HomeProofBeforeAfter.tsx" },
  { code: "P2", group: "Proof", name: "CTV feature with video card", pick: "keep", path: SN, target: "#chapter-authority", usedOn: "Snow", file: "components/templates/commercial-snow/CommercialSnowCtvAuthorityBlock.tsx" },
  { code: "P4", group: "Proof", name: "Field proof videos and document cards", pick: "fix", amyNote: "Introduce more depth or dark to light styling in section", path: SN, target: "#chapter-proof", usedOn: "Snow", file: "components/templates/CommercialSnowPage.tsx" },
  { code: "P5", group: "Proof", name: "Snow services glass grid with accordion", pick: "fix", amyNote: "Too many, too much, too busy and too dark", path: SN, target: "#chapter-services", usedOn: "Snow", file: "components/templates/CommercialSnowPage.tsx" },
  { code: "P6", group: "Proof", name: "Site-flow tabs with map panel", pick: "keep", path: SN, target: "#chapter-coverage", usedOn: "Snow", file: "components/templates/CommercialSnowPage.tsx" },
  { code: "C1", group: "Calls to action", name: "Video reel CTA band", pick: "fix", amyNote: "Excellent but the phone section to the right seems out of shape and size in its box", path: "/", target: "#cta-band", usedOn: "Home", file: "components/ground-level/home-copy-lab/HomeFinalCtaSection.tsx" },
  { code: "C2", group: "Calls to action", name: "Diagonal dark CTA with phone", pick: "keep", path: F, target: "#cta-band", usedOn: "Foundations, Hauling", file: "components/glc-dna/sections/cta-band-section.tsx" },
  { code: "C3", group: "Calls to action", name: "Light CTA with call and text buttons", pick: "fix", path: GR, target: "#mid-cta", usedOn: "Grading, Excavation", file: "GradingConversionLane / ExcavationSitePreparationArticle", fix: "At rollout: one light version (Excavation's full-yellow version retired)." },
  { code: "C5", group: "Calls to action", name: "Quote form band", pick: "fix", path: F, target: "h:Get a Foundation Quote", usedOn: "Foundations, Contact", file: "components/foundations/FoundationsHubQuoteForm.tsx / app/contact/page.tsx", fix: "At rollout: one form style, light and dark." },
  { code: "L1", group: "Coverage", name: "Dark coverage band", pick: "keep", path: HA, target: "#glc-dna-coverage", usedOn: "Hauling", file: "components/glc-dna/sections/coverage-section.tsx" },
  { code: "L2", group: "Coverage", name: "Light service-area panel", pick: "fix", path: GR, target: "#service-area", usedOn: "Grading", file: "GradingConversionLane / ServicePageTemplate", fix: "At rollout: light twin of L1." },
  { code: "L3", group: "Coverage", name: "Local coverage link list", pick: "fix", path: "/", target: "#local-excavation", usedOn: "Home, Excavation, Foundations, Services index", file: "components/ground-level/home-copy-lab/HomeLocalExcavationLinks.tsx", fix: "At rollout: one list, Barrie, Orillia and Simcoe County only." },
  { code: "F1", group: "FAQ", name: "FAQ accordion with side intro", pick: "keep", path: "/", target: "#home-faq", usedOn: "Home, Drainage", file: "components/ground-level/home-copy-lab/HomeSeoFaqSection.tsx", fix: "At rollout: 5 questions per page (R4)." },
  { code: "F2", group: "FAQ", name: "Dark FAQ cards with ghost numbers", pick: "keep", path: HA, target: "#faq", usedOn: "Hauling", file: "components/services/hauling/HaulingFaqServiceGridSection.tsx" },
  { code: "Q1", group: "Other pages", name: "About page", pick: "fix", path: "/about/", target: "#about-company", usedOn: "About", file: "app/about/page.tsx", fix: "At rollout: rebuilt from A1, A3 and A5." },
  { code: "Q2", group: "Other pages", name: "Services index header", pick: "fix", path: "/services/", target: "#services-overview", usedOn: "Services index", file: "app/services/page.tsx", fix: "At rollout: uses the H2 hero." },
];

export const DROPPED_PATTERNS = [
  { code: "H5", name: "Plain light hero, no photo (Grading)", replacedBy: "H2" },
  { code: "A7", name: "Photo strip gallery", replacedBy: "nothing" },
  { code: "A10", name: "Long article sections with tabs", replacedBy: "resources articles (R12)" },
  { code: "P3", name: "Live tracking dashboard", replacedBy: "nothing" },
  { code: "P7", name: "Specs and compliance tabs", replacedBy: "resources article (R12)" },
  { code: "C4", name: "Dark photo CTA strips", replacedBy: "C2" },
  { code: "L4", name: "Areas we serve with photo", replacedBy: "L1" },
  { code: "F3", name: "Long technical specs and project FAQ", replacedBy: "F1 (5 questions) + resources articles" },
];
