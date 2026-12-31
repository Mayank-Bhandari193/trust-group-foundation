import Link from "next/link";
import { notFound } from "next/navigation";
import { INITIATIVES, INSIGHTS } from "@/data/foundation";
import {
  buildBreadcrumbSchema,
  buildInsightArticleSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon, CheckCircleIcon, FileTextIcon } from "@/components/Icons";

export function generateStaticParams() {
  return INSIGHTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = INSIGHTS.find((item) => item.slug === slug);
  if (!insight) {
    return buildPageMetadata({
      title: "Insight Not Found",
      description: "Requested insight or publication could not be found.",
      path: "/insights",
    });
  }

  return buildPageMetadata({
    title: insight.seo.metaTitle || insight.title,
    description: insight.seo.metaDescription || insight.summary,
    path: `/insights/${insight.slug}`,
    keywords: [insight.seo.focusKeyword, insight.kind, "Trust Group Foundation"],
    canonicalUrl: insight.seo.canonicalUrl,
    noIndex: insight.seo.noIndex,
    ogType: "article",
  });
}

export default async function InsightDetailPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = INSIGHTS.find((item) => item.slug === slug);

  if (!insight) {
    notFound();
  }

  const relatedInitiatives = INITIATIVES.filter((init) =>
    insight.relatedInitiativeSlugs.includes(init.slug)
  );
  const otherInsights = INSIGHTS.filter((item) => item.slug !== insight.slug);

  return (
    <>
      <JsonLd data={buildInsightArticleSchema(insight)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insight", path: "/insights" },
          { name: insight.seo.pageTitle, path: `/insights/${insight.slug}` },
        ])}
      />

      <PageHeader
        eyebrow={`Insight • ${insight.kind.toUpperCase()} • ${insight.date}`}
        title={insight.title}
        description={insight.summary}
        breadcrumbs={[
          { label: "Insight", href: "/insights" },
          { label: insight.seo.pageTitle },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-muted/60 px-5 py-3 text-xs text-[#526063]">
          <div className="flex flex-wrap gap-4">
            <span>
              <strong className="text-brand-primary">Author:</strong> {insight.author}
            </span>
            <span>
              <strong className="text-brand-primary">Format:</strong> {insight.readTimeOrFormat}
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <span>
              <strong className="text-brand-primary">Published:</strong>{" "}
              <time dateTime={insight.seo.publishedDate}>{insight.seo.publishedDate}</time>
            </span>
            <span>
              <strong className="text-brand-primary">Last Updated:</strong>{" "}
              <time dateTime={insight.seo.updatedDate}>{insight.seo.updatedDate}</time>
            </span>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <article className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl border border-border-subtle bg-surface p-7 sm:p-9 shadow-sm space-y-5">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                Overview &amp; Field Findings
              </h2>
              {insight.body.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-[#394649]">
                  {paragraph}
                </p>
              ))}
            </div>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                Key Takeaways
              </h2>
              <ul className="mt-4 space-y-3">
                {insight.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#394649]">
                    <CheckCircleIcon className="h-5 w-5 shrink-0 text-brand-accent mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                <FileTextIcon className="h-4 w-4" />
                <span>Related Initiatives</span>
              </div>
              <ul className="mt-4 space-y-3">
                {relatedInitiatives.map((init) => (
                  <li key={init.slug} className="rounded-lg border border-border-subtle p-3 hover:border-brand-primary/40 transition-colors">
                    <Link href={`/initiatives/${init.slug}`} className="block">
                      <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                        {init.category}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-brand-primary hover:text-brand-accent">
                        {init.title}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                More from Insights
              </div>
              <ul className="mt-4 space-y-3">
                {otherInsights.map((item) => (
                  <li key={item.slug} className="border-b border-border-subtle pb-3 last:border-b-0 last:pb-0">
                    <Link
                      href={`/insights/${item.slug}`}
                      className="text-sm font-semibold text-brand-primary hover:text-brand-accent"
                    >
                      {item.title}
                    </Link>
                    <div className="mt-1 text-xs text-[#526063]">
                      {item.kind} • {item.date}
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href="/insights"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-accent"
              >
                <span>Back to All Insights</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
