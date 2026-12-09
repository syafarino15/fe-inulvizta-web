import Link from "next/link";

import { formatIDR } from "@/lib/format";
import type { MenuItem } from "@/lib/types";

export function MenuTeaserCard({ item }: { item: MenuItem }) {
  return (
    <Link
      href="/menu"
      className="flex w-[146px] shrink-0 flex-col rounded-2xl bg-surface p-3 ring-1 ring-white/10 transition active:scale-[0.99]"
    >
      <span className="grid h-20 place-items-center rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] text-3xl ring-1 ring-white/5">
        {item.emoji}
      </span>
      <div className="mt-2 flex flex-1 flex-col justify-between">
        <div>
          <p className="line-clamp-2 text-[12px] font-semibold leading-snug text-zinc-100">
            {item.name}
          </p>
          {item.badge ? (
            <span className="mt-1 inline-block rounded bg-primary/15 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-primary-soft">
              {item.badge === "best" ? "Best seller" : "Baru"}
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 text-[12px] font-bold text-gold">{formatIDR(item.price)}</p>
      </div>
    </Link>
  );
}
