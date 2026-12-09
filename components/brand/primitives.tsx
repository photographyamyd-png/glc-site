import type { ReactNode } from "react";
import { GlcLineIcon, type GlcLineIconName } from "@/components/design-library/GlcLineIcon";
import { GLC_PHONES, btn, glc, tone, type BtnSize, type Tone } from "@/lib/brand/glc-brand";

/**
 * Brand primitives (lib/brand tokens). Every brand section and the brand guide page build from these.
 */

/** Section heading: yellow spine + eyebrow + H2 (last line yellow on dark, ink on light) + optional lede. */
export function SectionHeading({
  t,
  id,
  eyebrow,
  lines,
  lede,
  as: Tag = "h2",
  align = "left",
  className = "",
}: {
  t: Tone;
  id?: string;
  eyebrow: string;
  /** One or two lines. The last line carries the accent on dark bands. */
  lines: readonly string[];
  lede?: string;
  as?: "h2" | "h3" | "p";
  align?: "left" | "center";
  className?: string;
}) {
  const c = glc.text[t];
  return (
    <div className={`glc-heading ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <div className={align === "center" ? "" : glc.spine}>
        <p className={`${glc.eyebrow} ${c.main}`}>{eyebrow}</p>
        <Tag id={id} className={`${glc.space.eyebrowToH2} ${glc.h2} ${c.main} ${align === "center" ? "mx-auto" : ""} max-w-[24ch]`}>
          {lines.map((l, i) => (
            <span key={l}>
              {l}
              {i < lines.length - 1 ? " " : ""}
            </span>
          ))}
        </Tag>
      </div>
      {lede ? <p className={`${glc.space.headToLede} ${glc.lede} ${c.main} ${align === "center" ? "mx-auto" : ""}`}>{lede}</p> : null}
    </div>
  );
}

export function Icon({ name, className = "size-6" }: { name: GlcLineIconName; className?: string }) {
  return <GlcLineIcon name={name} className={className} />;
}

/** Call buttons: always the owner's name and number. */
export function CallButtons({
  t,
  size = "md",
  variant = "secondary",
  className = "",
}: {
  t: Tone;
  size?: BtnSize;
  variant?: "secondary" | "charcoal";
  className?: string;
}) {
  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {GLC_PHONES.map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`} className={`${btn(variant, size, t)} glc-btn--call`}>
          <span className="glc-btn__name">Call {p.name}</span>
          <span className="glc-btn__num">{p.display}</span>
        </a>
      ))}
    </div>
  );
}

export function ArrowLink({ t, href, children }: { t: Tone; href: string; children: ReactNode }) {
  return (
    <a href={href} className={`${glc.arrowLink} ${tone(t, "text-[color:var(--glc-ink)]", "text-[color:var(--glc-yellow)]")}`}>
      {children}
      <Icon name="arrow" className="size-4" />
    </a>
  );
}

export function Chip({ kind = "ink", children, t }: { kind?: "ink" | "yellow" | "outline"; children: ReactNode; t?: Tone }) {
  const outlineColor = t === "dark" ? "text-white" : "text-[color:var(--glc-ink)]";
  return <span className={`glc-chip glc-chip--${kind} ${kind === "outline" ? outlineColor : ""}`}>{children}</span>;
}

/** Stat row item: numeral + label on a 2px yellow rail. */
export function StatItem({ t, value, label }: { t: Tone; value: string; label: string }) {
  const c = glc.text[t];
  return (
    <div className="border-l-2 border-[color:var(--glc-yellow)] pl-3">
      <p className={`${glc.stat} ${c.main}`}>{value}</p>
      <p className={`mt-1 ${glc.small} ${c.muted}`}>{label}</p>
    </div>
  );
}

/** Trust row used under heroes. */
export const TRUST_STATS = [
  { value: "6", label: "Service lines, one crew" },
  { value: "Free", label: "Site assessments and written quotes" },
  { value: "Insured", label: "Liability certificates on request" },
  { value: "WSIB", label: "Compliant crews" },
] as const;

export function TrustRow({ t, items = TRUST_STATS }: { t: Tone; items?: readonly { value: string; label: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
      {items.map((s) => (
        <li key={s.value}>
          <StatItem t={t} {...s} />
        </li>
      ))}
    </ul>
  );
}
