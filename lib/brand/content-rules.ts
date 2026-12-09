/**
 * Brand guide group R: content and structure rules (drafted 2026-12-09, awaiting Amy's picks).
 * Each rule works like an X switch: options + a suggested default. Picks live in localStorage and
 * drive the "Site today vs these rules" table on /sandbox/design-library/brand/.
 * Once Amy approves, the picks are copied into docs/brand/BRAND-GUIDE.md as permanent rules.
 */

export type RuleOption = { id: string; label: string; /** Numeric limit used by the site check, if any. */ n?: number };

export type ContentRule = {
  code: string;
  title: string;
  /** The rule in one or two plain sentences. */
  rule: string;
  options: RuleOption[];
  proposed: string;
  status: "approved" | "proposed";
};

const yesNo: RuleOption[] = [
  { id: "approve", label: "Approve" },
  { id: "reject", label: "Reject" },
];

export const SERVICE_ORDER = [
  "Hero (dark)",
  "Who we serve / proof (light)",
  "Process (dark)",
  "Service cards (light)",
  "Media / proof (dark)",
  "Coverage (light)",
  "Quote (dark)",
  "FAQ (light)",
] as const;

export const CONTENT_RULES: ContentRule[] = [
  {
    code: "R1",
    title: "Sections per service page",
    rule: `At most this many sections, in a fixed order: ${SERVICE_ORDER.join(" → ")}.`,
    options: [
      { id: "7", label: "7 sections", n: 7 },
      { id: "8", label: "8 sections", n: 8 },
      { id: "10", label: "10 sections", n: 10 },
    ],
    proposed: "8",
    status: "approved",
  },
  {
    code: "R2",
    title: "Homepage sections",
    rule: "At most this many sections on the homepage.",
    options: [
      { id: "8", label: "8 sections", n: 8 },
      { id: "9", label: "9 sections", n: 9 },
      { id: "10", label: "10 sections", n: 10 },
    ],
    proposed: "9",
    status: "approved",
  },
  {
    code: "R3",
    title: "About and contact pages",
    rule: "About and contact need enough content to rank and to answer \"who are you?\" (about is 1 section and 95 words today).",
    options: [
      { id: "3", label: "At least 3 sections (3–5)", n: 3 },
      { id: "2", label: "At least 2 sections (2–4)", n: 2 },
      { id: "1", label: "1 section is fine", n: 1 },
    ],
    proposed: "3",
    status: "approved",
  },
  {
    code: "R4",
    title: "FAQs per page",
    rule: "The most common questions only, as an accordion with every answer closed at first. Each page's questions are its own (none repeated on another page), and the FAQ schema matches the visible questions.",
    options: [
      { id: "5", label: "5 questions", n: 5 },
      { id: "6", label: "6 questions", n: 6 },
      { id: "8", label: "8 questions", n: 8 },
    ],
    proposed: "5",
    status: "approved",
  },
  {
    code: "R4b",
    title: "FAQ answer length",
    rule: "Each answer stays under this many words. Longer answers link to a detail page.",
    options: [
      { id: "40", label: "40 words", n: 40 },
      { id: "60", label: "60 words", n: 60 },
      { id: "80", label: "80 words", n: 80 },
    ],
    proposed: "60",
    status: "approved",
  },
  {
    code: "R5",
    title: "Cards per grid",
    rule: "Card grids hold a multiple of 3 cards (3 across on desktop), up to this many.",
    options: [
      { id: "3", label: "3 cards", n: 3 },
      { id: "6", label: "6 cards", n: 6 },
      { id: "9", label: "9 cards", n: 9 },
    ],
    proposed: "6",
    status: "approved",
  },
  {
    code: "R6",
    title: "Process steps",
    rule: "A process section shows at most this many steps.",
    options: [
      { id: "3", label: "3 steps", n: 3 },
      { id: "4", label: "4 steps", n: 4 },
      { id: "5", label: "5 steps", n: 5 },
    ],
    proposed: "4",
    status: "approved",
  },
  {
    code: "R7",
    title: "Hero contents",
    rule: "H1 at most 8 words, sub-line at most 25 words, one primary and one secondary button plus the two call buttons, trust row at most 4 items.",
    options: yesNo,
    proposed: "approve",
    status: "approved",
  },
  {
    code: "R8",
    title: "Section intro length",
    rule: "A section intro is at most 2 sentences. Anything longer moves to a split layout with a photo (V7 rule).",
    options: yesNo,
    proposed: "approve",
    status: "approved",
  },
  {
    code: "R9",
    title: "Card copy",
    rule: "Card title at most 6 words; card text at most this many words.",
    options: [
      { id: "15", label: "15 words", n: 15 },
      { id: "20", label: "20 words", n: 20 },
      { id: "30", label: "30 words", n: 30 },
    ],
    proposed: "20",
    status: "approved",
  },
  {
    code: "R10",
    title: "Words per service page",
    rule: "Visible words on a service page stay under this number, and the page is no longer than about 9,000px on a phone.",
    options: [
      { id: "700", label: "700 words", n: 700 },
      { id: "900", label: "900 words", n: 900 },
      { id: "1200", label: "1,200 words", n: 1200 },
    ],
    proposed: "900",
    status: "approved",
  },
  {
    code: "R11",
    title: "CTA bands and primary buttons",
    rule: "At most 2 full-width CTA bands per page (one mid-page, one final quote), and one primary button per section.",
    options: yesNo,
    proposed: "approve",
    status: "approved",
  },
  {
    code: "R12",
    title: "Technical specifications and long project FAQs",
    rule: "What happens to the long \"technical specifications & project FAQ\" sections at the bottom of some service pages.",
    options: [
      { id: "move", label: "Move into a resources article and link to it" },
      { id: "remove", label: "Remove" },
      { id: "collapse", label: "Keep, but collapsed" },
    ],
    proposed: "move",
    status: "approved",
  },
  ...(
    [
      ["R13a", "Long intro", "If a section intro is longer than 2 sentences, use a split layout with a photo."],
      ["R13b", "Too many items", "If a section has more than 6 items, keep the best 6 and link to a sub-page for the rest."],
      ["R13c", "Long lists", "If a list has more than 5 bullets, turn it into cards or cut it."],
      ["R13d", "Same tone twice", "If two sections next to each other have the same tone, reorder them or flip one."],
      ["R13e", "No image", "If a section has no image, add a GLC motif layer (L-mark, stack lines or grain)."],
      ["R13f", "Long FAQ answer", "If a FAQ answer is over the limit, shorten it and link to the detail."],
      ["R13g", "Unapproved claims", "If a claim is not on the approved list, remove it."],
      ["R13h", "Towns", "Only name Barrie, Orillia and Simcoe County."],
      ["R13i", "Repeated photos", "If a photo is already used on another page, choose a different one."],
      ["R13j", "Video", "Every video has a poster image, is muted, never autoplays with sound, and pauses for reduced motion."],
    ] as const
  ).map(([code, title, rule]) => ({ code, title: `If/then: ${title}`, rule, options: yesNo, proposed: "approve", status: "approved" as const })),
];

