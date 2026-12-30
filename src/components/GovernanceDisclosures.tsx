"use client";

import { useState } from "react";
import { DISCLOSURES, type DisclosureDocument } from "@/data/foundation";
import { FileTextIcon } from "./Icons";

const CATEGORIES = ["All", "Policy Framework", "Financial Disclosure", "Statutory Compliance", "Governance Charter"];

export function GovernanceDisclosures() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDoc, setSelectedDoc] = useState<DisclosureDocument | null>(null);

  const docs =
    selectedCategory === "All"
      ? DISCLOSURES
      : DISCLOSURES.filter((d) => d.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-brand-primary text-white"
                  : "border border-border-subtle bg-surface text-[#394649] hover:bg-surface-muted"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {docs.map((doc) => (
          <article
            key={doc.title}
            className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm transition-all hover:border-brand-primary/40"
          >
            <FileTextIcon className="h-6 w-6 shrink-0 text-brand-accent mt-1" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526063]">
                <span className="font-semibold uppercase tracking-wider text-brand-accent">{doc.category}</span>
                <span>
                  {doc.period} • {doc.format}
                </span>
              </div>
              <h3 className="mt-1.5 font-editorial text-lg font-semibold text-brand-primary">{doc.title}</h3>
              <p className="mt-2 text-sm text-[#394649]">{doc.summary}</p>
              <button
                type="button"
                onClick={() => setSelectedDoc(doc)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-surface-muted px-3 py-1.5 text-xs font-semibold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
              >
                View Statutory Summary →
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDoc.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="max-w-lg w-full rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              {selectedDoc.category} • {selectedDoc.period}
            </div>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-brand-primary">
              {selectedDoc.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#394649]">{selectedDoc.summary}</p>
            <div className="mt-4 rounded-xl bg-surface-muted p-4 text-xs text-[#526063] space-y-1">
              <div>
                <strong className="text-brand-primary">Format:</strong> {selectedDoc.format}
              </div>
              <div>
                <strong className="text-brand-primary">Status:</strong> Public Disclosure Slot (Attach signed PDF file in CMS/public storage before launch)
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="rounded-lg bg-brand-primary px-5 py-2 text-sm font-semibold text-white hover:bg-brand-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
