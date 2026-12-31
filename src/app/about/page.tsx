import Image from "next/image";
import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "About Us — Story, Vision, Leadership & Approach",
  description:
    "Explore Trust Group Foundation's story, vision and mission, Board of Trustees leadership, and grassroots approach across India.",
  path: "/about",
  keywords: ["About Trust Group Foundation", "CSR Foundation India", "NGO governance India"],
});

const ABOUT_SECTIONS = [
  {
    title: "Our Story",
    href: "/about/story",
    summary: "How Trust Group Foundation began and evolved into seven focused community development programmes across 42 districts.",
  },
  {
    title: "Vision & Mission",
    href: "/about/vision-mission",
    summary: "Our long-term commitment to dignified livelihoods, education, financial literacy, and community self-reliance.",
  },
  {
    title: "Leadership & Key Management",
    href: "/about/leadership",
    summary: "Meet the Board of Trustees and programme leaders guiding Foundation strategy and public accountability.",
  },
  {
    title: "Our Approach",
    href: "/about/approach",
    summary: "Our three-step grassroots execution model covering local needs mapping, NGO partnerships, and outcome audits.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      <PageHeader
        eyebrow="About Us"
        title="An Independent Social Development & CSR Institution"
        description="Trust Group Foundation works across nine Indian states to strengthen women's livelihoods, financial literacy, school education, preventive healthcare, rural water security, and cultural heritage."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-editorial text-3xl font-bold text-[#282828] skt-heading-line">
              Dedicated to Community-First Progress
            </h2>
            <p className="text-base leading-relaxed text-[#3f3f3f]">
              Supported through CSR commitments yet operated independently from commercial business lines, the Foundation focuses solely on verifiable grassroots outcomes, local partnerships, and open public reporting.
            </p>
            <div className="flex flex-wrap gap-6 pt-3 border-t border-border-subtle">
              <div>
                <div className="font-editorial text-2xl font-bold text-[#00b965]">9 States</div>
                <div className="text-xs text-[#555555]">Active Operations</div>
              </div>
              <div className="border-l border-border-subtle pl-6">
                <div className="font-editorial text-2xl font-bold text-[#00b965]">55+ Partners</div>
                <div className="text-xs text-[#555555]">Grassroots NGOs &amp; Schools</div>
              </div>
              <div className="border-l border-border-subtle pl-6">
                <div className="font-editorial text-2xl font-bold text-[#00b965]">7 Pillars</div>
                <div className="text-xs text-[#555555]">Core Programmes</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded border border-border-subtle">
              <Image
                src="/images/about-3.jpg"
                alt="Trust Group Foundation educators collaborating with students and community members"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        <section>
          <h2 className="font-editorial text-2xl font-bold text-[#282828] skt-heading-line">
            Explore About Us Pages
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {ABOUT_SECTIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col justify-between rounded border border-border-subtle bg-[#f8f5f0] p-6 hover:border-[#00b965] transition-colors"
              >
                <div>
                  <h3 className="font-editorial text-xl font-bold text-[#282828]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3f3f3f]">{item.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00b965]">
                  <span>Open {item.title}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