export const CONTENT_STORAGE_KEY = "glc-brand-content-v1";
export const CONTENT_EVENT = "glc-content-change";

export type RuleSelection = Record<string, string>;

export function defaultRuleSelection(): RuleSelection {
  return Object.fromEntries(CONTENT_RULES.map((r) => [r.code, r.proposed]));
}

export function loadRuleSelection(): RuleSelection {
  try {
    const raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (raw) return { ...defaultRuleSelection(), ...(JSON.parse(raw) as RuleSelection) };
  } catch {
    /* ignore */
  }
  return defaultRuleSelection();
}

export function saveRuleSelection(sel: RuleSelection | null) {
  try {
    if (sel) window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(sel));
    else window.localStorage.removeItem(CONTENT_STORAGE_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(CONTENT_EVENT));
}

export function ruleLimit(sel: RuleSelection, code: string): number | undefined {
  const r = CONTENT_RULES.find((x) => x.code === code);
  return r?.options.find((o) => o.id === sel[code])?.n;
}

export function summarizeRules(sel: RuleSelection): string {
  return CONTENT_RULES.map((r) => {
    const o = r.options.find((x) => x.id === sel[r.code]) ?? r.options[0];
    return `${r.code} ${r.title}: ${o.label}`;
  }).join("\n");
}

