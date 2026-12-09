import type { ReactNode } from "react";

import type { BadgeTone } from "@/lib/types";
import { cn } from "@/lib/utils";

const toneStyles: Record<BadgeTone, string> = {
  neutral: "bg-white/5 text-zinc-300 ring-white/10",
  success: "bg-success/10 text-success ring-success/25",
  warning: "bg-warning/10 text-warning ring-warning/25",
  danger: "bg-danger/10 text-danger ring-danger/25",
  gold: "bg-gold/10 text-gold ring-gold/25",
  info: "bg-info/10 text-info ring-info/25",
  primary: "bg-primary/15 text-primary-soft ring-primary/30",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ring-1 ring-inset",
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
