"use client";

import { DateStrip } from "@/components/booking/DateStrip";
import { DurationPicker } from "@/components/booking/DurationPicker";
import { StepTitle } from "@/components/booking/StepTitle";
import { TimeGrid } from "@/components/booking/TimeGrid";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { MAX_GUESTS } from "@/lib/availability";
import { useBookingStore } from "@/lib/store/booking-store";

export function ScheduleStep() {
  const draft = useBookingStore((state) => state.draft);
  const setDate = useBookingStore((state) => state.setDate);
  const setDuration = useBookingStore((state) => state.setDuration);
  const setGuests = useBookingStore((state) => state.setGuests);
  const setStartTime = useBookingStore((state) => state.setStartTime);

  return (
    <div className="space-y-6 px-5 pt-5">
      <section>
        <StepTitle label="01 · Pilih Tanggal" hint="7 hari ke depan" />
        <DateStrip selected={draft.date} onSelect={setDate} />
      </section>

      <section className="flex items-center justify-between gap-3 rounded-2xl bg-surface p-4 ring-1 ring-white/10">
        <div>
          <p className="text-[13px] font-semibold text-white">Jumlah Tamu</p>
          <p className="text-[11px] text-muted">Maksimal {MAX_GUESTS} orang per room</p>
        </div>
        <QtyStepper
          value={draft.guests}
          min={1}
          max={MAX_GUESTS}
          onChange={setGuests}
        />
      </section>

      <section>
        <StepTitle label="02 · Durasi" hint="Pilih 1–4 jam" />
        <DurationPicker value={draft.durationHours} onChange={setDuration} />
      </section>

      <section>
        <StepTitle label="03 · Jam Mulai" hint={`${draft.durationHours} jam`} />
        <TimeGrid
          date={draft.date}
          durationHours={draft.durationHours}
          guests={draft.guests}
          selected={draft.startTime}
          onSelect={setStartTime}
        />
      </section>
    </div>
  );
}
