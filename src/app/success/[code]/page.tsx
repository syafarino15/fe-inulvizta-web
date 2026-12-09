"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { BookingTicket } from "@/components/ticket/BookingTicket";
import { EmptyState } from "@/components/ui/EmptyState";
import { useMounted } from "@/lib/hooks/use-mounted";
import { findOrder, useOrderStore } from "@/lib/store/order-store";

export default function SuccessPage() {
  const params = useParams<{ code: string }>();
  const code = typeof params.code === "string" ? params.code : "";
  const mounted = useMounted();
  const orders = useOrderStore((state) => state.orders);
  const booking = findOrder(orders, code);

  if (!mounted) {
    return (
      <div className="flex min-h-dvh flex-col">
        <PageHeader title="E-Ticket" backHref="/" />
        <div className="space-y-4 px-5 pt-8">
          <div className="mx-auto h-20 w-20 rounded-full skeleton" />
          <div className="skeleton h-5 w-48 mx-auto rounded" />
          <div className="skeleton h-[460px] rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-dvh flex-col">
        <PageHeader title="E-Ticket" backHref="/" />
        <div className="px-5 pt-6">
          <EmptyState
            emoji="🔍"
            title="Pesanan tidak ditemukan"
            description="Kode booking tidak tersedia di perangkat ini. Mulai booking baru untuk membuat e-ticket."
            action={
              <Link
                href="/booking"
                className="inline-flex h-11 items-center rounded-xl bg-gradient-to-r from-[#ff3d68] to-[#d61b44] px-5 text-sm font-semibold text-white"
              >
                Booking sekarang
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh px-5 pb-10 pt-[calc(24px+env(safe-area-inset-top))]">
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <span className="absolute inset-0 rounded-full bg-emerald-400/20 blur-xl" />
          <span className="relative grid h-20 w-20 animate-scale-in place-items-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/30">
            <CheckCircle2 className="h-10 w-10 text-emerald-400" />
          </span>
        </div>
        <h1 className="mt-4 text-xl font-extrabold text-white">Pembayaran Berhasil!</h1>
        <p className="mt-1 max-w-[280px] text-[12px] leading-relaxed text-muted">
          Booking karaoke kamu sudah terkonfirmasi. Sampai jumpa di Inul Vizta Semarang!
        </p>
      </div>

      <div className="mt-6">
        <BookingTicket booking={booking} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link
          href={`/orders/${booking.code}`}
          className="flex h-11 items-center justify-center rounded-xl bg-surface-2 text-[13px] font-semibold text-white ring-1 ring-white/10"
        >
          Lihat Pesanan
        </Link>
        <Link
          href="/booking"
          className="flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#ff3d68] to-[#d61b44] text-[13px] font-semibold text-white shadow-[0_12px_30px_-12px_rgba(225,29,72,0.9)]"
        >
          Booking Lagi
        </Link>
      </div>

      <p className="mt-4 text-center text-[10px] leading-relaxed text-white/25">
        Simpan e-ticket ini. QR hanya berlaku sebagai bukti booking pada demo.
      </p>
    </div>
  );
}
