"use client";

import type { ReactNode } from "react";
import "@/components/services/hauling/hauling-lane-shell.css";
import { GlcDnaLaneStyles } from "@/components/glc-dna/GlcDnaLaneStyles";
import { HeroSection } from "@/components/glc-dna/sections/hero-section";
import { AboutSection } from "@/components/glc-dna/sections/about-section";
import { ServicesGridSection } from "@/components/glc-dna/sections/services-grid-section";
import { CtaBandSection } from "@/components/glc-dna/sections/cta-band-section";
import { WhySection } from "@/components/glc-dna/sections/why-section";
import { ProcessSection } from "@/components/glc-dna/sections/process-section";
import { CoverageSection } from "@/components/glc-dna/sections/coverage-section";
import { HaulingFaqServiceGridSection } from "@/components/services/hauling/HaulingFaqServiceGridSection";
import { HaulingLaneVisualDivision } from "@/components/services/hauling/HaulingLaneVisualDivision";
import type { HaulingGlcDnaLaneProps } from "@/lib/site/hauling-glc-dna-map";

/** The library's section labels, in live page order. Amy refers to sections by these. */
export const HAULING_LIBRARY_SECTIONS = [
  { code: "H1", name: "Hero", component: "glc-dna/sections/hero-section" },
  { code: "H2", name: "Scope intro with photo", component: "glc-dna/sections/about-section" },
  { code: "H3", name: "Visual divider band", component: "services/hauling/HaulingLaneVisualDivision" },
  { code: "H4", name: "Field services card grid (dark)", component: "glc-dna/sections/services-grid-section" },
  { code: "H5", name: "Mid-page CTA band", component: "glc-dna/sections/cta-band-section" },
  { code: "H6", name: "Why choose cards with hover fill", component: "glc-dna/sections/why-section" },
  { code: "H7", name: "Process steps", component: "glc-dna/sections/process-section" },
  { code: "H8", name: "FAQ service card grid", component: "services/hauling/HaulingFaqServiceGridSection" },
  { code: "H9", name: "Coverage area", component: "glc-dna/sections/coverage-section" },
  { code: "H10", name: "Related services grid", component: "glc-dna/sections/services-grid-section" },
  { code: "H11", name: "Final CTA band", component: "glc-dna/sections/cta-band-section" },
] as const;

const name = (code: string) => HAULING_LIBRARY_SECTIONS.find((s) => s.code === code)?.name ?? code;

function Label({ code, children }: { code: string; children: ReactNode }) {
  return (
    <div className="relative z-30 flex items-center gap-3 border-y-2 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-4 py-3 text-white sm:px-8">
      <span className="bg-[color:var(--y)] px-2 py-0.5 font-label text-sm font-bold text-[color:var(--ink-deep)]">{code}</span>
      <span className="font-label text-sm font-semibold uppercase tracking-[0.1em]">{children}</span>
    </div>
  );
}

/**
 * DESIGN LIBRARY. Every section of the live hauling page, rendered by the SAME components with the
 * SAME props as /services/hauling-site-clearing-logistics/, each under a numbered label.
 * Nothing is copied, so motion, hover and reduced-motion handling are identical to live.
 * Editing a library entry later means giving the component new props here, not editing the live page.
 */
export function HaulingSectionsLibrary(props: HaulingGlcDnaLaneProps) {
  return (
    <>
      <GlcDnaLaneStyles />
      <div className="glc-dna-sandbox" id="hauling-glc-dna-lane">
        <Label code="H1">{name("H1")}</Label>
        <HeroSection {...props.hero} />

        <Label code="H2">{name("H2")}</Label>
        <div className="band-light section-major">
          <AboutSection {...props.scopeAbout} />
        </div>

        <Label code="H3">{name("H3")}</Label>
        <HaulingLaneVisualDivision />

        <Label code="H4">{name("H4")}</Label>
        <div className="band-dark-field section-major">
          <ServicesGridSection {...props.fieldGrid} />
        </div>

        <Label code="H5">{name("H5")}</Label>
        <div className="band-light section-major">
          <CtaBandSection sectionId="lib-mid-cta" {...props.midCta} />
        </div>

        <Label code="H6">{name("H6")}</Label>
        <WhySection {...props.why} />

        <Label code="H7">{name("H7")}</Label>
        <div className="band-light section-major">
          <ProcessSection {...props.process} />
        </div>

        <Label code="H8">{name("H8")}</Label>
        <section className="section-major band-dark text-white" aria-label="FAQ service card grid">
          <HaulingFaqServiceGridSection faqAccordion={props.faqAccordion} />
        </section>

        <Label code="H9">{name("H9")}</Label>
        <CoverageSection {...props.coverage} />

        <Label code="H10">{name("H10")}</Label>
        <div className="band-dark-field section-major">
          <ServicesGridSection {...props.relatedGrid} />
        </div>

        <Label code="H11">{name("H11")}</Label>
        <div className="band-light section-major">
          <CtaBandSection sectionId="lib-final-cta" {...props.finalCta} />
        </div>
      </div>
    </>
  );
}
