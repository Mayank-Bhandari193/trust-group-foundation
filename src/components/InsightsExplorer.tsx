"use client";

import Link from "next/link";
import { useState } from "react";
import { INSIGHTS, type InsightItem } from "@/data/foundation";
import { FileTextIcon } from "./Icons";

const TABS: { id: "all" | InsightItem["kind"]; label: string }[] = [
  { id: "all", label: "All Insights" },
  { id: "publication", label: "Publications" },
  { id: "blog", label: "Blogs" },
  { id: "newsletter", label: "News Letter" },
  { id: "policy", label: "Policy & Recommendation" },
];

export function InsightsExplorer() {
  const [activeTab, setActiveTab] = useState<"all" | InsightItem["kind"]>("all");

  const items = activeTab === "all" ? INSIGHTS : INSIGHTS.filter((i) => i.kind === activeTab);
  const lead = INSIGHTS[0];

  return (
    <div className="space-y-10">
      {/* Featured Publication */}
      <article className="grid gap-6 rounded-md bg-[#1b1b1b] p-7 text-white lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8 space-y-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#e3d8c4]">
            Featured Publication • {lead.date}
          </span>
          <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">{lead.title}</h2>
          <p className="text-sm leading-relaxed text-[#cfccc5]">{lead.summary}</p>
          <p className="text-xs text-[#9e9b93]">
            {lead.author} • {lead.readTimeOrFormat}
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <Link
            href={`/insights/${lead.slug}`}
            className="rounded bg-[#856323] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#6d501b] transition-colors"
          >
            Read Full Report →
          </Link>
        </div>
      </article>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border-subtle pb-4">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded px-4 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#856323] text-white"
                  : "border border-border-subtle bg-[#f9f4ee] text-[#1b1b1b] hover:border-[#856323]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-md border border-border-subtle bg-white p-6"
          >
            <div className="flex items-start gap-4">
              <div className="rounded bg-[#f9f4ee] p-2.5 text-[#856323]">
                <FileTextIcon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#856323]">
                  <span>{item.kind}</span>
                  <span className="text-[#666666]">• {item.date}</span>
                </div>
                <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#090909]">
                  <Link href={`/insights/${item.slug}`} className="hover:text-[#856323] transition-colors">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#444444]">{item.summary}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
              <span className="text-[#666666]">
                {item.author} • {item.readTimeOrFormat}
              </span>
              <Link
                href={`/insights/${item.slug}`}
                className="font-semibold text-[#856323] hover:underline"
              >
                Read Article →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
