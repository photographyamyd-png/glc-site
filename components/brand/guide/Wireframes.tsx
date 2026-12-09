import type { ReactNode } from "react";
import { tone, type Tone } from "@/lib/brand/glc-brand";

/**
 * Grey-box wireframes of every section layout pattern. Each shows the desktop grid (with tokens)
 * and the 390px phone stacking order (numbers = order on the phone).
 */

function Box({ t, n, label, className = "", tall = false, accent = false }: { t: Tone; n?: number; label: string; className?: string; tall?: boolean; accent?: boolean }) {
  return (
    <div
      className={`relative flex min-w-0 items-center justify-center border border-dashed p-2 text-center font-[family-name:var(--glc-font-condensed)] text-[12px] font-semibold uppercase tracking-[0.06em] ${tall ? "min-h-[140px]" : "min-h-[56px]"} ${
        accent
          ? "border-[color:var(--glc-yellow)] bg-[color:var(--glc-yellow)]/25"
          : tone(t, "border-[color:var(--glc-ink)]/30 bg-[color:var(--glc-ink)]/[0.06] text-[color:var(--glc-ink)]", "border-white/35 bg-white/[0.07] text-white")
      } ${className}`}
    >
      {n ? <span className="absolute left-1 top-1 grid size-5 place-items-center bg-[color:var(--glc-yellow)] text-[12px] text-[color:var(--glc-ink)]">{n}</span> : null}
      {label}
    </div>
  );
}

function Frame({ t, desktop, phone, tokens }: { t: Tone; desktop: ReactNode; phone: ReactNode; tokens: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_200px]">
      <div className="min-w-0">
        <p className={`mb-2 font-mono text-[12px] ${tone(t, "text-[color:var(--glc-muted-light)]", "text-white/70")}`}>Desktop · {tokens}</p>
        {desktop}
      </div>
      <div className="min-w-0">
        <p className={`mb-2 font-mono text-[12px] ${tone(t, "text-[color:var(--glc-muted-light)]", "text-white/70")}`}>390px phone order</p>
        <div className={`mx-auto grid w-[180px] gap-2 border-2 p-2 ${tone(t, "border-[color:var(--glc-ink)]/40", "border-white/40")}`}>{phone}</div>
      </div>
    </div>
  );
}

const PAD = "container 1320 (bleed 1440) · gutters 16/24/40 (legacy 28/40/80) · section py 56 → 80";

