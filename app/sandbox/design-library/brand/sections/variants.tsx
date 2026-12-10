"use client";

import { GLFeaturedServicesBento } from "@/components/ground-level/GLFeaturedServicesBento";
import { GlcDnaLaneStyles } from "@/components/glc-dna/GlcDnaLaneStyles";
import { ServicesGridSection } from "@/components/glc-dna/sections/services-grid-section";
import { toFoundationsMegaMenuCards, toFoundationsServicesGridProps } from "@/lib/site/foundations-glc-dna-adapters";

function Label({ code, text }: { code: string; text: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-2 border-t-4 border-[color:var(--glc-yellow)] bg-white px-4 py-3">
      <span className="bg-[color:var(--glc-ink)] px-2 py-0.5 font-[family-name:var(--glc-font-condensed)] text-[14px] font-bold text-white">{code}</span>
      <span className="font-[family-name:var(--glc-font-condensed)] text-[16px] font-semibold uppercase">{text}</span>
    </div>
  );
}

/** New variants Amy asked for (S1 light/dark + both layouts, S2 smaller + light/dark), rendered from the real components. */
export function SectionVariants() {
  const cards = toFoundationsMegaMenuCards();
  const grid = toFoundationsServicesGridProps();
  return (
    <section id="new-variants" className="mt-12 scroll-mt-28">
      <div className="bg-[color:var(--glc-ink)] px-4 py-8 text-white sm:px-8">
        <p className="glc-eyebrow text-[color:var(--glc-yellow)]">New variants</p>
        <h2 className="glc-h2 mt-1 text-white">
          S1 and S2, <span className="text-[color:var(--glc-yellow)]">light and dark</span>
        </h2>
        <p className="glc-body mt-3 max-w-[68ch] text-white/80">
          These are the same real components as the live site with new options added, so any page can pick the layout and the band colour. Shrink the window or open on your phone to see the phone layouts.
        </p>
      </div>

      <Label code="S1-a" text="Bento with tabs, light band (live homepage)" />
      <GLFeaturedServicesBento sectionId="s1-a" headingId="s1-a-h" />
      <Label code="S1-b" text="Bento with tabs, dark band (new)" />
      <GLFeaturedServicesBento sectionId="s1-b" headingId="s1-b-h" tone="dark" />
      <Label code="S1-c" text="Numbered timeline at every width, light band (new)" />
      <GLFeaturedServicesBento sectionId="s1-c" headingId="s1-c-h" layout="timeline" />
      <Label code="S1-d" text="Numbered timeline at every width, dark band (new)" />
      <GLFeaturedServicesBento sectionId="s1-d" headingId="s1-d-h" layout="timeline" tone="dark" />

      <GlcDnaLaneStyles />
      <div className="glc-dna-sandbox">
        <Label code="S2-a" text="Numbered service grid, original (live Foundations)" />
        <div className="band-light section-major">
          <ServicesGridSection {...grid} cards={cards} sectionId="s2-a" servicesHeadingId="s2-a-h" />
        </div>
        <Label code="S2-b" text="Light band, white cards (new)" />
        <div className="band-light section-major">
          <ServicesGridSection {...grid} cards={cards} sectionId="s2-b" servicesHeadingId="s2-b-h" tone="light" />
        </div>
        <Label code="S2-c" text="Dark band, frosted glass cards (new)" />
        <div className="band-dark-field section-major">
          <ServicesGridSection {...grid} cards={cards} sectionId="s2-c" servicesHeadingId="s2-c-h" tone="dark" />
        </div>
        <Label code="S2-d" text="Compact, light band (new, smaller for side uses)" />
        <div className="band-light section-major">
          <ServicesGridSection {...grid} cards={cards} sectionId="s2-d" servicesHeadingId="s2-d-h" tone="light" size="compact" />
        </div>
        <Label code="S2-e" text="Compact, dark band (new)" />
        <div className="band-dark-field section-major">
          <ServicesGridSection {...grid} cards={cards} sectionId="s2-e" servicesHeadingId="s2-e-h" tone="dark" size="compact" />
        </div>
      </div>
    </section>
  );
}
