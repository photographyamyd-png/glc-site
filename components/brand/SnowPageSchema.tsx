import { ctvSnowFeature } from "@/lib/site/ctv-snow-feature";
import { getSiteUrl } from "@/lib/site/metadata";
import { SNOW_PAGE, SNOW_PAGE_META } from "@/lib/site/snow-page-content";
import { clampServicePage } from "@/lib/brand/service-page";
import { SNOW_HUB_PAGE_IMAGES } from "@/lib/site/snow-removal-media";

/** JSON-LD for /services/snow-removal/. FAQPage lists exactly the visible FAQs (R4). */
export function SnowPageSchema() {
  const siteUrl = getSiteUrl().replace(/\/$/, "");
  const pageUrl = `${siteUrl}${SNOW_PAGE_META.path}`;
  const businessId = `${siteUrl}/#business`;
  const faqs = clampServicePage(SNOW_PAGE).faq.items;

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: SNOW_PAGE_META.title,
      description: SNOW_PAGE_META.description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": businessId },
      inLanguage: "en-CA",
      primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}${SNOW_HUB_PAGE_IMAGES.hero.src}`, caption: SNOW_HUB_PAGE_IMAGES.hero.alt },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "Commercial snow removal",
      serviceType: ["Commercial snow removal", "Parking lot snow plowing", "Ice control", "Snow hauling"],
      provider: { "@id": businessId },
      areaServed: [
        { "@type": "City", name: "Barrie" },
        { "@type": "City", name: "Orillia" },
        { "@type": "AdministrativeArea", name: "Simcoe County" },
      ],
      url: pageUrl,
      description: SNOW_PAGE_META.description,
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      url: pageUrl,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services/` },
        { "@type": "ListItem", position: 3, name: "Commercial snow removal", item: pageUrl },
      ],
    },
    {
      "@type": "VideoObject",
      "@id": `${pageUrl}#ctv-video`,
      name: ctvSnowFeature.segmentTitle,
      description: ctvSnowFeature.videoDescription,
      uploadDate: "2026-01-08",
      embedUrl: ctvSnowFeature.segmentEmbedSrc,
      url: ctvSnowFeature.ctvArticleUrl,
      thumbnailUrl: `${siteUrl}${SNOW_HUB_PAGE_IMAGES.ctvPoster.src}`,
    },
  ];

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}
