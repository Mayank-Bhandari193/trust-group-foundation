import Link from "next/link";
import { InitiativesDirectory } from "@/components/InitiativesDirectory";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Initiatives",
  description:
    "Explore Trust Group Foundation's seven core initiatives across women empowerment, financial literacy, investment awareness, education, healthcare, rural development, and cultural preservation.",
  path: "/initiatives",
});

export default function InitiativesIndexPage() {
  return (
    <>
      {/* PAGE 2 STYLE: Warm Terracotta-Gold Accent Directory Banner */}
      <section className="border-b border-border-subtle bg-gradient-to-br from-[#1b4d52] to-brand-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-white/70 mb-4">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Our Initiatives</span>
          </div>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Page 02 • Our Initiatives
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
                Seven Dedicated Pathways to Inclusive Development
              </h1>
              <p className="mt-4 max-w-2xl text-base text-white/85">
                Filter our programmes by theme and open each initiative&apos;s dedicated landing page for objectives, geography, measurable outcomes, and related reports.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-xl border border-white/15 bg-white/10 p-4 text-xs text-white/90">
              <div className="font-semibold text-brand-accent uppercase tracking-wider">Content Standard</div>
              <p className="mt-1">
                Every initiative page includes social issue analysis, regional footprint, outcomes, and verified FAQs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <InitiativesDirectory />
      </div>
    </>
  );
}
