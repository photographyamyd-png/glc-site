import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Snow hub history previews | Sandbox",
  description:
    "Local-only index of historical commercial snow hub versions running on separate ports. Not indexed.",
  path: "/sandbox/snow-history/",
  noIndex: true,
});

function sandboxHidden() {
  const isVercelPreview =
    process.env.VERCEL === "1" && process.env.VERCEL_ENV === "preview";
  return (
    process.env.NODE_ENV === "production" &&
    process.env.ENABLE_EXPERIMENTAL_ROUTES !== "true" &&
    !isVercelPreview
  );
}

type HistoryEntry = {
  port: number;
  commit: string;
  title: string;
  note: string;
};

const HISTORY: readonly HistoryEntry[] = [
  {
    port: 3011,
    commit: "9caa355",
    title: "Condensed hub · plow still hero",
    note: "First CommercialSnowPage — RAM plow clearing the lot as hero.",
  },
  {
    port: 3012,
    commit: "99aa685",
    title: "V7 design-system pass",
    note: "Hero type, tabs, CTV, contracts split, atmosphere, chapter IDs.",
  },
  {
    port: 3013,
    commit: "19b3fe5",
    title: "CTV authority + conversion flow",
    note: "Cinema CTV block, SEO basement; still-image hero (no loop yet).",
  },
  {
    port: 3014,
    commit: "a4bb339",
    title: "Earliest plow hero (ServicePageTemplate)",
    note: "Before CommercialSnowPage — plow CTA band + plow hero image.",
  },
  {
    // Port 3015 reserved for Stuart Thomas Construction `/preview-3015` — do not bind GLC here.
    port: 3025,
    commit: "07d4477",
    title: "CTV port bundle lands",
    note: "YouTube embed, glc-snow-ctv CSS, CtvSnowFeature first appear. (Moved off 3015 — reserved for STC.)",
  },
  {
    port: 3016,
    commit: "cc76b28",
    title: "Visual parity pass",
    note: "CTV frame, live tracking, specs tabs, SEO rail — polished mid-May hub.",
  },
  {
    port: 3017,
    commit: "f066889",
    title: "Hero CTV video loop",
    note: "Muted CTV MP4 replaces plow still in the hero — near live.",
  },
] as const;

/**
 * Local launcher for historical snow hubs (worktrees on ports 3011–3014, 3016–3017, 3025).
 * Port 3015 is reserved for Stuart Thomas Construction — never bind GLC there.
 */
export default function SnowHistoryIndexPage() {
  if (sandboxHidden()) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-[min(100%,42rem)] px-4 py-12 sm:px-6">
      <p className="eyebrow text-[color:var(--y)]">Sandbox · local only</p>
      <h1 className="mt-3 font-serif text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
        Snow hub history
      </h1>
      <p className="mt-4 font-sans text-[15px] leading-relaxed text-ink-muted sm:text-base">
        Multi-port previews were unstable (servers kept getting killed). We run{" "}
        <strong className="font-semibold text-ink">one history hub at a time</strong> —
        currently <code className="text-ink">:3011</code> (plow condensed). Ask to
        swap to any other commit when you want it.
      </p>

      <ol className="mt-10 space-y-3">
        {HISTORY.map((item, i) => {
          const live = item.port === 3011;
          return (
          <li
            key={item.commit}
            className={`border p-4 sm:p-5 ${live ? "border-[color:var(--y)] bg-white" : "border-[color:var(--g200)] bg-[rgb(248_247_244)] opacity-80"}`}
          >
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {String(i + 1).padStart(2, "0")} · {item.commit}
              {live ? " · live now" : " · paused"}
            </p>
            <h2 className="mt-1 font-serif text-lg font-bold uppercase tracking-tight text-ink">
              {item.title}
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">{item.note}</p>
            {live ? (
              <a
                href={`http://localhost:${item.port}/services/snow-removal/`}
                className="cta-primary mt-4 inline-flex min-h-[44px] items-center justify-center px-4 text-[11px] font-semibold uppercase tracking-[0.12em]"
                target="_blank"
                rel="noreferrer"
              >
                Open :{item.port}
              </a>
            ) : (
              <p className="mt-4 font-sans text-sm text-ink-muted">
                Not running — ask to start this version when you want it.
              </p>
            )}
          </li>
          );
        })}
      </ol>

      <div className="mt-10 border border-[color:var(--g200)] bg-[rgb(243_242_238)] p-5">
        <p className="eyebrow text-ink">Also on this server</p>
        <p className="mt-2 font-sans text-sm text-ink-muted">
          Experimental quote-first landing (current main sandbox) — not a historical hub.
        </p>
        <a
          href="/sandbox/snow-commercial-landing/"
          className="mt-3 inline-flex min-h-[44px] items-center font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-ink underline-offset-4 hover:underline"
        >
          Open sandbox landing
        </a>
      </div>
    </main>
  );
}
