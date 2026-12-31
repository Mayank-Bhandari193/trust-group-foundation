"use client";

import Link from "next/link";
import { useState } from "react";
import { STORIES, type StoryItem } from "@/data/foundation";

export function StoriesExplorer() {
  const [filter, setFilter] = useState<"all" | StoryItem["type"]>("all");

  const filtered = filter === "all" ? STORIES : STORIES.filter((s) => s.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#856323]">
            Community Voices
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#090909]">
            Stories of Change &amp; Beneficiary Journeys
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "all" as const, label: "All Stories" },
            { id: "story-of-change" as const, label: "Stories of Change" },
            { id: "beneficiary" as const, label: "Beneficiary Stories" },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`rounded px-3.5 py-1.5 text-xs font-medium transition-colors ${
                filter === btn.id
                  ? "bg-[#856323] text-white"
                  : "border border-border-subtle bg-[#f9f4ee] text-[#1b1b1b] hover:border-[#856323]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((story) => (
          <article
            key={story.id}
            className="flex flex-col justify-between rounded-md border border-border-subtle bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Link
                  href={`/initiatives/${story.initiativeSlug}`}
                  className="text-xs font-semibold uppercase tracking-wider text-[#856323] hover:underline"
                >
                  {story.initiative}
                </Link>
                <span className="text-xs text-[#666666]">
                  {story.type === "story-of-change" ? "Case Study" : "Beneficiary Story"}
                </span>
              </div>
              <h3 className="mt-2.5 font-editorial text-xl font-semibold text-[#090909]">
                {story.headline}
              </h3>
              <p className="mt-3 text-sm italic leading-relaxed text-[#333333]">
                &ldquo;{story.quote}&rdquo;
              </p>
            </div>
            <div className="mt-5 border-t border-border-subtle pt-4 text-xs text-[#555555]">
              <div className="font-semibold text-[#090909]">
                {story.name} • {story.location}
              </div>
              <div className="mt-1">{story.outcome}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
