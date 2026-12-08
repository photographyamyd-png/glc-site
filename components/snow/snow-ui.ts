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
