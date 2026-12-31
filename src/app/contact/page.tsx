import Link from "next/link";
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
      <section className="border-b border-border-subtle bg-[#f9f4ee]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#666666] mb-3">
            <Link href="/" className="hover:text-[#856323]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1b1b1b]">Contact Us</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
            Contact &amp; Careers
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#090909] sm:text-4xl">
            Get in Touch with Our Team
          </h1>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <a
              href="#enquiries"
              className="rounded-md border border-border-subtle bg-white p-5 hover:border-[#856323] transition-colors"
            >
              <div className="font-editorial text-lg font-semibold text-[#090909]">
                General &amp; NGO Enquiries
              </div>
              <p className="mt-1 text-xs text-[#555555]">
                Workshop requests, school partnerships, and general queries.
              </p>
            </a>
            <a
              href="#career"
              className="rounded-md border border-border-subtle bg-white p-5 hover:border-[#856323] transition-colors"
            >
              <div className="font-editorial text-lg font-semibold text-[#090909]">
                Careers &amp; Fellowships
              </div>
              <p className="mt-1 text-xs text-[#555555]">
                Field coordinators, educators, and social impact interns.
              </p>
            </a>
            <a
              href="#location"
              className="rounded-md border border-border-subtle bg-white p-5 hover:border-[#856323] transition-colors"
            >
              <div className="font-editorial text-lg font-semibold text-[#090909]">
                Registered Office &amp; Map
              </div>
              <p className="mt-1 text-xs text-[#555555]">
                Bandra Kurla Complex, Mumbai — {SITE_CONFIG.phone}
              </p>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div id="enquiries" className="lg:col-span-7 scroll-mt-28">
            <div id="career" className="scroll-mt-28" />
            <ContactForm />
          </div>

          <aside id="location" className="lg:col-span-5 space-y-6 scroll-mt-28">
            <div className="rounded-md border border-border-subtle bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#856323]">
                <MapPinIcon className="h-4 w-4" />
                <span>Registered Office</span>
              </div>
              <address className="mt-3 not-italic text-sm leading-relaxed text-[#333333]">
                <strong className="text-[#090909]">{SITE_CONFIG.name}</strong>
                <br />
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                <br />
                {SITE_CONFIG.address.country}
              </address>
              <div className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-sm text-[#333333]">
                <p>
                  <span className="font-semibold text-[#090909]">General Enquiries:</span>{" "}
                  <a href={`mailto:${SITE_CONFIG.email}`} className="underline hover:text-[#856323]">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#090909]">Careers:</span>{" "}
                  <a href={`mailto:${SITE_CONFIG.careersEmail}`} className="underline hover:text-[#856323]">
                    {SITE_CONFIG.careersEmail}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-[#090909]">Phone:</span> {SITE_CONFIG.phone}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-md border border-border-subtle bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                  Office Location — BKC, Mumbai
                </span>
                <a
                  href="https://www.openstreetmap.org/?mlat=19.0653&mlon=72.8682#map=15/19.0653/72.8682"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#856323] hover:underline"
                >
                  Open Full Map →
                </a>
              </div>
              <div className="mt-3 overflow-hidden rounded border border-border-subtle">
                <iframe
                  title="Trust Group Foundation Office Map — Bandra Kurla Complex, Mumbai"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=72.8550%2C19.0580%2C72.8800%2C19.0730&layer=mapnik&marker=19.0653%2C72.8682"
                  className="h-56 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="rounded-md border border-border-subtle bg-white p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                Social Media
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {SITE_CONFIG.socialHandles.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-border-subtle bg-[#f9f4ee] px-4 py-2 text-sm font-medium text-[#1b1b1b] hover:border-[#856323] hover:text-[#856323] transition-colors"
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
