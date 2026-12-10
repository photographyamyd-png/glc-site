import Image from "next/image";
import type { Img } from "@/components/brand/cards";
import { BrandVideoFrame } from "@/components/brand/video-frame";
import { glc, tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Brand interactive pieces: FAQ accordion (native <details>, works without JS, answers stay in the
 * DOM for FAQ schema), video frame (CTV style) and image with yellow offset plate.
 */

export function FaqAccordion({
  t,
  items,
  name,
  openFirst = true,
  numbered = false,
}: {
  t: Tone;
  items: readonly { q: string; a: string }[];
  name: string;
  openFirst?: boolean;
  numbered?: boolean;
}) {
  const c = glc.text[t];
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          name={name}
          open={openFirst && i === 0}
          className={`group border-l-4 ${tone(t, "border-l-[color:var(--glc-line)] open:border-l-[color:var(--glc-yellow)]", "border-l-white/15 open:border-l-[color:var(--glc-yellow)]")} ${tone(t, glc.card, glc.glass)} transition-[border-color] duration-200 hover:border-l-[color:var(--glc-yellow)]`}
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-4 py-4 sm:px-6 [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--glc-yellow)]">
            {numbered ? <span className={`${glc.eyebrow} ${tone(t, "text-[color:var(--glc-muted-light)]", "text-[color:var(--glc-yellow)]")}`}>{String(i + 1).padStart(2, "0")}</span> : null}
            <span className={`min-w-0 flex-1 font-[family-name:var(--glc-font-body)] text-[17px] font-medium leading-snug ${c.main}`}>{item.q}</span>
            {/* Toggle: yellow in both states; only the icon rotates. */}
            <span className="grid size-10 shrink-0 place-items-center bg-[color:var(--glc-yellow)] text-[color:var(--glc-ink)]" aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" className="transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">
                <path d="M12 4v16M4 12h16" />
              </svg>
            </span>
          </summary>
          <div className="px-4 pb-5 sm:px-6">
            <p className={`max-w-[65ch] ${glc.body} ${c.muted}`}>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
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
