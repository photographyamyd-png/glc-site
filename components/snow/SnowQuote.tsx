import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallButtons } from "@/components/snow/SnowCallNow";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { SnowQuoteForm } from "@/components/snow/SnowQuoteForm";
import { snowContainer, snowSpace } from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

const inlineLink =
  "text-[color:var(--y)] underline decoration-[color:var(--y)]/50 underline-offset-4 hover:decoration-[color:var(--y)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]";

export function SnowQuote() {
  return (
    <section
      id="quote"
      className="section-major snow-band band-dark-field relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-quote-h2"
    >
      <div className="absolute inset-0 z-0" aria-hidden>
        <Image
          src={SNOW_HUB_PAGE_IMAGES.quote.src}
          alt=""
          fill
          className="hero-bg-image object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.94)] via-[rgb(20_24_22/0.72)] to-[rgb(15_18_16/0.55)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_30%,rgb(255_255_255/0.06),transparent_55%)]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-1 bg-[color:var(--y)]" aria-hidden />
      <ClaudeLogicWatermark placement="center-right" mode="on-dark" className="opacity-[0.09]" />

      <div className={`${snowContainer} grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14`}>
        <div className="min-w-0 lg:col-span-7">
          <SnowSectionHead
            id="snow-quote-h2"
            tone="dark"
            eyebrow={SNOW.finalCta.eyebrow}
            line1={SNOW.finalCta.headingLine1}
            line2={SNOW.finalCta.headingLine2}
            lede={SNOW.finalCta.body}
          />
          <p className={`${snowSpace.headToLede} font-serif text-xl font-bold uppercase tracking-[0.02em] text-[color:var(--y)] sm:text-2xl`}>
            {SNOW.finalCta.powerLine}
          </p>
          <div className={`${snowSpace.headToContent} max-w-[36rem]`}>
            <p className="eyebrow text-white">{SNOW.callNow.label}</p>
            <SnowCallButtons className="mt-3" />
          </div>
          <p className={`${snowSpace.contentToCta} max-w-[36rem] font-sans text-sm leading-[1.65] text-white/75`}>
            {SNOW.finalCta.talkFirst.lead}{" "}
            <Link href={SNOW.finalCta.talkFirst.aboutHref} className={inlineLink}>
              {SNOW.finalCta.talkFirst.aboutLabel}
            </Link>{" "}
            {SNOW.finalCta.talkFirst.contactLead}{" "}
            <Link href={SNOW.finalCta.talkFirst.contactHref} className={inlineLink}>
              {SNOW.finalCta.talkFirst.contactLabel}
            </Link>
            . {SNOW.finalCta.yearRound.lead}{" "}
            <Link href={SNOW.finalCta.yearRound.href} className={inlineLink}>
              {SNOW.finalCta.yearRound.label}
            </Link>
            .
          </p>
        </div>
        <aside className="min-w-0 lg:col-span-5">
          <div className="border border-white/40 border-t-4 border-t-[color:var(--y)] bg-[rgb(250_250_248/0.9)] p-5 shadow-[0_30px_70px_rgb(0_0_0/0.45)] backdrop-blur-md sm:p-8">
            <p className="flex items-center gap-3">
              <span className="h-[3px] w-6 bg-[color:var(--y)]" aria-hidden />
              <span className="eyebrow text-ink">Free site walk and written price</span>
            </p>
            <div className="mt-4">
            <SnowQuoteForm />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
