/**
 * Snow removal page copy for the guide-based rebuild (Amy, 2026-12-10).
 * Rules: Barrie, Orillia and Simcoe County only; confirmed claims only (fully insured, WSIB,
 * cameras on equipment, GPS-logged visits, national-brand and utility clients unnamed,
 * nearly a decade). No timing promises, no "guaranteed", no counts. FAQ answers under 60 words,
 * card copy under 20 words (R4b, R9).
 */
export const SNOW_GUIDE = {
  hero: {
    eyebrow: "Commercial snow and ice · Barrie, Orillia, Simcoe County",
    lines: ["Commercial", "Snow Removal", "Barrie & Orillia"],
    lede: "Plowing, salting and hauling for plazas, offices, national-brand and critical sites. Crews out early, every visit GPS-logged and on camera.",
    chips: ["Fully insured", "WSIB covered", "GPS-logged visits", "Cameras on every machine", "24/7 dispatch"],
  },
  proof: {
    headingBefore: "Proof you can show",
    headingAccent: "your insurer",
    lede: "Every machine runs a camera and every visit is GPS-logged, so if a slip-and-fall claim comes up you have a timestamped record of when the lot was cleared and salted.",
    badges: [
      { stat: "GPS", label: "Every visit logged", detail: "Time and location records for each plow and salt run." },
      { stat: "Video", label: "Cameras on equipment", detail: "Footage that backs up your liability file." },
      { stat: "WSIB", label: "Covered crews", detail: "Fully insured, with WSIB clearance on request." },
      { stat: "Nearly 10", label: "Years in the field", detail: "Commercial winter work across Simcoe County." },
    ],
  },
  services: {
    headingBefore: "Commercial snow",
    headingAccent: "and ice services",
    lede: "One crew for the whole winter: plowing, salting, ice control and hauling, scoped to how your site actually runs.",
    cardText: [
      "Lots cleared before staff and customers arrive, with entrances and fire routes first.",
      "Loaders and heavy trucks for docks, yards and shift-change access at industrial sites.",
      "Salting and ice control that keeps going when temperatures drop after the storm.",
      "Storm monitoring and dispatch outside business hours when weather turns.",
      "Snow loaded and hauled off-site when piles start eating parking and sightlines.",
      "Plazas and retail lots kept open, with walkways and storefronts handled by hand crews.",
    ],
  },
  process: {
    eyebrow: "How a contract works",
    heading: "From site walk",
    headingAccent: "to season end",
    intro: "Four steps, each written down, so your winter is planned instead of improvised.",
    steps: [
      { num: "01", title: "Walk the site", desc: "We map entrances, fire routes, pile areas and ice-prone spots with you." },
      { num: "02", title: "Write the contract", desc: "Triggers, service levels, salting rules and reporting are agreed in writing." },
      { num: "03", title: "Dispatch and clear", desc: "Crews go out early on weather triggers; plowing, salting and hauling follow the site plan." },
      { num: "04", title: "Log and review", desc: "GPS and camera records for every visit, and a season-end review before renewal." },
    ],
  },
  siteFlow: {
    headingBefore: "Plans built for",
    headingAccent: "your property",
    lede: "Every property type moves differently. Pick yours to see how we plan entrances, docks and pile space.",
  },
  coverage: {
    eyebrow: "Service area",
    headingBefore: "Barrie, Orillia and\u00a0",
    headingEmphasis: "Simcoe County",
    headingAfter: "",
    body: "Based in Barrie, with crews staged for commercial routes across Orillia and Simcoe County.",
    areas: [
      { name: "Barrie", sub: "Home base and dispatch" },
      { name: "Orillia", sub: "Commercial and industrial routes" },
      { name: "Simcoe County", sub: "County-wide commercial sites" },
    ],
  },
  faq: {
    eyebrow: "Questions",
    headingBefore: "Snow removal",
    headingAccent: "questions",
    lede: "The five questions property and facility managers ask us most.",
    items: [
      {
        q: "How much does commercial snow removal cost in Barrie?",
        a: "It depends on lot size, salting needs, hauling and contract type. We walk the site first and give you a written, itemized quote for a seasonal, per-event or hybrid contract.",
      },
      {
        q: "Do you offer seasonal contracts?",
        a: "Yes. Seasonal contracts give you a set price for the winter. Per-event and hybrid contracts are also available if they suit your budget better.",
      },
      {
        q: "Can you prove when my lot was cleared?",
        a: "Yes. Every visit is GPS-logged and our equipment carries cameras, so you get time-stamped records you can hand to your insurer if a slip-and-fall claim comes up.",
      },
      {
        q: "Do you respond outside business hours?",
        a: "Yes. We monitor storms and dispatch around the clock for commercial accounts, and keep salting and ice control going when temperatures drop after a storm.",
      },
      {
        q: "Which areas do you serve?",
        a: "Barrie, Orillia and commercial sites across Simcoe County. Our crews are based in Barrie.",
      },
    ],
  },
  close: {
    heading: "Book a site walk",
    text: "We'll walk the property with you and send a written quote for the season.",
  },
} as const;
