import type { Metadata } from "next";
import { CtvProof } from "@/components/snow/CtvProof";
import { MobileCallBar } from "@/components/snow/MobileCallBar";
import { SnowAreas } from "@/components/snow/SnowAreas";
import { SnowFaq } from "@/components/snow/SnowFaq";
import { SnowHero } from "@/components/snow/SnowHero";
import { SnowQuote } from "@/components/snow/SnowQuote";
import { SnowPageNav } from "@/components/snow/SnowPageNav";
import { SnowSchema } from "@/components/snow/SnowSchema";
import { SnowServices } from "@/components/snow/SnowServices";
import { SNOW, SNOW_META } from "@/app/services/snow-removal/snow-content";
import { GlcShard } from "@/components/design-library/GlcLayers";
import { ProcessConnectedBand } from "@/components/design-library/ProcessConnectedBand";
import { buildPageMetadata } from "@/lib/site/metadata";
export const metadata: Metadata = buildPageMetadata({
  title: SNOW_META.title,
  description: SNOW_META.description,
  path: "/services/snow-removal/",
  canonicalUrl: SNOW_META.canonical,
  openGraphExtra: {
    images: [SNOW_META.ogImage],
    title: SNOW_META.title,
    description: SNOW_META.description,
    url: SNOW_META.canonical,
    type: "website",
    locale: "en_CA",
  },
  twitterExtra: {
    images: [{ url: SNOW_META.ogImage.url, alt: SNOW_META.ogImage.alt }],
    title: SNOW_META.title,
    description: SNOW_META.description,
  },
});

export default function SnowRemovalPage() {
  return (
    <>
      <SnowSchema />
      <main id="main" className="type-trial-f2 pb-20 md:pb-0">
        {/* Type trial F2 fonts, loaded on this page only (not via next/font, which made Vercel builds flaky). */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Condensed:wght@600&display=swap"
          precedence="default"
        />
        {/* Truck-photo hero, then alternating light/dark: services, process, service area, CTV, FAQ, quote. */}
        <SnowHero />
        <SnowPageNav />
        <SnowServices />
        <div id="process" className="scroll-mt-2 lg:scroll-mt-[72px]">
          <ProcessConnectedBand
            id="snow-steps-h2"
            eyebrow={SNOW.steps.eyebrow}
            titleLead={SNOW.steps.headingLine1}
            titleAccent={SNOW.steps.headingLine2}
            steps={SNOW.steps.items.map((s, i) => ({ ...s, icon: (["walk", "doc", "truck", "camera"] as const)[i] }))}
          />
        </div>
        <SnowAreas />
        <GlcShard className="relative z-[2] -mb-px bg-[color:var(--canvas,#fafafa)]" />
        <CtvProof />
        <SnowFaq />
        <SnowQuote />
      </main>
      <MobileCallBar />
    </>
  );
}
