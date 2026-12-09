"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock3, ShieldCheck } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { PaymentMethodList } from "@/components/payment/PaymentMethodList";
import { PaymentPanel } from "@/components/payment/PaymentPanel";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { outlet } from "@/data/outlet";
import { getPaymentMethod, paymentMethods } from "@/data/payments";
import { getRoom } from "@/data/rooms";
import { addonLinesFromDraft, addonSubtotal } from "@/lib/addons";
import { generateBookingCode } from "@/lib/booking-code";
import {
  addHoursToTime,
  formatCountdown,
  formatDateLong,
  formatIDR,
  formatTimeRange,
} from "@/lib/format";
import { useCountdown } from "@/lib/hooks/use-countdown";
import { useMounted } from "@/lib/hooks/use-mounted";
import { buildPriceSummary } from "@/lib/pricing";
import { validatePromoCode } from "@/lib/promo";
import { useBookingStore } from "@/lib/store/booking-store";
import { useOrderStore } from "@/lib/store/order-store";
import { toast } from "@/lib/store/toast-store";
import type { Booking } from "@/lib/types";
import { cn } from "@/lib/utils";

const PAYMENT_WINDOW_SECONDS = 15 * 60;

export default function PaymentPage() {
  const router = useRouter();
  const mounted = useMounted();
  const draft = useBookingStore((state) => state.draft);
  const resetBooking = useBookingStore((state) => state.reset);
  const addOrder = useOrderStore((state) => state.addOrder);

  const [methodId, setMethodId] = useState("qris");
  const [processing, setProcessing] = useState(false);
  const [failed, setFailed] = useState(false);
  const [expired, setExpired] = useState(false);

  const { seconds, reset: resetTimer } = useCountdown(PAYMENT_WINDOW_SECONDS, () =>
    setExpired(true),
  );

  const invoice = useMemo(
    () => `INV-${generateBookingCode(new Date()).slice(4)}`,
    [],
  );

  const room = draft.roomTypeId ? getRoom(draft.roomTypeId) : undefined;
  const method = getPaymentMethod(methodId) ?? paymentMethods[0];

  const addonLines = addonLinesFromDraft(draft.addons);
  const subtotal =
    (room?.pricePerHour ?? 0) * draft.durationHours + addonSubtotal(draft.addons);
  const promoCheck = draft.voucherCode
    ? validatePromoCode(draft.voucherCode, subtotal, draft.date)
    : null;
  const pricing = buildPriceSummary({
    roomPricePerHour: room?.pricePerHour ?? 0,
    durationHours: draft.durationHours,
    addonLines,
    promo: promoCheck?.valid ? promoCheck.promo : null,
  });

  if (!mounted) {
    return (
      <div className="flex min-h-dvh flex-col">
        <PageHeader title="Pembayaran" subtitle="Selesaikan dalam 15 menit" backHref="/booking" />
        <div className="space-y-4 px-5 pt-5">
          <div className="skeleton h-[120px] rounded-2xl" />
          <div className="skeleton h-[220px] rounded-2xl" />
          <div className="skeleton h-[280px] rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!room || !draft.startTime) {
    return (
      <div className="flex min-h-dvh flex-col">
        <PageHeader title="Pembayaran" backHref="/booking" />
        <div className="px-5 pt-6">
          <EmptyState
            emoji="🧾"
            title="Booking belum lengkap"
            description="Pilih jadwal dan ruangan terlebih dahulu sebelum melakukan pembayaran."
            action={<Button onClick={() => router.push("/booking")}>Kembali ke booking</Button>}
          />
        </div>
      </div>
    );
  }

  const startTime = draft.startTime;

  const handleSuccess = () => {
    if (processing || expired) return;
    setProcessing(true);
    setFailed(false);

    window.setTimeout(() => {
      const booking: Booking = {
        code: generateBookingCode(),
        outletId: outlet.id,
        outletName: outlet.name,
        date: draft.date,
        startTime,
        endTime: addHoursToTime(startTime, draft.durationHours),
        durationHours: draft.durationHours,
        roomTypeId: room.id,
        roomName: room.name,
        roomPricePerHour: room.pricePerHour,
        guests: draft.guests,
        addons: addonLines,
        customer: draft.customer,
        pricing,
        paymentMethod: method.name,
        status: "confirmed",
        createdAt: new Date().toISOString(),
        paidAt: new Date().toISOString(),
        voucherCode: promoCheck?.valid ? promoCheck.promo?.code : undefined,
      };

      addOrder(booking);
      resetBooking();
      router.push(`/success/${booking.code}`);
    }, 1100);
  };

  const handleFail = () => {
    if (processing) return;
    setFailed(true);
    toast("Pembayaran gagal. Silakan coba lagi.", "error");
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <PageHeader
        title="Pembayaran"
        subtitle={`Invoice ${invoice}`}
        onBack={() => router.push("/booking")}
      />

      <div className="space-y-4 px-5 pb-48 pt-4">
        <section className="rounded-2xl bg-surface p-4 ring-1 ring-white/10">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wide text-muted">{outlet.name}</p>
              <p className="mt-0.5 text-[15px] font-bold text-white">
                {room.name} • {draft.guests} tamu
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                {formatDateLong(draft.date)}
              </p>
              <p className="text-[11px] text-muted">
                {formatTimeRange(startTime, draft.durationHours)} • {draft.durationHours} jam
              </p>
            </div>

            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1",
                expired
                  ? "bg-danger/10 text-danger ring-danger/25"
                  : seconds < 120
                    ? "bg-warning/10 text-warning ring-warning/25"
                    : "bg-white/5 text-zinc-300 ring-white/10",
              )}
            >
              <Clock3 className="h-3 w-3" />
              {expired ? "Waktu habis" : formatCountdown(seconds)}
            </span>
          </div>

          <div className="mt-3 flex items-end justify-between border-t border-white/10 pt-3">
            <div>
              <p className="text-[10px] text-muted">Total pembayaran</p>
              <p className="text-xl font-extrabold text-white">{formatIDR(pricing.total)}</p>
            </div>
            {addonLines.length > 0 ? (
              <p className="text-[10px] text-muted">{addonLines.length} tambahan</p>
            ) : null}
          </div>
        </section>

        {expired ? (
          <div className="rounded-xl bg-danger/10 px-3.5 py-3 ring-1 ring-danger/25">
            <p className="text-[11px] font-semibold text-danger">Waktu pembayaran habis</p>
            <p className="mt-0.5 text-[10px] text-danger/70">
              Mulai ulang timer atau kembali ke booking untuk memilih ulang.
            </p>
            <div className="mt-2 flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setExpired(false);
                  resetTimer();
                }}
              >
                Mulai ulang timer
              </Button>
              <Button size="sm" variant="ghost" onClick={() => router.push("/booking")}>
                Kembali
              </Button>
            </div>
          </div>
        ) : null}

        {failed ? (
          <div className="rounded-xl bg-danger/10 px-3.5 py-3 text-[11px] text-danger ring-1 ring-danger/25">
            Pembayaran gagal disimulasikan. Tidak ada transaksi yang tercatat — silakan coba
            lagi.
          </div>
        ) : null}

        <section>
          <h2 className="mb-2 px-1 text-[13px] font-bold text-white">Pilih Metode Pembayaran</h2>
          <PaymentMethodList selected={methodId} onSelect={setMethodId} />
        </section>

        <section>
          <h2 className="mb-2 px-1 text-[13px] font-bold text-white">Detail Pembayaran</h2>
          <PaymentPanel method={method} invoice={invoice} total={pricing.total} />
        </section>

        <div className="flex items-start gap-2 rounded-xl bg-white/[0.03] px-3.5 py-3 text-[10px] leading-relaxed text-muted ring-1 ring-white/5">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
          Mode demo: tidak ada transaksi nyata. Gunakan tombol simulasi di bawah untuk
          menyelesaikan alur.
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-white/10 bg-bg/95 px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <Button
          fullWidth
          size="lg"
          onClick={handleSuccess}
          loading={processing}
          disabled={expired}
        >
          {processing ? "Memproses pembayaran..." : "Simulasikan Pembayaran Berhasil"}
        </Button>
        <button
          type="button"
          onClick={handleFail}
          disabled={processing || expired}
          className="mt-1 w-full py-2 text-[10px] font-semibold text-danger/70 disabled:opacity-30"
        >
          Simulasikan Pembayaran Gagal
        </button>
      </div>
    </div>
  );
}
