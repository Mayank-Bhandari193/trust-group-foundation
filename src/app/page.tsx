import Link from "next/link";
import {
  EVENTS,
  GENERAL_FAQS,
  IMPACT_METRICS,
  INITIATIVES,
  INSIGHTS,
  SITE_CONFIG,
  STORIES,
} from "@/data/foundation";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon, CalendarIcon, FileTextIcon, MapPinIcon, ShieldCheckIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Social Impact, Community Empowerment & Institutional Transparency",
  description: SITE_CONFIG.description,
  path: "/",
});

export default function HomePage() {
  const upcomingEvents = EVENTS.filter((e) => e.status === "upcoming");

  return (
    <>
      <JsonLd data={buildFaqSchema(GENERAL_FAQS)} />

      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(196,132,45,0.22),transparent_48%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-brand-accent">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>Independent Social Development &amp; CSR Institution</span>
              </div>
              <h1 className="mt-5 font-editorial text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                Building Resilient Communities Through Inclusion, Knowledge &amp; Dignity.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {SITE_CONFIG.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/initiatives"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-5 py-3 text-sm font-semibold text-white hover:bg-[#b27423] transition-colors"
                >
                  <span>Explore Our 7 Initiatives</span>
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/impact"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  <span>View Impact &amp; Disclosures</span>
                </Link>
              </div>
            </div>

            {/* Three Pillars Card (Credibility, Impact, Visibility) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm space-y-5">
                <h2 className="font-editorial text-2xl font-semibold text-white">
                  Our Institutional Mandate
                </h2>
                <div className="space-y-4 text-sm text-white/85">
                  <div className="border-l-2 border-brand-accent pl-4">
                    <div className="font-semibold text-white">1. Credibility &amp; Governance</div>
                    <p className="mt-1">
                      Independent Board of Trustees, audited disclosures, and zero commercial solicitation.
                    </p>
                  </div>
                  <div className="border-l-2 border-brand-accent pl-4">
                    <div className="font-semibold text-white">2. Measurable Social Impact</div>
                    <p className="mt-1">
                      Structured programmes across livelihoods, literacy, education, health, and water security.
                    </p>
                  </div>
                  <div className="border-l-2 border-brand-accent pl-4">
                    <div className="font-semibold text-white">3. Open Public Transparency</div>
                    <p className="mt-1">
                      Published annual impact reports, field monographs, and community-verified outcomes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Impact at a Glance (KPI Strip) */}
      <section aria-labelledby="impact-heading" className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Impact Dashboard
              </p>
              <h2 id="impact-heading" className="mt-1 font-editorial text-2xl font-semibold text-brand-primary sm:text-3xl">
                Impact at a Glance
              </h2>
            </div>
            <Link
              href="/impact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent"
            >
              <span>Full Impact Dashboard</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-border-subtle bg-background p-6"
              >
                <div className="font-editorial text-3xl font-semibold text-brand-primary sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-brand-accent">{metric.label}</div>
                <p className="mt-2 text-xs leading-relaxed text-[#526063]">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Initiatives (All 7 Core Programmes) */}
      <section aria-labelledby="initiatives-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
              Our Initiatives
            </p>
            <h2 id="initiatives-heading" className="mt-1 font-editorial text-3xl font-semibold text-brand-primary sm:text-4xl">
              Seven Pillars of Grassroots Transformation
            </h2>
            <p className="mt-2 text-sm text-[#526063] sm:text-base">
              Each initiative operates with defined objectives, regional coverage, and measurable community outcomes.
            </p>
          </div>
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-surface-muted"
          >
            <span>Compare All Initiatives</span>
            <ArrowRightIcon />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INITIATIVES.map((item, idx) => (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm hover:border-brand-primary/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  <span>{item.category}</span>
                  <span className="text-[#526063]">0{idx + 1}</span>
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-brand-primary group-hover:text-brand-secondary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526063]">{item.summary}</p>
                <div className="mt-4 rounded-lg bg-surface-muted/70 px-3 py-2 text-xs text-brand-primary">
                  <span className="font-semibold">Reach:</span> {item.beneficiariesAndOutcomes.reach}
                </div>
              </div>
              <Link
                href={`/initiatives/${item.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary group-hover:text-brand-accent"
              >
                <span>Read Programme Details</span>
                <ArrowRightIcon />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Stories of Change */}
      <section aria-labelledby="stories-heading" className="border-y border-border-subtle bg-surface-muted/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Community Voices
              </p>
              <h2 id="stories-heading" className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
                Stories of Change
              </h2>
            </div>
            <Link
              href="/impact#stories-of-change"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent"
            >
              <span>All Beneficiary Stories</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {STORIES.slice(0, 2).map((story) => (
              <blockquote
                key={story.id}
                className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary">
                    {story.initiative}
                  </span>
                  <h3 className="mt-4 font-editorial text-xl font-semibold text-brand-primary">
                    {story.headline}
                  </h3>
                  <p className="mt-3 text-sm italic leading-relaxed text-[#394649]">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-border-subtle pt-4 text-xs text-[#526063]">
                  <div className="font-semibold text-brand-primary">
                    {story.name} — {story.location}
                  </div>
                  <div className="mt-1">{story.outcome}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Upcoming Events & Latest Insights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Upcoming Events */}
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  Events &amp; Activities
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-brand-primary">
                  Upcoming Programmes
                </h2>
              </div>
              <Link href="/events" className="text-sm font-semibold text-brand-primary hover:text-brand-accent">
                View All →
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {upcomingEvents.map((evt) => (
                <div key={evt.id} className="rounded-xl border border-border-subtle bg-surface p-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#526063]">
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-accent">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      {evt.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPinIcon className="h-3.5 w-3.5" />
                      {evt.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-lg font-semibold text-brand-primary">{evt.title}</h3>
                  <p className="mt-1.5 text-sm text-[#526063]">{evt.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Insights & Publications */}
          <div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  Insight &amp; Governance
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-brand-primary">
                  Publications, Blogs &amp; Policy
                </h2>
              </div>
              <Link href="/insights" className="text-sm font-semibold text-brand-primary hover:text-brand-accent">
                All Insights →
              </Link>
            </div>
            <div className="mt-6 space-y-4">
              {INSIGHTS.slice(0, 3).map((item) => (
                <div key={item.id} className="rounded-xl border border-border-subtle bg-surface p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="uppercase tracking-wider font-semibold text-brand-accent">
                      {item.kind}
                    </span>
                    <span className="text-[#526063]">{item.readTimeOrFormat}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-lg font-semibold text-brand-primary">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#526063]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Institutional FAQs (GEO-Optimised Question-Answer Content) */}
      <section aria-labelledby="faq-heading" className="border-t border-border-subtle bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
              Public Information
            </p>
            <h2 id="faq-heading" className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
              Frequently Asked Questions
            </h2>
          </div>

          <dl className="mt-10 grid gap-5 md:grid-cols-2">
            {GENERAL_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-border-subtle bg-background p-6">
                <dt className="font-semibold text-brand-primary">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#526063]">{faq.answer}</dd>
              </div>
            ))}
          </dl>

          {/* Bottom Governance & Collaboration CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-primary p-8 text-white sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <FileTextIcon className="h-7 w-7 shrink-0 text-brand-accent mt-1" />
              <div>
                <h3 className="font-editorial text-2xl font-semibold">
                  Institutional Disclosures &amp; Partnerships
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Review our CSR Policy, Board of Trustees, and audited financial statements, or connect for community partnerships.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/governance"
                className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-brand-primary hover:bg-surface-muted transition-colors"
              >
                Governance
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
