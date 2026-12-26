"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./reveal";

const shopPhotos = [
  {
    src: "/laptop-guru-workshop-team.jpeg",
    alt: "Laptop Guru technicians at work in the workshop",
    label: "Our Patna shop",
  },
  {
    src: "/motherboard-microscope-repair.jpeg",
    alt: "Technician inspecting a laptop motherboard with a microscope",
    label: "Precision board work",
  },
  {
    src: "/workbench-equipment-check.jpeg",
    alt: "Technician at a laptop repair and diagnostic workbench",
    label: "Workbench diagnostics",
  },
  {
    src: "/laptop-display-service.jpeg",
    alt: "Technician inspecting a laptop at the repair bench",
    label: "Laptop service",
  },
  {
    src: "/technician-board-repair.jpeg",
    alt: "Technician working on laptop hardware at the workshop bench",
    label: "Hands-on repairs",
  },
  {
    src: "/laptop-guru-service-shop.jpeg",
    alt: "Technician working inside the Laptop Guru service shop",
    label: "Inside Laptop Guru",
  },
  {
    src: "/technician-blue-shirt-repair.jpeg",
    alt: "Technician working at the laptop service bench",
    label: "Service in progress",
  },
  {
    src: "/technician-laptop-repair.jpeg",
    alt: "Technician servicing an open laptop in the workshop",
    label: "Laptop repair",
  },
  {
    src: "/laptop-guru-shop-overview.jpeg",
    alt: "Workshop and service area inside Laptop Guru",
    label: "Our repair centre",
  },
];

export function ShopGallerySection() {
  const [selectedPhoto, setSelectedPhoto] =
    useState<(typeof shopPhotos)[number] | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const activeTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedPhoto) {
      activeTriggerRef.current?.focus();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPhoto]);

  return (
    <section className="shop-gallery-section section-pad" id="shop-gallery">
      <div className="container">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow"><span /> INSIDE LAPTOP GURU</p>
            <h2>
              Real people.
              <br />
              <span>Real repair work.</span>
            </h2>
          </div>
          <p className="section-intro">
            A look inside our Saket Plaza shop and the workbench where we
            inspect and repair laptops.
          </p>
        </Reveal>
        <Reveal className="shop-gallery-grid" delay={90}>
          {shopPhotos.map((photo) => (
            <figure
              className="shop-gallery-card"
              key={photo.src}
            >
              <button
                className="shop-gallery-photo"
                type="button"
                aria-label={`Open ${photo.label} photo`}
                onClick={(event) => {
                  activeTriggerRef.current = event.currentTarget;
                  setSelectedPhoto(photo);
                }}
              >
                <Image
                  className="shop-gallery-photo-image"
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                <span className="shop-gallery-caption">{photo.label}</span>
              </button>
            </figure>
          ))}
        </Reveal>
      </div>
      {selectedPhoto && (
        <div
          className="shop-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.label}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedPhoto(null);
            }
          }}
        >
          <button
            className="shop-lightbox-close"
            type="button"
            aria-label="Close photo preview"
            ref={closeButtonRef}
            onClick={() => setSelectedPhoto(null)}
          >
            <span aria-hidden="true">×</span>
          </button>
          <div className="shop-lightbox-image">
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              fill
              sizes="100vw"
              priority
            />
          </div>
          <p>{selectedPhoto.label}</p>
        </div>
      )}
    </section>
  );
}
