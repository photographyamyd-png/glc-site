import Image from "next/image";
import type { ReactNode } from "react";
import { FaqAccordion, PlateImage, VideoFrame } from "@/components/brand/interactive";
import { CapabilityRow, PhotoServiceCard, ProofCard, surface, type Img } from "@/components/brand/cards";
import { QuoteFormCard } from "@/components/brand/forms";
import { CallButtons, Icon, SectionHeading, TrustRow } from "@/components/brand/primitives";
import { BackgroundLoopVideo } from "@/components/ui/BackgroundLoopVideo";
import { GlcGlow, GlcGrain, GlcMark, GlcShard, GlcStackLines } from "@/components/design-library/GlcLayers";
import type { GlcLineIconName } from "@/components/design-library/GlcLineIcon";
import { btn, glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Section kit. Each section has a default tone (SECTION_KIT in lib/brand) but accepts the other,
 * so the guide can show both. Headings default to h2 (the guide never adds a second H1).
 * Every section takes optional content props; without them it shows the guide's sample copy.
 * Live pages pass their own copy through components/brand/BrandServicePage.tsx.
 */
type Head = { eyebrow?: string; lines?: readonly string[] };
type Sect = { id?: string; label?: string };

function Band({ t, id, children, label, className = "" }: { t: Tone; id?: string; children: ReactNode; label: string; className?: string }) {
  return (
    <section id={id} aria-label={label} className={`${glc.band[t]} ${className}`}>
      {children}
    </section>
  );
}

/** Decorative GLC layers for dark bands; light bands get the faded L-mark only. */
function Layers({ t, shard = false }: { t: Tone; shard?: boolean }) {
  if (t === "light") {
    return (
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 overflow-hidden lg:w-1/3" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG */}
        <img src="/images/Logos/claude-logic-mark.svg" alt="" width={100} height={100} className="absolute -right-[10%] top-[4%] h-auto w-[min(60vw,400px)] max-w-none opacity-[0.18]" />
      </div>
    );
  }
  return (
    <>
      <GlcGrain className="z-0" />
      <GlcGlow className="z-0" />
      <GlcStackLines className="-left-[60px] top-[80px] z-0 -rotate-[14deg] opacity-50" />
      <GlcMark placement="bottom-right" className="z-0" />
      {shard ? <GlcShard className="absolute inset-x-0 bottom-0 z-[5]" /> : null}
    </>
  );
}

/* S1 HERO ------------------------------------------------------------------------------------- */
export function HeroSection({
  t = "dark",
  img,
  headingAs = "h2",
  lines,
  id,
  label = "Hero example",
  sub = "Excavation, grading, foundations, drainage, hauling and snow removal for commercial sites across Barrie, Orillia and Simcoe County.",
  panelTitle = "Get your project priced before it starts",
  primaryCta = "Get a free quote",
  reassurance = "Free site assessment. Written quote. No obligation.",
  callLead = "Rather talk now? The owners pick up.",
  stats,
  videoSrc,
  priority = false,
  clearHeader = false,
}: Sect & {
  t?: Tone;
  img: Img;
  headingAs?: "h1" | "h2";
  lines: readonly [string, string, string];
  sub?: string;
  panelTitle?: string;
  primaryCta?: string;
  reassurance?: string;
  callLead?: string;
  stats?: readonly { value: string; label: string }[];
  videoSrc?: string;
  priority?: boolean;
  /** Page-top hero under the fixed site header: pad the content clear of it. */
  clearHeader?: boolean;
}) {
  const H = headingAs;
  const dark = t === "dark";
  const c = glc.text[t];
  return (
    <Band t={t} id={id} label={label}>
      {dark ? (
        <div className="absolute inset-0 -z-10">
          {videoSrc ? (
            <BackgroundLoopVideo src={videoSrc} posterSrc={img.src} posterAlt={img.alt} ariaLabel={img.alt} decorative preload="none" deferVideoMount posterSizes="100vw" imageClassName="object-cover" />
          ) : (
            <Image src={img.src} alt={img.alt} fill sizes="100vw" priority={priority} className="object-cover" />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_12_11/0.72),rgb(10_12_11/0.55)_45%,rgb(10_12_11/0.92))] lg:bg-[linear-gradient(90deg,rgb(10_12_11/0.9),rgb(10_12_11/0.55)_45%,rgb(10_12_11/0.1))]" />
        </div>
      ) : null}
      <Layers t={t} shard={dark} />
      <div className={`${glc.container} ${dark ? "pb-28 lg:pb-44" : ""}`} style={clearHeader ? { paddingTop: "calc(var(--header) + 40px)" } : undefined}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            {!dark ? (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden lg:hidden">
                <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-cover" />
              </div>
            ) : null}
            <H className={`${glc.h1} ${c.main}`}>
              <span>{lines[0]}</span> <span>{lines[1]}</span>{" "}
              <span>{lines[2]}</span>
            </H>
            <p className={`mt-8 max-w-[36rem] ${glc.spine} ${glc.lede} ${c.main}`}>{sub}</p>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <div className={glc.plate}>
              <div className={`${tone(t, glc.card, glc.panel)} p-6 shadow-[var(--glc-shadow-raised)] sm:p-8`}>
                <p className={`${glc.h3Sm} ${c.main}`}>{panelTitle}</p>
                <a href="#quote" className={`${btn("primary", "lg", t)} mt-6 w-full`}>{primaryCta}</a>
                <p className={`mt-3 text-center ${glc.small} ${c.muted}`}>{reassurance}</p>
                <div className={`mt-6 border-t pt-5 ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`}>
                  <p className={`${glc.small} ${c.muted}`}>{callLead}</p>
                  <CallButtons t={t} size="lg" className="mt-3 lg:grid-cols-1 xl:grid-cols-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`mt-10 border-t pt-6 lg:mt-12 ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`}>
          <TrustRow t={t} items={stats} />
        </div>
      </div>
    </Band>
  );
}

