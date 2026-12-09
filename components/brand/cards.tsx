import Image from "next/image";
import type { ReactNode } from "react";
import type { GlcLineIconName } from "@/components/design-library/GlcLineIcon";
import { ArrowLink, Chip, Icon } from "@/components/brand/primitives";
import { btn, glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Brand cards. Every card takes the band tone it sits on; light = white card with 1px line,
 * dark = glass (over photos) or panel (on flat ink). Square corners everywhere.
 */

export type Img = { src: string; alt: string };

/** Base surface for a tone: white card on light, glass on dark. */
export function surface(t: Tone, glassOnDark = true) {
  return tone(t, glc.card, glassOnDark ? glc.glass : glc.panel);
}

/** C1 / C2: plain content card. */
export function ContentCard({ t, title, children, variant = "auto" }: { t: Tone; title: string; children: ReactNode; variant?: "auto" | "panel" }) {
  const c = glc.text[t];
  return (
    <div className={`${variant === "panel" ? tone(t, glc.card, glc.panel) : surface(t)} p-6 sm:p-8`}>
      <h3 className={`${glc.h3} ${c.main}`}>{title}</h3>
      <div className={`${glc.space.titleToText} ${glc.body} ${c.muted}`}>{children}</div>
    </div>
  );
}

/** Light-band frosted card: the light counterpart of the glass panel. */
export function FrostCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border border-[color:var(--glc-line)] bg-white/70 p-6 backdrop-blur-[12px] sm:p-8">
      <h3 className={`${glc.h3} text-[color:var(--glc-ink)]`}>{title}</h3>
      <div className={`${glc.space.titleToText} ${glc.body} text-[color:var(--glc-muted-light)]`}>{children}</div>
    </div>
  );
}

