"use client";

import { useState } from "react";
import { IMPACT_METRICS } from "@/data/foundation";

interface ProgrammeBreakdown {
  id: string;
  label: string;
  beneficiaries: number;
  target: number;
  states: string;
  highlight: string;
}

const PILLAR_BREAKDOWN: ProgrammeBreakdown[] = [
  {
    id: "all",
    label: "All Programmes",
    beneficiaries: 240000,
    target: 250000,
    states: "9 States • 42 Districts",
    highlight: "62% women and adolescent girls among total direct & indirect beneficiaries.",
  },
  {
    id: "financial-literacy",
    label: "Financial & Investor Literacy",
    beneficiaries: 117000,
    target: 125000,
    states: "8 States • 1,050+ Camps",
    highlight: "78% of participants adopted formal savings or fraud-safety practices within 6 months.",
  },
  {
    id: "education-health",
    label: "Education & Preventive Health",
    beneficiaries: 83000,
    target: 90000,
    states: "6 States • 185 Schools & 210 Camps",
    highlight: "71% of remedial learners achieved grade-level numeracy; 14,500+ linked to public healthcare.",
  },
  {
    id: "livelihoods-rural",
    label: "Women SHGs & Rural Resilience",
    beneficiaries: 40000,
    target: 45000,
    states: "5 States • 420 SHGs & 68 Villages",
    highlight: "11,200+ micro-enterprises supported & 180M+ litres rainwater storage capacity restored.",
  },
];

const STATE_REACH = [
  { state: "Maharashtra", districts: 12, share: 88 },
  { state: "Rajasthan", districts: 7, share: 66 },
  { state: "Odisha", districts: 6, share: 54 },
  { state: "Madhya Pradesh", districts: 5, share: 46 },
  { state: "Uttar Pradesh & Bihar", districts: 7, share: 58 },
  { state: "Gujarat, Jharkhand & Assam", districts: 5, share: 42 },
];

export function ImpactDashboard() {
  const [selectedId, setSelectedId] = useState("all");
  const active = PILLAR_BREAKDOWN.find((p) => p.id === selectedId) ?? PILLAR_BREAKDOWN[0];
  const progressPct = Math.round((active.beneficiaries / active.target) * 100);

  return (
    <div className="space-y-6">
      {/* 4 Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="rounded-md border border-border-subtle bg-white p-5"
          >
            <div className="font-editorial text-3xl font-semibold text-[#090909]">
              {metric.value}
            </div>
            <div className="mt-1 text-sm font-semibold text-[#856323]">{metric.label}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">{metric.context}</p>
          </div>
        ))}
      </div>

      {/* Programme & State Reach Summary */}
      <div className="rounded-md border border-border-subtle bg-white p-6 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-border-subtle pb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
              Programme Footprint
            </span>
            <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#090909]">
              Reach Across States &amp; Focus Areas
            </h3>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Impact programme filter">
            {PILLAR_BREAKDOWN.map((pillar) => {
              const isSelected = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(pillar.id)}
                  className={`rounded px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-[#856323] text-white"
                      : "border border-border-subtle bg-[#f9f4ee] text-[#1b1b1b] hover:border-[#856323]"
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-md bg-[#1b1b1b] p-6 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#e3d8c4]">
                {active.states}
              </div>
              <div className="mt-2 font-editorial text-4xl font-semibold">
                {active.beneficiaries.toLocaleString("en-IN")}+
              </div>
              <div className="mt-1 text-xs text-[#cfccc5]">
                Reached against annual target of {active.target.toLocaleString("en-IN")}
              </div>

              <div className="mt-5">
                <div className="flex justify-between text-xs text-[#e5e2dc] mb-1.5">
                  <span>Annual Progress</span>
                  <span>{progressPct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded bg-white/15">
                  <div
                    className="h-full bg-[#856323] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#e5e2dc]">
              {active.highlight}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#666666]">
              <span>State-wise Presence</span>
              <span>42 Districts</span>
            </div>
            <div className="space-y-3">
              {STATE_REACH.map((row) => (
                <div key={row.state} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#090909]">{row.state}</span>
                    <span className="text-xs font-medium text-[#555555]">
                      {row.districts} Districts
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded bg-[#eae8dc]">
                    <div
                      className="h-full bg-[#856323] transition-all duration-300"
                      style={{ width: `${row.share}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
