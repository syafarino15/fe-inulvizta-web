"use client";

import { CheckCircle2, Info, XCircle } from "lucide-react";

import { useToastStore, type ToastTone } from "@/lib/store/toast-store";
import { cn } from "@/lib/utils";

const toneStyles: Record<ToastTone, string> = {
  default: "bg-surface-2/95 text-zinc-100 ring-white/10",
  success: "bg-emerald-950/95 text-emerald-100 ring-emerald-400/25",
  error: "bg-rose-950/95 text-rose-100 ring-rose-400/30",
};

const icons: Record<ToastTone, typeof Info> = {
  default: Info,
  success: CheckCircle2,
  error: XCircle,
};

export function ToastHost({ bottomClass = "bottom-24" }: { bottomClass?: string }) {
  const toasts = useToastStore((state) => state.toasts);

  return (
    <div
      className={cn(
        "pointer-events-none fixed left-1/2 z-[60] flex w-full max-w-[430px] -translate-x-1/2 flex-col gap-2 px-4",
        bottomClass,
      )}
    >
      {toasts.map((item) => {
        const Icon = icons[item.tone];
        return (
          <div
            key={item.id}
            className={cn(
              "flex animate-fade-in-up items-center gap-2.5 rounded-xl px-3.5 py-3 text-[13px] font-medium shadow-xl ring-1 backdrop-blur",
              toneStyles[item.tone],
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="leading-snug">{item.message}</span>
          </div>
        );
      })}
    </div>
  );
}
