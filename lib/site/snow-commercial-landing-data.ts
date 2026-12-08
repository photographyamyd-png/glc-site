/**
 * Sandbox commercial snow landing — conversion wireframe copy and section data.
 * Live hub at /services/snow-removal/ is unaffected.
 */

import { COMMERCIAL_SNOW_FAQS } from "@/lib/site/commercial-snow-faqs";
import { SNOW_MEDIA, type SnowHubRaster } from "@/lib/site/snow-removal-media";

export const SNOW_LANDING_HERO = {
  eyebrow: "Commercial snow · Barrie & Simcoe County",
  h1: "Zero-tolerance snow removal for commercial properties",
  lede: "24/7 storm response across Barrie, Orillia, Innisfil, and Simcoe County — SLA-backed clearing for lots, docks, and pedestrian entries.",
  primaryCta: { label: "Get a Quote", href: "#quote" },
  secondaryCta: { label: "Call storm line", href: "tel:+17056194902" },
  trustStrip: [
    { label: "Licensed & insured" },
    { label: "GPS-logged dispatch" },
    { label: "Seasonal contracts" },
    { label: "24/7 monitoring" },
  ],
  formHeading: "Request a commercial quote",
  formSub: "Property managers and facility teams — tell us the site and we’ll scope an SLA.",
  formSubmit: "Send quote request",
} as const;

export const SNOW_LANDING_TRUST = {
  eyebrow: "Trusted by property teams",
  label: "Trusted by property managers across Simcoe County",
  propertyTypes: [
    { label: "Retail centers" },
    { label: "HOAs & plazas" },
    { label: "Medical campuses" },
    { label: "Industrial parks" },
    { label: "Office campuses" },
  ],
  badges: [
    { label: "Licensed" },
    { label: "Insured" },
    { label: "Bonded-ready" },
    { label: "Commercial-only" },
  ],
} as const;

export const SNOW_LANDING_SERVICES: readonly {
  title: string;
  body: string;
  href: string;
  image: SnowHubRaster;
}[] = [
  {
    title: "Parking lot plowing",
    body: "Loader- and plow-led clearing for retail, industrial, and campus lots.",
    href: "/services/snow-removal/#snow-service-01",
    image: SNOW_MEDIA.hubDefault,
  },
  {
    title: "Salting & de-icing",
    body: "Anti-icing, reactive de-ice, and refreeze revisit rules in your SLA.",
    href: "/services/snow-removal/#snow-service-02",
    image: SNOW_MEDIA.barrieRemoval2,
  },
  {
    title: "Sidewalks & entries",
    body: "Pedestrian routes, vestibules, and fire-access paths kept walkable.",
    href: "/services/snow-removal/#snow-service-01",
    image: SNOW_MEDIA.plazaParkside,
  },
  {
    title: "Roof snow removal",
    body: "Risk-managed roof loads when accumulation threatens structure or egress.",
    href: "/services/snow-removal/#snow-service-04",
    image: SNOW_MEDIA.industrial(3),
  },
  {
    title: "Snow hauling",
    body: "Off-site relocation when banks exhaust storage or block circulation.",
    href: "/services/snow-removal/#snow-service-03",
    image: SNOW_MEDIA.industrialG,
  },
  {
    title: "Ice management programs",
    body: "Documented ice control tied to triggers — not push-and-pray.",
    href: "/services/snow-removal/#snow-service-02",
    image: SNOW_MEDIA.industrialS,
  },
];

export const SNOW_LANDING_WHY = {
  eyebrow: "Why Ground Level",
  h2: "Built to beat the guy-with-a-truck competitor",
  points: [
    {
      title: "Guaranteed response times",
      body: "Written SLA windows after trigger — emergency tiers for storm nights.",
    },
    {
      title: "GPS-tracked dispatch + photo proof",
      body: "Time-stamped visits and documentation for insurers and portfolio PMs.",
    },
    {
      title: "Seasonal contracts with fixed pricing",
      body: "Budget certainty and reserved capacity before the first storm cycle.",
    },
    {
      title: "Dedicated account manager",
      body: "One escalation path for multi-site portfolios and opening-time priorities.",
    },
  ],
  statValue: "24/7",
  statLabel: "Storm monitoring & dispatch",
  image: SNOW_MEDIA.barrieSnow2,
} as const;

