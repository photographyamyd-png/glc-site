/** Line icons used by the saved design-library sections (stroke = currentColor). */
const PATHS = {
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  camera: <><rect x="3" y="7" width="13" height="10" rx="1" /><path d="M16 10l5-3v10l-5-3" /></>,
  sun: <path d="M3 18h18M6 18a6 6 0 0112 0M12 6V3M4.9 9.9L3 8M19.1 9.9L21 8" />,
  walk: <><circle cx="12" cy="4" r="2" /><path d="M10 22l2-7 3 3v4M8 12l3-4 3 2 3 1M11 8l-1 6" /></>,
  doc: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 11h7M9 15h7M9 7h4" /></>,
  truck: <><path d="M2 7h11v9H2zM13 10h4l4 3v3h-8" /><circle cx="6" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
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
