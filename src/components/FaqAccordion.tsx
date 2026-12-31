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
    <div className="divide-y divide-border-subtle rounded border border-border-subtle bg-white">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#f8f5f0] transition-colors"
            >
              <span className="font-semibold text-sm sm:text-base text-[#282828]">{faq.question}</span>
              <ChevronDownIcon
                className={`h-5 w-5 shrink-0 text-[#00b965] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border-subtle bg-[#f8f5f0]/60 px-5 py-4 text-sm leading-relaxed text-[#3f3f3f]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
