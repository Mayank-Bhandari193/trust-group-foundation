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

      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
                <Link href="/" className="hover:text-[#856323]">
                  Home
                </Link>
                <span>/</span>
                <span className="font-medium text-[#1b1b1b]">Events &amp; Activities</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Events &amp; Activities
              </p>
              <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
                Community Calendar &amp; Field Gatherings
              </h1>
              <p className="mt-3 text-base text-[#444444]">
                Upcoming policy roundtables, women&apos;s enterprise melas, and preventive health camps across India.
              </p>
            </div>

            {spotlight && (
              <div className="lg:col-span-6 rounded-md border border-border-subtle bg-white p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                  Next Featured Event
                </span>
                <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#090909]">
                  {spotlight.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#555555]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#856323]">
                    <CalendarIcon className="h-4 w-4" />
                    {spotlight.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPinIcon className="h-4 w-4" />
                    {spotlight.location}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#444444]">{spotlight.summary}</p>
                <Link
                  href="/contact#enquiries"
                  className="mt-4 inline-block rounded bg-[#856323] px-4 py-2 text-xs font-medium text-white hover:bg-[#6d501b]"
                >
                  Request Invitation / Participate →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <section id="upcoming" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Schedule</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Upcoming Events &amp; Programmes
          </h2>
          <div className="mt-6 space-y-4">
            {upcoming.map((evt) => (
              <article
                key={evt.id}
                className="grid gap-6 rounded-md border border-border-subtle bg-white p-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-border-subtle pb-4 md:pb-0 md:pr-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                    {evt.category}
                  </span>
                  <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#090909]">
                    <CalendarIcon className="h-4 w-4 text-[#856323]" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-[#555555]">
                    <MapPinIcon className="h-4 w-4" />
                    <span>{evt.location}</span>
                  </div>
                </div>
                <div className="md:col-span-6">
                  <h3 className="font-editorial text-xl font-semibold text-[#090909]">{evt.title}</h3>
                  <p className="mt-2 text-sm text-[#444444]">{evt.summary}</p>
                  <Link
                    href={`/initiatives/${evt.relatedInitiativeSlug}`}
                    className="mt-3 inline-block text-xs font-semibold text-[#856323] hover:underline"
                  >
                    Explore Related Initiative →
                  </Link>
                </div>
                <div className="md:col-span-3 flex flex-col items-start md:items-end justify-center gap-2">
                  <p className="text-xs text-[#555555] md:text-right">{evt.registrationNote}</p>
                  <Link
                    href="/contact#enquiries"
                    className="rounded bg-[#1b1b1b] px-4 py-2 text-xs font-medium text-white hover:bg-[#856323] transition-colors"
                  >
                    Register / Enquire
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="highlights" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Archive</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Event Highlights &amp; Photo Gallery
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {past.map((evt) => (
              <article
                key={evt.id}
                className="overflow-hidden rounded-md border border-border-subtle bg-white"
              >
                <div className="relative aspect-video bg-[#f2f2ec]">
                  <Image
                    src={PAST_EVENT_IMAGES[evt.id] || "/images/hero-community.jpg"}
                    alt={evt.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#555555]">
                    <span className="font-semibold text-[#856323]">{evt.date}</span>
                    <span>•</span>
                    <span>{evt.location}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-[#090909]">{evt.title}</h3>
                  <p className="mt-2 text-sm text-[#444444]">{evt.summary}</p>
                  <Link
                    href={`/initiatives/${evt.relatedInitiativeSlug}`}
                    className="mt-3 inline-block text-xs font-semibold text-[#856323] hover:underline"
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
