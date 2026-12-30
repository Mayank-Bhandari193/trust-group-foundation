import { PageHeader } from "@/components/PageHeader";
import { IMPACT_DIMENSIONS, IMPACT_METRICS, INSIGHTS, STORIES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon, FileTextIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Our Impact",
  description:
    "View Trust Group Foundation's impact dashboard, social impact metrics, stakeholder engagement, stories of change, beneficiary stories, and annual impact reports.",
  path: "/impact",
});

export default function ImpactPage() {
  const storiesOfChange = STORIES.filter((s) => s.type === "story-of-change");
  const beneficiaryStories = STORIES.filter((s) => s.type === "beneficiary");
  const reports = INSIGHTS.filter((i) => i.kind === "publication" || i.kind === "policy");

  return (
    <>
      <PageHeader
        eyebrow="Section 04 • Our Impact"
        title="Measurable Outcomes & Community Voices"
        description="Transparent reporting across social impact, institutional visibility, stakeholder partnerships, and lives transformed."
        breadcrumbs={[{ label: "Our Impact" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* Impact at a Glance */}
        <section id="at-a-glance" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            I. Impact at a Glance
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Key Beneficiary Figures
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-border-subtle bg-surface p-6">
                <div className="font-editorial text-4xl font-semibold text-brand-primary">{metric.value}</div>
                <div className="mt-1 text-sm font-semibold text-brand-accent">{metric.label}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#526063]">{metric.context}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {IMPACT_DIMENSIONS.map((dim) => (
              <article key={dim.title} className="rounded-2xl border border-border-subtle bg-surface p-7">
                <h3 className="font-editorial text-xl font-semibold text-brand-primary">{dim.title}</h3>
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

        {/* Stories of Change */}
        <section id="stories-of-change" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            II. Stories of Change
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Collective &amp; Community Case Studies
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {storiesOfChange.map((story) => (
              <article key={story.id} className="rounded-2xl border border-border-subtle bg-surface p-7">
                <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary">
                  {story.initiative}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-brand-primary">{story.headline}</h3>
                <p className="mt-3 text-sm italic leading-relaxed text-[#394649]">&ldquo;{story.quote}&rdquo;</p>
                <div className="mt-5 border-t border-border-subtle pt-4 text-xs text-[#526063]">
                  <div className="font-semibold text-brand-primary">
                    {story.name} • {story.location}
                  </div>
                  <div className="mt-1">{story.outcome}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Beneficiary Stories */}
        <section id="beneficiary-stories" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            III. Beneficiary Stories
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Individual Journeys
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {beneficiaryStories.map((story) => (
              <article key={story.id} className="rounded-2xl border border-border-subtle bg-surface p-7">
                <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary">
                  {story.initiative}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-brand-primary">{story.headline}</h3>
                <p className="mt-3 text-sm italic leading-relaxed text-[#394649]">&ldquo;{story.quote}&rdquo;</p>
                <div className="mt-5 border-t border-border-subtle pt-4 text-xs text-[#526063]">
                  <div className="font-semibold text-brand-primary">
                    {story.name} • {story.location}
                  </div>
                  <div className="mt-1">{story.outcome}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Annual Impact Reports */}
        <section id="reports" className="rounded-2xl border border-border-subtle bg-surface-muted/70 p-8 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            IV. Annual Impact Reports
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Downloadable Impact Publications
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {reports.map((rep) => (
              <div key={rep.id} className="flex items-start gap-4 rounded-xl border border-border-subtle bg-surface p-5">
                <FileTextIcon className="h-6 w-6 shrink-0 text-brand-accent mt-1" />
                <div>
                  <div className="text-xs font-semibold text-[#526063]">
                    {rep.readTimeOrFormat} • {rep.date}
                  </div>
                  <h3 className="mt-1 font-editorial text-lg font-semibold text-brand-primary">{rep.title}</h3>
                  <p className="mt-1.5 text-sm text-[#526063]">{rep.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
