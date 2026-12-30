"use client";

import { useState } from "react";
import { STORIES, type StoryItem } from "@/data/foundation";

export function StoriesExplorer() {
  const [filter, setFilter] = useState<"all" | StoryItem["type"]>("all");

  const filtered = filter === "all" ? STORIES : STORIES.filter((s) => s.type === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
            II &amp; III • Community &amp; Beneficiary Voices
          </p>
          <h2 className="mt-1 font-editorial text-3xl font-semibold text-brand-primary">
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
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                filter === btn.id
                  ? "bg-brand-primary text-white"
                  : "border border-border-subtle bg-surface text-[#394649] hover:bg-surface-muted"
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
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-7 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-brand-primary">
                  {story.initiative}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                  {story.type === "story-of-change" ? "Case Study" : "Beneficiary Voice"}
                </span>
              </div>
              <h3 className="mt-4 font-editorial text-2xl font-semibold text-brand-primary">
                {story.headline}
              </h3>
              <p className="mt-3 text-sm italic leading-relaxed text-[#394649]">
                &ldquo;{story.quote}&rdquo;
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4 text-xs text-[#526063]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white font-editorial font-semibold">
                {story.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-brand-primary">
                  {story.name} • {story.location}
                </div>
                <div className="mt-0.5">{story.outcome}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
