import Image from "next/image";
import { site } from "@/lib/site-data";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";

export function AboutSection() {
  return (
    <section className="about-section" id="about">
      <Reveal className="container about-inner">
        <div className="about-visual">
          <div className="photo-frame">
            <Image
              src="/technician-laptop.jpg"
              alt="Technician working with a laptop in an electronics workshop"
              fill
              sizes="(max-width: 640px) 100vw, 550px"
            />
            <div className="photo-caption">
              <span className="status-light" /> LOCAL LAPTOP REPAIR · PATNA
            </div>
          </div>
          <div className="experience-stamp">
            <span>SAKET PLAZA</span>
            <b>PATNA</b>
            <span>JAMAL ROAD</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span /> THE LAPTOP GURU DIFFERENCE</p>
          <h2>
            Good tech deserves
            <br />
            <span>a second chance.</span>
          </h2>
          <p>
            Laptop Guru is a local repair centre for laptops and MacBooks.
            Bring your device to the shop, explain what’s happening, and talk
            through the service options.
          </p>
          <ul className="check-list">
            <li><span aria-hidden="true">✓</span> Chip-level and motherboard repair</li>
            <li><span aria-hidden="true">✓</span> Display, keyboard, battery and adapter help</li>
            <li><span aria-hidden="true">✓</span> Convenient Saket Plaza location in Patna</li>
          </ul>
          <a
            className="text-link"
            href={site.whatsapp.href}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> ASK ABOUT YOUR LAPTOP <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
