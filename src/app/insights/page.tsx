import { PageHeader } from "@/components/PageHeader";
import { INSIGHTS } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { FileTextIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Insight — Publications, Blogs, Newsletters & Policy",
  description:
    "Read research publications, field blogs, quarterly newsletters, and policy recommendations from Trust Group Foundation.",
  path: "/insights",
});

const SECTIONS: { id: string; kind: "publication" | "blog" | "newsletter" | "policy"; label: string }[] = [
  { id: "publications", kind: "publication", label: "Publications" },
  { id: "blogs", kind: "blog", label: "Blogs" },
  { id: "newsletter", kind: "newsletter", label: "News Letter" },
  { id: "policy", kind: "policy", label: "Policy & Recommendation" },
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Section 05 • Insight"
        title="Research, Field Perspectives & Policy Briefs"
        description="Evidence-based publications, practitioner blogs, newsletters, and policy recommendations generated from our community programmes."
        breadcrumbs={[{ label: "Insight" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {SECTIONS.map((sec) => {
          const items = INSIGHTS.filter((i) => i.kind === sec.kind);
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-28">
              <div className="border-b border-border-subtle pb-3">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Insight</p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-brand-primary sm:text-3xl">
                  {sec.label}
                </h2>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {items.map((item) => (
                  <article key={item.id} className="rounded-2xl border border-border-subtle bg-surface p-6 flex items-start gap-4">
                    <FileTextIcon className="h-6 w-6 shrink-0 text-brand-accent mt-1" />
                    <div>
                      <div className="text-xs font-medium text-[#526063]">
                        {item.date} • {item.readTimeOrFormat}
                      </div>
                      <h3 className="mt-1.5 font-editorial text-xl font-semibold text-brand-primary">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#394649]">{item.summary}</p>
                      <p className="mt-3 text-xs font-semibold text-brand-primary">By {item.author}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
