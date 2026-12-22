"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.question} className="rounded-2xl border border-turf/10 bg-white">
            <button
              type="button"
              className="tap-target flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-semibold text-turf"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              {item.question}
              <span aria-hidden="true">{expanded ? "–" : "+"}</span>
            </button>
            {expanded ? (
              <p className="px-4 pb-4 text-sm leading-6 text-muted">{item.answer}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
