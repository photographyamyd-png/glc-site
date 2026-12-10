/**
 * GLC brand system: the one source of truth (Amy, 2026-12-09).
 * Visual reference: /sandbox/design-library/brand/  ·  Written guide: docs/brand/BRAND-GUIDE.md
 * The CSS behind every class lives in app/globals.css under "GLC BRAND SYSTEM".
 * Change a token here or there and the guide (and, after rollout, every page) follows.
 */

export type Tone = "light" | "dark";

/** Pick a class string by band tone. */
export function tone<T>(t: Tone, light: T, dark: T): T {
  return t === "dark" ? dark : light;
}

export const GLC_COLORS = [
  { name: "Yellow", token: "--glc-yellow", hex: "#F2B705", use: "Primary buttons, heading accent line on dark, spines, rails, plates, step dots. Never body text on light." },
  { name: "Yellow hover", token: "--glc-yellow-hover", hex: "#C99804", use: "Hover state of yellow fills only." },
  { name: "Ink", token: "--glc-ink", hex: "#1E1C1A", use: "Dark bands, all text on light bands, outline buttons on light." },
  { name: "Panel", token: "--glc-panel", hex: "#2E2B28", use: "Raised panels on dark bands (hero action panel), charcoal call buttons." },
  { name: "Canvas", token: "--glc-canvas", hex: "#FAFAFA", use: "Light band background." },
  { name: "White", token: "--glc-white", hex: "#FFFFFF", use: "Cards on light bands, text on dark bands, form fields." },
  { name: "Line", token: "--glc-line", hex: "rgb(30 28 26 / 0.12)", use: "1px card borders and seams on light." },
  { name: "Glass", token: "--glc-glass", hex: "rgb(10 12 11 / 0.72)", use: "Glass panels on dark photo bands, with 12px blur and a 1px white/10 border. Darkened Dec 10 (Amy): panels 72%, tiles and cards 62-70%, hover 82%." },
] as const;

export const GLC_FONTS = {
  display: "Oswald 700, caps (H1, H2, stat numerals)",
  condensed: "Roboto Condensed 600, caps (H3 and card titles, eyebrows, buttons, chips, labels)",
  body: "Roboto 400/500/700 (lede, body, forms)",
} as const;

/** Spacing scale (px). Section padding: 56 phones / 80 desktop. */
export const GLC_SPACE = [8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112] as const;

/** Class names. Prefer these over ad-hoc Tailwind so sizes never drift. */
export const glc = {
  container: "glc-container",
  band: { light: "glc-band-light", dark: "glc-band-dark glc-on-dark" },
  h1: "glc-h1",
  h2: "glc-h2",
  h3: "glc-h3",
  h3Sm: "glc-h3 glc-h3--sm",
  eyebrow: "glc-eyebrow",
  lede: "glc-lede",
  body: "glc-body",
  small: "glc-small",
  stat: "glc-stat",
  link: "glc-link",
  arrowLink: "glc-arrow-link",
  list: "glc-list",
  spine: "glc-spine",
  card: "glc-card",
  glass: "glc-glass",
  panel: "glc-panel",
  plate: "glc-plate",
  railTop: "glc-rail-top",
  railLeft: "glc-rail-left",
  label: "glc-label",
  input: "glc-input",
  fieldError: "glc-field-error",
  /** Text colour pairs. */
  text: {
    light: { main: "text-[color:var(--glc-ink)]", muted: "text-[color:var(--glc-muted-light)]" },
    dark: { main: "text-white", muted: "text-white/80" },
  },
  /** Vertical rhythm inside a section. */
  space: {
    eyebrowToH2: "mt-2",
    headToLede: "mt-5",
    headToContent: "mt-10 lg:mt-12",
    contentToCta: "mt-10 lg:mt-12",
    gridGap: "gap-4 sm:gap-6 lg:gap-8",
    titleToText: "mt-2",
  },
} as const;

export type BtnVariant = "primary" | "secondary" | "charcoal";
export type BtnSize = "lg" | "md";

/**
 * Button classes. Primary = yellow fill. Secondary = outline (white on dark, ink on light).
 * lg 56px: hero, form submit, hero call buttons. md 48px: section CTAs and section call buttons.
 */
export function btn(variant: BtnVariant, size: BtnSize, t: Tone = "dark"): string {
  const v =
    variant === "primary"
      ? "glc-btn--primary"
      : variant === "charcoal"
        ? "glc-btn--charcoal"
        : t === "dark"
          ? "glc-btn--secondary-dark"
          : "glc-btn--secondary-light";
  return `glc-btn glc-btn--${size} ${v}`;
}

/**
 * Section kit: each section type has a fixed tone so pages alternate light/dark.
 * `source` records which preview or page the approved look came from.
 */
export const SECTION_KIT = {
  hero: { tone: "dark", label: "Hero", source: "Homepage GLHero and service-page heroes; layered graphics first shown in snow preview #6" },
  splitProof: { tone: "light", label: "Split proof (Who we serve)", source: "Homepage Who we serve (GLWhoWeServe); three-column layout from the snow mockup" },
  cardGrid: { tone: "light", label: "Card grid (Services)", source: "Homepage services bento, service-page card grids; card style from snow preview #3" },
  process: { tone: "dark", label: "Process", source: "Hauling and foundations process bands; connected layout from the snow mockup" },
  coverage: { tone: "light", label: "Coverage", source: "Service-page coverage sections; asymmetric panels from snow preview #11" },
  media: { tone: "dark", label: "Media feature (video)", source: "Homepage project reel and the CTV segment" },
  faq: { tone: "light", label: "FAQ", source: "Home FAQ and service-page FAQs; side panel from snow preview #4" },
  quote: { tone: "dark", label: "Quote", source: "Contact page and service-page quote sections" },
  whyChoose: { tone: "dark", label: "Why choose glass band", source: "Homepage #why band; glass version from the snow mockup" },
  ctaBand: { tone: "dark", label: "Mid-page CTA band", source: "Hauling H5, homepage final CTA band" },
} as const satisfies Record<string, { tone: Tone; label: string; source: string }>;

export type SectionKind = keyof typeof SECTION_KIT;

/** Throws when two sections of the same tone sit next to each other (the "visual flatline"). */
export function assertAlternatingTones(order: readonly SectionKind[]): void {
  for (let i = 1; i < order.length; i++) {
    if (SECTION_KIT[order[i]].tone === SECTION_KIT[order[i - 1]].tone) {
      throw new Error(`Section tones must alternate: ${order[i - 1]} and ${order[i]} are both ${SECTION_KIT[order[i]].tone}.`);
    }
  }
}

/** Phones, verbatim. */
export const GLC_PHONES = [
  { name: "Terry", display: "(705) 619-4902", tel: "+17056194902" },
  { name: "Ramon", display: "(249) 989-2233", tel: "+12499892233" },
] as const;
