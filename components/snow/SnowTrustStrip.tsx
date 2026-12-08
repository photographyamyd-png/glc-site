import { SNOW } from "@/app/services/snow-removal/snow-content";
import { snowFrame } from "@/components/snow/snow-ui";

export function SnowTrustStrip() {
  return (
    <div className="relative z-10 bg-[color:var(--y)]">
      <div className={`${snowFrame} grid grid-cols-2 md:grid-cols-4 md:min-h-[120px]`}>
        {SNOW.stats.map((stat, index) => (
          <div
            key={stat.value}
            className={`flex flex-col justify-center px-5 py-5 ${
              index > 0 ? "border-t border-[color:var(--yellow-dark)] md:border-t-0 md:border-l" : ""
            } ${index === 2 ? "border-t md:border-t-0" : ""}`}
          >
            <p className="font-serif text-4xl font-bold uppercase leading-none text-[color:var(--ink-deep)]">
              {stat.value}
            </p>
            <p className="eyebrow mt-2 text-ink">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
