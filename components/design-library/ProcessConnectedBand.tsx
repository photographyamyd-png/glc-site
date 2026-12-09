import { GlcGrain, GlcMark, GlcShard, GlcStackLines } from "@/components/design-library/GlcLayers";
import { GlcLineIcon, type GlcLineIconName } from "@/components/design-library/GlcLineIcon";

export type ProcessStep = { icon: GlcLineIconName; title: string; text: string };

/**
 * DESIGN LIBRARY (not rendered on any live route). "How a commercial snow contract works" band
 * from the saved snow mockup: charcoal band with GLC mark + stack lines and grain, four yellow icon
 * circles joined by a dashed yellow line (vertical on phones), shard-up divider below.
 */
export function ProcessConnectedBand({
  id,
  eyebrow,
  titleLead,
  titleAccent,
  steps,
}: {
  id: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  steps: readonly ProcessStep[];
}) {
  return (
    <>
      <section aria-labelledby={id} className="relative isolate overflow-hidden bg-[#1b1d21] py-[clamp(56px,7vw,90px)] text-white">
        <GlcGrain />
        <GlcMark placement="bottom-right" />
        <GlcStackLines className="-left-20 top-10 -rotate-[14deg] opacity-50" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-[max(5vw,16px)]">
          <p className="eyebrow text-[color:var(--y)]">{eyebrow}</p>
          <h2 id={id} className="mt-2 font-serif text-[clamp(30px,3.4vw,44px)] font-bold uppercase leading-[1.05]">
            {titleLead} <span className="text-[color:var(--y)]">{titleAccent}</span>
          </h2>
          <ol className="relative mt-10 grid gap-6 md:grid-cols-4">
            {/* Dashed connector: vertical on phones, horizontal from md. */}
            <span
              className="pointer-events-none absolute bottom-[30px] left-[29px] top-[30px] w-0.5 bg-[repeating-linear-gradient(180deg,var(--y)_0_10px,transparent_10px_18px)] md:bottom-auto md:left-[30px] md:right-[12%] md:h-0.5 md:w-auto md:bg-[repeating-linear-gradient(90deg,var(--y)_0_10px,transparent_10px_18px)]"
              aria-hidden
            />
            {steps.map((s, i) => (
              <li key={s.title} className="relative pl-20 md:pl-0">
                <div className="absolute left-0 top-0 grid size-[60px] place-items-center rounded-full bg-[color:var(--y)] text-[#111] shadow-[0_0_0_8px_#1b1d21] md:static md:mb-4">
                  <GlcLineIcon name={s.icon} className="size-7" />
                </div>
                <small className="font-label text-[13px] font-bold uppercase tracking-[0.08em] text-[color:var(--y)]">Step {i + 1}</small>
                <h3 className="font-sans text-[19px] font-bold leading-tight">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-[#c3c6cb]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <GlcShard direction="up" className="relative z-[2] -mt-0.5" />
    </>
  );
}
