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
    problem: "Contractor didn't show up in the last storm?",
    sub: "We plow, salt and haul for utility and infrastructure sites, national-brand locations, plazas and offices in Barrie and Orillia. 24/7 dispatch at your trigger depth, and every visit GPS-logged and recorded on camera.",
    ctaPanelTitle: "Book winter coverage before the next storm",
    ctaPanelCallLead: "Rather talk now? The owners pick up.",
    primaryCta: "Get a free quote",
    secondaryCta: "Call now",
    reassurance: "Free site walk. Written price. No obligation.",
    promise: "",
    ctvBadge: "Seen on CTV News Barrie",
    ctvCaption: "On camera with CTV News Barrie: road salt, ice control and keeping Simcoe County moving.",
    coverageSentence:
      "Serving Barrie, Orillia and the rest of Simcoe County.",
  },

  stats: [
    { value: "24/7", label: "Dispatch at your trigger depth", icon: "bolt" },
    { value: "GPS", label: "Logged times and camera footage", icon: "pin" },
    { value: "Insured", label: "Liability certificates on signing", icon: "shield" },
    { value: "WSIB", label: "Compliant crews", icon: "hardhat" },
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
    heading: "What we plow, salt and haul in Barrie and Orillia",
    headingLine1: "What we plow, salt and haul",
    headingLine2: "in Barrie and Orillia",
    subheading: "Six ways we keep your property open, all winter.",
    items: [
      {
        badge: "Before your first shift",
        title: "Your lot, cleared before you open",
        support: "Parking lots and access lanes planned around your opening time.",
        image: "lot",
        icon: "building",
      },
      {
        badge: "Proactive ice control",
        title: "Salted, sanded, safe",
        support:
          "Pre-storm anti-icing, salting and sanding, plus ice checks and refreeze treatment whenever temperatures drop, not only after it snows.",
        image: "salt",
        icon: "drop",
      },
      {
        badge: "No more mountains",
        title: "Piles hauled, not just pushed",
        support: "Off-site snow hauling when piles block stalls, sightlines, docks or access lanes.",
        image: "hauling",
        icon: "truck",
      },
      {
        badge: "Storms don't wait",
        title: "2 a.m. storm? We're already moving",
        support: "24/7 dispatch at your trigger depth, automatically. No call required, no waiting for daylight.",
        image: "emergency",
        icon: "bolt",
      },
      {
        badge: "Built for big storms",
        title: "Heavy snow. No problem.",
        support: "Loaders keep docks, yards and truck routes usable in deep snow.",
        image: "heavy",
        icon: "loader",
      },
      {
        badge: "One call, every site",
        title: "One contact for your whole portfolio",
        support:
          "Coordinated winter service, one standard and consolidated invoicing for multi-site properties.",
        image: "portfolio",
        icon: "layers",
      },
    ],
  },

  sectionCta: { label: "Get a quote for your lot", href: "#quote" },

  /** In-page jump links under the hero (site header nav points at homepage anchors). */
  pageNav: [
    { label: "Who we serve", href: "#sites" },
    { label: "Services", href: "#services" },
    { label: "How it works", href: "#process" },
    { label: "Service area", href: "#coverage" },
    { label: "FAQ", href: "#faq" },
  ],
  pageNavCta: { label: "Get a quote", href: "#quote" },
  alsoServing: "Also serving retail plazas and office campuses.",

  /** Critical-sites positioning block. Generic descriptions only: no client names or logos. */
  sites: {
    eyebrow: "Who we serve",
    headingLine1: "Snow removal for critical sites",
    headingLine2: "in Barrie and Orillia",
    body: "Beyond plazas and offices, we keep winter access open for infrastructure-dependent organizations: utility and critical-infrastructure properties, and national-brand restaurant and retail locations that have to stay open around the clock across Barrie, Orillia and Simcoe County.",
    points: [
      {
        icon: "camera",
        title: "On camera, every visit",
        text: "Every truck and machine in our fleet carries cameras. Each visit is recorded on video as well as GPS-logged, so you have a record if a claim ever comes up.",
      },
      {
        icon: "clock",
        title: "Out ahead of the storm",
        text: "Our crews head out early, ahead of the storm, so lots and entrances are being treated before traffic arrives.",
      },
      {
        icon: "thermometer",
        title: "Ice maintenance, not just snow checks",
        text: "Slip-and-fall prevention keeps going whenever temperatures drop: ice checks, salting and refreeze treatment between snowfalls.",
      },
    ],
    /** Who we serve, described generically (no client names). */
    audiences: [
      { icon: "tower", title: "Utility and infrastructure sites", text: "Utility and critical-infrastructure properties that need safe access in any storm." },
      { icon: "store", title: "National-brand locations", text: "Restaurant and retail locations that stay open around the clock." },
      { icon: "building", title: "Plazas, offices and portfolios", text: "Retail plazas, office campuses and multi-site properties on one winter standard." },
    ],
    cta: "Get a free quote",
    /**
     * Client names / logos. Leave EMPTY until the client gives written permission to be named.
     * Nothing renders while this list is empty.
     */
    clients: [] as readonly { name: string; logoSrc?: string }[],
  },


  steps: {
    eyebrow: "How it works",
    heading: "How a commercial snow contract works in Barrie and Orillia",
    headingLine1: "How a commercial snow contract works",
    headingLine2: "in Barrie and Orillia",
    items: [
      {
        icon: "clipboard",
        title: "Free site walk",
        text: "We walk your lot and mark hazards, pile areas and priority zones.",
      },
      {
        icon: "file",
        title: "Written plan and price",
        text: "Trigger depth (typically 2.5 to 5 cm), response time and what is included, in writing. Seasonal, per-event or hybrid.",
      },
      {
        icon: "truck",
        title: "We roll at your trigger, 24/7",
        text: "When snow hits your trigger depth, crews dispatch automatically, day or night. No call required.",
      },
      {
        icon: "camera",
        title: "You get proof",
        text: "GPS-logged arrival and finish times plus camera footage from the equipment on every visit. Send it to your insurer or your tenants.",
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
    body: "We run commercial-only routes, so our trucks are never tied up on driveways when your lot needs clearing. Snow and ice management also covers the rest of Simcoe County.",
    barrie:
      "In Barrie we plow and salt plazas, offices and industrial parks from the Bayfield and Dunlop corridors to Mapleview and the Highway 400 business parks.",
    orillia:
      "In Orillia we handle snow removal, salting and ice control for plazas, medical sites and industrial yards along Memorial Avenue, West Street, Coldwater Road and the Highway 11 corridor.",
    simcoe:
      "Across the rest of Simcoe County we plow, salt and haul for commercial lots with the same 24/7 dispatch and the same GPS-logged proof of service.",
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
        city: "Simcoe County",
        phrase: "Regional ice management & snow hauling",
        href: "/locations/commercial-snow-removal-simcoe-county/",
        image: "campus",
      },
    ],
  },

  faq: {
    eyebrow: "Frequently asked",
    heading: "Snow removal FAQ for Barrie and Orillia",
    headingLine1: "Snow removal FAQ",
    headingLine2: "for Barrie and Orillia",
    panelText: "Straight answers on pricing, response times, salting, hauling and proof of service. Still unsure? Call the owners directly.",
    items: [
      {
        q: "How much does commercial snow removal cost in Barrie, Orillia and Simcoe County?",
        a: "It depends on your lot size, how often you need service, whether you want ice control and hauling, and the contract type. We walk your site for free and send a written price before the first storm, so you know your number up front.",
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
        a: "Every visit is GPS-logged with arrival and finish times, and every piece of our equipment carries cameras, so the work is recorded on video too. We send written confirmation you can pass to your insurer or your tenants.",
      },
      {
        q: "Are you insured?",
        a: "Yes. We are fully insured with commercial liability coverage and our crews are WSIB compliant. We provide certificates when you sign.",
      },
      {
        q: "What areas do you cover, and how do I get a quote?",
        a: "We provide snow removal in Barrie and Orillia, plus snow and ice management across Simcoe County. Call Terry at (705) 619-4902 or Ramon at (249) 989-2233, or send the form on this page. We will book a free site walk, then send a written quote.",
      },
    ],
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

  marqueePlaces: ["Barrie", "Orillia", "Simcoe County"],
} as const;
