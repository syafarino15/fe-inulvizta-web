"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backHref?: string;
  onBack?: () => void;
  right?: ReactNode;
  sticky?: boolean;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  backHref = "/",
  onBack,
  right,
  sticky = true,
  className,
}: PageHeaderProps) {
  const backContent = (
    <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-zinc-200 ring-1 ring-white/10 transition hover:bg-white/10">
      <ArrowLeft className="h-4 w-4" />
    </span>
  );

  return (
    <header
      className={cn(
        "z-30 border-b border-white/5 bg-bg/85 px-4 py-3 backdrop-blur-xl",
        sticky && "sticky top-0",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {onBack ? (
          <button type="button" onClick={onBack} aria-label="Kembali">
            {backContent}
          </button>
        ) : (
          <Link href={backHref} aria-label="Kembali">
            {backContent}
          </Link>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[15px] font-bold">{title}</h1>
          {subtitle ? <p className="truncate text-[11px] text-muted">{subtitle}</p> : null}
        </div>
        {right}
      </div>
    </header>
  );
}
