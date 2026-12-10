import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { CtvVideo } from "@/components/snow/CtvVideo";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowSpace, snowText } from "@/components/snow/snow-ui";
import { GlcGlow, GlcGrain, GlcMark, GlcStackLines } from "@/components/design-library/GlcLayers";
import { GlcLineIcon } from "@/components/design-library/GlcLineIcon";
import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";

/**
 * CTV authority split — balanced side-by-side:
 * [ media card 7 | copy card 5 ] equal height on lg+
 * Left: player grows to fill; credit bar pinned bottom.
 * Right: one full-height panel (header + body + CTAs) — no floating gap.
 */
export function CtvProof() {
  return (
    <section
      id="ctv"
      className="section-major snow-band band-dark-field relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-ctv-h2"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-1 bg-[color:var(--y)]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(165deg,rgb(242_183_5/0.12),transparent_50%)]"
        aria-hidden
      />
      <GlcGrain className="z-0" />
      <GlcGlow className="z-0" at="80% 20%" />
      <GlcMark placement="bottom-left" className="z-0" />
      <GlcStackLines className="-right-20 top-16 z-0 rotate-12 opacity-50" />

      <div className={`${snowContainer} grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14`}>
        {/* Media card */}
        <figure className="relative flex min-w-0 flex-col overflow-hidden border border-white/12 shadow-[0_24px_60px_rgb(0_0_0/0.4)] lg:col-span-7">
          <div className="relative aspect-video min-h-0">
            <CtvVideo variant="cinema" />
          </div>
          <figcaption className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/12 border-l-4 border-l-[color:var(--y)] bg-[rgb(10_12_11/0.7)] px-5 py-3.5 sm:px-6">
            <div className="flex min-h-[44px] flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-serif text-lg font-bold uppercase tracking-[0.08em] text-white" aria-hidden>
                CTV
              </span>
              <span className="hidden h-6 w-px bg-white/20 sm:block" aria-hidden />
              <p className="text-sm font-semibold leading-snug text-white">{ctvSnowFeature.figcaption}</p>
            </div>
          </figcaption>
        </figure>

        {/* Copy sits directly on the band: no nested panel. */}
        <div className="flex min-w-0 flex-col lg:col-span-5">
          <SnowSectionHead
            id="snow-ctv-h2"
            tone="dark"
            eyebrow={SNOW.ctv.eyebrow}
            line1={SNOW.ctv.headingLine1}
            line2={SNOW.ctv.headingLine2}
          />
          <p className={`${snowSpace.headToLede} ${snowText} text-white/90`}>{SNOW.ctv.body}</p>
          <p className={`${snowSpace.headToLede} font-serif text-xl font-bold uppercase tracking-[0.02em] text-[color:var(--y)] sm:text-2xl`}>
            {SNOW.ctv.supporting}
          </p>

          <div className={`${snowSpace.contentToCta} flex flex-col gap-3 sm:flex-row sm:flex-wrap`}>
            <a href={SNOW.ctv.articleUrl} target="_blank" rel="noopener noreferrer" className={snowBtn.primaryMd}>
              {SNOW.ctv.watchCta}
            </a>
            <Link href="#quote" className={snowBtn.outlineMd}>
              {SNOW.ctv.quoteCta}
            </Link>
          </div>
        </div>
      </div>

      {/* "Why choose Ground Level" glass cards (design library), square corners per the brand rules. */}
      <div className={`${snowContainer} pt-0!`}>
        <ul className="grid gap-5 md:grid-cols-3">
          {SNOW.sites.points.map((p, i) => (
            <li
              key={p.title}
              className="relative border border-white/20 bg-[rgb(10_12_11/0.62)] px-6 py-7 backdrop-blur-[8px] transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[color:var(--y)] motion-reduce:hover:translate-y-0"
            >
              <GlcLineIcon name={(["camera", "clock", "flake"] as const)[i]} className="mb-3.5 size-11 text-[color:var(--y)]" />
              <h3 className="font-sans text-[19px] font-bold leading-tight text-white">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