export const WIREFRAMES: readonly { code: string; title: string; source: string; render: (t: Tone) => ReactNode }[] = [
  {
    code: "L1",
    title: "Centred header + 3-column grid",
    source: "Homepage services, Why choose band, service-card grids",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · grid gap 16/24/32`}
        desktop={
          <div className="grid gap-3">
            <Box t={t} n={1} label="Eyebrow + H2 + lede (centred)" className="mx-auto w-2/3" />
            <div className="grid grid-cols-3 gap-3">
              <Box t={t} n={2} label="Card" tall />
              <Box t={t} n={3} label="Card" tall />
              <Box t={t} n={4} label="Card" tall />
            </div>
          </div>
        }
        phone={["Header", "Card", "Card", "Card"].map((l, i) => <Box key={i} t={t} n={i + 1} label={l} />)}
      />
    ),
  },
  {
    code: "L2",
    title: "Split 50/50: text + image",
    source: "Homepage Who we serve (GLWhoWeServe), hauling H2",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · md:grid-cols-2 gap 40`}
        desktop={
          <div className="grid grid-cols-2 gap-3">
            <Box t={t} n={2} label="Spine + H2 + body + CTA" tall />
            <Box t={t} n={1} label="Photo" tall />
          </div>
        }
        phone={[<Box key="a" t={t} n={1} label="Photo" />, <Box key="b" t={t} n={2} label="Text + CTA" tall />]}
      />
    ),
  },
  {
    code: "L3",
    title: "12-column asymmetric 6/6 and 7/5",
    source: "Homepage hero (7/5), service-page heroes, media feature (7/5), quote (6/6)",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · grid-cols-12 · 7/5 or 6/6 · gap 48`}
        desktop={
          <div className="grid gap-3">
            <div className="grid grid-cols-12 gap-3">
              <Box t={t} n={1} label="7 cols: H1 / media" className="col-span-7" tall />
              <Box t={t} n={2} label="5 cols: action panel" className="col-span-5" tall accent />
            </div>
            <div className="grid grid-cols-12 gap-3">
              <Box t={t} n={3} label="6 cols: copy" className="col-span-6" />
              <Box t={t} n={4} label="6 cols: form" className="col-span-6" />
            </div>
          </div>
        }
        phone={["7 cols", "5 cols", "6 cols", "6 cols"].map((l, i) => <Box key={i} t={t} n={i + 1} label={l} />)}
      />
    ),
  },
  {
    code: "L4",
    title: "Staggered / offset panel",
    source: "Raised panel (design-system §1), hero plate, hauling H2 stat badge",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · offset 14/18px plate · lg:ml stagger`}
        desktop={
          <div className="grid grid-cols-2 gap-3">
            <Box t={t} n={1} label="Copy" tall />
            <div className="relative pb-4 pr-4">
              <div className="absolute inset-[16px_0_0_16px] bg-[color:var(--glc-yellow)]" />
              <Box t={t} n={2} label="Raised panel on plate" tall className={tone(t, "relative bg-white", "relative bg-[color:var(--glc-panel)]")} />
            </div>
          </div>
        }
        phone={[<Box key="a" t={t} n={1} label="Copy" />, <Box key="b" t={t} n={2} label="Panel on plate" accent />]}
      />
    ),
  },
  {
    code: "L5",
    title: "Bento grid",
    source: "Homepage featured services (GLFeaturedServicesBento), services index",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · grid-cols-4 · row-span-2 feature`}
        desktop={
          <div className="grid grid-cols-4 grid-rows-2 gap-3">
            <Box t={t} n={1} label="Feature" className="col-span-2 row-span-2" tall />
            <Box t={t} n={2} label="Tile" />
            <Box t={t} n={3} label="Tile" />
            <Box t={t} n={4} label="Wide tile" className="col-span-2" />
          </div>
        }
        phone={["Feature", "Tile", "Tile", "Wide tile"].map((l, i) => <Box key={i} t={t} n={i + 1} label={l} />)}
      />
    ),
  },
  {
    code: "L6",
    title: "Full-bleed image band + glass panel",
    source: "Why choose glass band (mockup), CTV media feature, mega menu shell",
    render: (t) => (
      <Frame
        t={t}
        tokens="full bleed 100vw · scrim · glass rgb(10 12 11/.45) blur 12"
        desktop={
          <div className={`relative grid min-h-[180px] place-items-center p-6 ${tone(t, "bg-[color:var(--glc-ink)]/15", "bg-white/10")}`}>
            <span className={`absolute left-2 top-2 text-[12px] ${tone(t, "text-[color:var(--glc-ink)]", "text-white")}`}>Photo + scrim</span>
            <Box t={t} n={1} label="Glass panel" className="w-1/2" tall />
          </div>
        }
        phone={[<Box key="a" t={t} n={1} label="Glass panel over photo" tall />]}
      />
    ),
  },
  {
    code: "L7",
    title: "Rail / stepper",
    source: "Process band (mockup), hauling H7, homepage process",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · md:grid-cols-4 · dashed 2px yellow rail · 60px dots`}
        desktop={
          <div className="relative grid grid-cols-4 gap-3 pt-2">
            <div className="absolute left-4 right-10 top-[30px] h-0.5 bg-[repeating-linear-gradient(90deg,var(--glc-yellow)_0_10px,transparent_10px_18px)]" />
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="relative grid gap-2">
                <span className="grid size-[44px] place-items-center rounded-full bg-[color:var(--glc-yellow)] text-[13px] font-bold text-[color:var(--glc-ink)]">{n}</span>
                <Box t={t} n={n} label={`Step ${n}`} />
              </div>
            ))}
          </div>
        }
        phone={[1, 2, 3, 4].map((n) => <Box key={n} t={t} n={n} label={`Step ${n} (vertical rail)`} />)}
      />
    ),
  },
  {
    code: "L8",
    title: "List + sticky side panel",
    source: "Home FAQ, foundations hub accordions, FAQ with side card",
    render: (t) => (
      <Frame
        t={t}
        tokens={`${PAD} · grid-cols-12 · 5 sticky / 7 list`}
        desktop={
          <div className="grid grid-cols-12 gap-3">
            <Box t={t} n={1} label="Sticky: H2 + side card" className="col-span-5" tall accent />
            <div className="col-span-7 grid gap-2">
              {[2, 3, 4, 5].map((n) => (
                <Box key={n} t={t} n={n} label="Accordion item" />
              ))}
            </div>
          </div>
        }
        phone={[<Box key="h" t={t} n={1} label="H2 + side card" />, ...[2, 3, 4].map((n) => <Box key={n} t={t} n={n} label="Item" />)]}
      />
    ),
  },
  {
    code: "L9",
    title: "CTA band",
    source: "Homepage final CTA (HomeFinalCtaSection), hauling H5 / H11",
    render: (t) => (
      <Frame
        t={t}
        tokens="py 48 → 64 · spine · flex justify-between"
        desktop={
          <div className="grid grid-cols-12 gap-3">
            <Box t={t} n={1} label="Eyebrow + H2" className="col-span-7" />
            <Box t={t} n={2} label="Buttons" className="col-span-5" accent />
          </div>
        }
        phone={[<Box key="a" t={t} n={1} label="Eyebrow + H2" />, <Box key="b" t={t} n={2} label="Buttons (full width)" accent />]}
      />
    ),
  },
  {
    code: "L10",
    title: "Two-photo divider band",
    source: "Hauling H3 (HaulingLaneVisualDivision), homepage services/about divider",
    render: (t) => (
      <Frame
        t={t}
        tokens="full bleed · 2 photos · no text"
        desktop={
          <div className="grid grid-cols-2 gap-1">
            <Box t={t} n={1} label="Photo" tall />
            <Box t={t} n={2} label="Photo" tall />
          </div>
        }
        phone={[<Box key="a" t={t} n={1} label="Photo" />, <Box key="b" t={t} n={2} label="Photo" />]}
      />
    ),
  },
];

