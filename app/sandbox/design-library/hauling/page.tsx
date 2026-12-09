import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { HaulingSectionsLibrary } from "@/components/design-library/HaulingSectionsLibrary";
import { SERVICE_DETAILS } from "@/lib/site/copy";
import { buildHaulingGlcDnaLaneProps } from "@/lib/site/hauling-glc-dna-map";
import { buildPageMetadata } from "@/lib/site/metadata";
import { PRIMARY_SERVICES } from "@/lib/site/registry";
import { getHaulingScopeProofImage, getServiceImage } from "@/lib/site/service-images";

export const metadata: Metadata = buildPageMetadata({
  title: "Design library: hauling page sections | Sandbox",
  description: "Every hauling page section, labelled for design review. Not indexed.",
  path: "/sandbox/design-library/hauling/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview = process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return process.env.NODE_ENV === "production" && process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" && !isVercelPreview;
}

const SLUG = "hauling-site-clearing-logistics";

/** Same data path as ServicePageTemplate's hauling branch, so the library matches live exactly. */
export default function HaulingLibrarySandboxPage() {
  if (sandboxHidden()) notFound();
  const service = PRIMARY_SERVICES.find((s) => s.slug === SLUG);
  const detail = SERVICE_DETAILS[SLUG];
  if (!service || !detail) notFound();
  const related = PRIMARY_SERVICES.filter((s) => s.slug !== SLUG).slice(0, 5);
  const hero = getServiceImage(SLUG);
  return (
    <main>
      <HaulingSectionsLibrary
        {...buildHaulingGlcDnaLaneProps({
          detail,
          serviceTitle: service.title,
          related,
          heroImageSrc: hero.src,
          heroImageAlt: hero.alt,
          proofImage: getHaulingScopeProofImage(),
        })}
      />
    </main>
  );
}
