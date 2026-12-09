"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { CalendarCheck2, CheckCircle2, Clock3, XCircle } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { BookingTicket } from "@/components/ticket/BookingTicket";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Sheet } from "@/components/ui/Sheet";
import { BOOKING_STATUS_META } from "@/lib/booking-status";
import { startOfToday, toISODate } from "@/lib/format";
import { useMounted } from "@/lib/hooks/use-mounted";
import { findOrder, useOrderStore } from "@/lib/store/order-store";
import { toast } from "@/lib/store/toast-store";
import type { BadgeTone, BookingStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_ICONS: Record<BookingStatus, LucideIcon> = {
  pending: Clock3,
  confirmed: CheckCircle2,
  completed: CalendarCheck2,
  cancelled: XCircle,
  expired: XCircle,
};

const TONE_STYLES: Record<BadgeTone, string> = {
  success: "bg-emerald-500/10 text-emerald-400 ring-emerald-400/25",
  warning: "bg-warning/10 text-warning ring-warning/25",
  danger: "bg-danger/10 text-danger ring-danger/25",
  info: "bg-info/10 text-info ring-info/25",
  neutral: "bg-white/5 text-zinc-300 ring-white/10",
  gold: "bg-gold/10 text-gold ring-gold/25",
  primary: "bg-primary/15 text-primary-soft ring-primary/30",
};

export default function OrderDetailPage() {
  const params = useParams<{ code: string }>();
  const router = useRouter();
  const code = typeof params.code === "string" ? params.code : "";
  const mounted = useMounted();
  const orders = useOrderStore((state) => state.orders);
  const updateStatus = useOrderStore((state) => state.updateStatus);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const booking = findOrder(orders, code);

  if (!mounted) {
    return (
      <div className="flex min-h-dvh flex-col">
        <PageHeader title="Detail Pesanan" backHref="/orders" />
        <div className="space-y-4 px-5 pt-5">
          <div className="skeleton h-[74px] rounded-2xl" />
          <div className="skeleton h-[460px] rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-dvh flex-col">
        <PageHeader title="Detail Pesanan" backHref="/orders" />
        <div className="px-5 pt-6">
          <EmptyState
            emoji="🔍"
            title="Pesanan tidak ditemukan"
            description="Kode pesanan tidak tersedia di perangkat ini."
            action={<Button onClick={() => router.push("/orders")}>Lihat pesanan</Button>}
          />
        </div>
      </div>
    );
  }

  const meta = BOOKING_STATUS_META[booking.status];
  const StatusIcon = STATUS_ICONS[booking.status];
  const canCancel =
    booking.status === "confirmed" && booking.date >= toISODate(startOfToday());

  const handleCancel = () => {
    updateStatus(booking.code, "cancelled");
    setConfirmOpen(false);
    toast("Pesanan berhasil dibatalkan.", "success");
  };

  return (
    <div className="min-h-dvh pb-10">
      <PageHeader title="Detail Pesanan" subtitle={booking.code} onBack={() => router.push("/orders")} />

      <div className="space-y-4 px-5 pt-4">
        <section className="rounded-2xl bg-surface p-4 ring-1 ring-white/10">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "grid h-11 w-11 shrink-0 place-items-center rounded-full ring-1",
                TONE_STYLES[meta.tone],
              )}
            >
              <StatusIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <Badge tone={meta.tone}>{meta.label}</Badge>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{meta.description}</p>
            </div>
          </div>
        </section>

        <BookingTicket booking={booking} />

        {canCancel ? (
          <Button variant="danger" fullWidth onClick={() => setConfirmOpen(true)}>
            Batalkan Pesanan
          </Button>
        ) : null}

        <p className="text-center text-[10px] leading-relaxed text-white/25">
          Ingin ubah jadwal? Hubungi resepsionis Inul Vizta Semarang. Pada demo ini perubahan
          jadwal belum tersedia.
        </p>
      </div>

      <Sheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Batalkan pesanan?"
        footer={
          <div className="flex gap-2">
            <Button variant="secondary" fullWidth onClick={() => setConfirmOpen(false)}>
              Kembali
            </Button>
            <Button variant="danger" fullWidth onClick={handleCancel}>
              Ya, batalkan
            </Button>
          </div>
        }
      >
        <p className="text-[12px] leading-relaxed text-muted">
          Pesanan <span className="font-semibold text-zinc-200">{booking.code}</span> akan
          ditandai dibatalkan. Pada aplikasi sungguhan, kebijakan refund akan mengikuti syarat
          outlet.
        </p>
      </Sheet>
    </div>
  );
}
