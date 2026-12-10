import Image from "next/image";
import type { Img } from "@/components/brand/cards";
import { BrandVideoFrame } from "@/components/brand/video-frame";
import { GlcFaqDetailsGrid } from "@/components/faq/GlcFaqDetailsGrid";
import { glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Brand interactive pieces: FAQ accordion (native <details>, works without JS, answers stay in the
 * DOM for FAQ schema), video frame (CTV style) and image with yellow offset plate.
 */

/**
 * I1: the site's own FAQ (homepage #home-faq): GlcFaqDetailsGrid. The big boxed rows with
 * square yellow toggles were retired Dec 10 (Amy: "clunky big blocks and fonts").
 */
export function FaqAccordion({
  t,
  items,
  name,
}: {
  t: Tone;
  items: readonly { q: string; a: string }[];
  name: string;
  openFirst?: boolean;
  numbered?: boolean;
}) {
  return <GlcFaqDetailsGrid items={items} groupName={name} tone={t === "light" ? "light" : "dark"} className="w-full" />;
}

/** I3: CTV-style video frame. One frame, no outer panel; red CTV date bar stays. */
export function VideoFrame({ t }: { t: Tone }) {
  return <BrandVideoFrame t={t} />;
}

/** I4: image on the yellow offset plate (max two plates per page). */
export function PlateImage({ img, className = "", aspect = "aspect-[4/3]" }: { img: Img; className?: string; aspect?: string }) {
  return (
    <div className={`${glc.plate} ${className}`}>
      <div className={`relative overflow-hidden bg-[color:var(--glc-ink)] ${aspect}`}>
        <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
      </div>
    </div>
  );
}
