import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { EVENTS } from "@/data/foundation";
import { buildEventSchema, buildPageMetadata } from "@/lib/seo";
import { CalendarIcon, MapPinIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Events & Activities",
  description:
    "Explore upcoming Trust Group Foundation community programmes, workshops, roundtables, and past event highlights.",
  path: "/events",
});

const PAST_EVENT_IMAGES: Record<string, string> = {
  "evt-4": "/images/hero-community.jpg",
  "evt-5": "/images/education-stem.jpg",
};

export default function EventsPage() {
  const upcoming = EVENTS.filter((e) => e.status === "upcoming");
  const past = EVENTS.filter((e) => e.status === "past");
  const spotlight = upcoming[0];

  return (
    <>
      {upcoming.map((evt) => (
        <JsonLd key={evt.id} data={buildEventSchema(evt)} />
      ))}

      {/* PAGE 3 STYLE: Featured Next-Event Spotlight Banner */}
      <section className="border-b border-border-subtle bg-brand-primary text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs text-white/70 mb-4">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <span>/</span>
                <span className="text-white">Events &amp; Activities</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Page 03 • Events &amp; Activities
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-semibold sm:text-5xl">
                Community Calendar &amp; Field Gatherings
              </h1>
              <p className="mt-4 text-base text-white/85">
                Join upcoming policy roundtables, women&apos;s enterprise melas, and preventive health camps across India.
              </p>
            </div>

            {spotlight && (
              <div className="lg:col-span-6 rounded-2xl border border-white/20 bg-white/10 p-6 sm:p-7 backdrop-blur-sm">
                <span className="inline-block rounded-full bg-brand-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Next Featured Event
                </span>
                <h2 className="mt-3 font-editorial text-2xl font-semibold text-white">
                  {spotlight.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-white/85">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-brand-accent">
                    <CalendarIcon className="h-4 w-4" />
                    {spotlight.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="h-4 w-4" />
                    {spotlight.location}
                  </span>
                </div>
                <p className="mt-3 text-sm text-white/80">{spotlight.summary}</p>
                <Link
                  href="/contact#enquiries"
                  className="mt-5 inline-block rounded-lg bg-white px-4 py-2 text-xs font-semibold text-brand-primary hover:bg-surface-muted"
                >
                  Request Invitation / Participate →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <section id="upcoming" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Schedule</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Upcoming Events &amp; Programmes
          </h2>
          <div className="mt-8 space-y-4">
            {upcoming.map((evt) => (
              <article
                key={evt.id}
                className="grid gap-6 rounded-2xl border border-border-subtle bg-surface p-6 md:grid-cols-12 md:items-center shadow-sm"
              >
                <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-border-subtle pb-4 md:pb-0 md:pr-6">
                  <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary">
                    {evt.category}
                  </span>
                  <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-accent">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-[#526063]">
                    <MapPinIcon className="h-4 w-4" />
                    <span>{evt.location}</span>
                  </div>
                </div>
                <div className="md:col-span-6">
                  <h3 className="font-editorial text-xl font-semibold text-brand-primary">{evt.title}</h3>
                  <p className="mt-2 text-sm text-[#394649]">{evt.summary}</p>
                  <Link
                    href={`/initiatives/${evt.relatedInitiativeSlug}`}
                    className="mt-3 inline-block text-xs font-semibold text-brand-primary hover:text-brand-accent"
                  >
                    Explore Related Initiative →
                  </Link>
                </div>
                <div className="md:col-span-3 flex flex-col items-start md:items-end justify-center gap-2">
                  <p className="text-xs text-[#526063] md:text-right">{evt.registrationNote}</p>
                  <Link
                    href="/contact#enquiries"
                    className="rounded-lg bg-brand-primary px-4 py-2 text-xs font-semibold text-white hover:bg-brand-secondary"
                  >
                    Register / Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="highlights" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Archive</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Event Highlights &amp; Photo Gallery
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {past.map((evt) => (
              <article
                key={evt.id}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm"
              >
                <div className="relative aspect-video bg-surface-muted">
                  <Image
                    src={PAST_EVENT_IMAGES[evt.id] || "/images/hero-community.jpg"}
                    alt={evt.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-brand-primary/90 px-3 py-1 text-[11px] font-semibold text-white">
                    Concluded Highlights
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#526063]">
                    <span className="font-semibold text-brand-accent">{evt.date}</span>
                    <span>•</span>
                    <span>{evt.location}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-brand-primary">{evt.title}</h3>
                  <p className="mt-2 text-sm text-[#394649]">{evt.summary}</p>
                  <Link
                    href={`/initiatives/${evt.relatedInitiativeSlug}`}
                    className="mt-3 inline-block text-xs font-semibold text-brand-primary hover:text-brand-accent"
                  >
                    Explore Related Initiative →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
