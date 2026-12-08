import type { NextConfig } from "next";
import type { Redirect } from "next/dist/lib/load-custom-routes";
import { FOUNDATIONS_SUB_SLUGS } from "./lib/site/foundations-civil-infrastructure-content";
import {
  SNOW_SUBSERVICE_SLUGS,
  snowSubserviceRedirectDestination,
} from "./lib/site/snow-subservice-slugs";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.39.132"],
  trailingSlash: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1400, 1920],
    qualities: [70, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "dummyimage.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    const canonical = "/services/drainage-hardscaping/";
    const marketing: [string, string][] = [
      ["drainage-hardscaping-barrie", canonical],
      ["foundation-drain-tile-barrie", `${canonical}#foundation-drain-tile`],
      ["site-drainage-design-barrie", `${canonical}#site-drainage-design`],
      ["retaining-walls-barrie", `${canonical}#retaining-walls`],
      ["interlock-patios-barrie", `${canonical}#patios-driveways-steps`],
    ];
    const out: Redirect[] = [];

    // Belt-and-suspenders: apex canonical (Vercel domain redirect should handle www first).
    out.push({
      source: "/:path*",
      has: [{ type: "host", value: "www.groundlevelcontracting.ca" }],
      destination: "https://groundlevelcontracting.ca/:path*",
      permanent: true,
    });

    for (const [slug, destination] of marketing) {
      out.push({ source: `/services/${slug}`, destination, permanent: true });
      out.push({ source: `/services/${slug}/`, destination, permanent: true });
    }

    const foundationsHub = "/services/foundations-civil-infrastructure/";
    out.push({ source: "/foundations-civil-infrastructure", destination: foundationsHub, permanent: true });
    out.push({ source: "/foundations-civil-infrastructure/", destination: foundationsHub, permanent: true });
    for (const sub of FOUNDATIONS_SUB_SLUGS) {
      const dest = `${foundationsHub}${sub}/`;
      out.push({ source: `/foundations-civil-infrastructure/${sub}`, destination: dest, permanent: true });
      out.push({ source: `/foundations-civil-infrastructure/${sub}/`, destination: dest, permanent: true });
    }

    for (const slug of SNOW_SUBSERVICE_SLUGS) {
      const destination = snowSubserviceRedirectDestination(slug);
      out.push({ source: `/services/${slug}`, destination, permanent: true });
      out.push({ source: `/services/${slug}/`, destination, permanent: true });
    }

    const excavationGeo: [string, string][] = [
      ["excavation-barrie", "/locations/excavation-site-preparation-barrie-ontario/"],
      ["excavation-orillia", "/locations/excavation-site-preparation-orillia-ontario/"],
    ];
    for (const [slug, destination] of excavationGeo) {
      out.push({ source: `/services/${slug}`, destination, permanent: true });
      out.push({ source: `/services/${slug}/`, destination, permanent: true });
    }

    // Retired out-of-area location pages. Service area is Barrie, Orillia and Simcoe County only.
    const retiredLocations: [string, string][] = [
      ["commercial-snow-removal-innisfil-ontario", "/services/snow-removal/"],
      ["commercial-snow-removal-wasaga-beach-ontario", "/services/snow-removal/"],
      ["commercial-snow-removal-midland-ontario", "/services/snow-removal/"],
      ["site-preparation-grading-midland-ontario", "/services/site-preparation-grading/"],
    ];
    for (const [slug, destination] of retiredLocations) {
      out.push({ source: `/locations/${slug}`, destination, permanent: true });
      out.push({ source: `/locations/${slug}/`, destination, permanent: true });
    }

    return out;
  },
};

export default nextConfig;
