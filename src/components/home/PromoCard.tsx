import Link from "next/link";

import { formatCompactIDR, formatIDR } from "@/lib/format";
import type { Promo } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PromoCard({ promo }: { promo: Promo }) {
  const valueLabel =
    promo.type === "percent" ? `${promo.value}%` : formatCompactIDR(promo.value);

  return (
    <Link
      href="/promos"
      className={cn(
        "relative flex w-[232px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-4 ring-1 ring-white/10",
        promo.gradient,
      )}
    >
      <span className="pointer-events-none absolute -bottom-5 -right-2 text-[64px] opacity-20">
        {promo.emoji}
      </span>

      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-black/25 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.16em] text-white/90 ring-1 ring-white/15">
          Promo
        </span>
        <span className="rounded-md bg-black/30 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wide text-white/90 ring-1 ring-white/20">
          {promo.code}
        </span>
      </div>

      <div className="relative mt-4">
        <p className="text-[26px] font-extrabold leading-none text-white">
          {valueLabel}
          <span className="ml-1 text-[10px] font-bold uppercase tracking-wide text-white/80">
            {promo.type === "percent" ? "off" : "potongan"}
          </span>
        </p>
        <p className="mt-1.5 line-clamp-1 text-[12px] font-semibold text-white">{promo.title}</p>
        <p className="mt-0.5 text-[10px] text-white/65">Min. {formatIDR(promo.minSpend)}</p>
      </div>
    </Link>
  );
}
