import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { CtvVideo } from "@/components/snow/CtvVideo";
import { snowBodyLight } from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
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
      className="section-major band-light relative isolate scroll-mt-[var(--header)] overflow-hidden view-reveal"
      aria-labelledby="snow-ctv-h2"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-1 bg-[color:var(--y)]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(165deg,rgb(242_183_5/0.09),transparent_46%)]"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="center-right" className="opacity-[0.08]" />

      <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        {/* Media card */}
        <figure className="relative flex min-w-0 flex-col overflow-hidden border border-[color:var(--g200)] shadow-[0_20px_48px_rgb(0_0_0/0.12)] lg:col-span-7">
          <div className="relative aspect-video min-h-0 lg:aspect-auto lg:flex-1">
            <CtvVideo variant="cinema" />
          </div>
          <figcaption className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[color:var(--g200)] border-l-4 border-l-[color:var(--y)] bg-white px-5 py-3.5 sm:px-6">
            <div className="flex min-h-[44px] flex-wrap items-center gap-3 sm:gap-4">
              <span className="font-serif text-lg font-bold uppercase tracking-[0.08em] text-ink" aria-hidden>
                CTV
              </span>
              <span className="hidden h-6 w-px bg-[color:var(--g200)] sm:block" aria-hidden />
              <p className="eyebrow text-ink">{ctvSnowFeature.asFeaturedOnLabel}</p>
            </div>
            <p className="eyebrow text-ink-muted">{SNOW.ctv.date}</p>
          </figcaption>
        </figure>

        {/* Copy card — same outer height; content fills the panel */}
        <div className="relative flex min-w-0 flex-col lg:col-span-5">
          <div className="bespoke-surface panel-machined flex h-full flex-col border border-[color:var(--g200)] border-l-4 border-l-[color:var(--y)] bg-white p-5 sm:p-6 lg:p-8">
            <div className="border-l-4 border-[color:var(--y)] pl-5">
              <p className="eyebrow text-ink">{SNOW.ctv.eyebrow}</p>
              <h2
                id="snow-ctv-h2"
                className="mt-3 font-serif text-2xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-3xl lg:text-[2.15rem] lg:leading-[1.12]"
              >
                <span className="block">{SNOW.ctv.headingLine1}</span>
                <span className="mt-2 block text-[color:var(--y)]">{SNOW.ctv.headingLine2}</span>
              </h2>
            </div>

            <p className={`mt-6 ${snowBodyLight} lg:mt-8`}>{SNOW.ctv.body}</p>
            <p className="mt-5 font-serif text-xl font-bold uppercase tracking-[0.04em] text-[color:var(--y)] sm:text-2xl">
              {SNOW.ctv.supporting}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-auto lg:pt-8">
              <a
                href={SNOW.ctv.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-hero-fill inline-flex min-h-[44px] items-center justify-center px-8 py-4 text-center text-xs font-semibold uppercase tracking-[0.12em]"
              >
                {SNOW.ctv.watchCta}
              </a>
              <Link
                href="#quote"
                className="inline-flex min-h-[44px] items-center justify-center border-[3px] border-[color:var(--ink-deep)] px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-[color:var(--y)] hover:bg-[color:var(--y)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
              >
                {SNOW.ctv.quoteCta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
