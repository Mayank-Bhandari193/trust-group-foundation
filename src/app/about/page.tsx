import Image from "next/image";
import Link from "next/link";
import { TRUSTEES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { CheckCircleIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Trust Group Foundation's story, vision, mission, leadership, and community-first development approach.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* PAGE 1 STYLE: Warm Ivory Editorial Split Hero */}
      <section className="border-b border-border-subtle bg-surface-muted/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#526063]">
                <Link href="/" className="hover:text-brand-primary">
                  Home
                </Link>
                <span>/</span>
                <span className="font-semibold text-brand-primary">About Us</span>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Page 01 • Institutional Identity
              </p>
              <h1 className="font-editorial text-4xl font-semibold leading-tight text-brand-primary sm:text-5xl">
                An Independent Voice for Grassroots Social Progress
              </h1>
              <p className="text-base leading-relaxed text-[#394649]">
                Trust Group Foundation operates autonomously from commercial financial activities—dedicated solely to inclusive education, women&apos;s livelihoods, preventive healthcare, and transparent civic impact.
              </p>
              <div className="flex flex-wrap gap-6 pt-2 text-sm">
                <div>
                  <div className="font-editorial text-2xl font-semibold text-brand-primary">9 States</div>
                  <div className="text-xs text-[#526063]">Active Operations</div>
                </div>
                <div className="border-l border-border-subtle pl-6">
                  <div className="font-editorial text-2xl font-semibold text-brand-primary">55+ Partners</div>
                  <div className="text-xs text-[#526063]">Grassroots NGOs &amp; Schools</div>
                </div>
                <div className="border-l border-border-subtle pl-6">
                  <div className="font-editorial text-2xl font-semibold text-brand-primary">7 Pillars</div>
                  <div className="text-xs text-[#526063]">Dedicated Programmes</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border-subtle shadow-lg">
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

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        {/* Our Story */}
        <section id="story" className="grid gap-8 lg:grid-cols-12 items-start scroll-mt-28">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">01 / Our Story</p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-brand-primary">
              Origins &amp; Institutional Purpose
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#394649]">
            <p>
              Trust Group Foundation was established with a clear mandate: to create an independent, accountable civic institution focused solely on long-term community well-being. While supported through corporate social responsibility commitments, the Foundation operates autonomously from commercial operations.
            </p>
            <p>
              Starting with community financial literacy camps and women&apos;s self-help collectives, our work has grown into seven integrated pillars spanning education, preventive healthcare, rural water security, and cultural preservation across 42 districts.
            </p>
          </div>
        </section>

        {/* Vision & Mission Contrasting Split */}
        <section id="vision-mission" className="grid gap-6 md:grid-cols-2 scroll-mt-28">
          <div className="rounded-2xl bg-brand-primary p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">02 / Vision</p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold">
              Dignified, Informed &amp; Resilient Communities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              An equitable society where every household—especially women, youth, and rural families—possesses the knowledge, skills, health awareness, and local institutional support to thrive with dignity.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">02 / Mission</p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold text-brand-primary">
              Evidence-Led &amp; Community-Owned Action
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526063]">
              To co-design scalable programmes with grassroots organisations, public schools, and local panchayats while upholding the highest standards of governance, financial disclosure, and measurable outcome tracking.
            </p>
          </div>
        </section>

        {/* Leadership / Key Management */}
        <section id="leadership" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            03 / Leadership &amp; Key Management
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-brand-primary">
            Verified Credentials &amp; Stewardship
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TRUSTEES.map((leader) => (
              <article key={leader.name} className="rounded-2xl border border-border-subtle bg-surface p-6 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-muted text-brand-primary font-editorial text-lg font-semibold">
                  {leader.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                    {leader.role}
                  </div>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-brand-primary">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#526063]">{leader.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#394649]">{leader.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Our Approach */}
        <section id="approach" className="rounded-2xl border border-border-subtle bg-surface p-8 sm:p-10 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">04 / Our Approach</p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-brand-primary">
            3-Step Ground Execution Model
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                num: "Step 01",
                title: "Participatory Needs Mapping",
                text: "Every initiative begins with Gram Sabha, school, or SHG consultations so local priorities shape programme design.",
              },
              {
                num: "Step 02",
                title: "Grassroots Partner Network",
                text: "We collaborate with vetted CSR-1 compliant NGOs and district institutions rather than creating parallel silos.",
              },
              {
                num: "Step 03",
                title: "Outcome Audits & Open Reporting",
                text: "Baseline and endline metrics are tracked independently and published openly in our Annual Impact Reports.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-xl border border-border-subtle bg-background p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">{step.num}</span>
                  <CheckCircleIcon className="h-5 w-5 text-brand-primary" />
                </div>
                <h3 className="mt-3 font-editorial text-lg font-semibold text-brand-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526063]">{step.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
