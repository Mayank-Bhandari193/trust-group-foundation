import Link from "next/link";
import { ImpactDashboard } from "@/components/ImpactDashboard";
import { StoriesExplorer } from "@/components/StoriesExplorer";
import { IMPACT_DIMENSIONS, INSIGHTS, SITE_CONFIG } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon, FileTextIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Our Impact",
  description:
    "View Trust Group Foundation's impact dashboard, social impact metrics, stakeholder engagement, stories of change, beneficiary stories, and annual impact reports.",
  path: "/impact",
});

export default function ImpactPage() {
  const reports = INSIGHTS.filter((i) => i.kind === "publication" || i.kind === "policy");

  return (
    <>
      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
            <Link href="/" className="hover:text-[#856323]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1b1b1b]">Our Impact</span>
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Our Impact
              </p>
              <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
                Community Reach &amp; Programme Outcomes
              </h1>
              <p className="mt-3 text-base text-[#444444]">
                Cumulative beneficiary reach, state-wise district footprint, field stories, and annual impact reports.
              </p>
            </div>
            <a
              href="#reports"
              className="inline-flex items-center gap-2 rounded bg-[#856323] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#6d501b] shrink-0"
            >
              <FileTextIcon className="h-4 w-4" />
              <span>Annual Impact Reports</span>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <section id="at-a-glance" className="scroll-mt-28 space-y-8">
          <ImpactDashboard />

          <div className="grid gap-6 md:grid-cols-2">
            {IMPACT_DIMENSIONS.map((dim) => (
              <article key={dim.title} className="rounded-md border border-border-subtle bg-white p-6">
                <h2 className="font-editorial text-xl font-semibold text-[#090909]">{dim.title}</h2>
                <p className="mt-2 text-sm text-[#555555]">{dim.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#333333]">
                  {dim.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#856323] mt-1" />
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

        <section id="reports" className="rounded-md border border-border-subtle bg-[#f9f4ee] p-7 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
            Annual Impact Reports
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Published Impact Studies &amp; Policy Briefs
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {reports.map((rep) => (
              <Link
                key={rep.id}
                href={`/insights/${rep.slug}`}
                className="flex items-start gap-4 rounded-md border border-border-subtle bg-white p-5 hover:border-[#856323] transition-colors"
              >
                <FileTextIcon className="h-5 w-5 shrink-0 text-[#856323] mt-1" />
                <div>
                  <div className="text-xs font-semibold text-[#666666]">
                    {rep.readTimeOrFormat} • {rep.date}
                  </div>
                  <h3 className="mt-1 font-editorial text-lg font-semibold text-[#090909]">
                    {rep.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#555555]">{rep.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#666666]">{SITE_CONFIG.verificationNotice}</p>
        </section>
      </div>
    </>
  );
}
