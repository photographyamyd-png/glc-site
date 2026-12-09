import Image from "next/image";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowCallButtons } from "@/components/snow/SnowCallNow";
import { SnowFaqAccordion } from "@/components/snow/SnowFaqAccordion";
import { SnowLayers } from "@/components/snow/SnowLayers";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowSpace, snowText } from "@/components/snow/snow-ui";
import { SNOW_MEDIA } from "@/lib/site/snow-removal-media";

/**
 * FAQ: dark photo-backed side panel (heading + both ways to act) beside the accordion.
 * The panel is the only dark block in this light band, so the section reads as its own unit.
 */
export function SnowFaq() {
  const panel = SNOW_MEDIA.yardSkidSteer;
  return (
    <section
      id="faq"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden view-reveal lg:scroll-mt-[72px]"
      aria-labelledby="snow-faq-h2"
    >
      <SnowLayers tone="light" mark="bottom-left" stack="top-right" />
      <div className={`${snowContainer} grid gap-10 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-5">
          <div className="relative isolate overflow-hidden border-l-4 border-[color:var(--y)] bg-[color:var(--ink-deep)] p-6 shadow-[0_24px_60px_rgb(0_0_0/0.28)] sm:p-8 lg:sticky lg:top-[calc(var(--header)+88px)]">
            <Image src={panel.src} alt="" fill className="-z-10 object-cover opacity-40" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_12_11/0.55)_0%,rgb(10_12_11/0.92)_65%)]" aria-hidden />
            <SnowSectionHead
              id="snow-faq-h2"
              tone="dark"
              eyebrow={SNOW.faq.eyebrow}
              line1={SNOW.faq.headingLine1}
              line2={SNOW.faq.headingLine2}
            />
            <p className={`${snowSpace.headToLede} ${snowText} text-white/90`}>
              Still unsure after reading? The owners pick up.
            </p>
            <div className="mt-8 grid gap-3">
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
