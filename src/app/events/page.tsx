import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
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

export default function EventsPage() {
  const upcoming = EVENTS.filter((e) => e.status === "upcoming");
  const past = EVENTS.filter((e) => e.status === "past");

  return (
    <>
      {upcoming.map((evt) => (
        <JsonLd key={evt.id} data={buildEventSchema(evt)} />
      ))}

      <PageHeader
        eyebrow="Section 03 • Events & Activities"
        title="Community Programmes, Roundtables & Field Highlights"
        description="Stay informed on upcoming Foundation workshops and review highlights from concluded community conclaves."
        breadcrumbs={[{ label: "Events & Activities" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* Upcoming Events */}
        <section id="upcoming" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Schedule</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Upcoming Events &amp; Programmes
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {upcoming.map((evt) => (
              <article key={evt.id} className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6">
                <div>
                  <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary">
                    {evt.category}
                  </span>
                  <h3 className="mt-4 font-editorial text-xl font-semibold text-brand-primary">{evt.title}</h3>
                  <div className="mt-3 space-y-1.5 text-xs text-[#526063]">
                    <div className="flex items-center gap-2 font-semibold text-brand-accent">
                      <CalendarIcon className="h-4 w-4" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{evt.location}</span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#394649]">{evt.summary}</p>
                </div>
                <div className="mt-5 border-t border-border-subtle pt-4">
                  <p className="text-xs text-[#526063]">{evt.registrationNote}</p>
                  <Link
                    href="/contact#enquiries"
                    className="mt-3 inline-block text-sm font-semibold text-brand-primary hover:text-brand-accent"
                  >
                    Register / Enquire →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Event Highlights & Photo Gallery */}
        <section id="highlights" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Archive</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Event Highlights &amp; Photo Gallery
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {past.map((evt) => (
              <article key={evt.id} className="rounded-2xl border border-border-subtle bg-surface p-6">
                <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-brand-primary/25 bg-surface-muted text-xs text-[#526063]">
                  CMS Event Photo Highlight • {evt.title}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#526063]">
                  <span className="font-semibold text-brand-accent">{evt.date}</span>
                  <span>•</span>
                  <span>{evt.location}</span>
                </div>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-brand-primary">{evt.title}</h3>
                <p className="mt-2 text-sm text-[#394649]">{evt.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