/** G1: 12-column overlay at the content container. */
export function GridOverlay({ t }: { t: Tone }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-4 md:grid-cols-12 md:gap-6">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={`h-24 ${i >= 4 ? "hidden md:block" : ""} ${tone(t, "bg-[color:var(--glc-yellow)]/30", "bg-[color:var(--glc-yellow)]/25")}`} />
        ))}
      </div>
      <p className={`mt-3 font-mono text-[12px] ${tone(t, "text-[color:var(--glc-muted-light)]", "text-white/70")}`}>4 columns + 16px gaps on phones · 12 columns + 24px gaps from md · container max 1320px</p>
    </div>
  );
}

/** G2: spacing scale swatches. */
export function SpacingScale({ t, scale }: { t: Tone; scale: readonly number[] }) {
  return (
    <ul className="grid gap-2">
      {scale.map((s) => (
        <li key={s} className="flex items-center gap-3">
          <span className={`w-14 shrink-0 font-mono text-[12px] ${tone(t, "text-[color:var(--glc-ink)]", "text-white")}`}>{s}px</span>
          <span className="h-4 bg-[color:var(--glc-yellow)]" style={{ width: Math.min(s * 2, 224) }} />
        </li>
      ))}
    </ul>
  );
}

/** G3: section rhythm (tones alternate; seam between bands). */
export function SectionRhythm({ t }: { t: Tone }) {
  const order = ["Hero · dark", "Split proof · light", "Process · dark", "Card grid · light", "Media · dark", "Coverage · light", "Quote · dark", "FAQ · light"];
  return (
    <div className={`border ${tone(t, "border-[color:var(--glc-line)]", "border-white/15")}`}>
      {order.map((o) => {
        const d = o.endsWith("dark");
        return (
          <div key={o} className={`flex h-10 items-center justify-between px-3 text-[12px] font-semibold uppercase tracking-[0.06em] ${d ? "bg-[color:var(--glc-ink)] text-white" : "border-t border-[color:var(--glc-line)] bg-[color:var(--glc-canvas)] text-[color:var(--glc-ink)]"}`}>
            <span>{o}</span>
            <span className="font-mono normal-case tracking-normal">py 56 → 80</span>
          </div>
        );
      })}
    </div>
  );
}
