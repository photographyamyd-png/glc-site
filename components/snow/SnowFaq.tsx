import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowFaqAccordion } from "@/components/snow/SnowFaqAccordion";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { SnowCallButtons } from "@/components/snow/SnowCallNow";
import { snowBtn, snowContainer, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function SnowFaq() {
  return (
    <section
      id="faq"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-faq-h2"
    >
      <div className={`${snowContainer} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          {/* Dark, photo-backed side panel: heading + the two ways to act. */}
          <div className="relative isolate overflow-hidden bg-[color:var(--ink-deep)] p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header)+88px)]">
            <Image src={SNOW_HUB_PAGE_IMAGES.faqPanel.src} alt="" fill className="-z-10 object-cover opacity-35" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_12_11/0.7)_0%,rgb(10_12_11/0.92)_70%)]" aria-hidden />
            <span className="absolute inset-x-0 top-0 h-1 bg-[color:var(--y)]" aria-hidden />
            <SnowSectionHead
              id="snow-faq-h2"
              tone="dark"
              eyebrow={SNOW.faq.eyebrow}
              line1={SNOW.faq.headingLine1}
              line2={SNOW.faq.headingLine2}
            />
            <p className={`${snowSpace.headToLede} ${snowText} text-white/85`}>{SNOW.faq.panelText}</p>
            <div className={`${snowSpace.headToContent} grid gap-3`}>
              <Link href="#quote" className={`${snowBtn.primaryMd} w-full`}>
                {SNOW.pageNavCta.label}
              </Link>
              <SnowCallButtons className="sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SnowFaqAccordion items={SNOW.faq.items} name="snow-faq" />
        </div>
      </div>
    </section>
  );
}
