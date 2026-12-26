import Image from "next/image";
import { services, site } from "@/lib/site-data";
import { PhoneIcon, ServiceIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

export function ServicesSection() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span /> REPAIR & SUPPORT</p>
            <h2>
              The right fix
              <br />
              <span>for your device.</span>
            </h2>
          </div>
          <p className="section-intro">
            From everyday laptop issues to chip-level and MacBook repair, get in
            touch about the service your device needs.
          </p>
        </Reveal>
        <Reveal className="service-grid" delay={90}>
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card-image" aria-hidden="true">
                <Image
                  className="service-card-photo"
                  src={service.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 25vw"
                />
                <div className="service-card-top">
                  <ServiceIcon kind={service.icon} />
                  <span className="service-number">{service.number}</span>
                </div>
              </div>
              <div className="service-card-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href={site.phones[0].href} aria-label={`Ask us about ${service.title}`}>
                  <PhoneIcon /> ASK US <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </Reveal>
        <Reveal className="repair-feature" delay={140}>
          <div className="repair-feature-image">
            <Image
              src="/motherboard-microscope-repair.jpeg"
              alt="Technician inspecting a laptop motherboard with a microscope"
              fill
              sizes="(max-width: 760px) 100vw, 40vw"
            />
            <span>CHIP-LEVEL REPAIR</span>
          </div>
          <div className="repair-feature-copy">
            <p className="eyebrow"><span /> CARE FOR THE DETAILS</p>
            <h3>Sometimes, the smallest part matters most.</h3>
            <p>
              Ask about chip-level and motherboard repair for your laptop.
              Share the model and issue with the team to discuss what to do next.
            </p>
            <a href={site.phones[0].href}>
              <PhoneIcon /> TALK TO THE REPAIR TEAM <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
        <Reveal className="service-cta" delay={150}>
          <p>Not sure what’s wrong? Share the laptop model and the issue.</p>
          <a href={site.whatsapp.href} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> Ask on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
