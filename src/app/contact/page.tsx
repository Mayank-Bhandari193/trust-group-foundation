import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/data/foundation";
import { buildPageMetadata } from "@/lib/seo";
import { MapPinIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Reach Trust Group Foundation for general enquiries, programme partnerships, career opportunities, office address, and social handles.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Section 08 • Contact Us"
        title="Connect, Collaborate or Join Our Field Team"
        description="Submit general enquiries, school/NGO workshop requests, or career and volunteering applications."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div id="enquiries" className="lg:col-span-7 scroll-mt-28">
            <div id="career" className="scroll-mt-28" />
            <ContactForm />
          </div>

          <aside id="location" className="lg:col-span-5 space-y-6 scroll-mt-28">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                <MapPinIcon className="h-4 w-4" />
                <span>Registered Office</span>
              </div>
              <address className="mt-3 not-italic text-sm leading-relaxed text-[#394649]">
                <strong className="text-brand-primary">{SITE_CONFIG.name}</strong>
                <br />
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                <br />
                {SITE_CONFIG.address.country}
              </address>
              <div className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-sm text-[#394649]">
                <p>
                  <span className="font-semibold text-brand-primary">General Enquiries:</span>{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="underline">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-brand-primary">Careers:</span>{" "}
                  <a href={`mailto:${SITE_CONFIG.careersEmail}`} className="underline">
                    {SITE_CONFIG.careersEmail}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-brand-primary">Phone:</span> {SITE_CONFIG.phone}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  Location Map — BKC, Mumbai
                </span>
                <a
                  href="https://www.openstreetmap.org/?mlat=19.0653&mlon=72.8682#map=15/19.0653/72.8682"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-brand-primary hover:text-brand-accent"
                >
                  Open Full Map →
                </a>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle">
                <iframe
                  title="Trust Group Foundation Office Map — Bandra Kurla Complex, Mumbai"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.8550%2C19.0580%2C72.8800%2C19.0730&layer=mapnik&marker=19.0653%2C72.8682"
                  className="h-56 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                Official Social Media Handles
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SITE_CONFIG.socialHandles.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-border-subtle bg-background px-4 py-2 text-sm font-medium text-brand-primary hover:bg-surface-muted transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
