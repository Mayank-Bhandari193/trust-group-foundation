import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EVENTS, INITIATIVES, INSIGHTS } from "@/data/foundation";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildInitiativeArticleSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowRightIcon, CalendarIcon, CheckCircleIcon, FileTextIcon, MapPinIcon } from "@/components/Icons";

export function generateStaticParams() {
  return INITIATIVES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/initiatives/[slug]">) {
  const { slug } = await params;
  const initiative = INITIATIVES.find((item) => item.slug === slug);
  if (!initiative) {
    return buildPageMetadata({
      title: "Initiative Not Found",
      description: "Requested initiative could not be found.",
      path: "/initiatives",
    });
  }
  return buildPageMetadata({
    title: initiative.seo.metaTitle || initiative.title,
    description: initiative.seo.metaDescription || initiative.summary,
    path: `/initiatives/${initiative.slug}`,
    keywords: [initiative.seo.focusKeyword, initiative.title, initiative.category],
    canonicalUrl: initiative.seo.canonicalUrl,
    noIndex: initiative.seo.noIndex,
    ogType: "article",
  });
}

export default async function InitiativeDetailPage({ params }: PageProps<"/initiatives/[slug]">) {
  const { slug } = await params;
  const initiative = INITIATIVES.find((item) => item.slug === slug);

  if (!initiative) {
    notFound();
  }

  const relatedInsights = INSIGHTS.filter((ins) =>
    initiative.relatedInsightSlugs.includes(ins.slug)
  );
  const relatedEvents = EVENTS.filter((evt) => evt.relatedInitiativeSlug === initiative.slug);

  return (
    <>
      <JsonLd data={buildInitiativeArticleSchema(initiative)} />
      <JsonLd data={buildFaqSchema(initiative.faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Initiatives", path: "/initiatives" },
          { name: initiative.shortTitle, path: `/initiatives/${initiative.slug}` },
        ])}
      />

      <PageHeader
        eyebrow={`Our Initiatives • ${initiative.category}`}
        title={initiative.title}
        description={initiative.summary}
        breadcrumbs={[
          { label: "Our Initiatives", href: "/initiatives" },
          { label: initiative.shortTitle },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-muted/60 px-5 py-3 text-xs text-[#526063]">
          <span>
            <strong className="text-brand-primary">Programme Lead:</strong> {initiative.seo.authorName}
          </span>
          <span>
            <strong className="text-brand-primary">Last Updated:</strong>{" "}
            <time dateTime={initiative.seo.updatedDate}>{initiative.seo.updatedDate}</time>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-10">
            <section className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                1. The Social Issue Being Addressed
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#394649]">{initiative.socialIssue}</p>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                2. Foundation&apos;s Objectives
              </h2>
              <ul className="mt-4 space-y-3">
                {initiative.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm leading-relaxed text-[#394649]">
                    <CheckCircleIcon className="h-5 w-5 shrink-0 text-brand-accent mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                3. Programme Description &amp; Methodology
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#394649]">
                {initiative.programmeMethodology}
              </p>
              <ul className="mt-4 space-y-3 list-disc pl-5 text-sm leading-relaxed text-[#394649]">
                {initiative.programmeDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                4. Target Beneficiaries &amp; Verified Impact Statistics
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-surface-muted p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#526063]">
                    Primary Target Group
                  </div>
                  <div className="mt-1 text-sm font-medium text-brand-primary">
                    {initiative.beneficiariesAndOutcomes.targetGroup}
                  </div>
                </div>
                <div className="rounded-xl bg-surface-muted p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#526063]">
                    Cumulative Reach
                  </div>
                  <div className="mt-1 text-sm font-semibold text-brand-accent">
                    {initiative.beneficiariesAndOutcomes.reach}
                  </div>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-[#394649]">
                {initiative.beneficiariesAndOutcomes.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-emerald-700 mt-1" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm">
              <h2 className="mb-4 font-editorial text-2xl font-semibold text-brand-primary">
                Programme FAQs
              </h2>
              <FaqAccordion faqs={initiative.faqs} />
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm">
              <div className="relative aspect-[16/10] bg-surface-muted">
                <Image
                  src={initiative.image}
                  alt={initiative.seo.imageAlt || initiative.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                  Field Documentation
                </div>
                <p className="mt-1 text-xs text-[#526063]">{initiative.mediaCaption}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                <MapPinIcon className="h-4 w-4" />
                <span>Geographical Coverage</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#394649]">
                {initiative.geographicalCoverage.map((geo) => (
                  <li key={geo} className="rounded-lg bg-surface-muted px-3 py-2 font-medium text-brand-primary">
                    {geo}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                <FileTextIcon className="h-4 w-4" />
                <span>Related Reports &amp; Insights</span>
              </div>
              <ul className="mt-4 space-y-3">
                {relatedInsights.length > 0
                  ? relatedInsights.map((ins) => (
                      <li key={ins.slug} className="rounded-lg border border-border-subtle p-3 hover:border-brand-primary/40 transition-colors">
                        <Link href={`/insights/${ins.slug}`} className="block">
                          <div className="text-sm font-semibold text-brand-primary hover:text-brand-accent">
                            {ins.title}
                          </div>
                          <div className="mt-1 text-xs text-[#526063]">
                            {ins.readTimeOrFormat} • {ins.date}
                          </div>
                        </Link>
                      </li>
                    ))
                  : initiative.relatedPublications.map((pub) => (
                      <li key={pub.title} className="rounded-lg border border-border-subtle p-3">
                        <div className="text-sm font-semibold text-brand-primary">{pub.title}</div>
                        <div className="mt-1 text-xs text-[#526063]">
                          {pub.type} • {pub.year}
                        </div>
                      </li>
                    ))}
              </ul>
            </div>

            {relatedEvents.length > 0 && (
              <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  <CalendarIcon className="h-4 w-4" />
                  <span>Related Events</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {relatedEvents.map((evt) => (
                    <li key={evt.id} className="rounded-lg border border-border-subtle p-3">
                      <div className="text-xs font-semibold text-brand-accent">
                        {evt.date} • {evt.location}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-brand-primary">{evt.title}</div>
                      <Link
                        href="/events"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:text-brand-accent"
                      >
                        <span>View Event Calendar</span>
                        <ArrowRightIcon className="h-3 w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl bg-brand-primary p-6 text-white shadow-md">
              <h3 className="font-editorial text-xl font-semibold">Partner on this Initiative</h3>
              <p className="mt-2 text-sm text-white/80">
                Schools, gram panchayats, and registered NGOs can request programme collaboration.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block rounded-lg bg-brand-accent px-4 py-2 text-sm font-semibold text-white hover:bg-[#b27423]"
              >
                Submit Partnership Enquiry
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
