"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/foundation";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-white">
      {/* Slim Utility Top Bar (Trust Group style) */}
      <div className="bg-[#1b1b1b] text-[#e3d8c4] text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <span>Trust Group Foundation • Social Development &amp; CSR Initiatives</span>
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/governance#disclosures" className="hover:text-white transition-colors">
              Disclosures
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/impact#reports" className="hover:text-white transition-colors">
              Impact Reports
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <div className="flex h-9 w-9 items-center justify-center rounded bg-[#856323] text-white font-editorial text-sm font-bold tracking-wider">
            TGF
          </div>
          <div>
            <span className="block font-editorial text-lg font-semibold leading-tight text-[#090909]">
              {SITE_CONFIG.name}
            </span>
            <span className="block text-[11px] tracking-wide text-[#666666]">
              India
            </span>
          </div>
        </Link>

        {/* Desktop 8-Section Navigation */}
        <nav aria-label="Main Website Navigation" className="hidden lg:flex items-center gap-1">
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
                  className={`inline-flex items-center gap-1 border-b-2 px-2 py-2 text-[13px] whitespace-nowrap transition-colors ${
                    isActive
                      ? "border-[#856323] font-semibold text-[#856323]"
                      : "border-transparent font-medium text-[#1b1b1b] hover:text-[#856323]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDownIcon className="h-3 w-3 opacity-60" />
                </Link>

                {isOpen && (
                  <div className="absolute left-0 top-full w-64 pt-1 z-50">
                    <div className="rounded border border-border-subtle bg-white py-1.5 shadow-md">
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-sm text-[#1b1b1b] hover:bg-[#f9f4ee] hover:text-[#856323] transition-colors"
                        >
                          {sub.label}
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
          className="lg:hidden inline-flex items-center justify-center rounded border border-border-subtle p-2 text-[#1b1b1b] hover:bg-[#f9f4ee]"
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
          className="lg:hidden border-t border-border-subtle bg-white max-h-[80vh] overflow-y-auto px-4 py-4 sm:px-6"
        >
          <div className="space-y-3">
            {MAIN_NAVIGATION.map((item) => (
              <div key={item.label} className="border-b border-border-subtle/70 pb-3 last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-semibold text-[#1b1b1b] hover:text-[#856323]"
                >
                  {item.label}
                </Link>
                <div className="mt-1.5 grid gap-1 pl-3 border-l border-[#856323]/40">
                  {item.subItems.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-[#555555] hover:text-[#856323] py-0.5"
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
