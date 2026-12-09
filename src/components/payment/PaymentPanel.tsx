"use client";

import { Copy } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

import { copyToClipboard } from "@/lib/clipboard";
import { toast } from "@/lib/store/toast-store";
import type { PaymentMethod } from "@/lib/types";

const inputClass =
  "h-11 w-full rounded-xl bg-white/5 px-3.5 text-sm text-white placeholder:text-white/25 ring-1 ring-white/10 outline-none transition focus:ring-primary/60";

function formatVaNumber(value: string): string {
  return value.replace(/(\d{4})(?=\d)/g, "$1 ");
}

interface PaymentPanelProps {
  method: PaymentMethod;
  invoice: string;
  total: number;
}

export function PaymentPanel({ method, invoice, total }: PaymentPanelProps) {
  const handleCopy = async () => {
    if (!method.vaNumber) return;
    const copied = await copyToClipboard(method.vaNumber);
    toast(
      copied ? "Nomor Virtual Account disalin." : "Gagal menyalin. Salin manual ya.",
      copied ? "success" : "error",
    );
  };

  return (
    <div className="animate-fade-in-up rounded-2xl bg-surface p-4 ring-1 ring-white/10">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-base ring-1 ring-white/10">
          {method.emoji}
        </span>
        <div>
          <p className="text-[13px] font-bold text-white">{method.name}</p>
          <p className="text-[10px] text-muted">{method.description}</p>
        </div>
      </div>

      {method.group === "qris" ? (
        <div className="mt-4 flex flex-col items-center">
          <div className="rounded-2xl bg-white p-3">
            <QRCodeSVG
              value={`INULVISTA|${invoice}|${total}`}
              size={168}
              level="M"
              bgColor="#ffffff"
              fgColor="#111114"
            />
          </div>
          <p className="mt-2 text-center text-[10px] text-muted">
            Scan dengan aplikasi e-wallet atau m-banking apa pun
          </p>
        </div>
      ) : null}

      {method.group === "va" && method.vaNumber ? (
        <div className="mt-4">
          <p className="text-[10px] uppercase tracking-wide text-muted">Nomor Virtual Account</p>
          <div className="mt-1 flex items-center justify-between gap-2 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10">
            <span className="font-mono text-[17px] font-bold tracking-wider text-white">
              {formatVaNumber(method.vaNumber)}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-primary/15 px-2.5 py-1.5 text-[10px] font-semibold text-primary-soft ring-1 ring-primary/25"
            >
              <Copy className="h-3 w-3" />
              Salin
            </button>
          </div>
          <ol className="mt-3 space-y-1.5 text-[10px] leading-relaxed text-muted">
            {[
              "Buka aplikasi m-banking atau ATM.",
              "Pilih Transfer → Virtual Account.",
              "Masukkan nomor VA di atas.",
              "Pastikan nominal sesuai, lalu selesaikan transfer.",
            ].map((step, index) => (
              <li key={step} className="flex gap-2">
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-white/10 text-[8px] font-bold text-zinc-300">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {method.group === "ewallet" ? (
        <div className="mt-4 rounded-xl bg-white/5 p-3 text-[11px] leading-relaxed text-zinc-300 ring-1 ring-white/10">
          Buka aplikasi <span className="font-semibold text-white">{method.name}</span>, pilih
          bayar dengan QRIS, lalu scan QR pada langkah berikutnya. Di demo ini kamu bisa langsung
          mensimulasikan pembayaran berhasil.
        </div>
      ) : null}

      {method.group === "card" ? (
        <div className="mt-4 space-y-2.5">
          <input placeholder="Nomor kartu" inputMode="numeric" className={inputClass} />
          <div className="grid grid-cols-2 gap-2">
            <input placeholder="MM/YY" inputMode="numeric" className={inputClass} />
            <input placeholder="CVV" inputMode="numeric" className={inputClass} />
          </div>
          <input placeholder="Nama pada kartu" className={inputClass} />
          <p className="text-[9px] text-white/30">
            Data kartu hanya ilustrasi dan tidak dikirim ke mana pun.
          </p>
        </div>
      ) : null}

      <p className="mt-3 text-center text-[9px] text-white/30">Invoice {invoice}</p>
    </div>
  );
}
