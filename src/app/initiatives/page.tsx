import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { INITIATIVES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Our Initiatives",
  description:
    "Explore Trust Group Foundation's seven core initiatives across women empowerment, financial literacy, investment awareness, education, healthcare, rural development, and cultural preservation.",
  path: "/initiatives",
});

export default function InitiativesIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Section 02 • Our Initiatives"
        title="Seven Dedicated Pathways to Inclusive Development"
        description="Every initiative maintains a dedicated programme page detailing the social issue addressed, objectives, geographical footprint, measurable outcomes, and related research."
        breadcrumbs={[{ label: "Our Initiatives" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {INITIATIVES.map((item, idx) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  <span>{item.category}</span>
                  <span>Initiative 0{idx + 1}</span>
                </div>
                <h2 className="mt-3 font-editorial text-2xl font-semibold text-brand-primary">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#526063]">{item.summary}</p>
                <div className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs text-[#394649]">
                  <div>
                    <span className="font-semibold text-brand-primary">Target Group:</span>{" "}
                    {item.beneficiariesAndOutcomes.targetGroup}
                  </div>
                  <div>
                    <span className="font-semibold text-brand-primary">Coverage:</span>{" "}
                    {item.geographicalCoverage.join(" • ")}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href={`/initiatives/${item.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary transition-colors"
                >
                  <span>View Initiative Landing Page</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
