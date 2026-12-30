import Link from "next/link";
import { SITE_CONFIG } from "@/data/foundation";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { MapPinIcon, ShieldCheckIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-brand-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Institutional Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white text-brand-primary font-editorial font-bold">
                TGF
              </div>
              <span className="font-editorial text-xl font-semibold">{SITE_CONFIG.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-white/80">{SITE_CONFIG.description}</p>
            <div className="flex items-start gap-2 rounded-lg bg-white/10 p-3 text-xs text-white/90">
              <ShieldCheckIcon className="h-4 w-4 shrink-0 text-brand-accent mt-0.5" />
              <span>{SITE_CONFIG.registrationNote}</span>
            </div>
          </div>

          {/* Column 2: Primary Sections */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Foundation Sections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white hover:underline underline-offset-4">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Initiatives */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Our 7 Initiatives
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {MAIN_NAVIGATION[1].subItems.map((sub) => (
                <li key={sub.href}>
                  <Link href={sub.href} className="hover:text-white hover:underline underline-offset-4">
                    {sub.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Registered Office & Social */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Registered Office
            </h3>
            <div className="flex items-start gap-2 text-sm text-white/85">
              <MapPinIcon className="h-4 w-4 shrink-0 text-brand-accent mt-1" />
              <address className="not-italic leading-relaxed">
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
                <br />
                {SITE_CONFIG.address.country}
              </address>
            </div>
            <div className="text-sm text-white/85 space-y-1">
              <p>
                General:{" "}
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
            <div className="flex flex-wrap gap-2 pt-1">
              {SITE_CONFIG.socialHandles.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-white/20 px-2.5 py-1 text-xs text-white/85 hover:bg-white/10 transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.name}. All rights reserved.</p>
          <p>
            Independent institutional digital property • No commercial financial products or solicitations are hosted on this website.
          </p>
        </div>
      </div>
    </footer>
  );
}
