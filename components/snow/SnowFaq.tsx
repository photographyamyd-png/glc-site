import Image from "next/image";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { GlcFaqDetailsGrid } from "@/components/faq/GlcFaqDetailsGrid";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function SnowFaq() {
  return (
    <section
      id="faq"
      className="section-major band-dark relative isolate scroll-mt-[var(--header)] overflow-hidden view-reveal"
      aria-labelledby="snow-faq-h2"
    >
      <div className="absolute inset-0 z-0 lg:hidden" aria-hidden>
        <Image
          src={SNOW_HUB_PAGE_IMAGES.faq.src}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[rgb(0_0_0/0.32)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.78)] via-[rgb(0_0_0/0.28)] to-transparent" />
      </div>
      <ClaudeLogicWatermark placement="center-left" mode="on-dark" className="opacity-[0.1]" />

      <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] lg:grid-cols-12 lg:items-stretch">
        <figure className="relative hidden min-h-[420px] overflow-hidden lg:col-span-7 lg:block">
          <Image
            src={SNOW_HUB_PAGE_IMAGES.faq.src}
            alt={SNOW_HUB_PAGE_IMAGES.faq.alt}
            fill
            className="object-cover object-center transition-[transform] duration-500 ease-[var(--ease)] hover:scale-[1.03] motion-reduce:hover:scale-100"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
          <div className="absolute inset-0 bg-[rgb(0_0_0/0.32)]" aria-hidden />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[rgb(0_0_0/0.78)] via-[rgb(0_0_0/0.28)] to-transparent"
            aria-hidden
          />
          <span
            className="pointer-events-none absolute right-4 top-4 font-serif text-[clamp(52px,8vw,64px)] font-bold leading-none tracking-[-0.04em] text-white/[0.11]"
            aria-hidden
          >
            06
          </span>
          <figcaption className="absolute inset-x-0 bottom-0 z-[1] px-8 py-8">
            <p className="eyebrow text-[color:var(--y)]">{SNOW.faq.eyebrow}</p>
            <p className="mt-2 font-serif text-lg font-bold uppercase tracking-[0.04em] text-white">
              {SNOW.faq.heading}
            </p>
          </figcaption>
        </figure>

        <div className="relative flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-14 lg:col-span-5 lg:px-8 lg:py-16">
          <div className="mb-5 border-l-4 border-[color:var(--y)] pl-5">
            <p className="eyebrow text-white">{SNOW.faq.eyebrow}</p>
            <h2
              id="snow-faq-h2"
              className="mt-2 font-serif text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl"
            >
              {SNOW.faq.heading}
            </h2>
          </div>
          <div className="border border-white/12 bg-[rgb(10_12_11/0.5)] p-3 shadow-2xl backdrop-blur-md sm:p-4">
            <GlcFaqDetailsGrid
              items={[...SNOW.faq.items]}
              groupName="snow-faq"
              tone="dark"
              embedded
              className="w-full !max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
