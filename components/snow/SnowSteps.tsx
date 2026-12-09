import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { SnowIcon } from "@/components/snow/SnowIcon";
import { snowBtn, snowCardGlass, snowContainer, snowH3Base, snowSpace, snowText } from "@/components/snow/snow-ui";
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

      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-steps-h2"
          tone="dark"
          eyebrow={steps.eyebrow}
          line1={steps.headingLine1}
          line2={steps.headingLine2}
        />

        <ol className={`relative ${snowSpace.headToContent} grid gap-8 lg:grid-cols-4 lg:gap-6`}>
          {/* Thin connecting line through the circle centres. */}
          <span
            className="pointer-events-none absolute bottom-8 left-8 top-8 w-px bg-[color:var(--y)]/50 lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-8 lg:h-px lg:w-auto"
            aria-hidden
          />
          {steps.items.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[64px_1fr] gap-5 lg:flex lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-[1] flex size-16 items-center justify-center rounded-full bg-[color:var(--y)] text-[color:var(--ink-deep)] shadow-[0_0_0_8px_rgb(10_12_11),0_12px_28px_rgb(0_0_0/0.45)]">
                <SnowIcon name={step.icon} className="size-7" />
                <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-[color:var(--ink-deep)] font-label text-xs font-semibold text-[color:var(--y)] ring-2 ring-[color:var(--y)]">
                  {i + 1}
                  <span className="sr-only">. </span>
                </span>
              </span>
              <div className={`min-w-0 lg:mt-6 lg:px-2 ${snowCardGlass} p-5 lg:w-full`}>
                <h3 className={`${snowH3Base} text-white`}>{step.title}</h3>
                <p className={`${snowSpace.titleToText} ${snowText} text-white/85`}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={`${snowSpace.contentToCta} flex flex-col gap-3 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:gap-6`}>
          <Link href="#quote" className={snowBtn.primaryMd}>
            {steps.cta}
          </Link>
          <p className="text-center text-sm text-white/90 sm:text-left">{hero.reassurance}</p>
        </div>
      </div>
    </section>
  );
}
