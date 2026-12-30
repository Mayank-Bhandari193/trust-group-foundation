import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        eyebrow="Section 06 • Press / Media"
        title="Newsroom, Announcements & Multimedia Gallery"
        description="Official press releases, external media coverage, NGO partner announcements, and field audio-visual documentation."
        breadcrumbs={[{ label: "Press / Media" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <MediaGallery />
      </div>
    </>
  );
}
