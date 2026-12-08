import { SNOW, SNOW_META } from "@/app/services/snow-removal/snow-content";
import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";
import { getSiteUrl } from "@/lib/site/metadata";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

export function SnowSchema() {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/services/snow-removal/`;
  const businessId = `${siteUrl}/#business`;

  const webPage = {
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: SNOW_META.title,
    description: SNOW_META.description,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": businessId },
    inLanguage: "en-CA",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${siteUrl}${SNOW_HUB_PAGE_IMAGES.hero.src}`,
      caption: SNOW_HUB_PAGE_IMAGES.hero.alt,
    },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    mainEntity: { "@id": `${pageUrl}#service` },
  };

  const service = {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Commercial snow removal",
    serviceType: [
      "Commercial snow removal",
      "Parking lot snow plowing",
      "Ice control",
      "Snow hauling",
    ],
    provider: { "@id": businessId },
    areaServed: [
      { "@type": "City", name: "Barrie" },
      { "@type": "City", name: "Orillia" },
      { "@type": "City", name: "Innisfil" },
      { "@type": "City", name: "Wasaga Beach" },
      { "@type": "City", name: "Midland" },
      { "@type": "AdministrativeArea", name: "Simcoe County" },
    ],
    url: pageUrl,
    description: SNOW_META.description,
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: SNOW.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services/` },
      { "@type": "ListItem", position: 3, name: "Commercial snow removal", item: pageUrl },
    ],
  };

  const video = {
    "@type": "VideoObject",
    "@id": `${pageUrl}#ctv-video`,
    name: ctvSnowFeature.segmentTitle,
    description: ctvSnowFeature.videoDescription,
    uploadDate: "2026-01-08",
    embedUrl: ctvSnowFeature.segmentEmbedSrc,
    contentUrl: ctvSnowFeature.ctvArticleUrl,
    url: ctvSnowFeature.ctvArticleUrl,
    thumbnailUrl: `${siteUrl}${SNOW_HUB_PAGE_IMAGES.ctvPoster.src}`,
    // No `publisher`: CTV News published this segment, not Ground Level Contracting.
  };

  const payload = {
    "@context": "https://schema.org",
    "@graph": [webPage, service, faqPage, breadcrumb, video],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />
  );
}
