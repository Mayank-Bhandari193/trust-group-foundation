import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        eyebrow="Section 01 • About Us"
        title="An Independent Voice for Grassroots Social Progress"
        description="Trust Group Foundation exists to strengthen community self-reliance through transparent, non-commercial social development programmes."
        breadcrumbs={[{ label: "About Us" }]}
      />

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

        {/* Vision & Mission */}
        <section id="vision-mission" className="grid gap-6 md:grid-cols-2 scroll-mt-28">
          <div className="rounded-2xl border border-border-subtle bg-surface p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Vision</p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold text-brand-primary">
              Dignified, Informed &amp; Resilient Communities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526063]">
              An equitable society where every household—especially women, youth, and rural families—possesses the knowledge, skills, health awareness, and local institutional support to thrive with dignity.
            </p>
          </div>
          <div className="rounded-2xl border border-border-subtle bg-surface p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Mission</p>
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
              <article key={leader.name} className="rounded-2xl border border-border-subtle bg-surface p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  {leader.role}
                </div>
                <h3 className="mt-1.5 font-editorial text-xl font-semibold text-brand-primary">
                  {leader.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#526063]">{leader.credentials}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#394649]">{leader.bio}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Our Approach */}
        <section id="approach" className="rounded-2xl border border-border-subtle bg-surface-muted/60 p-8 sm:p-10 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">04 / Our Approach</p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-brand-primary">
            How We Work on the Ground
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Participatory Needs Mapping",
                text: "Every initiative begins with Gram Sabha, school, or SHG consultations so local priorities shape programme design.",
              },
              {
                title: "Grassroots Partner Network",
                text: "We collaborate with vetted CSR-1 compliant NGOs and district institutions rather than creating parallel silos.",
              },
              {
                title: "Outcome Audits & Open Reporting",
                text: "Baseline and endline metrics are tracked independently and published openly in our Annual Impact Reports.",
              },
            ].map((step) => (
              <div key={step.title} className="rounded-xl border border-border-subtle bg-surface p-5">
                <CheckCircleIcon className="h-5 w-5 text-brand-accent" />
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
