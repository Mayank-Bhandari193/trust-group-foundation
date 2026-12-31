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

      <div className="grid gap-5 md:grid-cols-2">
        {docs.map((doc) => (
          <article
            key={doc.title}
            className="flex items-start gap-4 rounded-md border border-border-subtle bg-white p-6"
          >
            <FileTextIcon className="h-5 w-5 shrink-0 text-[#856323] mt-1" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#666666]">
                <span className="font-semibold uppercase tracking-wider text-[#856323]">{doc.category}</span>
                <span>
                  {doc.period} • {doc.format}
                </span>
              </div>
              <h3 className="mt-1.5 font-editorial text-lg font-semibold text-[#090909]">{doc.title}</h3>
              <p className="mt-2 text-sm text-[#444444]">{doc.summary}</p>
              <button
                type="button"
                onClick={() => setSelectedDoc(doc)}
                className="mt-4 inline-flex items-center gap-1.5 rounded border border-border-subtle bg-[#f9f4ee] px-3 py-1.5 text-xs font-semibold text-[#1b1b1b] hover:border-[#856323] hover:text-[#856323] transition-colors"
              >
                View Document Details →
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedDoc(null)}
        >
          <div
            className="max-w-lg w-full rounded-md border border-border-subtle bg-white p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
              {selectedDoc.category} • {selectedDoc.period}
            </div>
            <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#090909]">
              {selectedDoc.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#333333]">{selectedDoc.summary}</p>
            <div className="mt-4 rounded border border-border-subtle bg-[#f9f4ee] p-4 text-xs text-[#555555] space-y-1">
              <div>
                <strong className="text-[#090909]">Format:</strong> {selectedDoc.format}
              </div>
              <div>
                <strong className="text-[#090909]">Availability:</strong> Signed PDF copy will be linked here once final statutory documents are uploaded.
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="rounded bg-[#1b1b1b] px-5 py-2 text-sm font-medium text-white hover:bg-[#856323]"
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
