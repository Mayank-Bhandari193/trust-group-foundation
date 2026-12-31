import { GovernanceDisclosures } from "@/components/GovernanceDisclosures";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SITE_CONFIG } from "@/data/foundation";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Financial Statements & Statutory Disclosures — TGF",
  description:
    "Browse Trust Group Foundation's audited financial statements, CSR-2 compliance summaries, and safeguarding policies.",
  path: "/governance/disclosures",
  keywords: ["Trust Group Foundation disclosures", "audited financial statements NGO", "Form CSR-2"],
});

export default function DisclosuresPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Governance & Disclosures", path: "/governance" },
          { name: "Financial Statements & Disclosures", path: "/governance/disclosures" },
        ])}
      />

      <PageHeader
        eyebrow="Governance & Disclosures • Statutory Archive"
        title="Financial Statements & Disclosures"
        description="Filter by document category or open any disclosure below to view its full summary."
        breadcrumbs={[
          { label: "Governance & Disclosures", href: "/governance" },
          { label: "Financial Statements & Disclosures" },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <GovernanceDisclosures />
        <p className="text-xs text-[#666666]">{SITE_CONFIG.verificationNotice}</p>
      </div>
    </>
  );
}