/** C3: photo service card. Whole card is the link; no numbers, no per-card button, no plate. */
export function PhotoServiceCard({ t, img, title, text, short, badge, href = "#quote" }: { t: Tone; img: Img; title: string; text: string; short?: string; badge?: string; href?: string }) {
  const c = glc.text[t];
  return (
    <article className={`group relative flex h-full flex-row sm:flex-col ${tone(t, glc.card, glc.panel)} transition-transform duration-200 ease-[var(--ease)] hover:-translate-y-1 motion-reduce:transform-none`}>
      {/* Phones: compact row card (thumbnail left) so a six-card grid stays short (R10 page length). */}
      <div className="relative w-28 shrink-0 overflow-hidden bg-[color:var(--glc-ink)] sm:aspect-[16/9] sm:w-auto">
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 48vw, 112px" className="object-cover transition-transform duration-500 ease-[var(--ease)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100" />
        {badge ? (
          <span className="absolute left-0 top-0 hidden sm:block">
            <Chip kind="ink">{badge}</Chip>
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-1 flex-col border-l-4 border-[color:var(--glc-yellow)] p-4 sm:border-l-0 sm:border-t-4 sm:p-6">
        <h3 className={`${glc.h3} ${c.main}`}>
          <a href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-[color:var(--glc-yellow)]">
            {title}
          </a>
        </h3>
        {short ? <p className={`${glc.space.titleToText} ${glc.body} ${c.muted} sm:hidden`}>{short}</p> : null}
        <p className={`${glc.space.titleToText} ${glc.body} ${c.muted} ${short ? "hidden sm:block" : ""}`}>{text}</p>
      </div>
    </article>
  );
}

/** C4: proof / icon card (Who we serve stack). */
export function ProofCard({ t, icon, title, text }: { t: Tone; icon: GlcLineIconName; title: string; text: string }) {
  const c = glc.text[t];
  return (
    <div className={`flex items-center gap-4 ${surface(t)} px-5 py-4`}>
      <span className={`grid size-12 shrink-0 place-items-center ${tone(t, "bg-[color:var(--glc-ink)] text-[color:var(--glc-yellow)]", "bg-[color:var(--glc-yellow)] text-[color:var(--glc-ink)]")}`}>
        <Icon name={icon} className="size-6" />
      </span>
      <div className="min-w-0">
        <p className={`${glc.h3Sm} ${c.main}`}>{title}</p>
        <p className={`mt-1 ${glc.small} ${c.muted}`}>{text}</p>
      </div>
    </div>
  );
}

/** C5: stat card. */
export function StatCard({ t, value, label, icon }: { t: Tone; value: string; label: string; icon?: GlcLineIconName }) {
  const c = glc.text[t];
  return (
    <div className={`${surface(t)} ${glc.railTop} p-6`}>
      {icon ? <Icon name={icon} className={`size-7 ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`} /> : null}
      <p className={`mt-3 ${glc.stat} ${c.main}`}>{value}</p>
      <p className={`mt-2 ${glc.small} ${c.muted}`}>{label}</p>
    </div>
  );
}

/** C6: testimonial / quote block. Placeholder text only until a client approves a real quote. */
export function TestimonialCard({ t }: { t: Tone }) {
  const c = glc.text[t];
  return (
    <figure className={`${surface(t)} ${glc.railLeft} p-6 sm:p-8`}>
      <svg viewBox="0 0 32 24" className="h-6 w-8 text-[color:var(--glc-yellow)]" fill="currentColor" aria-hidden>
        <path d="M0 24V13C0 5.8 4.2 1.4 12 0l1.4 3.4C9 4.8 7 7.6 6.8 11H12v13H0zm18 0V13c0-7.2 4.2-11.6 12-13l1.4 3.4C27 4.8 25 7.6 24.8 11H30v13H18z" />
      </svg>
      <blockquote className={`mt-4 ${glc.lede} ${c.main}`}>Placeholder: an approved client quote goes here, in the client&apos;s own words.</blockquote>
      <figcaption className={`mt-5 ${glc.eyebrow} ${c.muted}`}>Name, role · Property type</figcaption>
    </figure>
  );
}

/** C7: CTA card. */
export function CtaCard({ t }: { t: Tone }) {
  const c = glc.text[t];
  return (
    <div className={`${tone(t, glc.card, glc.panel)} ${glc.railTop} p-6 sm:p-8`}>
      <p className={`${glc.h3} ${c.main}`}>Get your project priced before it starts</p>
      <p className={`mt-2 ${glc.body} ${c.muted}`}>Free site assessment. Written quote. No obligation.</p>
      <a href="#quote" className={`${btn("primary", "md", t)} mt-5 w-full sm:w-auto`}>Get a free quote</a>
    </div>
  );
}

/** C8: capability row (homepage C1 rows): thumbnail + title + text, lift + yellow border + zoom on hover. */
export function CapabilityRow({ t, img, title, text }: { t: Tone; img: Img; title: string; text: string }) {
  const c = glc.text[t];
  return (
    <a href="#" className={`group grid grid-cols-[96px_1fr] items-center gap-4 border-l-4 border-transparent ${tone(t, glc.card, glc.panel)} p-3 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-l-[color:var(--glc-yellow)] sm:grid-cols-[128px_1fr_auto] sm:gap-6`}>
      <span className="relative block aspect-[4/3] overflow-hidden">
        <Image src={img.src} alt={img.alt} fill sizes="128px" className="object-cover transition-transform duration-500 group-hover:scale-[1.06]" />
      </span>
      <span className="min-w-0">
        <span className={`block ${glc.h3Sm} ${c.main}`}>{title}</span>
        <span className={`mt-1 block ${glc.small} ${c.muted}`}>{text}</span>
      </span>
      <Icon name="arrow" className={`hidden size-5 sm:block ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`} />
    </a>
  );
}

/** C9: field card (hauling H4): icon, title, text, arrow link. */
export function FieldCard({ t, icon, title, text }: { t: Tone; icon: GlcLineIconName; title: string; text: string }) {
  const c = glc.text[t];
  return (
    <div className={`flex h-full flex-col ${tone(t, glc.card, glc.panel)} p-6`}>
      <Icon name={icon} className={`size-9 ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`} />
      <h3 className={`mt-4 ${glc.h3} ${c.main}`}>{title}</h3>
      <p className={`mt-2 flex-1 ${glc.body} ${c.muted}`}>{text}</p>
      <div className="mt-4">
        <ArrowLink t={t} href="#">Learn more</ArrowLink>
      </div>
    </div>
  );
}

/** C10: why-choose row (hauling H6): number + title + text; fills on hover. */
export function WhyRow({ t, n, title, text }: { t: Tone; n: number; title: string; text: string }) {
  const c = glc.text[t];
  return (
    <div className={`group relative isolate grid grid-cols-[56px_1fr] gap-4 overflow-hidden border-b ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")} py-5`}>
      <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[color:var(--glc-yellow)] transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none" aria-hidden />
      <span className={`${glc.stat} ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")} group-hover:text-[color:var(--glc-ink)]`}>{String(n).padStart(2, "0")}</span>
      <span>
        <span className={`block ${glc.h3Sm} ${c.main} group-hover:text-[color:var(--glc-ink)]`}>{title}</span>
        <span className={`mt-1 block ${glc.small} ${c.muted} group-hover:text-[color:var(--glc-ink)]`}>{text}</span>
      </span>
    </div>
  );
}

/** C11: FAQ card (hauling H8): question as a card linking to its answer. */
export function FaqCard({ t, n, q }: { t: Tone; n: number; q: string }) {
  const c = glc.text[t];
  return (
    <a href="#" className={`flex h-full flex-col justify-between gap-6 ${tone(t, glc.card, glc.panel)} p-6 transition-colors hover:border-[color:var(--glc-yellow)]`}>
      <span className={`${glc.eyebrow} ${tone(t, "text-[color:var(--glc-muted-light)]", "text-[color:var(--glc-yellow)]")}`}>Question {n}</span>
      <span className={`${glc.h3Sm} ${c.main}`}>{q}</span>
      <span className={`${glc.arrowLink} ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`}>
        Read the answer <Icon name="arrow" className="size-4" />
      </span>
    </a>
  );
}

/** C12: photo tile: full-bleed photo with caption on a scrim. Always white text (photo is dark). */
export function PhotoTile({ img, title, caption }: { img: Img; title: string; caption: string }) {
  return (
    <figure className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden bg-[color:var(--glc-ink)] p-5">
      <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 30vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(30_28_26/0.92)] via-[rgb(30_28_26/0.35)] to-transparent" aria-hidden />
      <figcaption>
        <span className={`block ${glc.h3} text-white`}>{title}</span>
        <span className={`mt-1 block ${glc.small} text-white/85`}>{caption}</span>
      </figcaption>
    </figure>
  );
}

/** C13: homepage service card (icon, title, text, Learn more). */
export function ServiceIconCard({ t, icon, title, text }: { t: Tone; icon: GlcLineIconName; title: string; text: string }) {
  const c = glc.text[t];
  return (
    <a href="#" className={`group flex h-full flex-col ${surface(t)} p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[color:var(--glc-yellow)]`}>
      <span className={`grid size-14 place-items-center border ${tone(t, "border-[color:var(--glc-line)] text-[color:var(--glc-ink)]", "border-white/20 text-[color:var(--glc-yellow)]")}`}>
        <Icon name={icon} className="size-7" />
      </span>
      <span className={`mt-5 ${glc.h3} ${c.main}`}>{title}</span>
      <span className={`mt-2 flex-1 ${glc.body} ${c.muted}`}>{text}</span>
      <span className={`mt-5 ${glc.arrowLink} ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`}>
        Learn more <Icon name="arrow" className="size-4" />
      </span>
    </a>
  );
}
