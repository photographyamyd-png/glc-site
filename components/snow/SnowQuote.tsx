import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallNow } from "@/components/snow/SnowCallNow";
import { SnowQuoteForm } from "@/components/snow/SnowQuoteForm";
import { snowBodyDark } from "@/components/snow/snow-ui";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

const inlineLink =
  "text-[color:var(--y)] underline decoration-[color:var(--y)]/50 underline-offset-4 hover:decoration-[color:var(--y)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]";

export function SnowQuote() {
  return (
    <section
      id="quote"
      className="section-major band-dark-field relative scroll-mt-2 lg:scroll-mt-[72px] overflow-hidden border-t border-[color:var(--y)] view-reveal"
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
        <div className="absolute inset-0 bg-gradient-to-t from-[rgb(10_12_11/0.92)] via-[rgb(20_24_22/0.55)] to-[rgb(15_18_16/0.35)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_30%,rgb(255_255_255/0.06),transparent_55%)]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-1 bg-[color:var(--y)]" aria-hidden />
      <ClaudeLogicWatermark placement="center-right" mode="on-dark" className="opacity-[0.09]" />

      <div className="relative z-10 mx-auto grid max-w-[min(100%,var(--max))] gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
        <div className="lg:col-span-7">
          <div className="border-l-4 border-[color:var(--y)] pl-5 sm:pl-6">
            <p className="eyebrow text-white">{SNOW.finalCta.eyebrow}</p>
            <h2
              id="snow-quote-h2"
              className="mt-4 font-serif text-3xl font-semibold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:max-w-[22ch]"
            >
              <span className="block">{SNOW.finalCta.headingLine1}</span>
              <span className="mt-2 block text-[color:var(--y)]">{SNOW.finalCta.headingLine2}</span>
            </h2>
            <p className={`mt-6 max-w-xl ${snowBodyDark}`}>{SNOW.finalCta.body}</p>
            <p className="mt-6 max-w-xl font-serif text-xl font-bold uppercase tracking-[0.04em] text-[color:var(--y)] sm:text-2xl">
              {SNOW.finalCta.powerLine}
            </p>
            <div className="mt-10">
              <SnowCallNow tone="fill" />
            </div>
            <p className={`mt-6 max-w-xl ${snowBodyDark}`}>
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
        </div>
        <aside className="lg:col-span-5">
          <div className="panel-machined-dark relative border border-white/10 bg-[rgb(10_12_11/0.42)] p-5 shadow-[0_24px_64px_rgb(0_0_0/0.35)] backdrop-blur-md sm:p-8">
            <div className="mb-5 h-px w-full bg-[color:var(--y)]/80" aria-hidden />
            <div className="border border-[color:var(--g200)] bg-[color:var(--brand-canvas)] p-5 sm:p-7">
              <SnowQuoteForm />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
