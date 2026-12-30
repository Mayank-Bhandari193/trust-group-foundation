import { PageHeader } from "@/components/PageHeader";
import { GovernanceDisclosures } from "@/components/GovernanceDisclosures";
import { TRUSTEES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { ShieldCheckIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Governance & Disclosures",
  description:
    "Review Trust Group Foundation's CSR Policy, Board of Trustees, and audited financial statements & statutory disclosures.",
  path: "/governance",
});

export default function GovernancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Section 07 • Governance & Disclosures"
        title="Institutional Accountability & Public Disclosures"
        description="Committed to statutory compliance, independent Board oversight, and transparent financial stewardship."
        breadcrumbs={[{ label: "Governance & Disclosures" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-16">
        <section id="csr-policy" className="rounded-2xl border border-border-subtle bg-surface p-8 shadow-sm scroll-mt-28">
          <div className="flex items-start gap-3">
            <ShieldCheckIcon className="h-6 w-6 shrink-0 text-brand-accent mt-1" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">CSR Charter</p>
              <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
                Corporate Social Responsibility (CSR) Policy
              </h2>
              <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#394649]">
                Our CSR Policy governs programme selection, due diligence of grassroots implementing partners, Schedule VII alignment, conflict-of-interest safeguards, and independent impact verification. All Foundation grants and activities are strictly separated from commercial sales or marketing.
              </p>
            </div>
          </div>
        </section>

        <section id="trustees" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Oversight</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
            Board of Trustees
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TRUSTEES.map((trustee) => (
              <article key={trustee.name} className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white font-editorial text-lg font-semibold">
                  {trustee.name
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                    {trustee.role}
                  </div>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-brand-primary">{trustee.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#526063]">{trustee.credentials}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#394649]">{trustee.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="disclosures" className="scroll-mt-28">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">Statutory Archive</p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
              Financial Statements &amp; Disclosures
            </h2>
          </div>
          <GovernanceDisclosures />
        </section>
      </div>
    </>
  );
}
