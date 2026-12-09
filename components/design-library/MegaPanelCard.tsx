import Link from "next/link";
import { IconArrowSmall } from "@/components/glc-dna/ui/icon-arrow";

/**
 * DESIGN LIBRARY. The header mega menu's service card, reusable in page sections.
 * Uses the header's own classes (.gl-mega-card*, app/glc-recovered-mega-extracted.css), so it
 * stays in step with the live menu. Hover/focus: border turns yellow 80%, panel darkens to 0.68,
 * lifts 2px, gains a 12px/32px shadow, and the "Learn more" link's arrow gap opens 6px -> 10px.
 * All 0.22s cubic-bezier(0.22, 1, 0.36, 1). Place on a dark or photo background.
 */
export function MegaPanelCard({
  href,
  num,
  title,
  description,
  linkLabel = "Learn more",
}: {
  href: string;
  num?: string;
  title: string;
  description: string;
  linkLabel?: string;
}) {
  return (
    <Link href={href} className="gl-mega-card">
      {num ? (
        <span className="gl-mega-card__num" aria-hidden="true">
          {num}
        </span>
      ) : null}
      <span className="gl-mega-card__title">{title}</span>
      <span className="gl-mega-card__desc">{description}</span>
      <span className="gl-mega-card__link">
        {linkLabel}
        <IconArrowSmall />
      </span>
    </Link>
  );
}
