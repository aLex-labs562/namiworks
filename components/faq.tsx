"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/** よくある質問のアコーディオン（1つずつ開閉） */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className="divide-y divide-hairline overflow-hidden rounded-card border border-hairline bg-paper">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start gap-3 px-5 py-5 text-left text-[15px] font-bold text-navy transition-colors hover:bg-cream/60 md:px-7 md:text-[16px]"
              >
                <span aria-hidden className="font-serif text-[17px] leading-[1.6] text-navy/50">
                  Q
                </span>
                <span className="flex-1 leading-[1.7]">{item.q}</span>
                <Plus
                  aria-hidden
                  className={cn(
                    "mt-1 size-5 shrink-0 text-navy/60 transition-transform duration-300",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="flex gap-3 px-5 pb-6 text-[15px] text-muted md:px-7">
                  <span aria-hidden className="font-serif text-[17px] leading-[1.6] text-line-deep">
                    A
                  </span>
                  <span className="flex-1">{item.a}</span>
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
