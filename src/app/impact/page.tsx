import Link from "next/link";
import { ImpactDashboard } from "@/components/ImpactDashboard";
import { StoriesExplorer } from "@/components/StoriesExplorer";
import { IMPACT_DIMENSIONS, INSIGHTS, SITE_CONFIG } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon, FileTextIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Our Impact",
  description:
    "View Trust Group Foundation's interactive impact dashboard, social impact metrics, stakeholder engagement, stories of change, beneficiary stories, and annual impact reports.",
  path: "/impact",
});

export default function ImpactPage() {
  const reports = INSIGHTS.filter((i) => i.kind === "publication" || i.kind === "policy");

  return (
    <>
      {/* PAGE 4 STYLE: Crisp White Data-First Executive Analytics Header */}
      <section className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#526063] mb-4">
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-brand-primary">Our Impact</span>
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Page 04 • Outcome Analytics &amp; Transparency
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold text-brand-primary sm:text-5xl">
                Measurable Outcomes &amp; Community Impact
              </h1>
              <p className="mt-3 text-base text-[#526063]">
                Track cumulative reach, state-wise district presence, stakeholder partnerships, and real stories from the field.
              </p>
            </div>
            <a
              href="#reports"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-secondary shrink-0"
            >
              <FileTextIcon className="h-4 w-4" />
              <span>Annual Impact Reports</span>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <section id="at-a-glance" className="scroll-mt-28 space-y-10">
          <ImpactDashboard />

          <div className="grid gap-6 md:grid-cols-2">
            {IMPACT_DIMENSIONS.map((dim) => (
              <article key={dim.title} className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
                <h2 className="font-editorial text-xl font-semibold text-brand-primary">{dim.title}</h2>
                <p className="mt-2 text-sm text-[#526063]">{dim.summary}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#394649]">
                  {dim.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand-accent mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="stories-of-change" className="scroll-mt-28">
          <div id="beneficiary-stories" className="scroll-mt-28" />
          <StoriesExplorer />
        </section>

        <section id="reports" className="rounded-2xl border border-border-subtle bg-surface-muted/70 p-8 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            IV. Annual Impact Reports
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Downloadable Impact Publications
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {reports.map((rep) => (
              <Link
                key={rep.id}
                href={`/insights/${rep.slug}`}
                className="flex items-start gap-4 rounded-xl border border-border-subtle bg-surface p-5 hover:border-brand-primary/40 transition-colors"
              >
                <FileTextIcon className="h-6 w-6 shrink-0 text-brand-accent mt-1" />
                <div>
                  <div className="text-xs font-semibold text-[#526063]">
                    {rep.readTimeOrFormat} • {rep.date}
                  </div>
                  <h3 className="mt-1 font-editorial text-lg font-semibold text-brand-primary hover:text-brand-accent">
                    {rep.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#526063]">{rep.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#526063]">{SITE_CONFIG.verificationNotice}</p>
        </section>
      </div>
    </>
  );
}
