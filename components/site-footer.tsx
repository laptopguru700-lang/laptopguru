import { navigation, services, site } from "@/lib/site-data";
import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { PhoneIcon, WhatsAppIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-columns">
        <div className="footer-about">
          <BrandMark footer />
          <p>Local laptop and MacBook repair in Patna.</p>
          <a className="footer-map-link" href={site.mapUrl} target="_blank" rel="noreferrer">
            Shop 13A, Saket Plaza, Jamal Road <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-links">
          <h2>EXPLORE</h2>
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </div>
        <div className="footer-links">
          <h2>SERVICES</h2>
          {services.map((service) => (
            <Link href="/services#services" key={service.number}>{service.title}</Link>
          ))}
        </div>
        <div className="footer-links footer-contacts">
          <h2>GET IN TOUCH</h2>
          {site.phones.map((phone) => (
            <a href={phone.href} key={phone.href}>
              <PhoneIcon /> {phone.international}
            </a>
          ))}
          <a href={site.whatsapp.href} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> WhatsApp {site.whatsapp.display}
          </a>
          <a href={site.email.href}>
            {site.email.address}
          </a>
          <a href={site.mapUrl} target="_blank" rel="noreferrer">
            Open shop directions
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Laptop Guru, Patna</span>
        <span>HP · Dell · ASUS · Lenovo · Apple</span>
        <span>Designed &amp; developed by Er. Gaurav Kumar · IIT (BHU), Varanasi</span>
      </div>
    </footer>
  );
}
