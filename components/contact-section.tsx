import { site } from "@/lib/site-data";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

export function ContactSection() {
  return (
    <section className="contact-section section-pad" id="contact">
      <Reveal className="container">
        <div className="contact-heading">
          <div>
            <p className="eyebrow"><span /> CONTACT LAPTOP GURU</p>
            <h2>
              Need a hand with
              <br />
              your <span>laptop?</span>
            </h2>
          </div>
          <p>
            Call the shop, message the dedicated WhatsApp number, or email
            your laptop model and repair enquiry.
          </p>
        </div>
        <div className="contact-card-grid">
          {site.phones.map((phone) => (
            <article className="contact-card" key={phone.href}>
              <span className="contact-card-label">{phone.label}</span>
              <h3>{phone.international}</h3>
              <a className="contact-card-action" href={phone.href}>
                <PhoneIcon /> Call this number
              </a>
              {phone.whatsappAvailable && (
                <a
                  className="contact-card-whatsapp"
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon /> WhatsApp this number
                </a>
              )}
            </article>
          ))}
          <article className="contact-card">
            <span className="contact-card-label">EMAIL</span>
            <h3 className="contact-email">{site.email.address}</h3>
            <a className="contact-card-action" href={site.email.href}>
              Send an email <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
        <div className="contact-address-row">
          <div>
            <span>SHOP ADDRESS</span>
            <address>
              Shop No. 13A, Saket Plaza, Opp. Federal Bank, Jamal Road, Patna – 1
            </address>
          </div>
          <a href="#map">See separate map section <span aria-hidden="true">↘</span></a>
        </div>
      </Reveal>
    </section>
  );
}