/* S2 SPLIT PROOF -------------------------------------------------------------------------------- */
export const PROOF_POINTS: readonly { icon: GlcLineIconName; title: string; text: string }[] = [
  { icon: "walk", title: "Site assessed", text: "We walk the site before we price it" },
  { icon: "doc", title: "In writing", text: "Scope, schedule and price" },
  { icon: "shield", title: "Insured", text: "Liability coverage, WSIB compliant" },
  { icon: "phone", title: "Owners on the phone", text: "Terry and Ramon answer their own calls" },
];

export function SplitProofSection({
  t = "light",
  img,
  id,
  label = "Split proof example",
  eyebrow = "Who we serve",
  lines = ["Site work for commercial projects", "in Barrie and Orillia"],
  body = "Developers, general contractors, property managers and municipalities. Projects that need the ground right before anything is built on it.",
  cta = "Book a site assessment",
  points = PROOF_POINTS,
}: Sect & Head & { t?: Tone; img: Img; body?: string; cta?: string; points?: readonly { icon: GlcLineIconName; title: string; text: string }[] }) {
  return (
    <Band t={t} id={id} label={label}>
      <Layers t={t} />
      <div className={glc.container}>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.9fr] lg:gap-10">
          <div className="min-w-0">
            <SectionHeading t={t} eyebrow={eyebrow} lines={lines} />
            <p className={`${glc.space.headToLede} ${glc.body} ${glc.text[t].main}`}>{body}</p>
            <a href="#quote" className={`${btn("primary", "md", t)} mt-8`}>{cta}</a>
          </div>
          <div className="-order-1 min-w-0 md:order-none">
            <PlateImage img={img} className="h-full" aspect="aspect-[16/9] md:aspect-auto md:h-full md:min-h-[340px]" />
          </div>
          <ul className="grid gap-3 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
            {points.map((p) => (
              <li key={p.title}>
                <ProofCard t={t} {...p} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Band>
  );
}

/* S3 CARD GRID ---------------------------------------------------------------------------------- */
export function CardGridSection({
  t = "light",
  items,
  id,
  label = "Card grid example",
  eyebrow = "What we do",
  lines = ["Six services, one crew", "across Simcoe County"],
  lede = "From the first dig to the last load hauled, and the winter after.",
  ctaLine = "Not sure which service you need? Tell us about the site.",
  cta = "Get a quote for your project",
}: Sect & Head & { t?: Tone; items: readonly { img: Img; title: string; text: string; short?: string; badge?: string; href?: string }[]; lede?: string; ctaLine?: string; cta?: string }) {
  return (
    <Band t={t} id={id} label={label}>
      <div className={glc.container}>
        <SectionHeading t={t} eyebrow={eyebrow} lines={lines} lede={lede} />
        <ul className={`${glc.space.headToContent} grid ${glc.space.gridGap} sm:grid-cols-2 lg:grid-cols-3`}>
          {items.map((it) => (
            <li key={it.title}>
              <PhotoServiceCard t={t} {...it} />
            </li>
          ))}
        </ul>
        <div className={`${glc.space.contentToCta} flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
          <p className={`${glc.h3Sm} ${glc.text[t].main}`}>{ctaLine}</p>
          <a href="#quote" className={btn("primary", "md", t)}>{cta}</a>
        </div>
      </div>
    </Band>
  );
}

/* S4 PROCESS ----------------------------------------------------------------------------------- */
export const PROCESS_STEPS: readonly { icon: GlcLineIconName; title: string; text: string }[] = [
  { icon: "walk", title: "Free site assessment", text: "We walk the site and note access, soil, drainage and hazards." },
  { icon: "doc", title: "Written scope and price", text: "Schedule, scope and what is included, in writing." },
  { icon: "truck", title: "We mobilize", text: "Crews and equipment arrive on the agreed date." },
  { icon: "check", title: "Handover", text: "A final walk-through with you before we leave the site." },
];

export function ProcessSection({
  t = "dark",
  id,
  label = "Process example",
  eyebrow = "How it works",
  lines = ["How a project works", "from first call to handover"],
  steps = PROCESS_STEPS,
  cta = "Book your free site assessment",
  note = "Free site assessment. Written quote. No obligation.",
}: Sect & Head & { t?: Tone; steps?: readonly { icon: GlcLineIconName; title: string; text: string }[]; cta?: string; note?: string }) {
  const c = glc.text[t];
  const ring = tone(t, "shadow-[0_0_0_8px_var(--glc-canvas)]", "shadow-[0_0_0_8px_var(--glc-ink)]");
  return (
    <Band t={t} id={id} label={label}>
      <Layers t={t} />
      <div className={glc.container}>
        <SectionHeading t={t} eyebrow={eyebrow} lines={lines} />
        <ol className={`relative ${glc.space.headToContent} grid gap-8 md:grid-cols-4 md:gap-6`}>
          <span
            className="pointer-events-none absolute bottom-[30px] left-[29px] top-[30px] w-0.5 bg-[repeating-linear-gradient(180deg,var(--glc-yellow)_0_10px,transparent_10px_18px)] md:bottom-auto md:left-[30px] md:right-[12%] md:h-0.5 md:w-auto md:bg-[repeating-linear-gradient(90deg,var(--glc-yellow)_0_10px,transparent_10px_18px)]"
            aria-hidden
          />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-20 md:pl-0">
              <span className={`absolute left-0 top-0 grid size-[60px] place-items-center rounded-full bg-[color:var(--glc-yellow)] text-[color:var(--glc-ink)] md:static md:mb-5 ${ring}`}>
                <Icon name={s.icon} className="size-7" />
              </span>
              <p className={`${glc.eyebrow} ${tone(t, "text-[color:var(--glc-muted-light)]", "text-[color:var(--glc-yellow)]")}`}>Step {i + 1}</p>
              <h3 className={`mt-1 ${glc.h3} ${c.main}`}>{s.title}</h3>
              <p className={`${glc.space.titleToText} ${glc.body} ${c.muted}`}>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className={`${glc.space.contentToCta} flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6`}>
          <a href="#quote" className={btn("primary", "md", t)}>{cta}</a>
          <p className={`${glc.small} ${c.muted}`}>{note}</p>
        </div>
      </div>
    </Band>
  );
}

/* S5 COVERAGE ---------------------------------------------------------------------------------- */
type CoverageCopy = {
  lede: string;
  barrie: { text: string; link: { label: string; href: string } };
  orillia: { kicker: string; text: string; link: { label: string; href: string } };
  simcoe: { text: string; link: { label: string; href: string } };
};
const COVERAGE_SAMPLE: CoverageCopy = {
  lede: "One crew and one standard across the county, all year.",
  barrie: { text: "Commercial sites, plazas and industrial parks from the Bayfield and Dunlop corridors to the Highway 400 business parks.", link: { label: "Our work in Barrie", href: "#" } },
  orillia: { kicker: "Highway 11 corridor", text: "Commercial and industrial sites along Memorial Avenue, West Street and Coldwater Road.", link: { label: "Our work in Orillia", href: "#" } },
  simcoe: { text: "The same crews and written quotes across the rest of the county.", link: { label: "Service area", href: "#" } },
};

export function CoverageSection({
  t = "light",
  barrie,
  orillia,
  id,
  label = "Coverage example",
  eyebrow = "Coverage",
  lines = ["Commercial site work in Barrie, Orillia", "and Simcoe County"],
  copy = COVERAGE_SAMPLE,
}: Sect & Head & { t?: Tone; barrie: Img; orillia: Img; copy?: CoverageCopy }) {
  const c = glc.text[t];
  const card = tone(t, glc.card, glc.panel);
  const link = (l: { label: string; href: string }) => (
    <a href={l.href} className={`mt-auto pt-6 ${glc.arrowLink} ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")} after:absolute after:inset-0 after:content-['']`}>
      {l.label} <Icon name="arrow" className="size-4" />
    </a>
  );
  return (
    <Band t={t} id={id} label={label}>
      <Layers t={t} />
      <div className={glc.container}>
        <SectionHeading t={t} eyebrow={eyebrow} lines={lines} lede={copy.lede} />
        <ul className={`${glc.space.headToContent} grid gap-4 lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_auto] lg:gap-5`}>
          <li className="group relative isolate flex min-h-[300px] flex-col sm:min-h-[420px] justify-end overflow-hidden bg-[color:var(--glc-ink)] lg:row-span-2 lg:min-h-[560px]">
            <Image src={barrie.src} alt={barrie.alt} fill sizes="(min-width:1024px) 54vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.06] motion-reduce:group-hover:scale-100" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[rgb(30_28_26/0.95)] via-[rgb(30_28_26/0.55)] to-[rgb(30_28_26/0.05)]" aria-hidden />
            <a href={copy.barrie.link.href} className="relative flex flex-col px-6 pb-8 pt-10 after:absolute after:inset-0 after:content-[''] sm:px-9">
              <span className="font-[family-name:var(--glc-font-display)] text-[clamp(2.75rem,5vw,4rem)] font-bold uppercase leading-[0.9] text-white">Barrie</span>
              <span className={`mt-4 max-w-[46ch] ${glc.body} text-white/85`}>{copy.barrie.text}</span>
              <span className={`mt-6 ${glc.arrowLink} text-[color:var(--glc-yellow)]`}>{copy.barrie.link.label} <Icon name="arrow" className="size-4" /></span>
            </a>
            <span className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[color:var(--glc-yellow)] transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
          </li>
          <li className={`relative flex flex-col ${card} p-6 sm:p-8`}>
            <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
              <div className="flex flex-col">
                <span className={`inline-flex items-center gap-2 ${glc.eyebrow} ${c.muted}`}><Icon name="pin" className="size-4" /> {copy.orillia.kicker}</span>
                <h3 className={`mt-3 font-[family-name:var(--glc-font-display)] text-[2.25rem] font-bold uppercase leading-none ${c.main}`}>Orillia</h3>
                <p className={`mt-3 ${glc.body} ${c.muted}`}>{copy.orillia.text}</p>
                {link(copy.orillia.link)}
              </div>
              <div className="relative hidden aspect-[3/4] self-start overflow-hidden sm:block">
                <Image src={orillia.src} alt={orillia.alt} fill sizes="144px" className="object-cover" />
              </div>
            </div>
          </li>
          <li className={`relative flex flex-col ${card} ${glc.railTop} p-6 sm:p-8`}>
            <span className={`inline-flex items-center gap-2 ${glc.eyebrow} ${c.muted}`}><Icon name="pin" className="size-4" /> Region-wide</span>
            <h3 className={`mt-3 font-[family-name:var(--glc-font-display)] text-[2.25rem] font-bold uppercase leading-none ${c.main}`}>Simcoe County</h3>
            <p className={`mt-3 max-w-[52ch] ${glc.body} ${c.muted}`}>{copy.simcoe.text}</p>
            {link(copy.simcoe.link)}
          </li>
        </ul>
      </div>
    </Band>
  );
}

/* S6 MEDIA FEATURE ------------------------------------------------------------------------------ */
export function MediaFeatureSection({
  t = "dark",
  id,
  label = "Media feature example",
  eyebrow = "As seen on CTV News Barrie",
  lines = ["Local experts", "on CTV News Barrie"],
  body = "CTV News Barrie put Ground Level Contracting on camera to explain how Simcoe County sites keep moving. Any service video or press piece uses this layout.",
  cta = "Get a quote",
  watch = { label: "Watch the segment", href: "https://www.ctvnews.ca/barrie/video/2026/01/08/municipalities-relying-on-the-same-resource-to-manage-winter-weather/" },
}: Sect & Head & { t?: Tone; body?: string; cta?: string; watch?: { label: string; href: string } }) {
  const c = glc.text[t];
  return (
    <Band t={t} id={id} label={label}>
      <Layers t={t} />
      <div className={`${glc.container} grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12`}>
        <div className="min-w-0 lg:col-span-7">
          <VideoFrame t={t} />
        </div>
        <div className={`min-w-0 lg:col-span-5 ${surface(t)} p-6 sm:p-8`}>
          <SectionHeading t={t} eyebrow={eyebrow} lines={lines} />
          <p className={`${glc.space.headToLede} ${glc.body} ${c.main}`}>{body}</p>
          <div className={`${glc.space.contentToCta} flex flex-col gap-3 sm:flex-row sm:flex-wrap`}>
            <a href="#quote" className={btn("primary", "md", t)}>{cta}</a>
            <a href={watch.href} target="_blank" rel="noopener noreferrer" className={btn("secondary", "md", t)}>
              {watch.label}
            </a>
          </div>
        </div>
      </div>
    </Band>
  );
}

/* S7 FAQ --------------------------------------------------------------------------------------- */
export const SAMPLE_FAQ = [
  { q: "How much does a commercial project cost?", a: "It depends on site size, access, soil and scope. We assess the site for free and send a written quote before work starts." },
  { q: "Which areas do you serve?", a: "Barrie, Orillia and the rest of Simcoe County." },
  { q: "Can you take on the whole site?", a: "Yes. We can take a site from excavation and grading through drainage and hauling, or handle one stage for your general contractor." },
  { q: "Are you insured?", a: "Yes. We are fully insured with commercial liability coverage and our crews are WSIB compliant." },
] as const;

export function FaqSection({
  t = "light",
  id,
  label = "FAQ example",
  eyebrow = "Frequently asked",
  lines = ["Common questions", "about working with us"],
  items = SAMPLE_FAQ,
  sideTitle = "Still unsure? Call the owners",
  sideText = "Terry and Ramon answer their own phones.",
  openFirst = true,
  more,
}: Sect & Head & { t?: Tone; items?: readonly { q: string; a: string }[]; sideTitle?: string; sideText?: string; openFirst?: boolean; more?: { label: string; href: string } }) {
  const c = glc.text[t];
  return (
    <Band t={t} id={id} label={label}>
      <div className={`${glc.container} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header)+24px)]">
            <SectionHeading t={t} eyebrow={eyebrow} lines={lines} />
            <div className={`${glc.space.headToContent} hidden ${tone(t, glc.card, glc.panel)} p-6 lg:block`}>
              <p className={`${glc.h3Sm} ${c.main}`}>{sideTitle}</p>
              <p className={`mt-2 ${glc.small} ${c.muted}`}>{sideText}</p>
              <CallButtons t={t} size="md" className="mt-4 sm:grid-cols-1 xl:grid-cols-2" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <FaqAccordion t={t} items={items} name={`faq-${id ?? t}`} openFirst={openFirst} />
          {more ? (
            <p className={`mt-6 ${glc.body} ${c.main}`}>
              <a className={glc.link} href={more.href}>{more.label}</a>
            </p>
          ) : null}
        </div>
      </div>
    </Band>
  );
}

/* S8 QUOTE ------------------------------------------------------------------------------------- */
export function QuoteSection({
  t = "dark",
  img,
  id,
  label = "Quote example",
  eyebrow = "Get started",
  lines = ["Get a price", "for your project"],
  lede = "Send the site address, the service you need and your timeline. We'll review it and send a written quote.",
  form,
  links = [{ label: "about page", href: "/about/" }, { label: "contact page", href: "/contact/" }],
}: Sect & Head & { t?: Tone; img: Img; lede?: string; form?: ReactNode; links?: readonly { label: string; href: string }[] }) {
  const dark = t === "dark";
  const c = glc.text[t];
  return (
    <Band t={t} id={id} label={label}>
      {dark ? (
        <div className="absolute inset-0 -z-10" aria-hidden>
          <Image src={img.src} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.94)] via-[rgb(20_24_22/0.75)] to-[rgb(15_18_16/0.6)]" />
        </div>
      ) : null}
      <div className={`${glc.container} grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14`}>
        <div className="min-w-0 lg:col-span-6">
          <SectionHeading t={t} eyebrow={eyebrow} lines={lines} lede={lede} />
          <p className={`${glc.space.headToContent} ${glc.eyebrow} ${c.main}`}>Call now</p>
          <CallButtons t={t} size="md" className="mt-3 max-w-[32rem]" />
        </div>
        <div className="min-w-0 lg:col-span-6">
          {form ?? <QuoteFormCard t={t} />}
          <p className={`mt-4 ${glc.small} ${c.muted}`}>
            Prefer to talk first? See our{" "}
            {links.map((l, i) => (
              <span key={l.href}>
                {i > 0 ? (i === links.length - 1 ? " or the " : ", the ") : ""}
                <a className={glc.link} href={l.href}>{l.label}</a>
              </span>
            ))}
            .
          </p>
        </div>
      </div>
    </Band>
  );
}

/* S9 WHY CHOOSE (glass band) -------------------------------------------------------------------- */
export function WhyChooseSection({ t = "dark", img }: { t?: Tone; img: Img }) {
  const dark = t === "dark";
  const c = glc.text[t];
  const cards: { icon: GlcLineIconName; title: string; text: string }[] = [
    { icon: "phone", title: "Owners on the phone", text: "Terry and Ramon answer their own calls and walk every site." },
    { icon: "doc", title: "Written quotes", text: "Scope, schedule and price in writing before work starts." },
    { icon: "shield", title: "Insured and WSIB compliant", text: "Commercial liability coverage on every job." },
  ];
  return (
    <Band t={t} label="Why choose example">
      {dark ? (
        <div className="absolute inset-0 -z-10" aria-hidden>
          <Image src={img.src} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_15_18/0.94),rgb(14_15_18/0.86))]" />
        </div>
      ) : null}
      <Layers t={t} />
      <div className={glc.container}>
        <SectionHeading t={t} align="center" eyebrow="Why clients come back" lines={["Why choose", "Ground Level"]} lede="Commercial crews for excavation, site work and winter operations." />
        <ul className={`${glc.space.headToContent} grid ${glc.space.gridGap} md:grid-cols-3`}>
          {cards.map((card) => (
            <li key={card.title} className={`${dark ? glc.glass : "border border-[color:var(--glc-line)] bg-white/70 backdrop-blur-[12px]"} p-6 sm:p-8`}>
              <Icon name={card.icon} className="size-10 text-[color:var(--glc-yellow)]" />
              <h3 className={`mt-4 ${glc.h3} ${c.main}`}>{card.title}</h3>
              <p className={`mt-2 ${glc.body} ${c.muted}`}>{card.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

/* S10 CTA BAND --------------------------------------------------------------------------------- */
export function CtaBandSection({ t = "dark" }: { t?: Tone }) {
  const c = glc.text[t];
  return (
    <Band t={t} label="CTA band example">
      <div className={`${glc.container} py-12! lg:py-16!`}>
        <div className={`flex flex-col gap-6 border-l-4 border-[color:var(--glc-yellow)] pl-5 lg:flex-row lg:items-center lg:justify-between`}>
          <div>
            <p className={`${glc.eyebrow} ${c.main}`}>Ready when you are</p>
            <p className={`mt-2 ${glc.h2} ${c.main}`}>
              <span>Talk to the owners</span> <span>today</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#quote" className={btn("primary", "md", t)}>Get a free quote</a>
            <CallButtons t={t} size="md" />
          </div>
        </div>
      </div>
    </Band>
  );
}

/* Capability rows section (homepage C1 pattern) ------------------------------------------------- */
export function CapabilityRowsSection({ t, rows }: { t: Tone; rows: readonly { img: Img; title: string; text: string }[] }) {
  return (
    <div className="grid gap-3">
      {rows.map((r) => (
        <CapabilityRow key={r.title} t={t} {...r} />
      ))}
    </div>
  );
}
