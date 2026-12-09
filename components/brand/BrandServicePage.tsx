import { LeadQuoteForm } from "@/components/brand/LeadQuoteForm";
import {
  CardGridSection,
  CoverageSection,
  FaqSection,
  HeroSection,
  MediaFeatureSection,
  ProcessSection,
  QuoteSection,
  SplitProofSection,
} from "@/components/brand/sections";
import { checkServicePage, clampServicePage, type ServicePageContent } from "@/lib/brand/service-page";

/**
 * The one service page template (brand guide R1, Amy approved Dec 9). Fixed order and tones:
 * Hero (D) → Who we serve (L) → Process (D) → Service cards (L) → Media (D) → Coverage (L) → Quote (D) → FAQ (L).
 * Content comes from a ServicePageContent object; lists are clamped to the approved limits and any
 * other rule the copy breaks is logged during development and in the build.
 */
export function BrandServicePage({ content }: { content: ServicePageContent }) {
  if (process.env.NODE_ENV !== "production" || process.env.NEXT_PHASE === "phase-production-build") {
    for (const issue of checkServicePage(content)) console.warn(`[brand rules] ${content.serviceName}: ${issue}`);
  }
  const c = clampServicePage(content);
  return (
    <div className="glc-brand">
      <HeroSection
        t="dark"
        id="top"
        label={`${c.serviceName}: introduction`}
        headingAs="h1"
        priority
        clearHeader
        img={c.hero.img}
        videoSrc={c.hero.videoSrc}
        lines={c.hero.lines}
        sub={c.hero.sub}
        panelTitle={c.hero.panelTitle}
        primaryCta={c.hero.primaryCta}
        reassurance={c.hero.reassurance}
        callLead={c.hero.callLead}
        stats={c.hero.stats}
      />
      <SplitProofSection t="light" id="sites" label="Who we serve" {...c.proof} />
      <ProcessSection t="dark" id="process" label="How it works" {...c.process} />
      <CardGridSection t="light" id="services" label="Services" {...c.cards} />
      <MediaFeatureSection t="dark" id="media" label="In the media" {...c.media} />
      <CoverageSection
        t="light"
        id="coverage"
        label="Service area"
        eyebrow={c.coverage.eyebrow}
        lines={c.coverage.lines}
        barrie={c.coverage.barrie.img}
        orillia={c.coverage.orillia.img}
        copy={c.coverage}
      />
      <QuoteSection
        t="dark"
        id="quote"
        label="Get a quote"
        eyebrow={c.quote.eyebrow}
        lines={c.quote.lines}
        lede={c.quote.lede}
        img={c.quote.img}
        links={c.quote.links}
        form={
          <LeadQuoteForm
            t="dark"
            title={c.quote.formTitle}
            selectLabel={c.quote.selectLabel}
            options={c.quote.options}
            submit={c.quote.submit}
            success={c.quote.success}
            error={c.quote.error}
            source={c.quote.source}
            topic={c.serviceName}
          />
        }
      />
      <FaqSection t="light" id="faq" label="Frequently asked questions" openFirst={false} {...c.faq} />
    </div>
  );
}
