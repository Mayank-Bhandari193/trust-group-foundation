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
      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
            <Link href="/" className="hover:text-[#856323]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1b1b1b]">Our Initiatives</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
            Our Initiatives
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
            Seven Focus Areas of Community Work
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#444444]">
            Filter by theme or open any initiative below to read its objectives, field coverage, outcomes, and related publications.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <InitiativesDirectory />
      </div>
    </>
  );
}
