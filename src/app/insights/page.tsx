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

      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
            <Link href="/" className="hover:text-[#856323]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1b1b1b]">Insight</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
            Insight &amp; Research
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
            Publications, Field Blogs &amp; Policy Perspectives
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#444444]">
            Field studies, quarterly dispatches, practitioner notes, and policy briefs from our programme teams.
          </p>
        </div>
      </section>

      <div id="publications" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 scroll-mt-28">
        <div id="blogs" className="scroll-mt-28" />
        <div id="newsletter" className="scroll-mt-28" />
        <div id="policy" className="scroll-mt-28" />
        <InsightsExplorer />
      </div>
    </>
  );
}
