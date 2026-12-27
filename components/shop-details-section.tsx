import { site } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function ShopDetailsSection() {
  return (
    <section className="shop-details-section section-pad">
      <div className="container">
        <Reveal className="home-info-heading">
          <p className="eyebrow"><span /> PLAN YOUR VISIT</p>
          <h2>
            Visit us on
            <br />
            <span>Jamal Road.</span>
          </h2>
        </Reveal>
        <div className="home-info-grid">
          <Reveal className="home-visit-card" delay={70}>
            <span className="home-info-label">OPENING HOURS</span>
            <h3>We’re here to help.</h3>
            <p>{site.hours}</p>
          </Reveal>
          <Reveal className="home-visit-card" delay={120}>
            <span className="home-info-label">SHOP ADDRESS</span>
            <h3>Laptop Guru, Patna</h3>
            <address>
              {site.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </Reveal>
        </div>
        <a
          className="home-directions-link"
          href={site.mapUrl}
          target="_blank"
          rel="noreferrer"
        >
          Get directions <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
