import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowH3Base, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES, SNOW_MEDIA } from "@/lib/site/snow-removal-media";
import { SnowLayers } from "@/components/snow/SnowLayers";

/**
 * Process: a bold numbered sequence on the dark field. Yellow number blocks sit on one rail
 * (vertical on phones, horizontal from lg) so the four steps read as a single path.
 */
export function SnowSteps() {
  const { steps, hero } = SNOW;

  return (
    <section
      id="process"
      className="section-major snow-band band-dark-field relative isolate scroll-mt-2 overflow-hidden view-reveal lg:scroll-mt-[72px]"
      aria-labelledby="snow-steps-h2"
    >
      {/* Photo stays as texture only: heavily scrimmed so the type carries the section. */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <Image
          src={SNOW_MEDIA.bedrock6.src}
          alt=""
          fill
          className="object-cover object-center opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_12_11/0.92),rgb(10_12_11/0.86)_50%,rgb(10_12_11/0.96))]" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgb(242_183_5/0.14),transparent_45%)]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[color:var(--y)]" aria-hidden />
      <SnowLayers tone="dark" mark="bottom-left" stack="top-right" seam={false} />

      <div className={snowContainer}>
        <SnowSectionHead
          id="snow-steps-h2"
          tone="dark"
          eyebrow={steps.eyebrow}
          line1={steps.headingLine1}
          line2={steps.headingLine2}
        />

        {/* Excavation-solution recipe: photo pair | staggered glass step cards. */}
        <div className={`${snowSpace.headToContent} grid gap-10 lg:grid-cols-12 lg:gap-10`}>
          <div className="grid grid-cols-2 gap-4 self-start lg:col-span-5 lg:grid-cols-1">
            {[SNOW_HUB_PAGE_IMAGES.steps, SNOW_MEDIA.industrialBarrie].map((img, i) => (
              <div
                key={img.src}
                className={`relative aspect-[4/3] overflow-hidden border border-white/15 shadow-[0_20px_50px_rgb(0_0_0/0.35)] ${i === 1 ? "lg:ml-12 lg:-mt-16" : "lg:mr-12"}`}
              >
                <Image src={img.src} alt={i === 0 ? img.alt : ""} fill className="object-cover" sizes="(min-width: 1024px) 34vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.45)] to-transparent" aria-hidden />
              </div>
            ))}
          </div>
          <ol className="flex flex-col gap-5 lg:col-span-7">
            {steps.items.map((step, i) => (
              <li
                key={step.title}
                className={`flex gap-5 border border-white/12 bg-[rgb(10_12_11/0.45)] p-5 backdrop-blur-sm transition-colors duration-200 hover:border-[color:var(--y)]/50 sm:p-6 ${i % 2 === 0 ? "lg:ml-[var(--dna-stagger-sm)]" : ""} motion-reduce:lg:ml-0`}
              >
                <span
                  className="flex size-12 shrink-0 items-center justify-center bg-[color:var(--y)] font-serif text-xl font-bold text-[color:var(--ink-deep)] shadow-[0_10px_24px_rgb(0_0_0/0.4)]"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className={`${snowH3Base} text-white`}>{step.title}</h3>
                  <p className={`${snowSpace.titleToText} ${snowText} text-white/90`}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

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
