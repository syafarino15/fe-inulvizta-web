"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import { StepTitle } from "@/components/booking/StepTitle";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { menuByCategory, menuCategories } from "@/data/menu";
import { addonCount, addonSubtotal } from "@/lib/addons";
import { formatIDR } from "@/lib/format";
import { useBookingStore } from "@/lib/store/booking-store";
import type { MenuCategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";

export function AddonStep() {
  const draft = useBookingStore((state) => state.draft);
  const setAddonQty = useBookingStore((state) => state.setAddonQty);
  const clearAddons = useBookingStore((state) => state.clearAddons);
  const setStep = useBookingStore((state) => state.setStep);
  const [category, setCategory] = useState<MenuCategoryId>("paket");

  const items = menuByCategory(category);
  const count = addonCount(draft.addons);
  const subtotal = addonSubtotal(draft.addons);

  return (
    <div className="pt-5">
      <div className="px-5">
        <StepTitle
          label="Tambah Makanan & Layanan"
          hint={count > 0 ? `${count} item dipilih` : "Opsional"}
        />
      </div>

      <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto px-5 pb-1">
        {menuCategories.map((item) => {
          const active = item.id === category;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 transition",
                active
                  ? "bg-primary/15 text-white ring-primary/40"
                  : "bg-surface text-zinc-300 ring-white/10",
              )}
            >
              {item.emoji} {item.label}
            </button>
          );
        })}
      </div>

      {count > 0 ? (
        <div className="mx-5 mt-4 flex items-center justify-between rounded-xl bg-primary/10 px-3.5 py-2.5 ring-1 ring-primary/20">
          <p className="text-[11px] text-zinc-200">
            Subtotal tambahan{" "}
            <span className="font-bold text-white">{formatIDR(subtotal)}</span>
          </p>
          <button
            type="button"
            onClick={clearAddons}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-danger"
          >
            <Trash2 className="h-3 w-3" />
            Hapus
          </button>
        </div>
      ) : null}

      <div className="mt-4 space-y-2.5 px-5">
        {items.map((item) => {
          const qty = draft.addons[item.id] ?? 0;
          return (
            <div key={item.id} className="rounded-2xl bg-surface p-3 ring-1 ring-white/10">
              <div className="flex gap-3">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] text-2xl ring-1 ring-white/5">
                  {item.emoji}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13px] font-semibold leading-snug text-zinc-100">
                      {item.name}
                    </p>
                    <p className="shrink-0 text-[12px] font-bold text-gold">
                      {formatIDR(item.price)}
                    </p>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-muted">
                    {item.description}
                  </p>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      {item.badge ? (
                        <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-primary-soft">
                          {item.badge === "best" ? "Best seller" : "Baru"}
                        </span>
                      ) : (
                        <span className="text-[9px] text-white/25">Opsional</span>
                      )}
                    </div>

                    {qty > 0 ? (
                      <QtyStepper
                        size="sm"
                        value={qty}
                        onChange={(value) => setAddonQty(item.id, value)}
                      />
                    ) : (
                      <button
                        type="button"
                        data-testid={`addon-add-${item.id}`}
                        onClick={() => setAddonQty(item.id, 1)}
                        className="rounded-full bg-primary/15 px-3 py-1.5 text-[11px] font-semibold text-primary-soft ring-1 ring-primary/25 transition active:scale-95"
                      >
                        + Tambah
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => setStep(4)}
          className="w-full py-3 text-center text-[12px] font-semibold text-primary-soft"
        >
          Lewati tambahan
        </button>
      </div>
    </div>
  );
}
