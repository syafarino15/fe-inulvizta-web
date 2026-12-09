"use client";

import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

interface QtyStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function QtyStepper({
  value,
  onChange,
  min = 0,
  max = 20,
  size = "md",
  className,
}: QtyStepperProps) {
  const buttonSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full bg-white/5 p-1 ring-1 ring-white/10",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Kurangi jumlah"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn(
          "grid place-items-center rounded-full bg-white/5 text-zinc-200 transition active:scale-90 disabled:opacity-30",
          buttonSize,
        )}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-5 text-center text-sm font-semibold tabular-nums text-white">{value}</span>
      <button
        type="button"
        aria-label="Tambah jumlah"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={cn(
          "grid place-items-center rounded-full bg-primary/15 text-primary-soft transition active:scale-90 disabled:opacity-30",
          buttonSize,
        )}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
