import { GlcGlow, GlcGrain, GlcMark, GlcShard, GlcStackLines } from "@/components/design-library/GlcLayers";
import { GlcLineIcon, type GlcLineIconName } from "@/components/design-library/GlcLineIcon";

export type WhyChooseCard = { icon: GlcLineIconName; title: string; text: string };

/**
 * DESIGN LIBRARY (not rendered on any live route). "Why choose Ground Level" band from the saved
 * snow mockup: dark photo band with shard divider above, large GLC L-mark, angled stack lines,
 * grain + glow, centred title flanked by rules with one yellow accent, three outlined glass icon
 * cards with cut corners.
 */
export function WhyChooseGlassBand({
  id,
  eyebrow,
  titleLead,
  titleAccent,
  sub,
  cards,
  photoSrc,
}: {
  id: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  sub: string;
  cards: readonly WhyChooseCard[];
  photoSrc?: string;
}) {
  return (
    <>
      <GlcShard className="relative z-[2] -mb-px" />
      <section
        aria-labelledby={id}
        className="relative isolate overflow-hidden bg-[#121316] py-[clamp(64px,8vw,110px)] text-white"
        style={photoSrc ? { backgroundImage: `url(${photoSrc})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(14_15_18/0.94),rgb(14_15_18/0.86))]" aria-hidden />
        <GlcGrain />
        <GlcGlow />
        <GlcMark placement="top-left" />
        <GlcStackLines className="-right-20 bottom-40 rotate-12 opacity-50" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-[max(5vw,16px)]">
          <p className="eyebrow text-center text-[color:var(--y)]">{eyebrow}</p>
          <h2
            id={id}
            className="mt-2 flex items-center justify-center gap-[18px] text-center font-serif text-[clamp(30px,3.4vw,44px)] font-bold uppercase leading-[1.05] before:h-px before:max-w-[140px] before:flex-1 before:bg-white/35 after:h-px after:max-w-[140px] after:flex-1 after:bg-white/35"
          >
            <span>
              {titleLead} <span className="text-[color:var(--y)]">{titleAccent}</span>
            </span>
          </h2>
          <p className="mx-auto mb-10 mt-3 max-w-[56ch] text-center text-[#c4c7cc]">{sub}</p>
          <ul className="grid gap-5 md:grid-cols-3">
            {cards.map((c) => (
              <li
                key={c.title}
                className="border border-white/20 bg-white/[0.06] px-[26px] py-[30px] text-center backdrop-blur-[8px] transition-[border-color,transform] duration-200 [clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,22px_100%,0_calc(100%-22px))] hover:-translate-y-[3px] hover:border-[color:var(--y)] motion-reduce:hover:translate-y-0"
              >
                <GlcLineIcon name={c.icon} className="mx-auto mb-3.5 size-12 text-[color:var(--y)]" />
                <h3 className="font-sans text-[19px] font-bold leading-tight">{c.title}</h3>
                <p className="mt-2 text-[15px] text-[#c9ccd1]">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
