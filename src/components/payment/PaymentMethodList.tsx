"use client";

import { Check } from "lucide-react";

import { paymentGroupLabels, paymentMethods } from "@/data/payments";
import { cn } from "@/lib/utils";

interface PaymentMethodListProps {
  selected: string;
  onSelect: (id: string) => void;
}

export function PaymentMethodList({ selected, onSelect }: PaymentMethodListProps) {
  return (
    <div className="space-y-4">
      {paymentGroupLabels.map((group) => {
        const methods = paymentMethods.filter((method) => method.group === group.id);
        if (methods.length === 0) return null;

        return (
          <div key={group.id}>
            <p className="mb-1.5 px-1 text-[10px] font-semibold uppercase tracking-wide text-muted">
              {group.label}
            </p>
            <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10">
              {methods.map((method, index) => {
                const active = selected === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => onSelect(method.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-3 text-left transition",
                      index > 0 && "border-t border-white/5",
                      active ? "bg-primary/10" : "hover:bg-white/[0.03]",
                    )}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/5 text-base ring-1 ring-white/10">
                      {method.emoji}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12px] font-semibold text-zinc-100">
                        {method.name}
                      </span>
                      <span className="block truncate text-[10px] text-muted">
                        {method.description}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1",
                        active
                          ? "bg-primary-soft text-white ring-transparent"
                          : "text-transparent ring-white/15",
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
