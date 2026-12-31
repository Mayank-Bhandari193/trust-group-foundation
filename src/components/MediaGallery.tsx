"use client";

import Image from "next/image";
import { useState } from "react";
import { MEDIA_ITEMS, type MediaItem } from "@/data/foundation";

const FILTERS: { id: "all" | MediaItem["kind"]; label: string }[] = [
  { id: "all", label: "All Media" },
  { id: "news", label: "Press Releases" },
  { id: "media", label: "Media Coverage" },
  { id: "announcement", label: "Announcements" },
  { id: "still", label: "Still Photos" },
  { id: "video", label: "Videos" },
  { id: "podcast", label: "Podcasts" },
];

const GALLERY_IMAGE_MAP: Record<string, string> = {
  "med-4": "/images/rural-watershed.jpg",
  "med-5": "/images/women-empowerment.jpg",
  "med-6": "/images/hero-community.jpg",
};

export function MediaGallery() {
  const [filter, setFilter] = useState<"all" | MediaItem["kind"]>("all");
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const newsAndPress = MEDIA_ITEMS.filter((m) =>
    filter === "all"
      ? m.kind === "news" || m.kind === "media" || m.kind === "announcement"
      : m.kind === filter && (m.kind === "news" || m.kind === "media" || m.kind === "announcement")
  );

  const galleryItems = MEDIA_ITEMS.filter((m) =>
    filter === "all"
      ? m.kind === "still" || m.kind === "video" || m.kind === "podcast"
      : m.kind === filter && (m.kind === "still" || m.kind === "video" || m.kind === "podcast")
  );

  return (
    <div className="space-y-12">
      {/* Filter Buttons */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-4">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#856323] text-white"
                  : "border border-border-subtle bg-[#f9f4ee] text-[#1b1b1b] hover:border-[#856323]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Newsroom Section */}
      {newsAndPress.length > 0 && (
        <section id="news" className="scroll-mt-28">
          <div id="media" className="scroll-mt-28" />
          <div id="announcements" className="scroll-mt-28" />
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Newsroom</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Latest News, Media Coverage &amp; Announcements
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {newsAndPress.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-md border border-border-subtle bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                    <span className="text-[#856323]">{item.sourceOrFormat}</span>
                    <span className="text-[#666666]">{item.date}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-[#090909]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#444444]">{item.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="mt-5 text-left text-xs font-semibold text-[#856323] hover:underline"
                >
                  Read Full Release →
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Multimedia Gallery */}
      {galleryItems.length > 0 && (
        <section id="gallery" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Multimedia</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Gallery — Still Photos, Video &amp; Podcast
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {galleryItems.map((item) => {
              const imgSrc = GALLERY_IMAGE_MAP[item.id] || "/images/hero-community.jpg";
              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-md border border-border-subtle bg-white"
                >
                  <div className="relative aspect-video bg-[#f2f2ec]">
                    <Image
                      src={imgSrc}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold text-[#856323]">
                      {item.date} • {item.sourceOrFormat}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#090909]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#555555]">{item.summary}</p>
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="mt-4 text-xs font-semibold text-[#856323] hover:underline"
                    >
                      Open {item.kind === "still" ? "Photo Essay" : item.kind === "video" ? "Video Notes" : "Podcast Notes"} →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Preview Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="max-w-xl w-full rounded-md border border-border-subtle bg-white p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#856323]">
              <span>{activeItem.sourceOrFormat}</span>
              <span>{activeItem.date}</span>
            </div>
            <h3 className="mt-3 font-editorial text-2xl font-semibold text-[#090909]">
              {activeItem.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#333333]">{activeItem.summary}</p>
            <p className="mt-4 border-t border-border-subtle pt-3 text-xs text-[#666666]">
              For high-resolution press kits or full media recordings, please contact {`contact@trustgroupfoundation.org`}.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded bg-[#1b1b1b] px-5 py-2 text-sm font-medium text-white hover:bg-[#856323]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
