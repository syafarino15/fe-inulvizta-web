"use client";

import Link from "next/link";
import { useState } from "react";

import { PageHeader } from "@/components/layout/PageHeader";
import { QtyStepper } from "@/components/ui/QtyStepper";
import {
  menuByCategory,
  menuCategories,
  menuItems,
} from "@/data/menu";
import { addonCount, addonSubtotal } from "@/lib/addons";
import { formatIDR } from "@/lib/format";
import { useMounted } from "@/lib/hooks/use-mounted";
import { useBookingStore } from "@/lib/store/booking-store";
import { toast } from "@/lib/store/toast-store";
import type { MenuCategoryId } from "@/lib/types";
import { cn } from "@/lib/utils";

type Filter = MenuCategoryId | "semua";

export default function MenuPage() {
  const mounted = useMounted();
  const addons = useBookingStore((state) => state.draft.addons);
  const setAddonQty = useBookingStore((state) => state.setAddonQty);
  const [filter, setFilter] = useState<Filter>("semua");

  const categories =
    filter === "semua"
      ? menuCategories
      : menuCategories.filter((category) => category.id === filter);

  const count = mounted ? addonCount(addons) : 0;
  const subtotal = mounted ? addonSubtotal(addons) : 0;

  const handleAdd = (itemId: string, name: string) => {
    const current = addons[itemId] ?? 0;
    setAddonQty(itemId, current + 1);
    toast(`${name} ditambahkan ke booking.`, "success");
  };

  return (
    <div className="pb-36">
      <PageHeader
        title="Menu & Layanan"
        subtitle="Tambahkan ke booking karaoke kamu"
        backHref="/"
      />

      <div className="sticky top-[57px] z-20 bg-bg/90 py-2.5 backdrop-blur-xl">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-5">
          <button
            type="button"
            onClick={() => setFilter("semua")}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 transition",
              filter === "semua"
                ? "bg-primary/15 text-white ring-primary/40"
                : "bg-surface text-zinc-300 ring-white/10",
            )}
          >
            Semua
          </button>
          {menuCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 transition",
                filter === category.id
                  ? "bg-primary/15 text-white ring-primary/40"
                  : "bg-surface text-zinc-300 ring-white/10",
              )}
            >
              {category.emoji} {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-1 space-y-6 px-5">
        {categories.map((category) => {
          const items = menuByCategory(category.id);
          return (
            <section key={category.id}>
              <div className="mb-2.5 flex items-center gap-2">
                <span className="text-base">{category.emoji}</span>
                <h2 className="text-[14px] font-bold text-white">{category.label}</h2>
                <span className="text-[10px] text-muted">{items.length} item</span>
              </div>

              <div className="space-y-2.5">
                {items.map((item) => {
                  const qty = mounted ? addons[item.id] ?? 0 : 0;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-surface p-3 ring-1 ring-white/10"
                    >
                      <div className="flex gap-3">
                        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] text-2xl ring-1 ring-white/5">
                          {item.emoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold leading-snug text-zinc-100">
                                {item.name}
                              </p>
                              {item.badge ? (
                                <span className="mt-1 inline-block rounded bg-primary/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-primary-soft">
                                  {item.badge === "best" ? "Best seller" : "Baru"}
                                </span>
                              ) : null}
                            </div>
                            <p className="shrink-0 text-[12px] font-bold text-gold">
                              {formatIDR(item.price)}
                            </p>
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-muted">
                            {item.description}
                          </p>

                          <div className="mt-2 flex justify-end">
                            {qty > 0 ? (
                              <QtyStepper
                                size="sm"
                                value={qty}
                                onChange={(value) => setAddonQty(item.id, value)}
                              />
                            ) : (
                              <button
                                type="button"
                                data-testid={`menu-add-${item.id}`}
                                onClick={() => handleAdd(item.id, item.name)}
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
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-5 px-5 text-center text-[10px] text-white/25">
        {menuItems.length} item tersedia • harga belum termasuk biaya layanan 5% saat checkout.
      </p>

      {count > 0 ? (
        <div className="fixed bottom-[calc(78px+env(safe-area-inset-bottom))] left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 px-5">
          <Link
            href="/booking"
            className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#ff3d68] to-[#c2183f] px-4 py-3 shadow-[0_16px_40px_-12px_rgba(225,29,72,0.9)] ring-1 ring-white/20"
          >
            <div>
              <p className="text-[10px] text-white/70">{count} item dipilih</p>
              <p className="text-sm font-bold text-white">{formatIDR(subtotal)}</p>
            </div>
            <span className="text-[12px] font-semibold text-white">Lihat booking →</span>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
