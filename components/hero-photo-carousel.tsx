"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/laptop-workspace.jpg",
    alt: "Laptop on a bright workspace",
    title: "Laptop workspace",
  },
  {
    src: "/service-display-repair.jpeg",
    alt: "Technicians working on open laptops at a repair bench",
    title: "Display repair in the workshop",
  },
  {
    src: "/service-chip-repair.jpeg",
    alt: "Technician working on a laptop at a repair station",
    title: "Hands-on chip-level repair",
  },
  {
    src: "/service-chip-level-unsplash.jpg",
    alt: "Close-up of electronic components on a circuit board",
    title: "Chip-level board repair",
  },
  {
    src: "/service-motherboard-unsplash.jpg",
    alt: "Close-up of a laptop motherboard and its components",
    title: "Motherboard diagnostics",
  },
  {
    src: "/service-display-unsplash.jpg",
    alt: "Open laptop with its display showing a blue screen",
    title: "Open laptop display",
  },
  {
    src: "/service-keyboard-repair.jpeg",
    alt: "Laptop technician working at a repair bench",
    title: "Keyboard repair",
  },
  {
    src: "/service-battery-repair.jpeg",
    alt: "Laptop being serviced at a repair station",
    title: "Laptop battery service",
  },
  {
    src: "/service-adapter-laptop-charger-unsplash.jpg",
    alt: "Laptop power adapter and cable",
    title: "Laptop power adapter",
  },
  {
    src: "/service-macbook-repair.jpeg",
    alt: "Technician repairing a laptop in a workshop",
    title: "MacBook repair",
  },
  {
    src: "/service-upgrade-unsplash.jpg",
    alt: "Laptop memory module ready for an upgrade",
    title: "Memory upgrade",
  },
  {
    src: "/service-upgrade-repair.jpeg",
    alt: "Technician working on a laptop during an upgrade",
    title: "Laptop upgrade in progress",
  },
] as const;

const rotationInterval = 5000;

export function HeroPhotoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const slide = slides[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, rotationInterval);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const moveSlide = (direction: number) => {
    setActiveIndex(
      (current) => (current + direction + slides.length) % slides.length,
    );
  };

  return (
    <div
      className="hero-photo-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Laptop repair photos"
    >
      <div
        className="hero-photo-frame"
        role="group"
        aria-roledescription="slide"
        aria-label={`Photo ${activeIndex + 1} of ${slides.length}: ${slide.title}`}
      >
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 45vw, 470px"
        />
      </div>
      <div className="hero-carousel-toolbar">
        <div className="hero-carousel-status">
          <span className="hero-carousel-count">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          <div className="hero-photo-caption">
            <span className="status-light" />
            <span>{slide.title}</span>
          </div>
        </div>
        <div className="hero-carousel-buttons">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => moveSlide(-1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m14 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={
              isPlaying
                ? "Pause automatic photo rotation"
                : "Resume automatic photo rotation"
            }
            aria-pressed={!isPlaying}
            onClick={() => setIsPlaying((playing) => !playing)}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 6v12M15 6v12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m8 5 11 7-11 7z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => moveSlide(1)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m10 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
      <div className="hero-carousel-dots" role="group" aria-label="Choose a photo">
        {slides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className="hero-carousel-dot"
            aria-label={`Show photo ${index + 1}: ${item.title}`}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
