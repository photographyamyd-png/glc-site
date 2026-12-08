"use client";

import { ContactLeadForm } from "@/components/contact/ContactLeadForm";
import { SNOW_LANDING_HERO } from "@/lib/site/snow-commercial-landing-data";

export function SnowLandingQuoteForm({
  idPrefix,
  className = "",
}: {
  idPrefix: string;
  className?: string;
}) {
  return (
    <ContactLeadForm
      idPrefix={idPrefix}
      source="snow-commercial-landing"
      variant="foundations"
      className={className}
      heading={SNOW_LANDING_HERO.formHeading}
      sub={SNOW_LANDING_HERO.formSub}
      submitLabel={SNOW_LANDING_HERO.formSubmit}
      showPhone
    />
  );
}
