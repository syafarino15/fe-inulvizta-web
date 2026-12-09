"use client";

import { useEffect } from "react";
import { Check, Clock, Users } from "lucide-react";

import { StepTitle } from "@/components/booking/StepTitle";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { rooms } from "@/data/rooms";
import {
  isRoomAvailable,
  isStartTimeValidForDuration,
  unitsLeft,
} from "@/lib/availability";
import {
  formatDateMedium,
  formatIDR,
  formatTimeRange,
} from "@/lib/format";
import { useBookingStore } from "@/lib/store/booking-store";
import { cn } from "@/lib/utils";

export function RoomStep() {
  const draft = useBookingStore((state) => state.draft);
  const selectRoom = useBookingStore((state) => state.selectRoom);
  const setStep = useBookingStore((state) => state.setStep);
  const startTime = draft.startTime;

  useEffect(() => {
    if (!startTime || !draft.roomTypeId) return;
    const room = rooms.find((item) => item.id === draft.roomTypeId);
    if (!room) return;
    if (!isRoomAvailable(room, draft.date, startTime, draft.durationHours, draft.guests)) {
      selectRoom(null);
    }
  }, [startTime, draft.roomTypeId, draft.date, draft.durationHours, draft.guests, selectRoom]);

  if (!startTime) {
    return (
      <div className="px-5 pt-6">
        <EmptyState
          emoji="🕒"
          title="Jadwal belum dipilih"
          description="Pilih tanggal, durasi, dan jam mulai terlebih dahulu."
          action={
            <Button size="sm" onClick={() => setStep(1)}>
              Atur jadwal
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="px-5 pt-5">
      <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-surface/70 px-3.5 py-2.5 text-[11px] text-zinc-300 ring-1 ring-white/10">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-primary-soft" />
          {formatDateMedium(draft.date)} • {formatTimeRange(startTime, draft.durationHours)}
        </span>
        <button
          type="button"
          onClick={() => setStep(1)}
          className="shrink-0 font-semibold text-primary-soft"
        >
          Ubah
        </button>
      </div>

      <StepTitle
        label="Pilih Ruangan"
        hint={`${draft.guests} tamu • ${draft.durationHours} jam`}
      />

      <div className="space-y-3">
        {rooms.map((room) => {
          const left = unitsLeft(room, draft.date, startTime, draft.durationHours);
          const capacityOk = room.capacity >= draft.guests;
          const durationOk = isStartTimeValidForDuration(startTime, draft.durationHours);
          const selected = draft.roomTypeId === room.id;
          const available = capacityOk && durationOk && left > 0;

          return (
            <button
              key={room.id}
              type="button"
              data-testid={`room-${room.id}`}
              disabled={!available}
              onClick={() => selectRoom(room.id)}
              aria-pressed={selected}
              className={cn(
                "relative w-full overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-left ring-1 transition",
                room.theme.gradient,
                selected
                  ? "ring-2 ring-primary-soft"
                  : available
                    ? "ring-white/10 hover:ring-white/20"
                    : "opacity-45 ring-white/5",
              )}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-black/25 text-2xl ring-1 ring-white/10">
                  {room.emoji}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[15px] font-bold text-white">{room.name}</h3>
                      <p className="text-[10px] text-white/60">{room.tagline}</p>
                    </div>
                    <span
                      className={cn(
                        "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ring-1",
                        selected
                          ? "bg-primary-soft text-white ring-white/30"
                          : "bg-black/20 ring-white/20",
                      )}
                    >
                      {selected ? <Check className="h-3 w-3" /> : null}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[9px] text-white/80 ring-1 ring-white/10">
                      <Users className="h-2.5 w-2.5" />
                      {room.capacity} orang
                    </span>
                    {room.facilities.slice(0, 2).map((facility) => (
                      <span
                        key={facility}
                        className="rounded-full bg-black/20 px-2 py-0.5 text-[9px] text-white/65 ring-1 ring-white/10"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-end justify-between gap-2 border-t border-white/10 pt-2">
                    <div>
                      <p className="text-[10px] text-white/55">Total {draft.durationHours} jam</p>
                      <p className="text-[15px] font-extrabold text-white">
                        {formatIDR(room.pricePerHour * draft.durationHours)}
                      </p>
                    </div>
                    {!capacityOk ? (
                      <Badge tone="warning">Maks {room.capacity} orang</Badge>
                    ) : left === 0 ? (
                      <Badge tone="danger">Penuh</Badge>
                    ) : left <= 2 ? (
                      <Badge tone="warning">Tersisa {left}</Badge>
                    ) : (
                      <Badge tone="success">Tersedia</Badge>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