export const SNOW_LANDING_PROCESS = {
  eyebrow: "How it works",
  h2: "From quote to storm activation",
  steps: [
    {
      n: "01",
      title: "Request a quote",
      body: "Share the property, priorities, and contract preference. We scope equipment and risk.",
    },
    {
      n: "02",
      title: "Site assessment & snow plan",
      body: "Walk the lot, map routes and banks, lock triggers, ice rules, and reporting.",
    },
    {
      n: "03",
      title: "Storm activation",
      body: "Monitoring triggers dispatch. You get SLA timing, GPS proof, and a clear escalation line.",
    },
  ],
} as const;

export const SNOW_LANDING_COVERAGE = {
  eyebrow: "Service territory",
  h2: "Check if we cover your address",
  prompt: "Enter a commercial site address for a coverage check and quote follow-up.",
  submitLabel: "Check coverage",
  mapAriaLabel: "Simcoe County commercial snow service territory",
  towns: ["Barrie", "Orillia", "Innisfil", "Wasaga Beach", "Midland", "Simcoe County"],
} as const;

export const SNOW_LANDING_PROOF = {
  eyebrow: "Field proof",
  h2: "What property teams say after the storm",
  testimonials: [
    {
      quote:
        "They hit our retail opening window every event last season. GPS logs and photos made insurance conversations painless.",
      name: "Property Manager",
      propertyType: "Retail plaza · Barrie",
    },
    {
      quote:
        "Industrial yards and docks stay usable through shift change. Dedicated account contact beats chasing a plow driver at 3 a.m.",
      name: "Facilities Lead",
      propertyType: "Industrial park · Innisfil",
    },
    {
      quote:
        "Seasonal fixed pricing and written triggers removed the surprise invoices we got from the previous vendor.",
      name: "HOA Board Chair",
      propertyType: "Multi-site HOA · Orillia corridor",
    },
  ],
  photoRow: [
    { image: SNOW_MEDIA.hubDefault, caption: "Commercial lot — plow pass" },
    { image: SNOW_MEDIA.plazaParkside, caption: "Retail plaza — loader & walks" },
    { image: SNOW_MEDIA.officeCampusBarrie, caption: "Office campus — entries cleared" },
  ],
} as const;

/** FAQ subset aimed at objections that stall commercial deals. */
const FAQ_KEYS = [
  "Do you offer seasonal contracts for commercial snow removal?",
  "What is a service level agreement (SLA) for commercial snow removal?",
  "How much does commercial snow removal cost in Barrie, Ontario?",
  "Are you insured for commercial snow removal work?",
  "What is your liability insurance coverage amount?",
  "Do you provide 24/7 emergency commercial snow removal?",
  "What's included in a commercial snow removal contract?",
  "How do I get a quote for commercial snow removal?",
] as const;

export const SNOW_LANDING_FAQS = FAQ_KEYS.map((q) => {
  const hit = COMMERCIAL_SNOW_FAQS.find((f) => f.q === q);
  if (!hit) throw new Error(`Missing snow landing FAQ: ${q}`);
  return hit;
});

export const SNOW_LANDING_FINAL_CTA = {
  eyebrow: "Storm-ready capacity",
  h2: "Lock your commercial snow program before the next system",
  sub: "Quote for seasonal or event-based SLAs — or call the storm response hotline now.",
  primaryCta: { label: "Get a Quote", href: "#quote" },
  stormLabel: "24/7 storm response hotline",
  phoneDisplay: "(705) 619-4902",
  phoneHref: "tel:+17056194902",
  areasLabel: "Commercial snow service areas",
} as const;

export const SNOW_LANDING_HERO_IMAGE = SNOW_MEDIA.hubDefault;
