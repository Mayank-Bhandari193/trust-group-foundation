import Image from "next/image";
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
        <div className="grid gap-7 md:grid-cols-2">
          {INITIATIVES.map((item, idx) => (
            <article
              key={item.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    Initiative 0{idx + 1} • {item.category}
                  </span>
                </div>
                <div className="p-7 pb-4">
                  <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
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
              </div>

              <div className="px-7 pb-7 pt-2">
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
