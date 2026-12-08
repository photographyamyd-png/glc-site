import { SNOW } from "@/app/services/snow-removal/snow-content";
import { snowBtn } from "@/components/snow/snow-ui";

/** Stacked call buttons on dark bands: "Call Terry" over the number (56px). Used by the hero and quote. */
export function SnowCallButtons({ className = "" }: { className?: string }) {
  const { terry, ramon } = SNOW.phones;
  return (
    <div className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {[terry, ramon].map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`} className={snowBtn.callLg}>
          <span className="text-xs font-semibold uppercase tracking-[0.12em]">Call {p.name}</span>
          <span className="mt-0.5 text-base font-semibold">{p.display}</span>
        </a>
      ))}
    </div>
  );
}

const linkClass = {
  outline:
    "cta-outline-light inline-flex min-h-[44px] min-w-0 w-full items-center justify-center px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] sm:w-auto",
  fill: "cta-hero-fill inline-flex min-h-[44px] min-w-0 w-full items-center justify-center px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] sm:w-auto",
  bar: "inline-flex min-h-14 min-w-0 items-center justify-center bg-[color:var(--y)] px-2 text-center font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-deep)] hover:bg-[color:var(--yellow-dark)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]",
} as const;

/** Matches header: charcoal field, yellow type — offsets Terry’s yellow button. */
const barRamon =
  "inline-flex min-h-14 min-w-0 items-center justify-center bg-[color:var(--charcoal-deep)] px-2 text-center font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[color:var(--y)] hover:bg-[color:var(--ink-deep)] hover:text-[color:var(--y)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]";

export function SnowCallNow({
  tone = "outline",
  showLabel = true,
  showNumbers = false,
}: {
  tone?: keyof typeof linkClass;
  showLabel?: boolean;
  /** Append the visible phone number to each button label (non-bar tones). */
  showNumbers?: boolean;
}) {
  /* Bar: both calls charcoal with yellow type; the Quote cell is the one yellow action. */
  const terryClass = tone === "bar" ? `${barRamon} border-r border-white/15` : linkClass[tone];
  const ramonClass = tone === "bar" ? barRamon : linkClass[tone];
  const flatten = tone === "bar" || !showLabel;

  return (
    <div className={flatten ? "contents" : "flex min-w-0 flex-col gap-2"}>
      {showLabel && tone !== "bar" ? <p className="eyebrow text-white">{SNOW.callNow.label}</p> : null}
      <div className={flatten ? "contents" : "flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch"}>
        <a href={`tel:${SNOW.phones.terry.tel}`} className={terryClass}>
          {tone === "bar"
            ? SNOW.phones.terry.name
            : `Call ${SNOW.phones.terry.name}${showNumbers ? ` ${SNOW.phones.terry.display}` : ""}`}
        </a>
        <a href={`tel:${SNOW.phones.ramon.tel}`} className={ramonClass}>
          {tone === "bar"
            ? SNOW.phones.ramon.name
            : `Call ${SNOW.phones.ramon.name}${showNumbers ? ` ${SNOW.phones.ramon.display}` : ""}`}
        </a>
      </div>
    </div>
  );
}
