"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./Icons";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className={`rounded-xl border transition-colors ${
              isOpen ? "border-brand-primary/40 bg-surface shadow-sm" : "border-border-subtle bg-background"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-semibold text-sm sm:text-base text-brand-primary">{faq.question}</span>
              <ChevronDownIcon
                className={`h-5 w-5 shrink-0 text-brand-accent transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border-subtle/70 px-5 py-4 text-sm leading-relaxed text-[#526063]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
