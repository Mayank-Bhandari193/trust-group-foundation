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
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-5">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#856323] text-white"
                  : "border border-border-subtle bg-[#f9f4ee] text-[#1b1b1b] hover:border-[#856323]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Initiative Cards */}
      <div className="grid gap-7 md:grid-cols-2">
        {filtered.map((item) => (
          <article
            key={item.slug}
            className="flex flex-col justify-between overflow-hidden rounded-md border border-border-subtle bg-white"
          >
            <div>
              <div className="relative aspect-[16/9] bg-[#f2f2ec]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6 pb-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
                  {item.category}
                </p>
                <h2 className="mt-1.5 font-editorial text-2xl font-semibold text-[#090909]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">{item.summary}</p>
                <div className="mt-4 space-y-1.5 border-t border-border-subtle pt-4 text-xs text-[#444444]">
                  <div>
                    <span className="font-semibold text-[#090909]">Target Group:</span>{" "}
                    {item.beneficiariesAndOutcomes.targetGroup}
                  </div>
                  <div>
                    <span className="font-semibold text-[#090909]">Coverage:</span>{" "}
                    {item.geographicalCoverage.join(" • ")}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border-subtle px-6 py-4">
              <Link
                href={`/initiatives/${item.slug}`}
                className="inline-flex items-center gap-2 rounded bg-[#1b1b1b] px-4 py-2 text-sm font-medium text-white hover:bg-[#856323] transition-colors"
              >
                <span>Read Initiative Details</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
