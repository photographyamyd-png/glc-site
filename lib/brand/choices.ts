/**
 * Brand guide "single source" choices (Amy, 2026-12-09).
 *
 * Each entry is one contradiction found on the live site (measured on every page at 1440px).
 * Picking an option on /sandbox/design-library/brand/ rewrites CSS variables / data attributes on
 * <html>, so the whole guide (and the live header and footer on it) re-renders with that choice.
 * Once Amy approves, the chosen value becomes the default in app/globals.css + docs/brand/BRAND-GUIDE.md.
 */

export type ChoiceOption = {
  id: string;
  label: string;
  /** Where this variant is used on the live site today. */
  usedOn: string;
  /** CSS custom properties set on <html>. */
  vars?: Record<string, string>;
  /** data-* attribute value set on <html> (attribute name is the choice's `attr`). */
  attr?: string;
};

export type BrandChoice = {
  code: string;
  title: string;
  /** What contradicts what, in one plain sentence. */
  conflict: string;
  /** data attribute name on <html> for attribute-driven choices, e.g. "glc-accent". */
  attr?: string;
  options: ChoiceOption[];
  /** Option id shown as the default (Amy's decision or the proposal). */
  proposed: string;
  /** "approved" = Amy approved (locked; X1–X13 on 2026-12-09); "proposed" = open, needs Amy’s pick. */
  status: "approved" | "proposed";
};

const roboto = '"Roboto", system-ui, sans-serif';
const robotoC = '"Roboto Condensed", "Arial Narrow", system-ui, sans-serif';
const sourceSans = 'var(--font-source-sans), "Source Sans 3", system-ui, sans-serif';
const barlowC = 'var(--font-barlow-condensed), "Barlow Condensed", system-ui, sans-serif';

