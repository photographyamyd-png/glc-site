import type { Metadata } from "next";
import { SNOW_META } from "@/app/services/snow-removal/snow-content";
import { CtvProof } from "@/components/snow/CtvProof";
import { MobileCallBar } from "@/components/snow/MobileCallBar";
import { SnowAreas } from "@/components/snow/SnowAreas";
import { SnowCtvBridgeCta } from "@/components/snow/SnowCtvBridgeCta";
import { SnowFaq } from "@/components/snow/SnowFaq";
import { SnowHero } from "@/components/snow/SnowHero";
import { SnowProofStrip } from "@/components/snow/SnowProofStrip";
import { SnowQuote } from "@/components/snow/SnowQuote";
import { SnowQuotes } from "@/components/snow/SnowQuotes";
import { SnowSchema } from "@/components/snow/SnowSchema";
import { SnowServices } from "@/components/snow/SnowServices";
import { SnowSteps } from "@/components/snow/SnowSteps";
import { buildPageMetadata } from "@/lib/site/metadata";
import { openGraphWithServiceImage } from "@/lib/site/og-images";

const social = openGraphWithServiceImage("snow-removal");

export const metadata: Metadata = buildPageMetadata({
  title: SNOW_META.title,
  description: SNOW_META.description,
  path: "/services/snow-removal/",
  canonicalUrl: SNOW_META.canonical,
  openGraphExtra: {
    ...social.openGraph,
    title: SNOW_META.title,
    description: SNOW_META.description,
    url: SNOW_META.canonical,
    type: "website",
    locale: "en_CA",
  },
  twitterExtra: {
    ...social.twitter,
    title: SNOW_META.title,
    description: SNOW_META.description,
  },
});

export default function SnowRemovalPage() {
  return (
    <>
      <SnowSchema />
      <main id="main" className="pb-20 md:pb-0">
        <SnowHero />
        <CtvProof />
        <SnowCtvBridgeCta />
        <SnowServices />
        <SnowSteps />
        <SnowQuotes />
        <SnowAreas />
        <SnowFaq />
        <SnowProofStrip />
        <SnowQuote />
      </main>
      <MobileCallBar />
    </>
  );
}
