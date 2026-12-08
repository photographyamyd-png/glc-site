import {
  snowBodyDark,
  snowBodyLight,
  snowEyebrowDark,
  snowEyebrowLight,
  snowH2Dark,
  snowH2Light,
  snowHeaderSpine,
} from "@/components/snow/snow-ui";

export function SnowSectionHead({
  id,
  eyebrow,
  heading,
  sub,
  tone,
}: {
  id: string;
  eyebrow: string;
  heading: string;
  sub?: string;
  tone: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <div className={snowHeaderSpine}>
      <p className={dark ? snowEyebrowDark : snowEyebrowLight}>{eyebrow}</p>
      <h2 id={id} className={dark ? snowH2Dark : snowH2Light}>
        {heading}
      </h2>
      {sub ? <p className={`mt-3 ${dark ? snowBodyDark : snowBodyLight}`}>{sub}</p> : null}
    </div>
  );
}
