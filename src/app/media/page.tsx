import { PageHeader } from "@/components/PageHeader";
import { MEDIA_ITEMS } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Press / Media",
  description:
    "Latest news, press coverage, official announcements, and photo, video, and podcast galleries from Trust Group Foundation.",
  path: "/media",
});

export default function MediaPage() {
  const newsAndPress = MEDIA_ITEMS.filter(
    (m) => m.kind === "news" || m.kind === "media" || m.kind === "announcement"
  );
  const galleryItems = MEDIA_ITEMS.filter(
    (m) => m.kind === "still" || m.kind === "video" || m.kind === "podcast"
  );

  return (
    <>
      <PageHeader
        eyebrow="Section 06 • Press / Media"
        title="Newsroom, Announcements & Multimedia Gallery"
        description="Official press releases, external media coverage, NGO partner announcements, and field audio-visual documentation."
        breadcrumbs={[{ label: "Press / Media" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* Latest News, Media, Announcements */}
        <section id="news" className="scroll-mt-28">
          <div id="media" className="scroll-mt-28" />
          <div id="announcements" className="scroll-mt-28" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Newsroom</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Latest News, Media Coverage &amp; Announcements
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {newsAndPress.map((item) => (
              <article key={item.id} className="rounded-2xl border border-border-subtle bg-surface p-6">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
                  <span className="text-brand-accent">{item.sourceOrFormat}</span>
                  <span className="text-[#526063]">{item.date}</span>
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-brand-primary">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#394649]">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Gallery: Still, Video, Podcast */}
        <section id="gallery" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Multimedia</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Gallery — Still Photos, Video &amp; Podcast
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {galleryItems.map((item) => (
              <article key={item.id} className="rounded-2xl border border-border-subtle bg-surface p-6">
                <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-brand-primary/30 bg-surface-muted p-4 text-center text-xs font-medium text-[#526063]">
                  {item.kind.toUpperCase()} PLAYER / GALLERY SLOT
                  <br />
                  {item.sourceOrFormat}
                </div>
                <div className="mt-4 text-xs font-semibold text-brand-accent">{item.date}</div>
                <h3 className="mt-1.5 font-editorial text-lg font-semibold text-brand-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-[#526063]">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
