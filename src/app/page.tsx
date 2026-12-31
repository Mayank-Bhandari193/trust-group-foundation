import Image from "next/image";
import Link from "next/link";
import {
  EVENTS,
  GENERAL_FAQS,
  HOME_SEO,
  INITIATIVES,
  INSIGHTS,
  SITE_CONFIG,
  STORIES,
} from "@/data/foundation";
import { buildFaqSchema, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ImpactDashboard } from "@/components/ImpactDashboard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowRightIcon, CalendarIcon, FileTextIcon, MapPinIcon, ShieldCheckIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: HOME_SEO.metaTitle,
  description: HOME_SEO.metaDescription,
  path: "/",
  absoluteTitle: true,
  keywords: [HOME_SEO.focusKeyword, "Trust Group Foundation", "NGO India", "CSR Foundation India"],
});

export default function HomePage() {
  const upcomingEvents = EVENTS.filter((e) => e.status === "upcoming");

  return (
    <>
      <JsonLd data={buildFaqSchema(GENERAL_FAQS)} />

      {/* 1. Editorial Hero Banner with Real Documentary Photography */}
      <section className="relative overflow-hidden bg-brand-primary text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(196,132,45,0.24),transparent_52%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-brand-accent">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>Independent Social Development &amp; CSR Institution</span>
              </div>
              <h1 className="mt-5 font-editorial text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[52px]">
                {HOME_SEO.h1}
              </h1>
              <p className="mt-3 font-editorial text-lg font-medium text-brand-accent sm:text-xl">
                {HOME_SEO.secondaryTagline}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
                {SITE_CONFIG.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/initiatives"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-accent px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#b27423] transition-colors"
                >
                  <span>Explore Our 7 Initiatives</span>
                  <ArrowRightIcon />
                </Link>
                <Link
                  href="/governance"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  <span>Governance &amp; Disclosures</span>
                </Link>
              </div>
            </div>

            {/* Hero Visual Showcase Card */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                  <Image
                    src="/images/hero-community.jpg"
                    alt="Community leaders and educators collaborating at a Trust Group Foundation learning courtyard"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/20 bg-brand-primary/85 px-4 py-3 backdrop-blur-md">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                        Grassroots Footprint
                      </div>
                      <div className="text-sm font-semibold text-white">
                        2,40,000+ Lives Touched Across 42 Districts
                      </div>
                    </div>
                    <Link
                      href="/impact"
                      className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
                    >
                      Impact Report →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Institutional Mandate Pillars Strip */}
          <div className="mt-12 grid gap-4 border-t border-white/15 pt-8 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                01 • Credibility &amp; Governance
              </div>
              <p className="mt-2 text-sm text-white/85">
                Independent Board of Trustees, audited statutory disclosures, and zero commercial solicitation.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                02 • Measurable Social Impact
              </div>
              <p className="mt-2 text-sm text-white/85">
                Structured programmes across livelihoods, literacy, STEM learning, preventive health, and water security.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                03 • Open Public Transparency
              </div>
              <p className="mt-2 text-sm text-white/85">
                Published annual impact assessments, field monographs, and community-verified beneficiary stories.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Impact Dashboard */}
      <section aria-labelledby="impact-heading" className="border-b border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                Impact Dashboard
              </p>
              <h2 id="impact-heading" className="mt-1 font-editorial text-3xl font-semibold text-brand-primary sm:text-4xl">
                Impact at a Glance
              </h2>
            </div>
            <Link
              href="/impact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-accent"
            >
              <span>Explore Detailed Impact Reports</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <ImpactDashboard />
        </div>
      </section>

      {/* 3. Featured Initiatives (All 7 Core Programmes with Photography) */}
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
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-brand-primary/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                    0{idx + 1} • {item.category}
                  </span>
                </div>
                <div className="p-6 pb-4">
                  <h3 className="font-editorial text-xl font-semibold text-brand-primary group-hover:text-brand-secondary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526063]">{item.summary}</p>
                  <div className="mt-4 rounded-lg bg-surface-muted/80 px-3 py-2 text-xs text-brand-primary">
                    <span className="font-semibold">Reach:</span> {item.beneficiariesAndOutcomes.reach}
                  </div>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <Link
                  href={`/initiatives/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary group-hover:text-brand-accent"
                >
                  <span>Read Programme Details</span>
                  <ArrowRightIcon />
                </Link>
              </div>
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
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-sm"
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
                <footer className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4 text-xs text-[#526063]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white font-editorial font-semibold">
                    {story.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-primary">
                      {story.name} — {story.location}
                    </div>
                    <div className="mt-0.5">{story.outcome}</div>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Upcoming Events & Latest Insights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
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
                <div key={evt.id} className="rounded-xl border border-border-subtle bg-surface p-5 shadow-sm">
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
                <article key={item.id} className="rounded-xl border border-border-subtle bg-surface p-5 shadow-sm">
                  <div className="flex items-center justify-between text-xs">
                    <span className="uppercase tracking-wider font-semibold text-brand-accent">
                      {item.kind}
                    </span>
                    <span className="text-[#526063]">{item.readTimeOrFormat}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-lg font-semibold text-brand-primary">
                    <Link href={`/insights/${item.slug}`} className="hover:text-brand-accent transition-colors">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm text-[#526063]">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Institutional FAQs (Interactive GEO Accordion) */}
      <section aria-labelledby="faq-heading" className="border-t border-border-subtle bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
              Public Information
            </p>
            <h2 id="faq-heading" className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion faqs={GENERAL_FAQS} />

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-primary p-8 text-white sm:flex-row sm:items-center shadow-lg">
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
