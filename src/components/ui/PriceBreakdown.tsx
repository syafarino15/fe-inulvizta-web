import { formatIDR } from "@/lib/format";
import type { PriceSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PriceBreakdownProps {
  summary: PriceSummary;
  voucherCode?: string | null;
  className?: string;
}

export function PriceBreakdown({ summary, voucherCode, className }: PriceBreakdownProps) {
  return (
    <div className={cn("space-y-2.5 text-sm", className)}>
      <Row label="Sewa ruangan" value={formatIDR(summary.roomSubtotal)} />
      {summary.addonSubtotal > 0 ? (
        <Row label="Tambahan F&B & layanan" value={formatIDR(summary.addonSubtotal)} />
      ) : null}
      {summary.discount > 0 ? (
        <div className="flex items-center justify-between text-emerald-300">
          <span>Diskon{voucherCode ? ` (${voucherCode})` : ""}</span>
          <span className="font-semibold">-{formatIDR(summary.discount)}</span>
        </div>
      ) : null}
      <Row label="Biaya layanan (5%)" value={formatIDR(summary.serviceFee)} />
      <div className="mt-1 flex items-end justify-between border-t border-white/10 pt-3">
        <span className="text-sm font-semibold text-zinc-200">Total</span>
        <span className="text-xl font-extrabold text-white">{formatIDR(summary.total)}</span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-zinc-300">
      <span>{label}</span>
      <span className="font-medium text-zinc-100">{value}</span>
    </div>
  );
}
