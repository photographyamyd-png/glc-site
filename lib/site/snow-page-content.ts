import type { ServicePageContent } from "@/lib/brand/service-page";
import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";
import { SNOW_HUB_HERO_LOOP_VIDEO, SNOW_HUB_PAGE_IMAGES, SNOW_MEDIA } from "@/lib/site/snow-removal-media";

/**
 * /services/snow-removal/ on the shared service template (brand guide R1). Copy is the approved
 * snow hub copy trimmed to the content rules: 5 FAQs (the rest moved to the resources article
 * below, R12), 6 cards of 20 words or fewer, 4 steps, intros of 2 sentences or fewer.
 * Towns: Barrie, Orillia, Simcoe County only. No response-time promises, no client names.
 */

export const SNOW_PAGE_META = {
  title: "Commercial Snow Removal Barrie & Orillia | Ground Level Contracting",
  description:
    "Commercial snow removal in Barrie, Orillia and Simcoe County. Parking lot plowing, salting, ice control and snow hauling. 24/7 dispatch. Free site walk.",
  path: "/services/snow-removal/",
  ogImage: {
    url: "/images/og/commercial-snow-removal-barrie-orillia-plow-truck.jpg",
    width: 1200,
    height: 630,
    alt: "Ground Level Contracting plow truck clearing a commercial parking lot in Barrie during winter operations",
  },
} as const;

export const SNOW_RESOURCE_SLUG = "commercial-snow-removal-contracts-faq-barrie-orillia";

const IMG = SNOW_HUB_PAGE_IMAGES;

