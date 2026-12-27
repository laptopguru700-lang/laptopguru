import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";

const workshopPhotos = [
  {
    src: "/laptop-guru-workshop-team.jpeg",
    alt: "Laptop Guru team at work in the repair workshop",
    caption: "At work in our workshop",
  },
  {
    src: "/motherboard-microscope-repair.jpeg",
    alt: "Technician inspecting a laptop motherboard with a microscope",
    caption: "A closer look at laptop hardware",
  },
  {
    src: "/laptop-guru-shop-overview.jpeg",
    alt: "Inside the Laptop Guru repair shop in Patna",
    caption: "Inside the Saket Plaza shop",
  },
] as const;

export function HomeWorkshopSection() {
  return (
    <section className="home-workshop-section section-pad">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span /> INSIDE THE SHOP</p>
            <h2>
              Our workshop,
              <br />
              <span>as it is.</span>
            </h2>
          </div>
          <p className="section-intro">
            Real photos from the Laptop Guru repair shop and workbench in
            Saket Plaza.
          </p>
        </Reveal>
        <Reveal className="home-workshop-grid" delay={80}>
          {workshopPhotos.map((photo) => (
            <Link
              className="home-workshop-card"
              href="/shop-photos"
              key={photo.src}
              aria-label={`${photo.caption}; see all shop photos`}
            >
              <div className="home-workshop-photo">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <span>{photo.caption}</span>
            </Link>
          ))}
        </Reveal>
        <Link className="home-section-link" href="/shop-photos">
          See all shop photos <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
