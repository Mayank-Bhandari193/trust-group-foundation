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

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4 text-xs text-[#666666]">
          <span>
            <strong className="text-[#090909]">Programme Desk:</strong> {initiative.seo.authorName}
          </span>
          <span>
            <strong className="text-[#090909]">Last Updated:</strong>{" "}
            <time dateTime={initiative.seo.updatedDate}>{initiative.seo.updatedDate}</time>
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <section className="rounded-md border border-border-subtle bg-white p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#090909]">
                The Social Issue Addressed
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#333333]">{initiative.socialIssue}</p>
            </section>

            <section className="rounded-md border border-border-subtle bg-white p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#090909]">
                Programme Objectives
              </h2>
              <ul className="mt-4 space-y-3">
                {initiative.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm leading-relaxed text-[#333333]">
                    <CheckCircleIcon className="h-5 w-5 shrink-0 text-[#856323] mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-md border border-border-subtle bg-white p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#090909]">
                Programme Description &amp; Methodology
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#333333]">
                {initiative.programmeMethodology}
              </p>
              <ul className="mt-4 space-y-2.5 list-disc pl-5 text-sm leading-relaxed text-[#333333]">
                {initiative.programmeDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-md border border-border-subtle bg-white p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#090909]">
                Target Beneficiaries &amp; Measured Outcomes
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded border border-border-subtle bg-[#f9f4ee] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                    Primary Target Group
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#090909]">
                    {initiative.beneficiariesAndOutcomes.targetGroup}
                  </div>
                </div>
                <div className="rounded border border-border-subtle bg-[#f9f4ee] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                    Cumulative Reach
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#856323]">
                    {initiative.beneficiariesAndOutcomes.reach}
                  </div>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-[#333333]">
                {initiative.beneficiariesAndOutcomes.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-[#856323] mt-1" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#090909]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={initiative.faqs} />
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="overflow-hidden rounded-md border border-border-subtle bg-white">
              <div className="relative aspect-[16/10] bg-[#f2f2ec]">
                <Image
                  src={initiative.image}
                  alt={initiative.seo.imageAlt || initiative.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                  Field Photo
                </div>
                <p className="mt-1 text-xs text-[#555555]">{initiative.mediaCaption}</p>
              </div>
            </div>

            <div className="rounded-md border border-border-subtle bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#856323]">
                <MapPinIcon className="h-4 w-4" />
                <span>Geographical Coverage</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[#333333]">
                {initiative.geographicalCoverage.map((geo) => (
                  <li key={geo} className="rounded bg-[#f9f4ee] px-3 py-2 font-medium text-[#090909]">
                    {geo}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md border border-border-subtle bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#856323]">
                <FileTextIcon className="h-4 w-4" />
                <span>Related Reports &amp; Insights</span>
              </div>
              <ul className="mt-3 space-y-3">
                {relatedInsights.length > 0
                  ? relatedInsights.map((ins) => (
                      <li key={ins.slug} className="rounded border border-border-subtle p-3 hover:border-[#856323] transition-colors">
                        <Link href={`/insights/${ins.slug}`} className="block">
                          <div className="text-sm font-semibold text-[#090909] hover:text-[#856323]">
                            {ins.title}
                          </div>
                          <div className="mt-1 text-xs text-[#666666]">
                            {ins.readTimeOrFormat} • {ins.date}
                          </div>
                        </Link>
                      </li>
                    ))
                  : initiative.relatedPublications.map((pub) => (
                      <li key={pub.title} className="rounded border border-border-subtle p-3">
                        <div className="text-sm font-semibold text-[#090909]">{pub.title}</div>
                        <div className="mt-1 text-xs text-[#666666]">
                          {pub.type} • {pub.year}
                        </div>
                      </li>
                    ))}
              </ul>
            </div>

            {relatedEvents.length > 0 && (
              <div className="rounded-md border border-border-subtle bg-white p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#856323]">
                  <CalendarIcon className="h-4 w-4" />
                  <span>Related Events</span>
                </div>
                <ul className="mt-3 space-y-3">
                  {relatedEvents.map((evt) => (
                    <li key={evt.id} className="rounded border border-border-subtle p-3">
                      <div className="text-xs font-semibold text-[#856323]">
                        {evt.date} • {evt.location}
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#090909]">{evt.title}</div>
                      <Link
                        href="/events"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#856323] hover:underline"
                      >
                        <span>View Event Calendar</span>
                        <ArrowRightIcon className="h-3 w-3" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-md bg-[#1b1b1b] p-6 text-white">
              <h3 className="font-editorial text-xl font-semibold">Partner on this Initiative</h3>
              <p className="mt-2 text-sm text-[#cfccc5]">
                Schools, gram panchayats, and registered NGOs can request programme collaboration.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block rounded bg-[#856323] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d501b]"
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
