import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildPageMetadata({
  title: "Vision & Mission — Trust Group Foundation",
  description:
    "Read Trust Group Foundation's vision for equitable, self-reliant communities and its mission of grassroots partnerships and open accountability.",
  path: "/about/vision-mission",
  keywords: ["Trust Group Foundation vision", "Trust Group Foundation mission", "NGO purpose India"],
});

export default function VisionMissionPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
          { name: "Vision & Mission", path: "/about/vision-mission" },
        ])}
      />

      <PageHeader
        eyebrow="About Us • Vision & Mission"
        title="Our Vision & Mission"
        description="Guiding principles behind our work across education, women's livelihoods, financial literacy, healthcare awareness, and rural resilience."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Vision & Mission" },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded bg-[#282828] p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#ffd857]">Our Vision</p>
            <h2 className="mt-2 font-editorial text-2xl font-bold">
              Dignified, Informed &amp; Resilient Communities
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#d9d9d9]">
              An equitable society across India where every household—especially women, first-generation learners, and rural families—possesses the knowledge, skills, preventive health awareness, and local institutional support needed to thrive with dignity.
            </p>
          </section>

          <section className="rounded border border-border-subtle bg-[#f8f5f0] p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#00b965]">Our Mission</p>
            <h2 className="mt-2 font-editorial text-2xl font-bold text-[#282828]">
              Grassroots Partnerships &amp; Measurable Outcomes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3f3f3f]">
              To co-design practical, scalable social development programmes alongside grassroots NGOs, public schools, and gram panchayats while maintaining strict independence from commercial activities, transparent governance, and open impact reporting.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap gap-4 border-t border-border-subtle pt-6">
          <Link
            href="/about/leadership"
            className="rounded-full bg-[#00b965] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#ffd857] hover:text-[#282828] transition-colors"
          >
            Next: Leadership &amp; Key Management →
          </Link>
          <Link
            href="/about/approach"
            className="rounded-full border border-border-subtle px-6 py-2.5 text-sm font-semibold text-[#282828] hover:border-[#00b965]"
          >
            Read Our Approach
          </Link>
        </div>
      </div>
    </>
  );
}
