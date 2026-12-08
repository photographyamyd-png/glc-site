import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SnowCommercialLandingPage } from "@/components/templates/SnowCommercialLandingPage";
import { buildPageMetadata } from "@/lib/site/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Commercial Snow Landing (Sandbox) | Ground Level Contracting",
  description:
    "Experimental commercial snow removal landing — quote-first conversion stack for property and facility managers. Not indexed.",
  path: "/sandbox/snow-commercial-landing/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview =
    process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" &&
    !isVercelPreview
  );
}

/**
 * Sandbox commercial snow conversion landing.
 * Visibility: always in dev. On Vercel Preview for design review; Production 404
 * unless ENABLE_EXPERIMENTAL_ROUTES=true.
 */
export default function SnowCommercialLandingSandboxPage() {
  if (sandboxHidden()) {
    notFound();
  }

  return <SnowCommercialLandingPage />;
}
