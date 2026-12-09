/**
 * One line-icon set for the snow hub (24px grid, 2px square-cap stroke, currentColor).
 * Used on the hero trust row, differentiator cards, who-we-serve cards, service cards,
 * process circles and the FAQ panel so every icon speaks the same visual language.
 */
const PATHS = {
  camera: "M4 8h3l2-3h6l2 3h3v11H4z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
  thermometer: "M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0z M12 11v6",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5",
  hardhat: "M3 18h18 M5 18v-3a7 7 0 0 1 14 0v3 M10 8V5h4v3",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  truck: "M2 6h12v10H2z M14 10h4l3 3v3h-7 M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  tower: "M12 2v4 M8 22l4-16 4 16 M6 10h12 M7 15h10",
  store: "M3 9l2-5h14l2 5 M4 9v11h16V9 M3 9h18 M9 20v-6h6v6",
  building: "M4 21V4h10v17 M14 9h6v12 M2 21h20 M7 8h4 M7 12h4 M7 16h4 M17 13h1 M17 17h1",
  snowflake: "M12 2v20 M3.3 7l17.4 10 M3.3 17L20.7 7 M9 4l3 2 3-2 M9 20l3-2 3 2",
  drop: "M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z",
  loader: "M3 17h10v-5H7l-2 5 M13 12V8h3l3 4v5h-6 M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M16 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M19 12l3 3",
  layers: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5",
  clipboard: "M9 4h6v3H9z M7 5H5v16h14V5h-2 M9 12h6 M9 16h4",
  file: "M6 2h9l5 5v15H6z M14 2v6h6 M9 13h8 M9 17h6",
  phone: "M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z",
} as const;

export type SnowIconName = keyof typeof PATHS;

export function SnowIcon({
  name,
  className = "size-6",
  strokeWidth = 2,
}: {
  name: SnowIconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
