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
    <div className="space-y-14">
      {/* Interactive Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-5">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-brand-primary text-white shadow-sm"
                  : "bg-surface border border-border-subtle text-[#394649] hover:bg-surface-muted"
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
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Newsroom</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Latest News, Media Coverage &amp; Announcements
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {newsAndPress.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                    <span className="text-brand-accent">{item.sourceOrFormat}</span>
                    <span className="text-[#526063]">{item.date}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-semibold text-brand-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#394649]">{item.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="mt-5 text-left text-xs font-semibold text-brand-primary hover:text-brand-accent"
                >
                  Read Full Dispatch →
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Multimedia Gallery */}
      {galleryItems.length > 0 && (
        <section id="gallery" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Multimedia</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Gallery — Still Photos, Video &amp; Podcast
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {galleryItems.map((item) => {
              const imgSrc = GALLERY_IMAGE_MAP[item.id] || "/images/hero-community.jpg";
              return (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-video overflow-hidden bg-brand-primary/10">
                    <Image
                      src={imgSrc}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-brand-primary/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      {item.kind}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-semibold text-brand-accent">
                      {item.date} • {item.sourceOrFormat}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-lg font-semibold text-brand-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#526063]">{item.summary}</p>
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="mt-4 text-xs font-semibold text-brand-primary hover:text-brand-accent"
                    >
                      Open {item.kind === "still" ? "Photo Essay" : item.kind === "video" ? "Video Brief" : "Podcast Notes"} →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Clean Preview Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="max-w-xl w-full rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-accent">
              <span>{activeItem.sourceOrFormat}</span>
              <span>{activeItem.date}</span>
            </div>
            <h3 className="mt-3 font-editorial text-2xl font-semibold text-brand-primary">
              {activeItem.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#394649]">{activeItem.summary}</p>
            <p className="mt-3 rounded-lg bg-surface-muted p-4 text-xs leading-relaxed text-[#526063]">
              CMS Media Note: Once connected to Sanity/Strapi media assets, high-resolution photo sets, embedded video players, and downloadable press kits stream directly in this panel.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-lg bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
