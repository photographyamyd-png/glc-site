import Link from "next/link";
import { SNOW } from "@/app/services/snow-removal/snow-content";

/**
 * "On this page" jump bar under the hub hero. The site header links point at homepage
 * anchors, so this is the visitor's map of the snow page. Sticky from `lg` up; on phones it
 * scrolls away so it never competes with the bottom call bar.
 */
export function SnowPageNav() {
  return (
    <nav
      aria-label="On this page"
      className="relative z-30 border-y border-[color:var(--g200)] bg-[color:var(--brand-canvas)]/95 backdrop-blur-sm lg:sticky lg:top-[var(--header)]"
    >
      <div className="mx-auto flex max-w-[min(100%,var(--max))] items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-10">
        <ul className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
          {SNOW.pageNav.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className="inline-flex min-h-11 min-w-11 items-center justify-center px-3 font-label text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:text-[color:var(--yellow-dark)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--y)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={SNOW.pageNavCta.href}
          className="cta-hero-fill hidden min-h-11 shrink-0 items-center px-4 text-xs font-semibold uppercase tracking-[0.12em] sm:inline-flex"
        >
          {SNOW.pageNavCta.label}
        </Link>
      </div>
    </nav>
  );
}
