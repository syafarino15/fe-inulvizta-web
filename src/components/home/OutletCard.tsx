import { Clock, MapPin, Star } from "lucide-react";

import { outlet } from "@/data/outlet";
import { formatIDR } from "@/lib/format";

export function OutletCard() {
  return (
    <div className="overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10">
      <div className="relative h-24 bg-[linear-gradient(135deg,#2a0710_0%,#170609_55%,#0c0c10_100%)]">
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_20%_130%,rgba(225,29,72,0.55),transparent_55%),radial-gradient(circle_at_85%_-20%,rgba(245,197,66,0.35),transparent_45%)]" />
        <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-black/30 text-lg ring-1 ring-white/15">
            🎤
          </span>
          <div>
            <p className="text-[13px] font-bold leading-tight">{outlet.name}</p>
            <p className="text-[10px] text-white/60">{outlet.city}, Jawa Tengah</p>
          </div>
        </div>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-1 text-[10px] font-semibold text-gold ring-1 ring-white/10">
          <Star className="h-3 w-3 fill-gold" />
          {outlet.rating.toFixed(1)}
          <span className="text-white/45">({outlet.reviewCount})</span>
        </span>
      </div>

      <div className="space-y-2.5 p-4">
        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-soft" />
          {outlet.address}
        </p>
        <p className="flex items-center gap-2 text-[11px] text-muted">
          <Clock className="h-3.5 w-3.5 text-primary-soft" />
          Buka setiap hari {outlet.openTime}–{outlet.closeTime}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {outlet.facilities.slice(0, 5).map((facility) => (
            <span
              key={facility}
              className="rounded-full bg-white/5 px-2 py-1 text-[9px] text-zinc-300 ring-1 ring-white/10"
            >
              {facility}
            </span>
          ))}
        </div>

        <a
          href={outlet.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-1 flex h-9 items-center justify-center rounded-xl bg-white/5 text-[11px] font-semibold text-zinc-200 ring-1 ring-white/10"
        >
          Buka di Google Maps
        </a>
      </div>
    </div>
  );
}

export function OutletMiniStats() {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-xl bg-surface p-3 ring-1 ring-white/10">
        <p className="text-[10px] text-muted">Harga mulai</p>
        <p className="mt-0.5 text-sm font-bold text-white">{formatIDR(75_000)}/jam</p>
      </div>
      <div className="rounded-xl bg-surface p-3 ring-1 ring-white/10">
        <p className="text-[10px] text-muted">Kapasitas</p>
        <p className="mt-0.5 text-sm font-bold text-white">4–15 orang</p>
      </div>
    </div>
  );
}
