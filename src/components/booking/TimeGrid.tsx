"use client";

import { useMemo } from "react";

import {
  START_TIMES,
  hasAvailableRoom,
  isPastStart,
  isStartTimeValidForDuration,
} from "@/lib/availability";
import { cn } from "@/lib/utils";

interface TimeGridProps {
  date: string;
  durationHours: number;
  guests: number;
  selected: string | null;
  onSelect: (time: string) => void;
}

type SlotStatus = "ok" | "past" | "closed" | "full";

function getStatus(
  date: string,
  time: string,
  durationHours: number,
  guests: number,
): SlotStatus {
  if (isPastStart(date, time)) return "past";
  if (!isStartTimeValidForDuration(time, durationHours)) return "closed";
  if (!hasAvailableRoom(date, time, durationHours, guests)) return "full";
  return "ok";
}

export function TimeGrid({ date, durationHours, guests, selected, onSelect }: TimeGridProps) {
  const slots = useMemo(
    () =>
      START_TIMES.map((time) => ({
        time,
        status: getStatus(date, time, durationHours, guests),
      })),
    [date, durationHours, guests],
  );

  const hasAnyAvailable = slots.some((slot) => slot.status === "ok");

  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {slots.map(({ time, status }) => {
          const active = selected === time;
          const disabled = status !== "ok";

          return (
            <button
              key={time}
              type="button"
              data-testid={`slot-${time}`}
              disabled={disabled}
              onClick={() => onSelect(time)}
              aria-pressed={active}
              className={cn(
                "relative rounded-xl py-2.5 text-[13px] font-semibold ring-1 transition",
                active
                  ? "bg-gradient-to-b from-[#ff3d68] to-[#c2183f] text-white ring-white/20 shadow-[0_10px_24px_-14px_rgba(225,29,72,0.9)]"
                  : disabled
                    ? "bg-white/[0.02] text-white/25 ring-white/5"
                    : "bg-surface text-zinc-200 ring-white/10 hover:bg-surface-2",
              )}
            >
              {time}
              {status === "full" ? (
                <span className="absolute inset-x-0 -bottom-0.5 text-center text-[8px] font-medium text-danger/80">
                  penuh
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {!hasAnyAvailable ? (
        <p className="mt-3 rounded-xl bg-warning/10 px-3 py-2.5 text-[11px] leading-relaxed text-warning ring-1 ring-warning/20">
          Tidak ada slot tersedia untuk tanggal ini. Coba pilih tanggal lain atau kurangi
          jumlah tamu.
        </p>
      ) : (
        <p className="mt-2.5 text-[10px] text-muted">
          Jam operasional 10.00–24.00 • slot penuh berwarna redup
        </p>
      )}
    </div>
  );
}
