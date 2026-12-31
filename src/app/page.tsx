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
import { ArrowRightIcon, CalendarIcon, MapPinIcon } from "@/components/Icons";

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

      {/* Hero Banner (Trust Group corporate editorial style) */}
      <section className="relative bg-[#1b1b1b] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-community.jpg"
            alt="Community leaders and educators collaborating at a Trust Group Foundation learning courtyard"
            fill
            priority
            className="object-cover opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/85 via-[#090909]/60 to-[#090909]/25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#e3d8c4]">
              Trust Group Foundation
            </p>
            <h1 className="mt-3 font-editorial text-3xl font-semibold leading-tight sm:text-5xl">
              {HOME_SEO.h1}
            </h1>
            <p className="mt-3 font-editorial text-lg text-[#e3d8c4] sm:text-xl">
              {HOME_SEO.secondaryTagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#e5e2dc]">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/initiatives"
                className="inline-flex items-center gap-2 rounded bg-[#856323] px-6 py-3 text-sm font-medium text-white hover:bg-[#6d501b] transition-colors"
              >
                <span>Explore Our Initiatives</span>
                <ArrowRightIcon />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded border border-white/50 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                <span>About Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Overview */}
      <section aria-labelledby="impact-heading" className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Our Reach
              </p>
              <h2 id="impact-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
                Impact at a Glance
              </h2>
            </div>
            <Link
              href="/impact"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#856323] hover:underline"
            >
              <span>View Impact Reports</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <ImpactDashboard />
        </div>
      </section>

      {/* Core Initiatives */}
      <section aria-labelledby="initiatives-heading" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-5">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Our Initiatives
              </p>
              <h2 id="initiatives-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
                Community Development Programmes
              </h2>
              <p className="mt-2 text-sm text-[#555555]">
                Dedicated programmes across seven focus areas serving urban and rural communities in India.
              </p>
            </div>
            <Link
              href="/initiatives"
              className="inline-flex items-center gap-1.5 rounded border border-border-subtle px-4 py-2 text-sm font-medium text-[#1b1b1b] hover:border-[#856323] hover:text-[#856323]"
            >
              <span>All Initiatives</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INITIATIVES.map((item) => (
              <article
                key={item.slug}
                className="flex flex-col justify-between overflow-hidden rounded-md border border-border-subtle bg-white"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-[#f2f2ec]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#090909]">
                      <Link href={`/initiatives/${item.slug}`} className="hover:text-[#856323]">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#555555]">{item.summary}</p>
                    <p className="mt-3 text-xs text-[#444444]">
                      <span className="font-semibold">Reach:</span> {item.beneficiariesAndOutcomes.reach}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border-subtle px-5 py-3.5">
                  <Link
                    href={`/initiatives/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#856323] hover:underline"
                  >
                    <span>Read more</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stories of Change */}
      <section aria-labelledby="stories-heading" className="border-y border-border-subtle bg-[#eae8dc]/55">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Field Stories
              </p>
              <h2 id="stories-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
                Stories of Change
              </h2>
            </div>
            <Link
              href="/impact#stories-of-change"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#856323] hover:underline"
            >
              <span>View All Stories</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {STORIES.slice(0, 2).map((story) => (
              <blockquote
                key={story.id}
                className="flex flex-col justify-between rounded-md border border-border-subtle bg-white p-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                    {story.initiative}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#090909]">
                    {story.headline}
                  </h3>
                  <p className="mt-3 text-sm italic leading-relaxed text-[#333333]">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-border-subtle pt-4 text-xs text-[#555555]">
                  <div className="font-semibold text-[#090909]">
                    {story.name} — {story.location}
                  </div>
                  <div className="mt-1">{story.outcome}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events & Insights */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                    Events &amp; Activities
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#090909]">
                    Upcoming Programmes
                  </h2>
                </div>
                <Link href="/events" className="text-sm font-medium text-[#856323] hover:underline">
                  View all →
                </Link>
              </div>
              <div className="mt-5 divide-y divide-border-subtle border border-border-subtle rounded-md bg-white">
                {upcomingEvents.map((evt) => (
                  <div key={evt.id} className="p-5">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#555555]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#856323]">
                        <CalendarIcon className="h-3.5 w-3.5" />
                        {evt.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPinIcon className="h-3.5 w-3.5" />
                        {evt.location}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#090909]">{evt.title}</h3>
                    <p className="mt-1 text-sm text-[#555555]">{evt.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                    Insights &amp; Reports
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#090909]">
                    Publications &amp; Field Notes
                  </h2>
                </div>
                <Link href="/insights" className="text-sm font-medium text-[#856323] hover:underline">
                  All insights →
                </Link>
              </div>
              <div className="mt-5 divide-y divide-border-subtle border border-border-subtle rounded-md bg-white">
                {INSIGHTS.slice(0, 3).map((item) => (
                  <article key={item.id} className="p-5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="uppercase tracking-wider font-semibold text-[#856323]">
                        {item.kind}
                      </span>
                      <span className="text-[#555555]">{item.readTimeOrFormat}</span>
                    </div>
                    <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#090909]">
                      <Link href={`/insights/${item.slug}`} className="hover:text-[#856323]">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-[#555555]">{item.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Governance Strip */}
      <section aria-labelledby="faq-heading" className="border-t border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
              Common Questions
            </p>
            <h2 id="faq-heading" className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion faqs={GENERAL_FAQS} />

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-md border border-border-subtle bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-editorial text-xl font-semibold text-[#090909]">
                Governance, Disclosures &amp; Partnerships
              </h3>
              <p className="mt-1 text-sm text-[#555555]">
                Read our CSR Policy, Board of Trustees profiles, and financial disclosures, or write to us for programme collaborations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/governance"
                className="rounded border border-border-subtle px-4 py-2 text-sm font-medium text-[#1b1b1b] hover:border-[#856323] hover:text-[#856323]"
              >
                Governance
              </Link>
              <Link
                href="/contact"
                className="rounded bg-[#856323] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d501b]"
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
