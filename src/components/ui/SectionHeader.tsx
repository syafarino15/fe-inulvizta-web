import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  hint?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

export function SectionHeader({
  title,
  hint,
  actionLabel,
  actionHref,
  onAction,
  className,
}: SectionHeaderProps) {
  const action = actionLabel ? (
    <span className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-primary-soft">
      {actionLabel}
      <ChevronRight className="h-3.5 w-3.5" />
    </span>
  ) : null;

  return (
    <div className={cn("flex items-end justify-between gap-3", className)}>
      <div>
        <h2 className="text-[15px] font-bold text-white">{title}</h2>
        {hint ? <p className="mt-0.5 text-[11px] text-muted">{hint}</p> : null}
      </div>
      {action ? (
        actionHref ? (
          <Link href={actionHref}>{action}</Link>
        ) : (
          <button type="button" onClick={onAction}>
            {action}
          </button>
        )
      ) : null}
    </div>
  );
}
