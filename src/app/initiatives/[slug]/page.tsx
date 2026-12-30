import Link from "next/link";
import { notFound } from "next/navigation";
import { INITIATIVES } from "@/data/foundation";
import { buildFaqSchema, buildInitiativeArticleSchema, buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd } from "@/components/JsonLd";
import { CheckCircleIcon, FileTextIcon, MapPinIcon } from "@/components/Icons";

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
    title: initiative.title,
    description: initiative.summary,
    path: `/initiatives/${initiative.slug}`,
  });
}

export default async function InitiativeDetailPage({ params }: PageProps<"/initiatives/[slug]">) {
  const { slug } = await params;
  const initiative = INITIATIVES.find((item) => item.slug === slug);

  if (!initiative) {
    notFound();
  }

  return (
    <>
      <JsonLd data={buildInitiativeArticleSchema(initiative)} />
      <JsonLd data={buildFaqSchema(initiative.faqs)} />

      <PageHeader
        eyebrow={`Our Initiatives • ${initiative.category}`}
        title={initiative.title}
        description={initiative.summary}
        breadcrumbs={[
          { label: "Our Initiatives", href: "/initiatives" },
          { label: initiative.shortTitle },
        ]}
      />

      {/* Content Architecture aligned with Section 2C of scope */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Main Content */}
          <div className="lg:col-span-8 space-y-10">
            <section className="rounded-2xl border border-border-subtle bg-surface p-7">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                1. The Social Issue Being Addressed
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#394649]">{initiative.socialIssue}</p>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7">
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

            <section className="rounded-2xl border border-border-subtle bg-surface p-7">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                3. Programme Details &amp; Execution Model
              </h2>
              <ul className="mt-4 space-y-3 list-disc pl-5 text-sm leading-relaxed text-[#394649]">
                {initiative.programmeDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-border-subtle bg-surface p-7">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                4. Beneficiaries &amp; Measurable Outcomes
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

            {/* Initiative FAQs for GEO */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-7">
              <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                Programme FAQs
              </h2>
              <dl className="mt-4 space-y-4">
                {initiative.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-xl bg-background p-4 border border-border-subtle">
                    <dt className="font-semibold text-sm text-brand-primary">{faq.question}</dt>
                    <dd className="mt-1.5 text-sm text-[#526063]">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Right Sidebar: Geography, Media Placeholder & Related Publications */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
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

            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Supporting Field Media
              </div>
              <div className="mt-3 flex aspect-video items-center justify-center rounded-xl border border-dashed border-brand-primary/30 bg-surface-muted p-4 text-center text-xs text-[#526063]">
                CMS Field Photo / Video Slot
                <br />
                {initiative.mediaCaption}
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                <FileTextIcon className="h-4 w-4" />
                <span>Related Publications</span>
              </div>
              <ul className="mt-4 space-y-3">
                {initiative.relatedPublications.map((pub) => (
                  <li key={pub.title} className="rounded-lg border border-border-subtle p-3">
                    <div className="text-sm font-semibold text-brand-primary">{pub.title}</div>
                    <div className="mt-1 text-xs text-[#526063]">
                      {pub.type} • {pub.year}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-brand-primary p-6 text-white">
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