/** Measured on 2026-12-09 (1440 desktop, 390 phone). Snow is this branch's preview version. */
export type PageMeasure = {
  page: string;
  path: string;
  kind: "home" | "service" | "hub" | "about";
  sections: number;
  faqs: number;
  words: number;
  desktopPx?: number;
  phonePx?: number;
};

export const SITE_MEASURES: PageMeasure[] = [
  { page: "Home", path: "/", kind: "home", sections: 9, faqs: 19, words: 1150, desktopPx: 10063, phonePx: 13737 },
  { page: "About", path: "/about/", kind: "about", sections: 1, faqs: 0, words: 95 },
  { page: "Contact", path: "/contact/", kind: "about", sections: 1, faqs: 0, words: 103 },
  { page: "Services index", path: "/services/", kind: "hub", sections: 3, faqs: 0, words: 271 },
  { page: "Excavation", path: "/services/excavation-site-preparation/", kind: "service", sections: 8, faqs: 9, words: 659, desktopPx: 7284, phonePx: 10598 },
  { page: "Grading", path: "/services/site-preparation-grading/", kind: "service", sections: 9, faqs: 5, words: 656, desktopPx: 9411, phonePx: 12295 },
  { page: "Foundations", path: "/services/foundations-civil-infrastructure/", kind: "service", sections: 9, faqs: 5, words: 935, desktopPx: 8858, phonePx: 13081 },
  { page: "Drainage & hardscaping", path: "/services/drainage-hardscaping/", kind: "service", sections: 20, faqs: 8, words: 4348, desktopPx: 22736, phonePx: 32832 },
  { page: "Hauling", path: "/services/hauling-site-clearing-logistics/", kind: "service", sections: 11, faqs: 9, words: 1019, desktopPx: 12307, phonePx: 16348 },
  { page: "Snow (this branch)", path: "/services/snow-removal/", kind: "service", sections: 8, faqs: 8, words: 1084, desktopPx: 8544, phonePx: 11915 },
];

export const PHONE_LENGTH_MAX = 9000;

/** Page templates: section order (tone) and limits for every page type on the site. */
export const PAGE_TEMPLATES: readonly { name: string; covers: string; order: readonly string[]; limits: string }[] = [
  {
    name: "Home",
    covers: "/",
    order: ["Hero (dark)", "Services card grid (light)", "Why choose (dark)", "Capability rows (light)", "Process (dark)", "Proof and projects (light)", "Media (dark)", "FAQ (light)", "Final quote / CTA (dark)"],
    limits: "Max sections R2 · FAQs R4 · cards R5 · steps R6 · 2 CTA bands R11",
  },
  {
    name: "Service page (one template for all six services)",
    covers: "Excavation, grading, foundations, drainage and hardscaping, hauling, snow removal",
    order: SERVICE_ORDER,
    limits: "Max sections R1 · FAQs R4 · answers R4b · cards R5 · steps R6 · words R10 · technical specs R12",
  },
  {
    name: "About",
    covers: "/about/",
    order: ["Hero (dark)", "Our story and the owners (light)", "Why choose (dark)", "Coverage (light)", "CTA band (dark)"],
    limits: "Sections R3 (3–5) · intro R8",
  },
  {
    name: "Contact",
    covers: "/contact/",
    order: ["Hero with both call buttons (dark)", "Quote form and phones (light)", "Coverage (dark)", "FAQ (light)"],
    limits: "Sections R3 · FAQs R4",
  },
  {
    name: "Services index",
    covers: "/services/",
    order: ["Hero (dark)", "Six service cards (light)", "Why choose (dark)", "FAQ (light)", "CTA band (dark)"],
    limits: "Cards R5 (6) · FAQs R4",
  },
  {
    name: "Location page",
    covers: "Barrie, Orillia, Simcoe County pages",
    order: ["Hero (dark)", "Services in this area (light)", "Local projects / proof (dark)", "Coverage and nearby areas (light)", "Quote (dark)", "Local FAQ (light)"],
    limits: "Max sections R1 · FAQs R4 (questions unique to the town) · towns R13h",
  },
  {
    name: "Resource article",
    covers: "/resources/…",
    order: ["Article header and body (light)", "Related services and CTA (dark)"],
    limits: "Intro R8 · lists R13c · long FAQs and technical specifications live here (R12)",
  },
];
