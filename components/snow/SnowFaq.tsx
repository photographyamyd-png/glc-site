import { GlcStackLines } from "@/components/design-library/GlcLayers";
import { ClaudeLogicWatermark } from "@/components/ui/ClaudeLogicWatermark";
import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";
import { SnowFaqAccordion } from "@/components/snow/SnowFaqAccordion";
import { SnowSectionHead } from "@/components/snow/SnowSectionHead";
import { snowBtn, snowContainer, snowSpace } from "@/components/snow/snow-ui";

export function SnowFaq() {
  return (
    <section
      id="faq"
      className="section-major snow-band band-light relative isolate scroll-mt-2 overflow-hidden lg:scroll-mt-[72px]"
      aria-labelledby="snow-faq-h2"
    >
      {/* Light-band layers, as on the live service pages: warm yellow wash, GLC mark, stack lines. */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(242_183_5/0.12),rgb(255_255_255/0)_42%)]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_15%_0%,rgb(242_183_5/0.18),transparent_55%)]" aria-hidden />
      <ClaudeLogicWatermark placement="bottom-left" mode="default" className="-z-10 opacity-[0.12]" />
      <GlcStackLines tone="light" className="-z-10 -right-24 top-16 rotate-[12deg] hidden opacity-70 lg:block" />
      <div className={`${snowContainer} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header)+88px)]">
            <SnowSectionHead
              id="snow-faq-h2"
              tone="light"
              eyebrow={SNOW.faq.eyebrow}
              line1={SNOW.faq.headingLine1}
              line2={SNOW.faq.headingLine2}
            />
            <div className={`${snowSpace.headToContent} hidden lg:block`}>
              <Link href="#quote" className={snowBtn.primaryMd}>
                {SNOW.pageNavCta.label}
              </Link>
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
