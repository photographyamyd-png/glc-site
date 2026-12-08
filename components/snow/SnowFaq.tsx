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
