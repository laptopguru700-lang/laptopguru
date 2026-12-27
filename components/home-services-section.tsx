import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site-data";
import { ServiceIcon } from "./icons";
import { Reveal } from "./reveal";

export function HomeServicesSection() {
  return (
    <section className="home-services-section section-pad">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span /> LAPTOP HELP IN PATNA</p>
            <h2>
              What we can help
              <br />
              <span>you with.</span>
            </h2>
          </div>
          <p className="section-intro">
            Bring in your model and tell us what is going wrong. These are the
            services you can ask Laptop Guru about.
          </p>
        </Reveal>
        <Reveal className="home-services-grid" delay={80}>
          {services.map((service) => (
            <article className="home-service-card" key={service.number}>
              <div className="home-service-photo">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 900px) 50vw, 25vw"
                />
                <div className="home-service-icon">
                  <ServiceIcon kind={service.icon} />
                </div>
                <span className="home-service-number">{service.number}</span>
              </div>
              <div className="home-service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </Reveal>
        <Link className="home-section-link" href="/services">
          Explore repair services <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
