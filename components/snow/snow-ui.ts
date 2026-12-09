/** Playbook frame: 1440 max, 80px gutters at lg. */
export const snowFrame = "mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-20";
/** Homepage hero interaction plane — `--max-bleed` + 28/40/80 gutters. */
export const snowHeroPlane =
  "relative z-10 mx-auto w-full max-w-[min(100%,var(--max-bleed))] px-7 py-16 sm:px-10 lg:px-20 lg:py-24";
/** Content bands: 64 mobile / 96 desktop (playbook C4 / C9). */
export const snowY = "py-16 lg:py-24";
export const snowInner = `${snowFrame} ${snowY}`;
/** Hero must clear the fixed site header before the 64/96 inset. */
export const snowHeroY =
  "pt-[calc(var(--header)+2.5rem)] pb-16 lg:pt-[calc(var(--header)+4rem)] lg:pb-20";

/** Flat yellow slab — Barlow Condensed micro-CTA (match site chrome, not Oswald). */
export const snowCtaYellow =
  "inline-flex min-h-14 items-center justify-center bg-[color:var(--y)] px-6 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] hover:bg-[color:var(--yellow-dark)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]";

/** Homepage header stack: yellow spine + `.eyebrow` + H2. */
export const snowHeaderSpine = "max-w-2xl border-l-4 border-[color:var(--y)] pl-5";
export const snowEyebrowDark = "eyebrow text-white";
export const snowEyebrowLight = "eyebrow text-ink";
export const snowH2Dark =
  "mt-3 font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl";
export const snowH2Light =
  "mt-3 font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-[color:var(--ink-deep)] sm:text-4xl";

/** Section body / lede — design-system §6 longform (Source Sans, 15px floor). */
export const snowBodyLight = "font-sans text-[15px] leading-[1.72] text-ink sm:text-base";
export const snowBodyDark = "font-sans text-[15px] leading-[1.72] text-white/90 sm:text-base";
/** Secondary panel / coverage detail on light (muted sparingly). */
export const snowBodyMuted = "font-sans text-sm leading-relaxed text-ink-muted sm:text-base";
/** Compact step/card support on dark glass (matches GLProcess). */
export const snowBodyCompactDark = "font-sans text-sm leading-relaxed text-white/90";
/** Process step titles — Source Sans UI label, not Oswald (matches GLProcess). */
export const snowStepTitle =
  "mt-2 font-sans text-sm font-semibold uppercase tracking-[0.06em] text-white";
/** Card / panel H3 — Oswald display (design-system §6). */
export const snowCardTitle =
  "font-serif text-xl font-bold uppercase leading-snug tracking-[0.04em] text-white sm:text-2xl";
/** Testimonial quote body — matches GLTestimonials featured size. */
export const snowQuoteBody =
  "font-sans text-[13px] leading-relaxed text-ink-muted sm:text-[15px] sm:leading-[1.7]";

/** Flat charcoal slab, yellow label — Barlow Condensed micro-CTA. */
export const snowCtaCharcoal =
  "inline-flex min-h-14 items-center justify-center bg-[color:var(--ink-deep)] px-6 font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--y)] hover:bg-[color:var(--charcoal-surf)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]";

/* ------------------------------------------------------------------------------------------
 * Snow hub system (Dec 2026 design review): one type scale, one spacing scale, one button set.
 * Every section on /services/snow-removal/ reads from these so sizes never drift again.
 * ---------------------------------------------------------------------------------------- */

/** Section inner frame: 56px top/bottom on phones, 80px from lg. Pair with `section-major snow-band`. */
export const snowContainer =
  "relative z-10 mx-auto w-full max-w-[min(100%,var(--max))] px-4 py-14 sm:px-6 lg:px-10 lg:py-20";

/** Vertical rhythm inside a section. */
export const snowSpace = {
  /** Eyebrow -> H2. */
  eyebrowToH2: "mt-2",
  /** H2 block -> lede paragraph. */
  headToLede: "mt-6",
  /** Header block -> main content (grid, list, form). */
  headToContent: "mt-10 lg:mt-12",
  /** Main content -> section CTA row. */
  contentToCta: "mt-10 lg:mt-12",
  /** Card / grid gap. */
  gridGap: "gap-6 lg:gap-8",
  /** Title -> text inside a card. */
  titleToText: "mt-2",
} as const;

/** Section H2: 32px phones -> 56px desktop, one weight and tracking everywhere. */
export const snowH2Base =
  "font-serif text-[clamp(2rem,4.2vw,3.5rem)] font-bold uppercase leading-[1] tracking-[-0.02em] [text-wrap:balance]";
/** Card / step H3: 20 -> 24px. */
export const snowH3Base =
  "font-serif text-xl font-bold uppercase leading-tight tracking-[0.02em] [text-wrap:balance] sm:text-2xl";
/** Section lede (one per section, under the H2). */
export const snowLede = "font-sans text-[17px] leading-[1.6] [text-wrap:pretty]";
/** Card and step body text. */
export const snowText = "font-sans text-[15px] leading-[1.65] sm:text-base";

const btnBase =
  "inline-flex items-center justify-center text-center font-semibold uppercase tracking-[0.12em]";
/**
 * Buttons: two styles (yellow primary, outlined secondary on dark) x three sizes.
 * Large 56px: hero and form submit + call buttons. Medium 48px: section CTAs. Small 44px: sticky nav.
 */
export const snowBtn = {
  primaryLg: `cta-hero-fill ${btnBase} min-h-14 px-8 text-[13px]`,
  primaryMd: `cta-hero-fill ${btnBase} min-h-12 px-7 text-xs`,
  primarySm: `cta-hero-fill ${btnBase} min-h-11 px-4 text-xs`,
  outlineMd: `cta-outline-light ${btnBase} min-h-12 px-7 text-xs`,
  /** Stacked "Call Terry / (705) 619-4902" call button on dark bands (56px). */
  callLg: "cta-outline-light flex min-h-14 flex-col items-center justify-center px-4 py-1 text-center leading-tight",
} as const;

/* Layered surfaces (Dec 2026 refactor). */
/** Raised white card on light bands. */
export const snowCardLight =
  "border border-[color:var(--ink-deep)]/10 bg-white shadow-[0_1px_0_rgb(30_28_26/0.04),0_18px_40px_rgb(30_28_26/0.10)]";
/** Glass card on dark / photo-backed bands. */
export const snowCardGlass =
  "border border-white/15 bg-[rgb(255_255_255/0.06)] backdrop-blur-md shadow-[0_20px_50px_rgb(0_0_0/0.35)]";
/** Small-card title (level 3 in the type stack): Source Sans semibold, sentence case. */
export const snowCardTitle3 = "font-sans text-lg font-bold leading-snug sm:text-xl";
/** Yellow square icon badge with ink icon. */
export const snowIconBadge =
  "flex size-12 shrink-0 items-center justify-center bg-[color:var(--y)] text-[color:var(--ink-deep)]";
/** Outline icon chip on dark (yellow icon, thin yellow border). */
export const snowIconChipDark =
  "flex size-12 shrink-0 items-center justify-center border border-[color:var(--y)]/60 text-[color:var(--y)]";
