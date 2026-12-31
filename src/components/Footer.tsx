import Link from "next/link";
import { SITE_CONFIG } from "@/data/foundation";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { MapPinIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#1b1b1b] text-[#e5e2dc]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Foundation Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-[#856323] text-white font-editorial text-sm font-bold">
                TGF
              </div>
              <span className="font-editorial text-lg font-semibold text-white">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-[#b8b5ae]">{SITE_CONFIG.description}</p>
            <p className="text-xs leading-relaxed text-[#9e9b93] border-t border-white/10 pt-3">
              {SITE_CONFIG.registrationNote}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e3d8c4]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#cfccc5]">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white hover:underline underline-offset-4">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Initiatives */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e3d8c4]">
              Our Initiatives
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#cfccc5]">
              {MAIN_NAVIGATION[1].subItems.map((sub) => (
                <li key={sub.href}>
                  <Link href={sub.href} className="hover:text-white hover:underline underline-offset-4">
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Registered Office */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#e3d8c4]">
              Registered Office
            </h3>
            <div className="flex items-start gap-2 text-sm text-[#cfccc5]">
              <MapPinIcon className="h-4 w-4 shrink-0 text-[#e3d8c4] mt-1" />
              <address className="not-italic leading-relaxed">
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                <br />
                {SITE_CONFIG.address.country}
              </address>
            </div>
            <div className="text-sm text-[#cfccc5] space-y-1">
              <p>
                Email:{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="underline hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p>
                Careers:{" "}
                <a href={`mailto:${SITE_CONFIG.careersEmail}`} className="underline hover:text-white">
                  {SITE_CONFIG.careersEmail}
                </a>
              </p>
              <p>Phone: {SITE_CONFIG.phone}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {SITE_CONFIG.socialHandles.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded border border-white/20 px-2.5 py-1 text-xs text-[#cfccc5] hover:border-[#856323] hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#9e9b93] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Social Development, Education &amp; Community Welfare Initiatives across India.</p>
        </div>
      </div>
    </footer>
  );
}
