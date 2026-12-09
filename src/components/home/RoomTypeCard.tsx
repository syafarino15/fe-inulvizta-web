"use client";

import Link from "next/link";
import { ArrowUpRight, Users } from "lucide-react";

import { useBookingStore } from "@/lib/store/booking-store";
import { formatCompactIDR } from "@/lib/format";
import type { RoomType } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RoomTypeCard({ room }: { room: RoomType }) {
  const selectRoom = useBookingStore((state) => state.selectRoom);

  return (
    <Link
      href="/booking"
      onClick={() => selectRoom(room.id)}
      className={cn(
        "relative flex w-[248px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-4 ring-1 ring-white/10 transition active:scale-[0.99]",
        room.theme.gradient,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-black/25 text-xl ring-1 ring-white/10">
          {room.emoji}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-[10px] font-semibold text-white/85 ring-1 ring-white/10">
          <Users className="h-3 w-3" />
          {room.capacity} org
        </span>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-1.5">
          <h3 className="text-base font-bold text-white">{room.name}</h3>
          <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
        </div>
        <p className="mt-0.5 line-clamp-1 text-[11px] text-white/65">{room.tagline}</p>

        <div className="mt-3 flex flex-wrap gap-1">
          {room.facilities.slice(0, 2).map((facility) => (
            <span
              key={facility}
              className="rounded-md bg-black/20 px-1.5 py-0.5 text-[9px] text-white/70 ring-1 ring-white/10"
            >
              {facility}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-end justify-between border-t border-white/10 pt-2.5">
          <p className="text-[11px] text-white/60">Mulai</p>
          <p className="text-sm font-extrabold text-white">
            {formatCompactIDR(room.pricePerHour)}
            <span className="text-[10px] font-medium text-white/60"> /jam</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