export const SNOW_PAGE: ServicePageContent = {
  serviceName: "Commercial snow removal",
  hero: {
    lines: ["Commercial", "snow removal", "in Barrie & Orillia"],
    sub: "We plow, salt and haul for plazas, offices, national-brand and critical sites in Barrie and Orillia. 24/7 dispatch, GPS-logged and on camera.",
    img: IMG.hero,
    videoSrc: SNOW_HUB_HERO_LOOP_VIDEO?.src,
    panelTitle: "Book winter coverage before the next storm",
    primaryCta: "Get a free quote",
    reassurance: "Free site walk. Written price. No obligation.",
    callLead: "Rather talk now? The owners pick up.",
    stats: [
      { value: "24/7", label: "Dispatch at your trigger depth" },
      { value: "GPS", label: "Logged times and camera footage" },
      { value: "Insured", label: "Liability certificates on signing" },
      { value: "WSIB", label: "Compliant crews" },
    ],
  },
  proof: {
    eyebrow: "Who we serve",
    lines: ["Snow removal for critical sites", "in Barrie and Orillia"],
    body: "Plazas, offices and industrial yards, plus utility and critical-infrastructure properties and national-brand restaurant and retail locations that have to stay open around the clock.",
    cta: "Get a free quote",
    img: IMG.proof,
    points: [
      { icon: "camera", title: "On camera, every visit", text: "GPS-logged and recorded on video, so you have a record if a claim comes up." },
      { icon: "clock", title: "Out ahead of the storm", text: "Crews head out early, so entrances are treated before traffic arrives." },
      { icon: "flake", title: "Ice maintenance, not just snow", text: "Ice checks, salting and refreeze treatment whenever temperatures drop." },
      { icon: "shield", title: "Insured and WSIB compliant", text: "Liability certificates when you sign." },
    ],
  },
  process: {
    eyebrow: "How it works",
    lines: ["How a commercial snow contract works", "in Barrie and Orillia"],
    steps: [
      { icon: "walk", title: "Free site walk", text: "We walk your lot and mark hazards, pile areas and priority zones." },
      { icon: "doc", title: "Written plan and price", text: "Trigger depth (typically 2.5 to 5 cm), what is included and the contract type, in writing." },
      { icon: "truck", title: "We roll at your trigger", text: "When snow hits your trigger depth, crews dispatch automatically, day or night." },
      { icon: "camera", title: "You get proof", text: "GPS-logged arrival and finish times plus camera footage from every visit." },
    ],
    cta: "Book your free site walk",
    note: "Free site walk. Written price. No obligation.",
  },
  cards: {
    eyebrow: "What we do",
    lines: ["What we plow, salt and haul", "in Barrie and Orillia"],
    lede: "Six ways we keep your property open, all winter.",
    items: [
      { img: IMG.services.lot, badge: "Before your first shift", title: "Your lot, cleared before you open", text: "Parking lots and access lanes planned around your opening time." },
      { img: IMG.services.salt, badge: "Proactive ice control", title: "Salted, sanded, safe", text: "Pre-storm anti-icing, salting and sanding, plus refreeze treatment whenever temperatures drop, not only after it snows." },
      { img: IMG.services.hauling, badge: "No more mountains", title: "Piles hauled, not just pushed", text: "Off-site snow hauling when piles block stalls, sightlines, docks or access lanes." },
      { img: IMG.services.emergency, badge: "Storms don't wait", title: "2 a.m. storm? We're already moving", text: "24/7 dispatch at your trigger depth. No call required, no waiting for daylight." },
      { img: IMG.services.heavy, badge: "Built for big storms", title: "Heavy snow. No problem.", text: "Loaders keep docks, yards and truck routes usable in deep snow." },
      { img: IMG.services.portfolio, badge: "One call, every site", title: "One contact for your whole portfolio", text: "One standard and consolidated invoicing across every site you manage." },
    ],
    ctaLine: "Not sure what your lot needs? Tell us about the site.",
    cta: "Get a quote for your lot",
  },
  media: {
    eyebrow: "As seen on CTV News Barrie",
    lines: ["When Barrie needed winter answers", "CTV called us"],
    body: "In January 2026, CTV News Barrie put Ground Level Contracting on camera to talk road salt, ice control and keeping Simcoe County moving. If you manage a plaza, warehouse or office lot in Barrie or Orillia, book your winter coverage early.",
    cta: "Lock in your lot",
    watch: { label: "Watch the segment", href: ctvSnowFeature.ctvArticleUrl },
  },
  coverage: {
    eyebrow: "Coverage",
    lines: ["Snow removal in Barrie, Orillia", "and Simcoe County"],
    lede: "Commercial-only routes, so our trucks are never tied up on driveways when your lot needs clearing.",
    barrie: {
      img: IMG.areas.lot,
      text: "Plazas, offices and industrial parks from the Bayfield and Dunlop corridors to Mapleview and the Highway 400 business parks.",
      link: { label: "Snow removal in Barrie", href: "/locations/commercial-snow-removal-barrie-ontario/" },
    },
    orillia: {
      img: IMG.areas.plaza,
      kicker: "Highway 11 corridor",
      text: "Plazas, medical sites and industrial yards along Memorial Avenue, West Street and Coldwater Road.",
      link: { label: "Snow removal in Orillia", href: "/locations/commercial-snow-removal-orillia-ontario/" },
    },
    simcoe: {
      text: "The same 24/7 dispatch and GPS-logged proof of service across the rest of the county.",
      link: { label: "Simcoe County service area", href: "/locations/commercial-snow-removal-simcoe-county/" },
    },
  },
  quote: {
    eyebrow: "Get started",
    lines: ["Get a price", "for your lot"],
    lede: "Send your address and property type. We'll walk the site and send a written commercial snow removal quote.",
    img: { src: SNOW_MEDIA.heavyLoaderDocks.src, alt: "" },
    formTitle: "Request a free snow quote",
    selectLabel: "Property type",
    options: ["Plaza", "Industrial", "Office", "Multi-unit", "Other"],
    submit: "Request my free quote",
    success: "Thanks. We will call you to book your site walk.",
    error: "Something went wrong. Call Terry at (705) 619-4902 or Ramon at (249) 989-2233.",
    source: "snow-removal-hub",
    links: [
      { label: "about page", href: "/about/" },
      { label: "contact page", href: "/contact/" },
    ],
  },
  faq: {
    eyebrow: "Frequently asked",
    lines: ["Snow removal FAQ", "for Barrie and Orillia"],
    sideTitle: "Still unsure? Call the owners",
    sideText: "Terry and Ramon answer their own phones, day or night in a storm.",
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
        q: "What areas do you cover, and how do I get a quote?",
        a: "We provide snow removal in Barrie and Orillia, plus snow and ice management across Simcoe County. Call Terry at (705) 619-4902 or Ramon at (249) 989-2233, or send the form on this page. We will book a free site walk, then send a written quote.",
      },
    ],
    more: { label: "More answers: contracts, proof of service and insurance", href: `/resources/${SNOW_RESOURCE_SLUG}/` },
  },
};