export const BRAND_CHOICES: BrandChoice[] = [
  {
    code: "X1",
    title: "Body font",
    conflict: "Every live page uses Source Sans 3; the snow rebuild and this guide use Roboto.",
    status: "approved",
    proposed: "roboto",
    options: [
      { id: "roboto", label: "Roboto", usedOn: "Snow rebuild, this guide", vars: { "--glc-font-body": roboto, "--font-source-sans": '"Roboto"' } },
      { id: "source", label: "Source Sans 3", usedOn: "Home, about, contact, all service pages", vars: { "--glc-font-body": sourceSans, "--font-source-sans": '"Source Sans 3"' } },
    ],
  },
  {
    code: "X2",
    title: "Label, eyebrow and button font",
    conflict: "Eyebrows on every live page are Barlow Condensed; buttons mix Barlow and Source Sans; the guide uses Roboto Condensed.",
    status: "approved",
    proposed: "robotoC",
    options: [
      { id: "robotoC", label: "Roboto Condensed", usedOn: "Snow rebuild card titles, this guide", vars: { "--glc-font-condensed": robotoC, "--font-barlow-condensed": '"Roboto Condensed"' } },
      { id: "barlowC", label: "Barlow Condensed", usedOn: "Eyebrows on every live page, homepage buttons", vars: { "--glc-font-condensed": barlowC, "--font-barlow-condensed": '"Barlow Condensed"' } },
    ],
  },
  {
    code: "X3",
    title: "Page headline (H1) weight",
    conflict: "H1s are weight 400 on home, excavation and live snow; 600 on about, contact and four service pages; 700 on hauling.",
    status: "approved",
    proposed: "700",
    options: [
      { id: "700", label: "Bold (700)", usedOn: "Hauling", vars: { "--glc-h1-weight": "700" } },
      { id: "600", label: "Semibold (600)", usedOn: "About, contact, grading, drainage, foundations, services", vars: { "--glc-h1-weight": "600" } },
      { id: "400", label: "Regular (400)", usedOn: "Home, excavation, live snow", vars: { "--glc-h1-weight": "400" } },
    ],
  },
  {
    code: "X4",
    title: "Section heading (H2) size on desktop",
    conflict: "Live H2s come in 18 combinations from 18px to 58px; most pages sit at 30 to 36px, hauling and foundations at 46 to 58px, snow at 56px.",
    status: "approved",
    proposed: "48",
    options: [
      { id: "36", label: "36px", usedOn: "Home, excavation, drainage, grading", vars: { "--glc-h2-max": "2.25rem", "--glc-h2-vw": "2.6vw" } },
      { id: "48", label: "48px", usedOn: "This guide (Amy's pick)", vars: { "--glc-h2-max": "3rem", "--glc-h2-vw": "3.4vw" } },
      { id: "56", label: "56px", usedOn: "Snow rebuild, hauling CTA bands", vars: { "--glc-h2-max": "3.5rem", "--glc-h2-vw": "3.9vw" } },
    ],
  },
  {
    code: "X5",
    title: "Heading accent",
    conflict: "The snow page uses three accents at once: yellow last line, yellow highlighter bar, and plain headings.",
    attr: "glc-accent",
    status: "approved",
    proposed: "line",
    options: [
      { id: "line", label: "Yellow last line", usedOn: "Home hero, hauling, snow process/CTV/quote", attr: "line" },
      { id: "highlight", label: "Yellow highlighter bar", usedOn: "Snow services, coverage, FAQ", attr: "highlight" },
      { id: "none", label: "No accent", usedOn: "Several service-page H2s", attr: "none" },
    ],
  },
  {
    code: "X6",
    title: "Eyebrow mark",
    conflict: "Hauling and homepage eyebrows start with a short yellow dash; snow and this guide use a plain eyebrow on the yellow spine.",
    attr: "glc-eyebrow",
    status: "approved",
    proposed: "plain",
    options: [
      { id: "plain", label: "Plain (spine carries the yellow)", usedOn: "Snow, this guide", attr: "plain" },
      { id: "dash", label: "Yellow dash before", usedOn: "Hauling, homepage sections", attr: "dash" },
    ],
  },
  {
    code: "X7",
    title: "Body text line spacing",
    conflict: "Paragraphs use 37 size and spacing combinations; line spacing ranges from 1.43 to 1.82.",
    status: "approved",
    proposed: "165",
    options: [
      { id: "15", label: "Tight (1.5)", usedOn: "Homepage cards, drainage", vars: { "--glc-body-lh": "1.5" } },
      { id: "165", label: "Medium (1.65)", usedOn: "Snow rebuild, this guide", vars: { "--glc-body-lh": "1.65" } },
      { id: "172", label: "Open (1.72)", usedOn: "Most service-page paragraphs", vars: { "--glc-body-lh": "1.72" } },
    ],
  },
  {
    code: "X8",
    title: "Button label size",
    conflict: "Live buttons use 11px, 12px and 13px labels in Source Sans or Barlow; 11px is below the 12px minimum.",
    status: "approved",
    proposed: "14",
    options: [
      { id: "12", label: "12px", usedOn: "Homepage, service pages", vars: { "--glc-btn-fs": "12px" } },
      { id: "13", label: "13px", usedOn: "Hauling, foundations", vars: { "--glc-btn-fs": "13px" } },
      { id: "14", label: "14px", usedOn: "This guide", vars: { "--glc-btn-fs": "14px" } },
    ],
  },
  {
    code: "X9",
    title: "Button heights",
    conflict: "Live buttons are 32, 40, 41, 44, 45, 48, 50, 52 and 72px tall.",
    status: "approved",
    proposed: "48-56",
    options: [
      { id: "44-48", label: "Compact (48 / 44)", usedOn: "Homepage, about, contact", vars: { "--glc-btn-h-lg": "48px", "--glc-btn-h-md": "44px" } },
      { id: "48-56", label: "Standard (56 / 48)", usedOn: "Snow rebuild, this guide", vars: { "--glc-btn-h-lg": "56px", "--glc-btn-h-md": "48px" } },
    ],
  },
  {
    code: "X10",
    title: "Button corners",
    conflict: "Almost every button is square, but the homepage proof section, drainage and grading use fully rounded (pill) buttons.",
    status: "approved",
    proposed: "square",
    options: [
      { id: "square", label: "Square", usedOn: "Most of the site, this guide", vars: { "--glc-btn-radius": "0px" } },
      { id: "pill", label: "Pill", usedOn: "Home proof section, drainage, grading", vars: { "--glc-btn-radius": "999px" } },
    ],
  },
  {
    code: "X11",
    title: "Card style on light bands",
    conflict: "Light cards use a thin border (guide), a soft shadow (homepage) or a yellow offset plate (snow #3).",
    attr: "glc-card",
    status: "approved",
    /* Amended Dec 10 (Amy): the homepage card, thin line plus soft shadow, lift and yellow border on hover. */
    proposed: "shadow",
    options: [
      { id: "border", label: "Thin border", usedOn: "Snow coverage, this guide", attr: "border" },
      { id: "shadow", label: "Soft shadow", usedOn: "Homepage service cards", attr: "shadow" },
      { id: "plate", label: "Yellow offset plate", usedOn: "Snow preview #3 service cards", attr: "plate" },
    ],
  },
  {
    code: "X12",
    title: "Card style on dark bands",
    conflict: "Dark cards are frosted glass on home, excavation and drainage, but solid charcoal panels on hauling, foundations and snow.",
    attr: "glc-darkcard",
    status: "approved",
    proposed: "glass",
    options: [
      { id: "glass", label: "Frosted glass", usedOn: "Home, excavation, drainage (Amy's pick)", attr: "glass" },
      { id: "panel", label: "Solid charcoal panel", usedOn: "Hauling, foundations, snow", attr: "panel" },
    ],
  },
  {
    code: "X13",
    title: "Section padding (desktop)",
    conflict: "Homepage and service sections use 96px top and 112px bottom; the snow rebuild uses 80px.",
    status: "approved",
    proposed: "80",
    options: [
      { id: "80", label: "80px", usedOn: "Snow rebuild, this guide", vars: { "--glc-section-pad": "80px" } },
      { id: "96", label: "96px", usedOn: "Homepage, service pages", vars: { "--glc-section-pad": "96px" } },
    ],
  },
  {
    code: "X14",
    title: "Main menu label style",
    conflict: "In the live header, About, Process, Coverage and Proof are all caps (weight 600), but Services and Company are mixed case and bolder (700) because they are buttons.",
    attr: "glc-navcase",
    status: "approved",
    proposed: "upper",
    options: [
      { id: "upper", label: "All caps, one weight", usedOn: "Header links About, Process, Coverage, Proof", attr: "upper" },
      { id: "mixed", label: "Mixed case, one weight", usedOn: "Header menus Services, Company", attr: "mixed" },
      { id: "live", label: "Leave as today (both)", usedOn: "Every page header today", attr: "live" },
    ],
  },
  {
    code: "X15",
    title: "Stat number size",
    conflict: "Stat numbers are white everywhere but come in three sizes: about 30px in the snow hero, 44px in this guide, and up to 80px in the homepage stats band.",
    status: "approved",
    proposed: "44",
    options: [
      { id: "30", label: "Compact (30px)", usedOn: "Snow hero stats", vars: { "--glc-stat-max": "30px" } },
      { id: "44", label: "Medium (44px)", usedOn: "This guide", vars: { "--glc-stat-max": "44px" } },
      { id: "80", label: "Large (80px)", usedOn: "Homepage stats band (stat-cell)", vars: { "--glc-stat-max": "80px" } },
    ],
  },
  {
    code: "X16",
    title: "Card hover",
    conflict: "Cards lift on hover on the homepage and snow, only change border colour on hauling, and do nothing on several service pages.",
    attr: "glc-hover",
    status: "approved",
    proposed: "lift",
    options: [
      { id: "lift", label: "Lift 4px and zoom the photo", usedOn: "Homepage service cards, snow cards, this guide", attr: "lift" },
      { id: "border", label: "Yellow border, no movement", usedOn: "Hauling cards", attr: "border" },
      { id: "none", label: "No hover effect", usedOn: "Several service-page cards", attr: "none" },
    ],
  },
  {
    code: "X17",
    title: "Section heading alignment",
    conflict: "Most section headings sit left with a yellow spine, but homepage proof, FAQ and CTA headings are centred with no spine.",
    attr: "glc-heading",
    status: "approved",
    proposed: "spine",
    options: [
      { id: "spine", label: "Left with yellow spine", usedOn: "Snow, hauling, this guide", attr: "spine" },
      { id: "center", label: "Centred, no spine", usedOn: "Homepage proof, FAQ and CTA headings", attr: "center" },
    ],
  },
  {
    code: "X18",
    title: "Scroll reveal",
    conflict: "Homepage sections rise and fade in as they scroll into view; most service pages appear with no animation.",
    attr: "glc-reveal",
    status: "approved",
    proposed: "rise",
    options: [
      { id: "rise", label: "Rise and fade", usedOn: "Homepage (view-reveal-up), this guide", attr: "rise" },
      { id: "fade", label: "Fade only", usedOn: "Not used today", attr: "fade" },
      { id: "none", label: "No animation", usedOn: "Most service-page sections", attr: "none" },
    ],
  },
];

