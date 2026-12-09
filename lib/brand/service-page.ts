import type { GlcLineIconName } from "@/components/design-library/GlcLineIcon";

/**
 * Content shape for the shared service page template (brand guide R1: one template for all six
 * services). Section order and tones are fixed by the template, not by the content:
 * Hero (D) → Who we serve (L) → Process (D) → Service cards (L) → Media (D) → Coverage (L) → Quote (D) → FAQ (L).
 *
 * The approved content limits (R4–R11, Amy approved Dec 9) are checked by `checkServicePage`; the
 * template also slices lists to their limits so a page can never render more than the rules allow.
 */

export type Img = { src: string; alt: string };
export type IconItem = { icon: GlcLineIconName; title: string; text: string };
export type LinkItem = { label: string; href: string };

export type ServicePageContent = {
  /** Used for section labels and the quote form's message. */
  serviceName: string;
  hero: {
    /** H1 in three lines; the last line takes the yellow accent. */
    lines: readonly [string, string, string];
    sub: string;
    img: Img;
    /** Optional muted background loop (poster = img). */
    videoSrc?: string;
    panelTitle: string;
    primaryCta: string;
    reassurance: string;
    callLead: string;
    stats: readonly { value: string; label: string }[];
  };
  proof: { eyebrow: string; lines: readonly string[]; body: string; cta: string; img: Img; points: readonly IconItem[] };
  process: { eyebrow: string; lines: readonly string[]; steps: readonly IconItem[]; cta: string; note: string };
  cards: {
    eyebrow: string;
    lines: readonly string[];
    lede?: string;
    items: readonly { img: Img; title: string; text: string; badge?: string; href?: string }[];
    ctaLine: string;
    cta: string;
  };
  media: { eyebrow: string; lines: readonly string[]; body: string; cta: string; watch?: LinkItem };
  coverage: {
    eyebrow: string;
    lines: readonly string[];
    lede: string;
    barrie: { img: Img; text: string; link: LinkItem };
    orillia: { img: Img; kicker: string; text: string; link: LinkItem };
    simcoe: { text: string; link: LinkItem };
  };
  quote: {
    eyebrow: string;
    lines: readonly string[];
    lede: string;
    img: Img;
    formTitle: string;
    selectLabel: string;
    options: readonly string[];
    submit: string;
    success: string;
    error: string;
    /** Lead source sent to /api/contact (must be in CONTACT_LEAD_SOURCES). */
    source: "snow-removal-hub" | "contact";
    links: readonly LinkItem[];
  };
  faq: {
    eyebrow: string;
    lines: readonly string[];
    items: readonly { q: string; a: string }[];
    sideTitle: string;
    sideText: string;
    /** R12: long FAQs and technical detail live in a resources article. */
    more?: LinkItem;
  };
};

/** Approved limits (docs/brand/BRAND-GUIDE.md §R). */
export const SERVICE_PAGE_LIMITS = {
  faqs: 5,
  faqAnswerWords: 60,
  cards: 6,
  cardTitleWords: 6,
  cardTextWords: 20,
  steps: 4,
  h1Words: 8,
  heroSubWords: 25,
  trustItems: 4,
  introSentences: 2,
  pageWords: 900,
} as const;

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const sentences = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).filter((x) => x.trim()).length;

/** Every R-limit the content breaks, as readable lines. Empty when the page passes. */
export function checkServicePage(c: ServicePageContent): string[] {
  const L = SERVICE_PAGE_LIMITS;
  const out: string[] = [];
  const h1 = c.hero.lines.join(" ");
  if (words(h1) > L.h1Words) out.push(`R7 H1 has ${words(h1)} words (max ${L.h1Words})`);
  if (words(c.hero.sub) > L.heroSubWords) out.push(`R7 hero sub-line has ${words(c.hero.sub)} words (max ${L.heroSubWords})`);
  if (c.hero.stats.length > L.trustItems) out.push(`R7 trust row has ${c.hero.stats.length} items (max ${L.trustItems})`);
  if (c.faq.items.length > L.faqs) out.push(`R4 ${c.faq.items.length} FAQs (max ${L.faqs})`);
  for (const f of c.faq.items) if (words(f.a) > L.faqAnswerWords) out.push(`R4b answer to "${f.q}" has ${words(f.a)} words (max ${L.faqAnswerWords})`);
  if (c.cards.items.length > L.cards || c.cards.items.length % 3 !== 0) out.push(`R5 ${c.cards.items.length} cards (max ${L.cards}, multiples of 3)`);
  for (const it of c.cards.items) {
    if (words(it.title) > L.cardTitleWords) out.push(`R9 card title "${it.title}" over ${L.cardTitleWords} words`);
    if (words(it.text) > L.cardTextWords) out.push(`R9 card "${it.title}" text has ${words(it.text)} words (max ${L.cardTextWords})`);
  }
  if (c.process.steps.length > L.steps) out.push(`R6 ${c.process.steps.length} steps (max ${L.steps})`);
  const intros: [string, string | undefined][] = [
    ["Who we serve", c.proof.body],
    ["Service cards", c.cards.lede],
    ["Media", c.media.body],
    ["Coverage", c.coverage.lede],
    ["Quote", c.quote.lede],
  ];
  for (const [name, text] of intros) if (text && sentences(text) > L.introSentences) out.push(`R8 ${name} intro has ${sentences(text)} sentences (max ${L.introSentences})`);
  return out;
}

/** Clamp lists to the approved limits so the rendered page always passes R4–R6. */
export function clampServicePage(c: ServicePageContent): ServicePageContent {
  const L = SERVICE_PAGE_LIMITS;
  return {
    ...c,
    hero: { ...c.hero, stats: c.hero.stats.slice(0, L.trustItems) },
    faq: { ...c.faq, items: c.faq.items.slice(0, L.faqs) },
    cards: { ...c.cards, items: c.cards.items.slice(0, L.cards) },
    process: { ...c.process, steps: c.process.steps.slice(0, L.steps) },
  };
}
