"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Ticket } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { promos } from "@/data/promos";
import { copyToClipboard } from "@/lib/clipboard";
import { formatDateShort, formatIDR } from "@/lib/format";
import { useBookingStore } from "@/lib/store/booking-store";
import { toast } from "@/lib/store/toast-store";
import type { Promo } from "@/lib/types";
import { cn } from "@/lib/utils";

function valueLabel(promo: Promo): string {
  if (promo.type === "percent") return `${promo.value}%`;
  return formatIDR(promo.value);
}

export default function PromosPage() {
  const router = useRouter();
  const applyVoucher = useBookingStore((state) => state.applyVoucher);
  const [active, setActive] = useState<Promo | null>(null);

  const handleCopy = async (code: string) => {
    const copied = await copyToClipboard(code);
    toast(
      copied ? `Kode ${code} disalin.` : "Gagal menyalin kode.",
      copied ? "success" : "error",
    );
  };

  const handleUse = (promo: Promo) => {
    applyVoucher(promo.code);
    setActive(null);
    toast(`Kode ${promo.code} siap dipakai. Lengkapi jadwal booking kamu.`, "success");
    router.push("/booking");
  };

  return (
    <div className="pb-28">
      <header className="px-5 pb-3 pt-[calc(20px+env(safe-area-inset-top))]">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
          InulVista
        </p>
        <h1 className="mt-1 text-[22px] font-extrabold text-white">Promo & Voucher</h1>
        <p className="mt-0.5 text-[11px] text-muted">
          Pakai kode promo saat booking untuk hemat lebih banyak.
        </p>
      </header>

      <div className="mx-5 flex items-start gap-2.5 rounded-xl bg-white/[0.03] px-3.5 py-3 ring-1 ring-white/5">
        <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
        <p className="text-[10px] leading-relaxed text-muted">
          Kode promo dapat dimasukkan di langkah Ringkasan saat booking. Diskon dihitung dari
          subtotal room + tambahan.
        </p>
      </div>

      <div className="mt-4 space-y-3 px-5">
        {promos.map((promo) => (
          <button
            key={promo.id}
            type="button"
            onClick={() => setActive(promo)}
            className={cn(
              "relative w-full overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-left ring-1 ring-white/10 transition active:scale-[0.99]",
              promo.gradient,
            )}
          >
            <span className="pointer-events-none absolute -bottom-8 -right-2 text-[92px] opacity-20">
              {promo.emoji}
            </span>

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Promo
                </p>
                <p className="mt-1 text-[26px] font-extrabold leading-none text-white">
                  {valueLabel(promo)}
                  <span className="ml-1 text-[10px] font-semibold uppercase text-white/70">
                    {promo.type === "percent" ? "off" : "potongan"}
                  </span>
                </p>
                <p className="mt-1.5 text-[13px] font-bold text-white">{promo.title}</p>
                <p className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-white/70">
                  {promo.subtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-lg bg-black/25 px-2 py-1 font-mono text-[10px] font-semibold text-white/90 ring-1 ring-white/15">
                {promo.code}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[10px] text-white/70">
              <span>Min. {formatIDR(promo.minSpend)}</span>
              <span>s.d. {formatDateShort(promo.validUntil)}</span>
            </div>
          </button>
        ))}
      </div>

      <Sheet
        open={Boolean(active)}
        onClose={() => setActive(null)}
        title={active?.title}
        footer={
          active ? (
            <Button fullWidth size="lg" onClick={() => handleUse(active)}>
              Pakai Kode Ini
            </Button>
          ) : null
        }
      >
        {active ? (
          <div>
            <p className="text-[13px] leading-relaxed text-muted">{active.subtitle}</p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
              <span className="font-mono text-lg font-bold tracking-wider text-white">
                {active.code}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(active.code)}
                className="inline-flex items-center gap-1 rounded-lg bg-primary/15 px-2.5 py-1.5 text-[10px] font-semibold text-primary-soft ring-1 ring-primary/25"
              >
                <Copy className="h-3 w-3" />
                Salin
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
              <div className="rounded-lg bg-white/[0.03] px-3 py-2 ring-1 ring-white/5">
                <p className="text-muted">Minimal transaksi</p>
                <p className="mt-0.5 font-semibold text-zinc-200">
                  {formatIDR(active.minSpend)}
                </p>
              </div>
              <div className="rounded-lg bg-white/[0.03] px-3 py-2 ring-1 ring-white/5">
                <p className="text-muted">Berlaku sampai</p>
                <p className="mt-0.5 font-semibold text-zinc-200">
                  {formatDateShort(active.validUntil)}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-wide text-muted">
              Syarat & ketentuan
            </p>
            <ul className="mt-1.5 space-y-1.5">
              {active.terms.map((term) => (
                <li key={term} className="flex gap-2 text-[10px] leading-relaxed text-zinc-300">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary-soft" />
                  {term}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Sheet>
    </div>
  );
}
