"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/foundation";
import { ChevronDownIcon, CloseIcon, MenuIcon, ShieldCheckIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-surface/95 backdrop-blur">
      {/* Institutional Credibility Top Strip */}
      <div className="bg-brand-primary text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-brand-accent" />
            <span>Independent Social Development &amp; CSR Institution — Non-Commercial Digital Platform</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-white/80">
            <Link href="/governance#disclosures" className="hover:text-white transition-colors">
              CSR Disclosures
            </Link>
            <span aria-hidden="true">•</span>
            <Link href="/impact#reports" className="hover:text-white transition-colors">
              Annual Impact Report
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary text-white font-editorial text-lg font-semibold tracking-tight group-hover:bg-brand-secondary transition-colors">
            TGF
          </div>
          <div>
            <span className="block font-editorial text-lg font-semibold leading-tight text-brand-primary">
              {SITE_CONFIG.name}
            </span>
            <span className="block text-[11px] uppercase tracking-wider text-[#526063]">
              Social Impact &amp; Transparency
            </span>
          </div>
        </Link>

        {/* Desktop 8-Section Navigation */}
        <nav aria-label="Main Website Navigation" className="hidden lg:flex items-center gap-0.5">
          {MAIN_NAVIGATION.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-2 text-[12px] xl:text-[13px] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-brand-primary text-white font-semibold"
                      : "text-foreground/85 hover:bg-surface-muted hover:text-brand-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon className="h-3 w-3 opacity-60" />
                </Link>

                {isOpen && (
                  <div className="absolute left-0 top-full w-72 pt-1.5 z-50">
                    <div className="rounded-xl border border-border-subtle bg-surface p-2 shadow-lg">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg px-3 py-2 text-sm text-foreground/90 hover:bg-surface-muted hover:text-brand-primary transition-colors"
                        >
                          <div className="font-medium">{sub.label}</div>
                          {sub.description && (
                            <div className="mt-0.5 text-xs text-[#526063]">{sub.description}</div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-border-subtle p-2 text-brand-primary hover:bg-surface-muted"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-border-subtle bg-surface max-h-[80vh] overflow-y-auto px-4 py-4 sm:px-6"
        >
          <div className="space-y-3">
            {MAIN_NAVIGATION.map((item) => (
              <div key={item.label} className="rounded-lg border border-border-subtle/70 p-3">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-semibold text-brand-primary"
                >
                  {item.label}
                </Link>
                <div className="mt-2 grid gap-1.5 pl-2 border-l-2 border-brand-accent/40">
                  {item.subItems.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-[#526063] hover:text-brand-primary py-0.5"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