export const APPROVED_ON = "Amy approved Dec 9";

export const CHOICES_STORAGE_KEY = "glc-brand-choices-v1";

export type ChoiceSelection = Record<string, string>;

export function defaultSelection(): ChoiceSelection {
  return Object.fromEntries(BRAND_CHOICES.map((c) => [c.code, c.proposed]));
}

/** Apply a selection to <html>: CSS variables plus data attributes. */
export function applySelection(sel: ChoiceSelection, root: HTMLElement = document.documentElement): void {
  for (const c of BRAND_CHOICES) {
    const picked = c.options.find((o) => o.id === sel[c.code]) ?? c.options.find((o) => o.id === c.proposed)!;
    for (const o of c.options) for (const k of Object.keys(o.vars ?? {})) root.style.removeProperty(k);
    for (const [k, v] of Object.entries(picked.vars ?? {})) root.style.setProperty(k, v);
    if (c.attr) root.setAttribute(`data-${c.attr}`, picked.attr ?? picked.id);
  }
}

export function clearSelection(root: HTMLElement = document.documentElement): void {
  for (const c of BRAND_CHOICES) {
    for (const o of c.options) for (const k of Object.keys(o.vars ?? {})) root.style.removeProperty(k);
    if (c.attr) root.removeAttribute(`data-${c.attr}`);
  }
}

/** Plain-text summary Amy can paste back into the chat. */
export function summarizeSelection(sel: ChoiceSelection): string {
  return BRAND_CHOICES.map((c) => {
    const o = c.options.find((x) => x.id === sel[c.code]) ?? c.options[0];
    return `${c.code} ${c.title}: ${o.label}`;
  }).join("\n");
}
