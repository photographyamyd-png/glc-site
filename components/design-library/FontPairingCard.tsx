import { GlcLineIcon } from "@/components/design-library/GlcLineIcon";

/**
 * DESIGN LIBRARY. One font-pairing preview: the Why-choose glass card plus a light text block,
 * set in a given subheading + body font. Headings stay Oswald (site display font).
 */
export function FontPairingCard({
  code,
  name,
  note,
  subFont,
  subWeight,
  subSize,
  subTracking = "0",
  subUpper = false,
  bodyFont,
  bodySize = 16,
}: {
  code: string;
  name: string;
  note: string;
  subFont: string;
  subWeight: number;
  subSize: number;
  subTracking?: string;
  subUpper?: boolean;
  bodyFont: string;
  bodySize?: number;
}) {
  const sub = {
    fontFamily: subFont,
    fontWeight: subWeight,
    fontSize: subSize,
    letterSpacing: subTracking,
    textTransform: subUpper ? ("uppercase" as const) : ("none" as const),
    lineHeight: 1.2,
  };
  const body = { fontFamily: bodyFont, fontSize: bodySize, lineHeight: 1.65 };
  return (
    <article className="flex flex-col border border-[color:var(--g200)] bg-white shadow-[0_8px_24px_rgb(0_0_0/0.06)]">
      <header className="border-b-2 border-[color:var(--y)] bg-[color:var(--ink-deep)] px-5 py-3 text-white">
        <p className="font-label text-sm font-bold uppercase tracking-[0.1em]">
          <span className="mr-2 bg-[color:var(--y)] px-2 py-0.5 text-[color:var(--ink-deep)]">{code}</span>
          {name}
        </p>
        <p className="mt-1.5 text-xs text-white/70">{note}</p>
      </header>

      <div className="bg-[#121316] px-5 py-8">
        <div className="border border-white/20 bg-white/[0.06] px-6 py-7 text-center text-white backdrop-blur-[8px] [clip-path:polygon(0_0,calc(100%-22px)_0,100%_22px,100%_100%,22px_100%,0_calc(100%-22px))]">
          <GlcLineIcon name="clock" className="mx-auto mb-3.5 size-12 text-[color:var(--y)]" />
          <h3 style={sub}>Out ahead of the storm</h3>
          <p className="mt-2 text-[#c9ccd1]" style={{ ...body, fontSize: 15 }}>
            Dispatch at your trigger depth, day or night. No call needed.
          </p>
        </div>
      </div>

      <div className="flex-1 px-5 py-7">
        <p className="eyebrow text-ink">Commercial snow contracts</p>
        <h2 className="mt-2 font-serif text-2xl font-bold uppercase leading-tight text-ink">Plowing and salting in Barrie</h2>
        <h3 className="mt-5 text-ink" style={sub}>What a seasonal contract covers</h3>
        <p className="mt-2 text-[color:var(--text-600)]" style={body}>
          Plowing, salting and walkway clearing at the trigger depth set in your contract. Every visit is GPS-logged with
          camera footage, so you have a record for your insurer and your tenants.
        </p>
      </div>
    </article>
  );
}
