import Image from "next/image";
import Link from "next/link";
import { TRUSTEES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Trust Group Foundation's story, vision, mission, leadership, and community-first development approach.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#666666]">
                <Link href="/" className="hover:text-[#856323]">
                  Home
                </Link>
                <span>/</span>
                <span className="font-medium text-[#1b1b1b]">About Us</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                About Trust Group Foundation
              </p>
              <h1 className="font-editorial text-3xl font-semibold leading-tight text-[#090909] sm:text-4xl">
                Working with Communities for Long-Term Social Progress
              </h1>
              <p className="text-base leading-relaxed text-[#444444]">
                Trust Group Foundation works independently across India on education, women&apos;s livelihoods, financial literacy, preventive healthcare, rural resilience, and cultural preservation.
              </p>
              <div className="flex flex-wrap gap-6 pt-2 border-t border-border-subtle text-sm">
                <div>
                  <div className="font-editorial text-2xl font-semibold text-[#856323]">9 States</div>
                  <div className="text-xs text-[#555555]">Active Operations</div>
                </div>
                <div className="border-l border-border-subtle pl-6">
                  <div className="font-editorial text-2xl font-semibold text-[#856323]">55+ Partners</div>
                  <div className="text-xs text-[#555555]">NGOs &amp; Schools</div>
                </div>
                <div className="border-l border-border-subtle pl-6">
                  <div className="font-editorial text-2xl font-semibold text-[#856323]">7 Pillars</div>
                  <div className="text-xs text-[#555555]">Core Initiatives</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border-subtle">
                <Image
                  src="/images/hero-community.jpg"
                  alt="Trust Group Foundation field educators and community leaders collaborating"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        {/* Our Story */}
        <section id="story" className="grid gap-8 lg:grid-cols-12 items-start scroll-mt-28">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Our Story</p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
              Background &amp; Purpose
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#333333]">
            <p>
              Trust Group Foundation was set up as a dedicated social development trust focused on practical, measurable support for underserved households. While supported by CSR contributions, the Foundation runs separately from commercial operations.
            </p>
            <p>
              Starting with community financial literacy camps and women&apos;s self-help groups, our programmes now span seven areas across 42 districts in India.
            </p>
          </div>
        </section>

        {/* Vision & Mission */}
        <section id="vision-mission" className="grid gap-6 md:grid-cols-2 scroll-mt-28">
          <div className="rounded-md bg-[#1b1b1b] p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#e3d8c4]">Vision</p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold">
              Informed &amp; Self-Reliant Communities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#cfccc5]">
              An equitable society where women, youth, and rural families have the education, financial awareness, healthcare access, and local support needed to build secure livelihoods.
            </p>
          </div>
          <div className="rounded-md border border-border-subtle bg-[#f9f4ee] p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Mission</p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#090909]">
              Grassroots Partnerships &amp; Open Accountability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#444444]">
              To work alongside local NGOs, government schools, and gram panchayats to deliver sustainable community programmes backed by transparent governance and regular impact reviews.
            </p>
          </div>
        </section>

        {/* Leadership / Key Management */}
        <section id="leadership" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
            Leadership &amp; Key Management
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Board of Trustees
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {TRUSTEES.map((leader) => (
              <article key={leader.name} className="rounded-md border border-border-subtle bg-white p-6 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#f9f4ee] border border-border-subtle text-[#856323] font-editorial text-lg font-semibold">
                  {leader.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                    {leader.role}
                  </div>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#090909]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#666666]">{leader.credentials}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#333333]">{leader.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Our Approach */}
        <section id="approach" className="rounded-md border border-border-subtle bg-[#f9f4ee] p-8 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Our Approach</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            How We Work on the Ground
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "1. Local Needs Assessment",
                text: "Programmes begin with Gram Sabha, school, and SHG discussions so community priorities guide field activities.",
              },
              {
                title: "2. Grassroots Partner Network",
                text: "We work with vetted local NGOs, teachers, and community health workers who know regional needs firsthand.",
              },
              {
                title: "3. Regular Outcome Reviews",
                text: "Progress is tracked against clear baseline and endline indicators and shared in our annual reports.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-md border border-border-subtle bg-white p-5">
                <h3 className="font-editorial text-lg font-semibold text-[#090909]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555555]">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
