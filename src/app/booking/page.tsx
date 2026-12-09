"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { AddonStep } from "@/components/booking/AddonStep";
import { ReviewStep } from "@/components/booking/ReviewStep";
import { RoomStep } from "@/components/booking/RoomStep";
import { ScheduleStep } from "@/components/booking/ScheduleStep";
import { Stepper } from "@/components/booking/Stepper";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { getRoom } from "@/data/rooms";
import { addonLinesFromDraft, addonSubtotal } from "@/lib/addons";
import {
  hasAvailableRoom,
  isPastStart,
  isStartTimeValidForDuration,
} from "@/lib/availability";
import { formatIDR, startOfToday, toISODate } from "@/lib/format";
import { buildPriceSummary } from "@/lib/pricing";
import { validatePromoCode } from "@/lib/promo";
import { useBookingStore } from "@/lib/store/booking-store";
import { toast } from "@/lib/store/toast-store";
import { useMounted } from "@/lib/hooks/use-mounted";
import { isValidCustomer } from "@/lib/validation";

export default function BookingPage() {
  const router = useRouter();
  const mounted = useMounted();
  const { step, draft, nextStep, prevStep } = useBookingStore();
  const [validationAttempt, setValidationAttempt] = useState(0);

  useEffect(() => {
    if (!mounted) return;

    const today = toISODate(startOfToday());
    const initial = useBookingStore.getState();
    if (!initial.draft.date || initial.draft.date < today) {
      initial.setDate(today);
    }

    const state = useBookingStore.getState();
    const start = state.draft.startTime;
    if (
      start &&
      (isPastStart(state.draft.date, start) ||
        !isStartTimeValidForDuration(start, state.draft.durationHours) ||
        !hasAvailableRoom(state.draft.date, start, state.draft.durationHours, state.draft.guests))
    ) {
      state.setStartTime(null);
    }

    const room = state.draft.roomTypeId ? getRoom(state.draft.roomTypeId) : undefined;
    if (room && room.capacity < state.draft.guests) {
      state.selectRoom(null);
    }

    const params = new URLSearchParams(window.location.search);
    const promo = params.get("promo");
    if (promo) {
      state.applyVoucher(promo);
      toast(`Kode ${promo.toUpperCase()} siap dipakai di langkah ringkasan.`, "success");
      window.history.replaceState(null, "", "/booking");
    }
  }, [mounted]);

  const room = draft.roomTypeId ? getRoom(draft.roomTypeId) : undefined;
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
        <PageHeader title="Booking Karaoke" subtitle="Langkah 1 dari 4" backHref="/" />
        <Stepper step={1} />
        <div className="space-y-5 px-5 pt-6">
          <div className="skeleton h-4 w-32 rounded" />
          <div className="flex gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="skeleton h-[68px] w-[60px] shrink-0 rounded-xl" />
            ))}
          </div>
          <div className="skeleton h-[76px] rounded-2xl" />
          <div className="skeleton h-[68px] rounded-2xl" />
          <div className="skeleton h-[180px] rounded-2xl" />
        </div>
      </div>
    );
  }

  const canContinue =
    step === 1 ? Boolean(draft.date && draft.startTime) : step === 2 ? Boolean(draft.roomTypeId) : true;

  const ctaLabel =
    step === 1
      ? "Pilih Ruangan"
      : step === 2
        ? "Lanjut ke Tambahan"
        : step === 3
          ? "Lanjut ke Ringkasan"
          : "Lanjut ke Pembayaran";

  const handleNext = () => {
    if (step === 1 && !draft.startTime) {
      toast("Pilih jam mulai terlebih dahulu.", "error");
      return;
    }
    if (step === 2 && !draft.roomTypeId) {
      toast("Pilih ruangan terlebih dahulu.", "error");
      return;
    }
    if (step === 4) {
      if (!isValidCustomer(draft.customer)) {
        setValidationAttempt((value) => value + 1);
        toast("Lengkapi data pemesan dengan benar.", "error");
        return;
      }
      router.push("/payment");
      return;
    }
    nextStep();
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <PageHeader
        title="Booking Karaoke"
        subtitle={`Langkah ${step} dari 4`}
        onBack={() => {
          if (step > 1) {
            prevStep();
          } else {
            router.push("/");
          }
        }}
      />
      <Stepper step={step} />

      <div key={step} className="animate-fade-in-up pb-40">
        {step === 1 ? <ScheduleStep /> : null}
        {step === 2 ? <RoomStep /> : null}
        {step === 3 ? <AddonStep /> : null}
        {step === 4 ? <ReviewStep validationAttempt={validationAttempt} /> : null}
      </div>

      <div className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-white/10 bg-bg/95 px-5 pb-[calc(16px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          {step >= 2 ? (
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-muted">Total estimasi</p>
              <p className="truncate text-[17px] font-extrabold text-white">
                {formatIDR(pricing.total)}
              </p>
            </div>
          ) : null}
          <Button
            size="lg"
            onClick={handleNext}
            disabled={!canContinue}
            className={step >= 2 ? "flex-1" : "w-full"}
          >
            {ctaLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
