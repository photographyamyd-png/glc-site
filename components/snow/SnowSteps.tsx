import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { GLDarkRasterFeatureSection } from "@/components/glc-sections/GLDarkRasterFeatureSection";
import { snowBodyCompactDark, snowStepTitle } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

const stepGlassCard =
  "relative overflow-hidden border border-white/12 border-l-4 border-l-[color:var(--y)] bg-[rgb(10_12_11/0.35)] p-5 shadow-[0_12px_32px_rgb(0_0_0/0.22)] backdrop-blur-sm transition-[border-color,background-color] duration-200 hover:border-white/25 hover:bg-[rgb(10_12_11/0.5)]";

function stepStaggerClass(i: number) {
  if (i === 1) return "lg:-translate-y-4 motion-reduce:lg:translate-y-0";
  if (i === 2) return "lg:translate-y-4 motion-reduce:lg:translate-y-0";
  return "";
}

export function SnowSteps() {
  const steps = SNOW.steps.items;

  return (
    <GLDarkRasterFeatureSection
      id="process"
      className="scroll-mt-[var(--header)]"
      data-accent-family="process"
      data-accent-zone="timeline-sequence"
      aria-labelledby="snow-steps-h2"
      imageSrc={SNOW_HUB_PAGE_IMAGES.steps.src}
      imageAlt={SNOW_HUB_PAGE_IMAGES.steps.alt}
      scrimPreset="processShowcase"
      watermark="shard"
      sizes="(min-width: 1024px) 70vw, 100vw"
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-px bg-[color:var(--y)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-2 top-12 z-[1] font-serif text-[100px] font-semibold leading-none text-white/[0.06] sm:right-6 sm:text-[140px]"
        aria-hidden
      >
        {String(steps.length).padStart(2, "0")}
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[min(100%,var(--max))] flex-col justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="w-full max-w-6xl border border-white/12 bg-[rgb(10_12_11/0.5)] p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
          <div className="grid gap-6">
            <div className="max-w-3xl">
              <p className="eyebrow mb-3 text-white">{SNOW.steps.eyebrow}</p>
              <h2
                id="snow-steps-h2"
                className="mt-3 font-serif text-3xl font-bold uppercase leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                {SNOW.steps.heading}
              </h2>
              <div className="mt-6 h-px max-w-md bg-[color:var(--y)]/55" aria-hidden />
            </div>
          </div>

          <div className="relative mt-10">
            <div
              className="pointer-events-none absolute bottom-0 left-[10px] top-0 w-[2px] bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--y)_60%,transparent)_14%,color-mix(in_srgb,var(--y)_70%,transparent)_86%,transparent)] sm:left-[14px] lg:hidden"
              aria-hidden
            />
            <ol className="grid gap-6 lg:grid-cols-3">
              {steps.map((step, i) => {
                const index = String(i + 1).padStart(2, "0");
                return (
                  <li key={step.title} className={`${stepGlassCard} ${stepStaggerClass(i)}`}>
                    <span
                      className="pointer-events-none absolute bottom-1 right-1 font-serif text-5xl font-semibold leading-none text-white/[0.07] sm:bottom-2 sm:right-2 sm:text-6xl"
                      aria-hidden
                    >
                      {index}
                    </span>
                    <div className="relative z-[1]">
                      <span className="eyebrow text-[color:var(--y)]">{index}</span>
                      <h3 className={snowStepTitle}>{step.title}</h3>
                      <p className={`mt-2 ${snowBodyCompactDark}`}>{step.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-8 border border-white/14 bg-[rgb(0_0_0/0.24)] p-4 sm:mt-10">
            <Link
              href="#quote"
              className="cta-hero-fill inline-flex min-h-[44px] min-w-0 items-center justify-center px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em]"
            >
              {SNOW.steps.cta}
            </Link>
          </div>
        </div>
      </div>
    </GLDarkRasterFeatureSection>
  );
}
