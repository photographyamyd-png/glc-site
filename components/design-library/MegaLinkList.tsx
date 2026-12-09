import Link from "next/link";

/**
 * DESIGN LIBRARY. The Company mega column: small caps title with a hairline running to the edge,
 * then links whose yellow dash grows 0 -> 12px and whose gap opens 10px -> 14px on hover
 * (0.18s / 0.22s cubic-bezier(0.22, 1, 0.36, 1)). Reuses .gl-mega-company-col* classes. Dark backgrounds.
 */
export function MegaLinkList({ title, links }: { title: string; links: readonly { href: string; label: string }[] }) {
  return (
    <div className="gl-mega-company-col">
      <div className="gl-mega-company-col__title">{title}</div>
      <ul className="gl-mega-company-col__list">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
