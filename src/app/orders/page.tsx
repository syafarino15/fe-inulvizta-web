"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, ChevronRight, Clock } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { BOOKING_STATUS_META } from "@/lib/booking-status";
import {
  formatDateMedium,
  formatIDR,
  startOfToday,
  toISODate,
} from "@/lib/format";
import { useMounted } from "@/lib/hooks/use-mounted";
import { useOrderStore } from "@/lib/store/order-store";
import type { Booking } from "@/lib/types";
import { cn } from "@/lib/utils";

type Tab = "upcoming" | "history" | "cancelled";

const TABS: { id: Tab; label: string }[] = [
  { id: "upcoming", label: "Akan Datang" },
  { id: "history", label: "Riwayat" },
  { id: "cancelled", label: "Dibatalkan" },
];

function sortUpcoming(orders: Booking[]): Booking[] {
  return [...orders].sort((a, b) =>
    `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`),
  );
}

function sortByCreated(orders: Booking[]): Booking[] {
  return [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export default function OrdersPage() {
  const mounted = useMounted();
  const orders = useOrderStore((state) => state.orders);
  const [tab, setTab] = useState<Tab>("upcoming");

  const today = toISODate(startOfToday());
  const upcoming = sortUpcoming(
    orders.filter((order) => order.status === "confirmed" && order.date >= today),
  );
  const history = sortByCreated(
    orders.filter(
      (order) =>
        order.status === "completed" ||
        order.status === "expired" ||
        (order.status === "confirmed" && order.date < today),
    ),
  );
  const cancelled = sortByCreated(orders.filter((order) => order.status === "cancelled"));

  const lists: Record<Tab, Booking[]> = { upcoming, history, cancelled };
  const activeList = lists[tab];

  return (
    <div className="pb-28">
      <header className="px-5 pb-3 pt-[calc(20px+env(safe-area-inset-top))]">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
          InulVista
        </p>
        <h1 className="mt-1 text-[22px] font-extrabold text-white">Pesanan Saya</h1>
        <p className="mt-0.5 text-[11px] text-muted">
          E-ticket dan riwayat booking karaoke kamu.
        </p>
      </header>

      <div className="px-5">
        <div className="flex gap-1 rounded-xl bg-surface p-1 ring-1 ring-white/10">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "flex-1 rounded-lg py-2 text-[11px] font-semibold transition",
                tab === item.id
                  ? "bg-white/10 text-white ring-1 ring-white/10"
                  : "text-muted hover:text-zinc-300",
              )}
            >
              {item.label}
              {mounted && lists[item.id].length > 0 ? (
                <span className="ml-1 text-[9px] opacity-60">({lists[item.id].length})</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-2.5 px-5">
        {!mounted ? (
          <>
            <div className="skeleton h-[118px] rounded-2xl" />
            <div className="skeleton h-[118px] rounded-2xl" />
          </>
        ) : activeList.length === 0 ? (
          <EmptyState
            emoji="🎫"
            title={tab === "upcoming" ? "Belum ada jadwal" : "Belum ada riwayat"}
            description={
              tab === "upcoming"
                ? "Booking karaoke berikutnya akan muncul di sini setelah kamu menyelesaikan pembayaran."
                : "Riwayat pesanan akan tersimpan di sini."
            }
            action={
              <Link
                href="/booking"
                className="inline-flex h-9 items-center rounded-lg bg-primary/15 px-4 text-xs font-semibold text-primary-soft ring-1 ring-primary/25"
              >
                Booking sekarang
              </Link>
            }
          />
        ) : (
          activeList.map((order) => (
            <Link
              key={order.code}
              href={`/orders/${order.code}`}
              className="block rounded-2xl bg-surface p-4 ring-1 ring-white/10 transition active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[13px] font-bold text-white">
                    {order.roomName} • {order.guests} tamu
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-wide text-muted">
                    {order.code}
                  </p>
                </div>
                <Badge tone={BOOKING_STATUS_META[order.status].tone}>
                  {BOOKING_STATUS_META[order.status].label}
                </Badge>
              </div>

              <div className="mt-2.5 space-y-1 text-[11px] text-zinc-300">
                <p className="flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-muted" />
                  {formatDateMedium(order.date)}
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-muted" />
                  {order.startTime}–{order.endTime} • {order.durationHours} jam
                </p>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-white/5 pt-2">
                <span className="text-[10px] text-muted">Total</span>
                <span className="flex items-center gap-1 text-[13px] font-bold text-white">
                  {formatIDR(order.pricing.total)}
                  <ChevronRight className="h-3.5 w-3.5 text-muted" />
                </span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
