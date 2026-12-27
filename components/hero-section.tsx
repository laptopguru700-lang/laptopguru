import { site } from "@/lib/site-data";
import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { HeroPhotoCarousel } from "./hero-photo-carousel";

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span /> YOUR LOCAL LAPTOP EXPERTS</p>
          <h1>
            A fresh start
            <br />
            for your <span>laptop.</span>
          </h1>
          <p className="hero-description">
            Laptop and MacBook repair in Patna, from chip-level service to
            displays, keyboards, batteries and more.
          </p>
          <div className="hero-actions">
            <a
              className="button button-yellow"
              href={site.whatsapp.href}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
            <a className="button button-outline" href={site.phones[0].href}>
              <PhoneIcon /> Call {site.phones[0].display}
            </a>
          </div>
          <div className="hero-trust">
            <div className="trust-avatars" aria-hidden="true">
              <span>H</span>
              <span>D</span>
              <span>A</span>
            </div>
            <p>
              Repairs for
              <br />
              <strong>popular laptop brands</strong>
            </p>
          </div>
        </div>
        <div className="hero-art-wrap">
          <div className="hero-art-header">
            <div className="art-label art-label-top">
              <span>01</span> LAPTOP REPAIR · PATNA
            </div>
          </div>
          <HeroPhotoCarousel />
          <div className="hero-art-footer">
            <div className="hero-art-details">
              <div className="art-label art-label-bottom">
                <span className="status-light" /> VISIT OUR JAMAL ROAD SHOP
              </div>
            </div>
            <Link className="art-note" href="/services">
              <span>WHAT WE DO</span>
              <b>Let’s fix it.</b>
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>SHOP NO. 13A · SAKET PLAZA · JAMAL ROAD</span>
        <Link href="/services">
          EXPLORE OUR SERVICES <span aria-hidden="true">↘</span>
        </Link>
      </div>
    </section>
  );
}
