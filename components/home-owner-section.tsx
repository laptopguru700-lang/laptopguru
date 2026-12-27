import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site-data";
import { Reveal } from "./reveal";

export function HomeOwnerSection() {
  return (
    <section className="home-owner-section section-pad">
      <Reveal className="container home-owner-inner">
        <div className="home-owner-photo">
          <Image
            src="/ramsunder-kumar-shop.png"
            alt={`${site.owner}, owner of ${site.name}, at the repair shop`}
            fill
            sizes="(max-width: 760px) 100vw, 40vw"
          />
          <span>YOUR LOCAL LAPTOP REPAIR CENTRE</span>
        </div>
        <div className="home-owner-copy">
          <p className="eyebrow"><span /> ABOUT LAPTOP GURU</p>
          <h2>
            Local service,
            <br />
            <span>right here in Patna.</span>
          </h2>
          <p>
            Laptop Guru is owned by {site.owner}. Visit the Saket Plaza shop
            with your laptop, explain the issue, and talk through the next step
            with the repair team.
          </p>
          <Link className="home-section-link" href="/about">
            Meet the shop <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
