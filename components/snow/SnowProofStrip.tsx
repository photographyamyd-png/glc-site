import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { snowBodyLight } from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function SnowProofStrip() {
  return (
    <section
      id="proof"
      className="section-major band-light relative scroll-mt-[var(--header)] overflow-hidden view-reveal"
      aria-labelledby="snow-proof-h2"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-1 bg-[color:var(--y)]" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(165deg,rgb(242_183_5/0.1),transparent_48%)]"
        aria-hidden
      />
      <ClaudeLogicWatermark placement="bottom-left" className="opacity-[0.08]" />

      <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-12 lg:px-10">
        <figure className="relative min-h-[240px] overflow-hidden border border-[color:var(--g200)] lg:col-span-5 lg:min-h-0">
          <Image
            src={SNOW_HUB_PAGE_IMAGES.proof.src}
            alt={SNOW_HUB_PAGE_IMAGES.proof.alt}
            fill
            className="object-cover object-[center_40%]"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.45)] via-transparent to-transparent"
            aria-hidden
          />
        </figure>

        <div className="lg:col-span-7">
          <div className="max-w-2xl border-l-4 border-[color:var(--y)] pl-5">
            <p className="eyebrow text-ink">{SNOW.proof.eyebrow}</p>
            <h2
              id="snow-proof-h2"
              className="mt-3 font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-ink sm:text-4xl"
            >
              <span className="block">{SNOW.proof.headingLine1}</span>
              <span className="mt-2 block text-[color:var(--y)]">{SNOW.proof.headingLine2}</span>
            </h2>
          </div>

          <div className="bespoke-surface panel-machined mt-8 border border-[color:var(--g200)] border-l-4 border-l-[color:var(--y)] bg-white p-5 sm:p-6 lg:ml-[var(--dna-stagger-sm)]">
            <ul className="space-y-3">
              {SNOW.proof.items.map((item) => (
                <li key={item} className={`flex gap-3 ${snowBodyLight}`}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[color:var(--y)]" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={SNOW.sectionCta.href}
              className="cta-primary mt-8 inline-flex min-h-[44px] items-center px-8 py-4 text-xs font-semibold uppercase tracking-[0.12em]"
            >
              {SNOW.proof.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
