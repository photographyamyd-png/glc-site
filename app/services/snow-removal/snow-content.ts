/**
 * Single source of truth for /services/snow-removal/ copy.
 * FAQ UI and FAQ JSON-LD both import SNOW.faq from here.
 */

export const SNOW_META = {
  title: "Commercial Snow Removal Barrie & Orillia | Ground Level Contracting",
  description:
    "Commercial snow removal in Barrie, Orillia and Simcoe County. Parking lot plowing, salting, ice control and snow hauling. 24/7 dispatch. Free site walk.",
  canonical: "https://groundlevelcontracting.ca/services/snow-removal/",
  /** 1200x630 social crop of the hub hero photo (public/images/og/). */
  ogImage: {
    url: "/images/og/commercial-snow-removal-barrie-orillia-plow-truck.jpg",
    width: 1200,
    height: 630,
    alt: "Ground Level Contracting plow truck clearing a commercial parking lot in Barrie during winter operations",
  },
} as const;

export type SnowTestimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  source: "Google" | "Direct";
};

export const SNOW = {
  phones: {
    terry: { name: "Terry", display: "(705) 619-4902", tel: "+17056194902" },
    ramon: { name: "Ramon", display: "(249) 989-2233", tel: "+12499892233" },
  },
  email: "groundlevelcontracting@outlook.com",
  callNow: {
    label: "Call now",
    hint: "Call Terry or Ramon",
  },

  hero: {
    eyebrow: "Commercial winter operations",
    h1Line1: "Commercial",
    h1Line2: "snow removal",
    h1Line3: "in Barrie & Orillia",
    sub: "Plowing, salting and snow hauling for plazas, warehouses, offices and multi-site properties. On site before your first shift, with GPS-logged and written visit confirmation.",
    primaryCta: "Get a free quote",
    secondaryCta: "Call now",
    reassurance: "Free site walk. Written price. No obligation.",
    promise: "",
    ctvBadge: "Seen on CTV News Barrie",
    /** Visible hero chip linking to the #ctv section (marquee keeps ctvBadge). */
    ctvChip: "As seen on CTV News Barrie",
    coverageSentence:
      "Serving Barrie, Orillia, Innisfil, Wasaga Beach, Midland and the rest of Simcoe County.",
  },

  stats: [
    { value: "24/7", label: "Emergency dispatch" },
    { value: "$5M+", label: "Liability insurance" },
    { value: "GPS", label: "Service proof" },
    { value: "WSIB", label: "Compliant crews" },
  ],

  ctv: {
    eyebrow: "As seen on CTV News Barrie",
    heading: "When Barrie needed winter answers, CTV called us",
    headingLine1: "When Barrie needed winter answers",
    headingLine2: "CTV called us",
    body: "In January 2026, CTV News Barrie put Ground Level Contracting on camera to talk road salt, ice control and what it takes to keep Simcoe County moving. They did not call a driveway plow. They called a commercial snow removal crew. If you manage a plaza, warehouse or office lot in Barrie or Orillia, book now. Capacity goes to the properties that call first.",
    supporting: "Lots that wait are already late.",
    date: "Jan 8, 2026",
    articleUrl:
      "https://www.ctvnews.ca/barrie/video/2026/01/08/municipalities-relying-on-the-same-resource-to-manage-winter-weather/",
    watchCta: "Watch the segment",
    quoteCta: "Lock in your lot",
  },

  services: {
    eyebrow: "What we do",
    heading: "What we plow, salt and haul",
    subheading: "Six ways we keep your property open, all winter.",
    items: [
      {
        badge: "Before your first shift",
        title: "Your lot, cleared before you open",
        support: "Parking lots and access lanes planned around your opening time.",
        image: "lot",
      },
      {
        badge: "Proactive ice control",
        title: "Salted, sanded, safe",
        support:
          "Pre-storm anti-icing, salting and sanding plus refreeze visits, so wet pavement never turns into a slip-and-fall claim.",
        image: "salt",
      },
      {
        badge: "No more mountains",
        title: "Piles hauled, not just pushed",
        support: "Off-site snow hauling when piles block stalls, sightlines, docks or access lanes.",
        image: "hauling",
      },
      {
        badge: "Storms don't wait",
        title: "2 a.m. storm? We're already moving",
        support: "24/7 dispatch at your trigger depth, automatically. No call required, no waiting for daylight.",
        image: "emergency",
      },
      {
        badge: "Built for big storms",
        title: "Heavy snow. No problem.",
        support: "Loaders keep docks, yards and truck routes usable in deep snow.",
        image: "heavy",
      },
      {
        badge: "One call, every site",
        title: "One contact for your whole portfolio",
        support:
          "Coordinated winter service, one standard and consolidated invoicing for multi-site properties.",
        image: "portfolio",
      },
    ],
  },

  sectionCta: { label: "Get a quote for your lot", href: "#quote" },
  alsoServing: "Also serving retail plazas and office campuses.",

  /** Dark tonal bridge between CTV (light) and services (light) — breaks Visual Flatline. */
  bridgeCta: {
    eyebrow: "Book before the next storm",
    headingLine1: "Lock your commercial lot",
    headingLine2: "while capacity is open",
    body: "Free site walk. Written plan and price. GPS-logged visits — owners pick up.",
    primaryCta: "Get a free quote",
    primaryHref: "#quote",
  },

  steps: {
    eyebrow: "How it works",
    heading: "How a commercial snow contract works in Barrie and Orillia",
    items: [
      {
        title: "Free site walk",
        text: "We walk your lot and mark hazards, pile areas and priority zones.",
      },
      {
        title: "Written plan and price",
        text: "Trigger depth, response time and what is included, in writing. Seasonal, per-event or hybrid.",
      },
      {
        title: "We plow. You get proof.",
        text: "GPS-logged arrival and finish times after each visit. Send it to your insurer or your tenants.",
      },
    ],
    cta: "Book your free site walk",
  },

  areas: {
    eyebrow: "Coverage",
    heading: "Snow removal in Barrie, Orillia and Simcoe County",
    headingLine1: "Snow removal in Barrie, Orillia",
    headingLine2: "and Simcoe County",
    lede: "We provide commercial parking lot snow removal in Barrie and snow removal in Orillia — parking lot snow plowing, ice control and snow hauling for plazas, warehouses, offices and industrial yards.",
    body: "We run commercial-only routes, so our trucks are never tied up on driveways when your lot needs clearing. Snow and ice management also covers Innisfil, Wasaga Beach, Midland and the rest of Simcoe County.",
    barrie:
      "In Barrie we plow and salt plazas, offices and industrial parks from the Bayfield and Dunlop corridors to Mapleview and the Highway 400 business parks.",
    orillia:
      "In Orillia we handle snow removal, salting and ice control for plazas, medical sites and industrial yards along Memorial Avenue, West Street, Coldwater Road and the Highway 11 corridor.",
    south:
      "In Innisfil, Wasaga Beach and Midland we plow, salt and haul for commercial lots with the same 24/7 dispatch and the same GPS-logged proof of service.",
    links: [
      {
        city: "Barrie",
        phrase: "Commercial snow removal & parking lot plowing",
        href: "/locations/commercial-snow-removal-barrie-ontario/",
        image: "lot",
      },
      {
        city: "Orillia",
        phrase: "Snow removal, salting & ice control",
        href: "/locations/commercial-snow-removal-orillia-ontario/",
        image: "plaza",
      },
      {
        city: "Innisfil",
        phrase: "Snow and ice control for commercial lots",
        href: "/locations/commercial-snow-removal-innisfil-ontario/",
        image: "ice",
      },
      {
        city: "Wasaga Beach",
        phrase: "Commercial lot plowing & snow hauling",
        href: "/locations/commercial-snow-removal-wasaga-beach-ontario/",
        image: "hauling",
      },
      {
        city: "Midland",
        phrase: "Commercial snow plowing",
        href: "/locations/commercial-snow-removal-midland-ontario/",
        image: "heavy",
      },
      {
        city: "Simcoe County",
        phrase: "Regional ice management & snow hauling",
        href: "/locations/commercial-snow-removal-simcoe-county/",
        image: "campus",
      },
    ],
  },

  faq: {
    eyebrow: "Frequently asked",
    heading: "Quick answers",
    items: [
      {
        q: "How much does commercial snow removal cost in Barrie, Orillia and Simcoe County?",
        a: "It depends on your lot size, how often you need service, whether you want ice control and hauling, and the contract type. We walk your site for free and send a written price before the first storm, so you know your number up front.",
      },
      {
        q: "Should I choose a seasonal, per-event or hybrid contract?",
        a: "Seasonal gives you a fixed cost and reserved capacity, and suits multi-site and high-liability properties. Per-event bills only when we plow, and suits sites with variable use. Hybrid is a seasonal base plus per-event billing for hauling and extreme storms. We will recommend one after the site walk. For portfolios, we use one winter standard, one point of contact and consolidated invoicing.",
      },
      {
        q: "How fast do you respond to a snowfall or ice storm?",
        a: "Dispatch runs 24/7. Standard accounts are cleared by your agreed opening time. Priority accounts get an on-site response window written into the contract.",
      },
      {
        q: "Do you salt and sand parking lots?",
        a: "Yes. We pre-treat before a storm when the forecast calls for it, salt and sand for freeze-thaw, and come back for refreeze. The goal is a safe lot with the right amount of salt, not the most.",
      },
      {
        q: "Can you haul snow off my property?",
        a: "Yes. When piles start taking over your stalls, we load them and haul them off site. Hauling is usually billed per event, and we can build it into a seasonal or hybrid contract.",
      },
      {
        q: "What kinds of properties do you plow?",
        a: "Plazas, warehouses and industrial yards, office buildings, multi-unit lots and medical sites. We run commercial-only routes, so our trucks are never tied up on driveways when your lot needs clearing.",
      },
      {
        q: "How do I prove you were on site?",
        a: "Every visit is GPS-logged with arrival and finish times, and we send written confirmation. You can pass it to your insurer or your tenants.",
      },
      {
        q: "Are you insured?",
        a: "Yes. We carry $5M+ commercial liability insurance and our crews are WSIB compliant. We provide certificates when you sign.",
      },
      {
        q: "What areas do you cover, and how do I get a quote?",
        a: "We provide snow removal in Barrie and Orillia, plus snow and ice management across Innisfil, Wasaga Beach, Midland and Simcoe County. Call Terry at (705) 619-4902 or Ramon at (249) 989-2233, or send the form on this page. We will book a free site walk, then send a written quote.",
      },
    ],
  },

  proof: {
    eyebrow: "Proof of service",
    headingLine1: "Commercial winter operations",
    headingLine2: "backed by proof",
    items: [
      "GPS-logged arrival and finish times after each visit",
      "$5M+ commercial liability insurance",
      "WSIB-compliant crews",
      "Written trigger depth and service scope",
      "Direct access to the owners",
      "Coverage for Barrie, Orillia and Simcoe County",
    ],
    cta: "Get a quote for your lot",
  },

  quotes: {
    eyebrow: "Client Feedback",
    heading: "What property managers say",
  },

  testimonials: [] as readonly SnowTestimonial[],

  finalCta: {
    eyebrow: "Get started",
    heading: "Get a price for your lot",
    headingLine1: "Get a price",
    headingLine2: "for your lot",
    body: "Send your address, property type and opening hours. We'll review the site, map priority areas and provide a written commercial snow-removal quote.",
    callLabel: "Call now",
    powerLine: "Owners pick up. 24/7 dispatch.",
    /** Internal links under the call buttons (rendered as one short line). */
    talkFirst: {
      lead: "Prefer to talk first? See how we work on our",
      aboutLabel: "about page",
      aboutHref: "/about/",
      contactLead: "or reach us through the",
      contactLabel: "contact page",
      contactHref: "/contact/",
    },
    yearRound: {
      lead: "Outside snow season we also handle",
      label: "commercial excavation and site preparation",
      href: "/services/excavation-site-preparation/",
    },
    form: {
      submit: "Request my free quote",
    },
    success: "Thanks. We will call you to book your site walk.",
    error: "Something went wrong. Call Terry at (705) 619-4902 or Ramon at (249) 989-2233.",
  },

  marqueePlaces: ["Barrie", "Orillia", "Innisfil", "Wasaga Beach", "Midland", "Simcoe County"],
} as const;
