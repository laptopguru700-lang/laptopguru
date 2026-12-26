"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/laptop-guru-workshop-team.jpeg",
    alt: "Laptop Guru technicians at work in the workshop",
    title: "Our Patna repair workshop",
  },
  {
    src: "/motherboard-microscope-repair.jpeg",
    alt: "Technician inspecting a laptop motherboard with a microscope",
    title: "Precision motherboard work",
  },
  {
    src: "/workbench-equipment-check.jpeg",
    alt: "Technician at a laptop repair and diagnostic workbench",
    title: "Diagnostics at the workbench",
  },
  {
    src: "/laptop-display-service.jpeg",
    alt: "Technician inspecting a laptop at the repair bench",
    title: "Laptop service in progress",
  },
  {
    src: "/technician-board-repair.jpeg",
    alt: "Technician working on laptop hardware at the workshop bench",
    title: "Hands-on laptop repair",
  },
  {
    src: "/laptop-guru-service-shop.jpeg",
    alt: "Technician working inside the Laptop Guru service shop",
    title: "Inside Laptop Guru",
  },
  {
    src: "/technician-blue-shirt-repair.jpeg",
    alt: "Technician working at the laptop service bench",
    title: "Workshop service in progress",
  },
  {
    src: "/technician-laptop-repair.jpeg",
    alt: "Technician servicing an open laptop in the workshop",
    title: "Laptop repair in action",
  },
  {
    src: "/laptop-guru-shop-overview.jpeg",
    alt: "Workshop and service area inside Laptop Guru",
    title: "Our repair centre",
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
