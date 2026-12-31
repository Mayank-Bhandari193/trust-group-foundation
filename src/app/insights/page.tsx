import Link from "next/link";
import { InsightsExplorer } from "@/components/InsightsExplorer";
import { JsonLd } from "@/components/JsonLd";
import { INSIGHTS } from "@/data/foundation";
import { buildBreadcrumbSchema, buildInsightArticleSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Insight — Publications, Blogs, Newsletters & Policy",
  description:
    "Read research publications, field blogs, quarterly newsletters, and policy recommendations from Trust Group Foundation.",
  path: "/insights",
  keywords: ["Trust Group Foundation insights", "social impact reports India", "CSR policy briefs"],
});

export default function InsightsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insight", path: "/insights" },
        ])}
      />
      {INSIGHTS.map((item) => (
        <JsonLd key={item.id} data={buildInsightArticleSchema(item)} />
      ))}
      {/* PAGE 5 STYLE: Editorial Journal & Research Masthead */}
      <section className="border-b-2 border-brand-primary bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4 text-xs text-[#526063]">
            <div className="flex items-center gap-2">
              <Link href="/" className="hover:text-brand-primary">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-brand-primary">Insight</span>
            </div>
            <span className="uppercase tracking-widest font-semibold text-brand-accent">
              Research &amp; Policy Journal
            </span>
          </div>
          <div className="pt-8 text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
              Page 05 • Insight
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-semibold text-brand-primary sm:text-5xl">
              Publications, Field Blogs &amp; Policy Perspectives
            </h1>
            <p className="mt-3 text-base text-[#526063]">
              Open-access monographs, practitioner essays, quarterly dispatches, and evidence-backed policy recommendations.
            </p>
          </div>
        </div>
      </section>

      <div id="publications" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 scroll-mt-28">
        <div id="blogs" className="scroll-mt-28" />
        <div id="newsletter" className="scroll-mt-28" />
        <div id="policy" className="scroll-mt-28" />
        <InsightsExplorer />
      </div>
    </>
  );
}
