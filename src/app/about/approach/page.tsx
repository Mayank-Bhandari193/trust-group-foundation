import Link from "next/link";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { CheckCircleIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Our Approach — Community-Led Execution Model",
  description:
    "Learn how Trust Group Foundation conducts participatory needs mapping, partners with CSR-1 NGOs, and audits social impact across India.",
  path: "/about/approach",
  keywords: ["Trust Group Foundation approach", "CSR execution model India", "grassroots partnerships"],
});

const STEPS = [
  {
    title: "1. Participatory Needs Mapping",
    text: "Every initiative begins with Gram Sabha, school, or Self-Help Group consultations so local community priorities shape programme design.",
  },
  {
    title: "2. Grassroots Partner Network",
    text: "We collaborate with vetted CSR-1 compliant NGOs, district health authorities, and public school teachers rather than building parallel silos.",
  },
  {
    title: "3. Outcome Tracking & Open Reporting",
    text: "Baseline and endline cohort indicators are reviewed quarterly and published openly in our Annual Social Impact Reports.",
  },
];

export default function OurApproachPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
          { name: "Our Approach", path: "/about/approach" },
        ])}
      />

      <PageHeader
        eyebrow="About Us • Our Approach"
        title="How We Work on the Ground"
        description="A practical, three-step execution framework built around local ownership, institutional transparency, and measurable outcomes."
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "Our Approach" },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <article key={step.title} className="rounded border border-border-subtle bg-[#f8f5f0] p-6">
              <CheckCircleIcon className="h-6 w-6 text-[#00b965]" />
              <h2 className="mt-3 font-editorial text-xl font-bold text-[#282828]">{step.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#3f3f3f]">{step.text}</p>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 border-t border-border-subtle pt-6">
          <Link
            href="/initiatives"
            className="rounded-full bg-[#00b965] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#ffd857] hover:text-[#282828] transition-colors"
          >
            Explore Our 7 Initiatives →
          </Link>
          <Link
            href="/impact"
            className="rounded-full border border-border-subtle px-6 py-2.5 text-sm font-semibold text-[#282828] hover:border-[#00b965]"
          >
            View Impact Metrics
          </Link>
        </div>
      </div>
    </>
  );
}
