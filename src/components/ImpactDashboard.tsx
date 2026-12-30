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
    <div className="space-y-8">
      {/* Top 4 KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_METRICS.map((metric) => (
          <div
            key={metric.label}
            className="group rounded-2xl border border-border-subtle bg-background p-6 transition-all hover:-translate-y-0.5 hover:border-brand-accent/50 hover:shadow-md"
          >
            <div className="font-editorial text-3xl font-semibold text-brand-primary sm:text-4xl">
              {metric.value}
            </div>
            <div className="mt-1.5 text-sm font-semibold text-brand-accent">{metric.label}</div>
            <p className="mt-2 text-xs leading-relaxed text-[#526063]">{metric.context}</p>
          </div>
        ))}
      </div>

      {/* Interactive Pillar & State Reach Explorer */}
      <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
              Interactive Impact Explorer
            </span>
            <h3 className="mt-1 font-editorial text-2xl font-semibold text-brand-primary">
              Programme Reach &amp; Geographical Footprint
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-brand-primary text-white shadow-sm"
                      : "bg-surface-muted text-[#394649] hover:bg-border-subtle"
                  }`}
                >
                  {pillar.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Selected Pillar Target Progress */}
          <div className="lg:col-span-5 rounded-xl bg-brand-primary p-6 text-white flex flex-col justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                {active.states}
              </div>
              <div className="mt-3 font-editorial text-4xl font-semibold">
                {active.beneficiaries.toLocaleString("en-IN")}+
              </div>
              <div className="mt-1 text-xs text-white/75">
                Reached against FY target of {active.target.toLocaleString("en-IN")}
              </div>

              <div className="mt-5">
                <div className="flex justify-between text-xs font-medium text-white/85 mb-1.5">
                  <span>FY Target Achievement</span>
                  <span>{progressPct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-brand-accent transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-6 border-t border-white/15 pt-4 text-sm leading-relaxed text-white/90">
              {active.highlight}
            </p>
          </div>

          {/* State-wise Intensity Bars */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#526063]">
              <span>Active Regional Coverage</span>
              <span>42 Districts Total</span>
            </div>
            <div className="space-y-3.5">
              {STATE_REACH.map((row) => (
                <div key={row.state} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-brand-primary">{row.state}</span>
                    <span className="text-xs font-semibold text-[#526063]">
                      {row.districts} Districts
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-brand-secondary transition-all duration-500"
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
