import { site } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function MapSection() {
  return (
    <section className="map-section" id="map">
      <Reveal className="container map-panel">
        <div className="map-panel-copy">
          <p className="eyebrow"><span /> FIND THE SHOP</p>
          <h2>
            Laptop Guru,
            <br />
            <span>Jamal Road.</span>
          </h2>
          <p>
            {site.address.map((line, index) => (
              <span key={line}>
                {line}
                {index < site.address.length - 1 && <br />}
              </span>
            ))}
          </p>
          <p>Open {site.hours}.</p>
          <a
            className="button button-yellow"
            href={site.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="map-embed">
          <iframe
            src={site.mapEmbedUrl}
            title="Google Maps location for Laptop Guru, Saket Plaza, Patna"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a
            className="map-open-label"
            href={site.mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open directions ↗
          </a>
        </div>
      </Reveal>
    </section>
  );
}
