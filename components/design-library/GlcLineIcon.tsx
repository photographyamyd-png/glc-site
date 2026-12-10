/** Line icons used by the saved design-library sections (stroke = currentColor). */
const PATHS = {
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  camera: <><rect x="3" y="7" width="13" height="10" rx="1" /><path d="M16 10l5-3v10l-5-3" /></>,
  sun: <path d="M3 18h18M6 18a6 6 0 0112 0M12 6V3M4.9 9.9L3 8M19.1 9.9L21 8" />,
  walk: <><circle cx="12" cy="4" r="2" /><path d="M10 22l2-7 3 3v4M8 12l3-4 3 2 3 1M11 8l-1 6" /></>,
  doc: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 11h7M9 15h7M9 7h4" /></>,
  truck: <><path d="M2 7h11v9H2zM13 10h4l4 3v3h-8" /><circle cx="6" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  flake: <path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 4l3 2 3-2M9 20l3-2 3 2" />,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" />,
  gps: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>,
  check: <path d="M4 12.5l5 5L20 6.5" />,
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  loader: <><path d="M3 17h10V9H7L3 13z" /><circle cx="6" cy="18" r="2" /><circle cx="12" cy="18" r="2" /><path d="M13 12l5-3 3 6h-4" /></>,
} as const;

export type GlcLineIconName = keyof typeof PATHS;

export function GlcLineIcon({ name, className = "size-12" }: { name: GlcLineIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
