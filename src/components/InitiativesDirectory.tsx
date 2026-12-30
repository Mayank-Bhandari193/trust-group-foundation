"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { INITIATIVES } from "@/data/foundation";
import { ArrowRightIcon } from "./Icons";

const CATEGORIES = [
  "All",
  "Livelihoods & Leadership",
  "Economic Resilience",
  "Citizen Education",
  "Foundational Learning",
  "Preventive Health",
  "Water & Resilience",
  "Heritage & Arts",
];

export function InitiativesDirectory() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === selected);

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-5">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-brand-primary text-white shadow-sm"
                  : "border border-border-subtle bg-surface text-[#394649] hover:bg-surface-muted"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Alternating Showcase + Cards */}
      <div className="grid gap-7 md:grid-cols-2">
        {filtered.map((item) => {
          const index = INITIATIVES.findIndex((i) => i.slug === item.slug) + 1;
          return (
            <article
              key={item.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-surface-muted">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    Initiative 0{index} • {item.category}
                  </span>
                </div>
                <div className="p-7 pb-4">
                  <h2 className="font-editorial text-2xl font-semibold text-brand-primary">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#526063]">{item.summary}</p>
                  <div className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs text-[#394649]">
                    <div>
                      <span className="font-semibold text-brand-primary">Target Group:</span>{" "}
                      {item.beneficiariesAndOutcomes.targetGroup}
                    </div>
                    <div>
                      <span className="font-semibold text-brand-primary">Coverage:</span>{" "}
                      {item.geographicalCoverage.join(" • ")}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-7 pb-7 pt-2">
                <Link
                  href={`/initiatives/${item.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary transition-colors"
                >
                  <span>View Initiative Landing Page</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
