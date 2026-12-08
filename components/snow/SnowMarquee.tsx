import { SNOW } from "@/app/services/snow-removal/snow-content";

export function SnowMarquee() {
  const places = [...SNOW.marqueePlaces, ...SNOW.marqueePlaces];

  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {places.map((place, index) => (
          <span key={`${place}-${index}`} className="marquee-item">
            {place}
            <span className="marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
