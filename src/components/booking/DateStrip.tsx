"use client";

import { nextSevenDays } from "@/lib/availability";
import {
  DAY_SHORT,
  MONTH_SHORT,
  parseISODate,
  startOfToday,
  toISODate,
} from "@/lib/format";
import { cn } from "@/lib/utils";

interface DateStripProps {
  selected: string;
  onSelect: (date: string) => void;
}

export function DateStrip({ selected, onSelect }: DateStripProps) {
  const days = nextSevenDays();
  const todayISO = toISODate(startOfToday());

  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
      {days.map((iso) => {
        const date = parseISODate(iso);
        const isToday = iso === todayISO;
        const isSelected = iso === selected;

        return (
          <button
            key={iso}
            type="button"
            onClick={() => onSelect(iso)}
            aria-pressed={isSelected}
            className={cn(
              "flex w-[60px] shrink-0 flex-col items-center rounded-xl px-1.5 py-2.5 ring-1 transition",
              isSelected
                ? "bg-gradient-to-b from-[#ff3d68] to-[#c2183f] text-white ring-white/20 shadow-[0_10px_24px_-14px_rgba(225,29,72,0.9)]"
                : "bg-surface text-zinc-300 ring-white/10 hover:bg-surface-2",
            )}
          >
            <span
              className={cn(
                "text-[8px] font-semibold uppercase tracking-wide",
                isSelected ? "text-white/80" : "text-muted",
              )}
            >
              {isToday ? "Hari ini" : DAY_SHORT[date.getDay()]}
            </span>
            <span className="text-lg font-bold leading-tight">{date.getDate()}</span>
            <span
              className={cn(
                "text-[9px]",
                isSelected ? "text-white/70" : "text-muted/80",
              )}
            >
              {MONTH_SHORT[date.getMonth()]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
