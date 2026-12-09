import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  emoji?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  emoji = "🎤",
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-3xl bg-surface/60 px-6 py-10 text-center ring-1 ring-white/5",
        className,
      )}
    >
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/5 text-2xl">
        {emoji}
      </span>
      <h3 className="mt-3 text-sm font-bold text-white">{title}</h3>
      {description ? (
        <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
