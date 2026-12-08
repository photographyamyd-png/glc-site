import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

/**
 * Process: a bold numbered sequence on the dark field. Yellow number blocks sit on one rail
 * (vertical on phones, horizontal from lg) so the four steps read as a single path.
 */
export function SnowSteps() {
  const { steps, hero } = SNOW;

  return (
    <section
      id="process"
      className="section-major snow-band band-dark-field relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-steps-h2"
    >
      {/* Photo stays as texture only: heavily scrimmed so the type carries the section. */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={SNOW_HUB_PAGE_IMAGES.steps.src}
          alt=""
          fill
          className="object-cover object-center opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_12_11/0.92),rgb(10_12_11/0.86)_50%,rgb(10_12_11/0.96))]" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgb(242_183_5/0.14),transparent_45%)]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[color:var(--y)]" aria-hidden />

      <div className="relative mx-auto max-w-[min(100%,var(--max))] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="border-l-4 border-[color:var(--y)] pl-5">
          <p className="eyebrow text-white">{steps.eyebrow}</p>
          <h2
            id="snow-steps-h2"
            className="mt-2 max-w-[22ch] font-serif text-[clamp(1.875rem,6.4vw,3.5rem)] font-bold uppercase leading-[1] tracking-tight text-white"
          >
            <span className="block">{steps.headingLine1}</span>{" "}
            <span className="mt-1 block text-[color:var(--y)]">{steps.headingLine2}</span>
          </h2>
        </div>

        <ol className="relative mt-10 grid gap-8 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {/* Rail */}
          <span
            className="pointer-events-none absolute bottom-6 left-7 top-6 w-[3px] bg-[color:var(--y)]/35 lg:bottom-auto lg:left-7 lg:right-7 lg:top-[26px] lg:h-[3px] lg:w-auto"
            aria-hidden
          />
          {steps.items.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[56px_1fr] gap-4 lg:block">
              <span
                className="relative z-[1] flex size-14 items-center justify-center bg-[color:var(--y)] font-serif text-2xl font-bold text-[color:var(--ink-deep)] shadow-[0_0_0_6px_rgb(10_12_11),0_10px_24px_rgb(0_0_0/0.4)]"
                aria-hidden
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 lg:mt-6 lg:pr-2">
                <h3 className="font-serif text-xl font-bold uppercase leading-tight tracking-[0.02em] text-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] leading-[1.65] text-white/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:gap-6 lg:mt-14">
          <Link
            href="#quote"
            className="cta-hero-fill inline-flex min-h-[52px] items-center justify-center px-8 text-center text-xs font-semibold uppercase tracking-[0.12em]"
          >
            {steps.cta}
          </Link>
          <p className="text-center text-sm text-white/85 sm:text-left">{hero.reassurance}</p>
        </div>
      </div>
    </section>
  );
}
