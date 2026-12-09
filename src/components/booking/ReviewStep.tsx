"use client";

import { useState, type ReactNode } from "react";
import { CalendarDays, Check, Clock, Tag, Users } from "lucide-react";

import { StepTitle } from "@/components/booking/StepTitle";
import { EmptyState } from "@/components/ui/EmptyState";
import { PriceBreakdown } from "@/components/ui/PriceBreakdown";
import { getRoom } from "@/data/rooms";
import { promos } from "@/data/promos";
import { addonLinesFromDraft, addonSubtotal } from "@/lib/addons";
import { buildPriceSummary } from "@/lib/pricing";
import { validatePromoCode } from "@/lib/promo";
import {
  formatDateLong,
  formatIDR,
  formatTimeRange,
} from "@/lib/format";
import { useBookingStore } from "@/lib/store/booking-store";
import { toast } from "@/lib/store/toast-store";
import { validateCustomer } from "@/lib/validation";
import { cn } from "@/lib/utils";

const inputClass =
  "h-11 w-full rounded-xl bg-white/5 px-3.5 text-sm text-white placeholder:text-white/25 ring-1 ring-white/10 outline-none transition focus:ring-primary/60";

interface ReviewStepProps {
  validationAttempt: number;
}

export function ReviewStep({ validationAttempt }: ReviewStepProps) {
  const draft = useBookingStore((state) => state.draft);
  const setStep = useBookingStore((state) => state.setStep);
  const setCustomer = useBookingStore((state) => state.setCustomer);
  const applyVoucher = useBookingStore((state) => state.applyVoucher);
  const [voucherInput, setVoucherInput] = useState(draft.voucherCode ?? "");
  const [voucherFeedback, setVoucherFeedback] = useState<string | null>(null);

  const room = draft.roomTypeId ? getRoom(draft.roomTypeId) : undefined;
  const addons = addonLinesFromDraft(draft.addons);
  const roomSubtotal = (room?.pricePerHour ?? 0) * draft.durationHours;
  const subtotal = roomSubtotal + addonSubtotal(draft.addons);

  const promoCheck = draft.voucherCode
    ? validatePromoCode(draft.voucherCode, subtotal, draft.date)
    : null;

  const pricing = buildPriceSummary({
    roomPricePerHour: room?.pricePerHour ?? 0,
    durationHours: draft.durationHours,
    addonLines: addons,
    promo: promoCheck?.valid ? promoCheck.promo : null,
  });

  const errors = validateCustomer(draft.customer);
  const showErrors = validationAttempt > 0;

  if (!room || !draft.startTime) {
    return (
      <div className="px-5 pt-6">
        <EmptyState
          emoji="🧾"
          title="Booking belum lengkap"
          description="Pilih jadwal dan ruangan terlebih dahulu."
        />
      </div>
    );
  }

  const applyCode = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const result = validatePromoCode(normalized, subtotal, draft.date);
    if (result.valid && result.promo) {
      applyVoucher(result.promo.code);
      setVoucherFeedback(null);
      toast(result.message, "success");
    } else {
      setVoucherFeedback(result.message);
    }
  };

  const removeVoucher = () => {
    applyVoucher(null);
    setVoucherInput("");
    setVoucherFeedback(null);
  };

  return (
    <div className="space-y-4 px-5 pt-5">
      <section className="rounded-2xl bg-surface p-4 ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-bold text-white">Detail Booking</h2>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="text-[11px] font-semibold text-primary-soft"
          >
            Ubah
          </button>
        </div>

        <div className="mt-3 space-y-2.5 text-[12px]">
          <Detail icon={CalendarDays} label={formatDateLong(draft.date)} />
          <Detail
            icon={Clock}
            label={`${formatTimeRange(draft.startTime, draft.durationHours)} • ${draft.durationHours} jam`}
          />
          <Detail icon={Users} label={`${draft.guests} tamu`} />
          <Detail
            icon={Tag}
            label={`${room.name} • ${formatIDR(room.pricePerHour)}/jam`}
            action={
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-[10px] font-semibold text-primary-soft"
              >
                Ubah
              </button>
            }
          />
        </div>

        {addons.length > 0 ? (
          <div className="mt-3 border-t border-white/5 pt-2.5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-wide text-muted">
                Tambahan ({addons.length} jenis)
              </p>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-[10px] font-semibold text-primary-soft"
              >
                Ubah
              </button>
            </div>
            <ul className="mt-1.5 space-y-1">
              {addons.map((line) => (
                <li key={line.id} className="flex justify-between text-[11px] text-zinc-300">
                  <span>
                    {line.qty}× {line.name}
                  </span>
                  <span>{formatIDR(line.price * line.qty)}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setStep(3)}
            className="mt-3 w-full rounded-xl border border-dashed border-white/15 py-2 text-[11px] font-medium text-muted"
          >
            + Tambah makanan atau layanan
          </button>
        )}
      </section>

      <section className="rounded-2xl bg-surface p-4 ring-1 ring-white/10">
        <h2 className="text-[13px] font-bold text-white">Data Pemesan</h2>
        <div className="mt-3 space-y-3">
          <Field label="Nama lengkap" error={showErrors ? errors.name : undefined}>
            <input
              value={draft.customer.name}
              onChange={(event) => setCustomer({ name: event.target.value })}
              placeholder="Contoh: Rani Putri"
              className={inputClass}
              autoComplete="name"
            />
          </Field>

          <Field label="Nomor HP" error={showErrors ? errors.phone : undefined}>
            <input
              value={draft.customer.phone}
              onChange={(event) => setCustomer({ phone: event.target.value })}
              placeholder="081234567890"
              inputMode="tel"
              className={inputClass}
              autoComplete="tel"
            />
          </Field>

          <Field label="Email (opsional)" error={showErrors ? errors.email : undefined}>
            <input
              value={draft.customer.email}
              onChange={(event) => setCustomer({ email: event.target.value })}
              placeholder="nama@email.com"
              type="email"
              className={inputClass}
              autoComplete="email"
            />
          </Field>

          <Field label="Catatan (opsional)">
            <textarea
              value={draft.customer.note}
              onChange={(event) => setCustomer({ note: event.target.value })}
              placeholder="Contoh: ulang tahun, minta lagu tertentu, alergi makanan"
              rows={2}
              className="w-full resize-none rounded-xl bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-white/25 ring-1 ring-white/10 outline-none transition focus:ring-primary/60"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl bg-surface p-4 ring-1 ring-white/10">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-bold text-white">Kode Promo</h2>
          <Tag className="h-4 w-4 text-muted" />
        </div>

        {promoCheck?.valid ? (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-emerald-500/10 px-3 py-2.5 ring-1 ring-emerald-400/25">
            <div className="flex items-center gap-2 text-[11px] text-emerald-200">
              <Check className="h-4 w-4" />
              <span>
                <span className="font-bold">{promoCheck.promo?.code}</span> dipakai • hemat{" "}
                {formatIDR(promoCheck.discount)}
              </span>
            </div>
            <button
              type="button"
              onClick={removeVoucher}
              className="text-[10px] font-semibold text-emerald-300/70"
            >
              Hapus
            </button>
          </div>
        ) : (
          <>
            <div className="mt-3 flex gap-2">
              <input
                value={voucherInput}
                onChange={(event) => {
                  setVoucherInput(event.target.value);
                  setVoucherFeedback(null);
                }}
                placeholder="Ketik kode promo"
                className={cn(inputClass, "h-10 flex-1 font-mono uppercase")}
              />
              <button
                type="button"
                onClick={() => applyCode(voucherInput)}
                className="h-10 shrink-0 rounded-xl bg-primary/15 px-4 text-[12px] font-semibold text-primary-soft ring-1 ring-primary/30"
              >
                Terapkan
              </button>
            </div>

            {voucherFeedback ? (
              <p className="mt-2 text-[10px] text-danger">{voucherFeedback}</p>
            ) : draft.voucherCode ? (
              <p className="mt-2 text-[10px] text-warning">{promoCheck?.message}</p>
            ) : null}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {promos.slice(0, 3).map((promo) => (
                <button
                  key={promo.id}
                  type="button"
                  onClick={() => {
                    setVoucherInput(promo.code);
                    applyCode(promo.code);
                  }}
                  className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[9px] font-medium text-zinc-300 ring-1 ring-white/10"
                >
                  {promo.code}
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="rounded-2xl bg-surface p-4 ring-1 ring-white/10">
        <StepTitle label="Rincian Harga" />
        <PriceBreakdown summary={pricing} voucherCode={promoCheck?.valid ? draft.voucherCode : undefined} />
      </section>
    </div>
  );
}

function Detail({
  icon: Icon,
  label,
  action,
}: {
  icon: typeof CalendarDays;
  label: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon className="h-3.5 w-3.5 shrink-0 text-muted" />
      <span className="flex-1 text-zinc-200">{label}</span>
      {action}
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-medium uppercase tracking-wide text-muted">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1 block text-[10px] text-danger">{error}</span> : null}
    </label>
  );
}
