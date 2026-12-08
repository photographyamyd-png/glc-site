import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isFeaturedSnowLocation, SnowLocationPage } from "@/components/snow/SnowLocationPage";
import { LocationPageTemplate } from "@/components/templates/LocationPageTemplate";
import { isServiceGeoLocation, SERVICE_GEO_LOCATION_SEO_TITLES } from "@/lib/site/geo-locations";
import { SEO_TITLES, getAllLocationDefs } from "@/lib/site/registry";
import { buildPageMetadata } from "@/lib/site/metadata";
import type { LocationSlug } from "@/lib/site/geo-locations";
import { SNOW_LOCATION_BARRIE } from "@/lib/site/snow-location-barrie-content";
import { SNOW_LOCATION_ORILLIA } from "@/lib/site/snow-location-orillia-content";

export function generateStaticParams() {
  return getAllLocationDefs().map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getAllLocationDefs().find((entry) => entry.slug === slug);
  if (!location) {
    return buildPageMetadata({
      title: "Location | Ground Level Contracting",
      description: "Ground Level Contracting service coverage across Barrie, Orillia and Simcoe County.",
      path: "/locations/",
    });
  }

  const featured =
    slug === SNOW_LOCATION_ORILLIA.slug
      ? SNOW_LOCATION_ORILLIA
      : slug === SNOW_LOCATION_BARRIE.slug
        ? SNOW_LOCATION_BARRIE
        : null;

  const title =
    featured?.title ??
    (isServiceGeoLocation(slug)
      ? SERVICE_GEO_LOCATION_SEO_TITLES[slug]
      : SEO_TITLES.locations[location.slug as LocationSlug]);

  return buildPageMetadata({
    title,
    description: featured?.description ?? location.description,
    path: `/locations/${location.slug}/`,
  });
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getAllLocationDefs().find((entry) => entry.slug === slug);
  if (!location) notFound();

  if (isFeaturedSnowLocation(location.slug)) {
    return <SnowLocationPage location={location} />;
  }

  return <LocationPageTemplate location={location} />;
}
