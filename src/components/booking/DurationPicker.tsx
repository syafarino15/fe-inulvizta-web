"use client";

import { DURATION_OPTIONS } from "@/lib/availability";
import { cn } from "@/lib/utils";

interface DurationPickerProps {
  value: number;
  onChange: (hours: number) => void;
}

export function DurationPicker({ value, onChange }: DurationPickerProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {DURATION_OPTIONS.map((hours) => {
        const active = hours === value;
        return (
          <button
            key={hours}
            type="button"
            onClick={() => onChange(hours)}
            aria-pressed={active}
            className={cn(
              "rounded-xl py-2.5 text-center ring-1 transition",
              active
                ? "bg-primary/15 text-white ring-primary/50"
                : "bg-surface text-zinc-300 ring-white/10 hover:bg-surface-2",
            )}
          >
            <span className="block text-base font-bold leading-tight">{hours}</span>
            <span className="block text-[9px] opacity-70">jam</span>
          </button>
        );
      })}
    </div>
  );
}
