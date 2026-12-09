"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

export function Sheet({ open, onClose, title, children, footer, className }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Tutup"
        onClick={onClose}
        className="absolute inset-0 h-full w-full animate-fade-in bg-black/70 backdrop-blur-sm"
      />
      <div className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-[430px] animate-slide-up">
        <div
          className={cn(
            "max-h-[88dvh] overflow-hidden rounded-t-3xl bg-surface ring-1 ring-white/10",
            className,
          )}
        >
          <div className="flex items-center justify-between px-5 pb-1 pt-4">
            <span className="h-1 w-10 rounded-full bg-white/15" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-muted transition hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="px-5">
            {title ? <h3 className="text-base font-bold text-white">{title}</h3> : null}
            <div className="no-scrollbar mt-2 max-h-[60dvh] overflow-y-auto pb-2">{children}</div>
          </div>

          {footer ? (
            <div className="border-t border-white/5 px-5 pb-[calc(16px+env(safe-area-inset-bottom))] pt-3">
              {footer}
            </div>
          ) : (
            <div className="pb-[env(safe-area-inset-bottom)]" />
          )}
        </div>
      </div>
    </div>
  );
}
