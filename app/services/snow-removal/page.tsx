import type { Metadata } from "next";
import { BrandServicePage } from "@/components/brand/BrandServicePage";
import { SnowPageSchema } from "@/components/brand/SnowPageSchema";
import { buildPageMetadata, getSiteUrl } from "@/lib/site/metadata";
import { SNOW_PAGE, SNOW_PAGE_META } from "@/lib/site/snow-page-content";

const canonical = `${getSiteUrl().replace(/\/$/, "")}${SNOW_PAGE_META.path}`;

export const metadata: Metadata = buildPageMetadata({
  title: SNOW_PAGE_META.title,
  description: SNOW_PAGE_META.description,
  path: SNOW_PAGE_META.path,
  canonicalUrl: canonical,
  openGraphExtra: {
    images: [SNOW_PAGE_META.ogImage],
    title: SNOW_PAGE_META.title,
    description: SNOW_PAGE_META.description,
    url: canonical,
    type: "website",
    locale: "en_CA",
  },
  twitterExtra: {
    images: [{ url: SNOW_PAGE_META.ogImage.url, alt: SNOW_PAGE_META.ogImage.alt }],
    title: SNOW_PAGE_META.title,
    description: SNOW_PAGE_META.description,
  },
});

/** Release 2 of the brand rollout: the first page on the shared service template (R1 order). */
export default function SnowRemovalPage() {
  return (
    <>
      <SnowPageSchema />
      <BrandServicePage content={SNOW_PAGE} />
    </>
  );
}
