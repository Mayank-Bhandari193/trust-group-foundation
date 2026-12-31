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
  const [selected, setSelected] = useState<InsightItem | null>(null);

  const items = activeTab === "all" ? INSIGHTS : INSIGHTS.filter((i) => i.kind === activeTab);
  const lead = INSIGHTS[0];

  return (
    <div className="space-y-12">
      {/* Featured Editorial Lead Publication */}
      <article className="grid gap-8 rounded-2xl border border-brand-primary/20 bg-brand-primary p-8 text-white lg:grid-cols-12 lg:items-center shadow-lg">
        <div className="lg:col-span-8 space-y-3">
          <span className="inline-block rounded-full bg-brand-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            Featured Publication • {lead.date}
          </span>
          <h2 className="font-editorial text-2xl font-semibold sm:text-3xl">{lead.title}</h2>
          <p className="text-sm leading-relaxed text-white/85">{lead.summary}</p>
          <p className="text-xs text-white/70">
            Authored by {lead.author} • {lead.readTimeOrFormat}
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
          <Link
            href={`/insights/${lead.slug}`}
            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-primary hover:bg-surface-muted transition-colors"
          >
            Read Full Report →
          </Link>
          <button
            type="button"
            onClick={() => setSelected(lead)}
            className="rounded-xl border border-white/30 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Quick Summary
          </button>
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
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-brand-primary text-white"
                  : "border border-border-subtle bg-surface text-[#394649] hover:bg-surface-muted"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-surface-muted p-3 text-brand-accent">
                <FileTextIcon className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-accent">
                  <span>{item.kind}</span>
                  <span className="text-[#526063]">• {item.date}</span>
                </div>
                <h3 className="mt-1.5 font-editorial text-xl font-semibold text-brand-primary">
                  <Link href={`/insights/${item.slug}`} className="hover:text-brand-accent transition-colors">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#394649]">{item.summary}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4 text-xs">
              <span className="font-medium text-[#526063]">
                {item.author} • {item.readTimeOrFormat}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="font-medium text-[#526063] hover:text-brand-primary"
                >
                  Preview
                </button>
                <Link
                  href={`/insights/${item.slug}`}
                  className="font-semibold text-brand-primary hover:text-brand-accent"
                >
                  Read Article →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-xl w-full rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              {selected.kind} • {selected.date} • {selected.readTimeOrFormat}
            </div>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-brand-primary">
              {selected.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-[#526063]">By {selected.author}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#394649]">{selected.summary}</p>
            <div className="mt-4 rounded-xl bg-surface-muted p-4 text-xs leading-relaxed text-[#526063]">
              CMS Document Slot: Full rich-text article body and downloadable PDF attachment populate directly from the Foundation CMS.
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
              >
                Close Reader
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
