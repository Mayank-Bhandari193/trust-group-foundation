"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, ChevronDownIcon } from "./Icons";

export interface HeroSlide {
  eyebrow: string;
  headline: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const active = slides[index] ?? slides[0];
  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      aria-label="Featured Foundation Programmes Slider"
      className="relative bg-[#202020] text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Slide Images */}
      <div className="relative min-h-[460px] sm:min-h-[520px] flex items-center">
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={i === 0}
              className="object-cover opacity-45"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#1a1a1a]/60" />
          </div>
        ))}

        {/* Slide Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-12 py-16 sm:px-16 lg:py-24 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffd857]">
              {active.eyebrow}
            </p>
            {index === 0 ? (
              <h1 className="mt-3 font-editorial text-3xl font-bold leading-tight text-white sm:text-5xl">
                {active.headline}
              </h1>
            ) : (
              <h2 className="mt-3 font-editorial text-3xl font-bold leading-tight text-white sm:text-5xl">
                {active.headline}
              </h2>
            )}
            <p className="mt-3 font-editorial text-lg text-[#f8f5f0] sm:text-xl">
              {active.tagline}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#e5e5e5]">
              {active.description}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                href={active.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#00b965] px-7 py-3 text-sm font-semibold text-white hover:bg-[#ffd857] hover:text-[#282828] transition-colors"
              >
                <span>{active.ctaLabel}</span>
                <ArrowRightIcon />
              </Link>
              <Link
                href={active.secondaryHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/60 px-7 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#282828] transition-colors"
              >
                <span>{active.secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-[#00b965] transition-colors"
        >
          <ChevronDownIcon className="h-5 w-5 rotate-90" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-[#00b965] transition-colors"
        >
          <ChevronDownIcon className="h-5 w-5 -rotate-90" />
        </button>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}: ${slide.eyebrow}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-[#00b965]" : "w-2.5 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
