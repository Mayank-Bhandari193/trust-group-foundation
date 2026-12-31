"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

export interface SliderPhoto {
  src: string;
  alt: string;
  caption: string;
  category?: string;
  href?: string;
}

export function ImageSlider({
  photos,
  title,
}: {
  photos: SliderPhoto[];
  title?: string;
}) {
  const [current, setCurrent] = useState(0);

  if (photos.length === 0) return null;
  const active = photos[current] ?? photos[0];

  const prev = () => setCurrent((c) => (c - 1 + photos.length) % photos.length);
  const next = () => setCurrent((c) => (c + 1) % photos.length);

  return (
    <div className="space-y-4">
      {title && (
        <div className="flex items-center justify-between">
          <h3 className="font-editorial text-xl font-bold text-[#282828]">{title}</h3>
          <span className="text-xs font-semibold text-[#555555]">
            Photo {current + 1} of {photos.length}
          </span>
        </div>
      )}

      {/* Main Active Image Stage */}
      <div className="relative overflow-hidden rounded border border-border-subtle bg-[#202020]">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={active.src}
            alt={active.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 80vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6 text-white">
            {active.category && (
              <span className="inline-block rounded bg-[#00b965] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                {active.category}
              </span>
            )}
            <p className="mt-2 text-sm sm:text-base font-medium text-white">
              {active.caption}
            </p>
            {active.href && (
              <Link
                href={active.href}
                className="mt-1.5 inline-block text-xs font-semibold text-[#ffd857] hover:underline"
              >
                Explore Related Page →
              </Link>
            )}
          </div>
        </div>

        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-[#00b965] transition-colors"
            >
              <ChevronDownIcon className="h-4 w-4 rotate-90" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-[#00b965] transition-colors"
            >
              <ChevronDownIcon className="h-4 w-4 -rotate-90" />
            </button>
          </>
        )}
      </div>

      {/* Clickable Thumbnail Strip */}
      {photos.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {photos.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`View photo ${idx + 1}: ${photo.caption}`}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded border-2 transition-all ${
                idx === current ? "border-[#00b965]" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
