import Link from "next/link";
import { GovernanceDisclosures } from "@/components/GovernanceDisclosures";
import { TRUSTEES } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Governance & Disclosures",
  description:
    "Review Trust Group Foundation's CSR Policy, Board of Trustees, and audited financial statements & statutory disclosures.",
  path: "/governance",
});

export default function GovernancePage() {
  return (
    <>
      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
            <Link href="/" className="hover:text-[#856323]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1b1b1b]">Governance &amp; Disclosures</span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Governance &amp; Disclosures
              </p>
              <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
                Accountability, Oversight &amp; Statutory Disclosures
              </h1>
              <p className="mt-3 text-base text-[#444444]">
                Board of Trustees governance, CSR policy framework, and annual financial statements.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-md border border-border-subtle bg-white p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Governance Note
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#444444]">
                All Foundation programmes are non-commercial and reviewed periodically under CSR governance guidelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        <section id="csr-policy" className="rounded-md border-l-4 border-[#856323] bg-[#f9f4ee] p-7 scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">CSR Charter</p>
          <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#090909]">
            Corporate Social Responsibility (CSR) Policy
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-[#333333]">
            Our CSR Policy governs programme selection, due diligence of grassroots implementing partners, Schedule VII alignment, conflict-of-interest safeguards, and independent impact verification. All Foundation grants and activities operate separately from commercial services.
          </p>
        </section>

        <section id="trustees" className="scroll-mt-28">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Oversight</p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Board of Trustees
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {TRUSTEES.map((trustee) => (
              <article key={trustee.name} className="rounded-md border border-border-subtle bg-white p-6 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-[#f9f4ee] border border-border-subtle text-[#856323] font-editorial text-base font-semibold">
                  {trustee.name
                    .split(" ")
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                    {trustee.role}
                  </div>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#090909]">{trustee.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#666666]">{trustee.credentials}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#333333]">{trustee.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="disclosures" className="scroll-mt-28">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">Archive</p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
              Financial Statements &amp; Disclosures
            </h2>
          </div>
          <GovernanceDisclosures />
        </section>
      </div>
    </>
  );
}
