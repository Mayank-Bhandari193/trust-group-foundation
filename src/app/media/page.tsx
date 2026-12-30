import Image from "next/image";
import Link from "next/link";
import { MediaGallery } from "@/components/MediaGallery";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Press / Media",
  description:
    "Latest news, press coverage, official announcements, and photo, video, and podcast galleries from Trust Group Foundation.",
  path: "/media",
});

export default function MediaPage() {
  return (
    <>
      {/* PAGE 6 STYLE: Dark Newsroom & Multimedia Showcase Banner */}
      <section className="bg-[#122023] text-white border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs text-white/60 mb-4">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <span>/</span>
                <span className="text-white">Press / Media</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Page 06 • Press &amp; Media Centre
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
                Newsroom, Announcements &amp; Field Multimedia
              </h1>
              <p className="mt-4 text-base text-white/80">
                Browse official press releases, external media features, partner announcements, still photo essays, documentaries, and podcasts.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15">
                <Image
                  src="/images/rural-watershed.jpg"
                  alt="Rural watershed photo essay"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15">
                <Image
                  src="/images/women-empowerment.jpg"
                  alt="Unnati Women Collective documentary still"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <MediaGallery />
      </div>
    </>
  );
}
