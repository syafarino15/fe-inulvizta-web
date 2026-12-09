"use client";

import type { LucideIcon } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { CalendarDays, Clock, Ticket as TicketIcon, Wallet } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { PriceBreakdown } from "@/components/ui/PriceBreakdown";
import { ticketQrValue } from "@/lib/booking-code";
import { BOOKING_STATUS_META } from "@/lib/booking-status";
import { formatDateLong, formatIDR } from "@/lib/format";
import type { Booking } from "@/lib/types";

export function BookingTicket({ booking }: { booking: Booking }) {
  const status = BOOKING_STATUS_META[booking.status];

  return (
    <article className="overflow-hidden rounded-3xl bg-surface ring-1 ring-white/10">
      <div className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#5a0d11] via-[#3a0608] to-[#1a0206] p-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/50">Kode Booking</p>
          <p className="mt-1 font-mono text-lg font-bold tracking-wider text-white">
            {booking.code}
          </p>
          <p className="mt-1 text-[11px] text-white/45">{booking.outletName}</p>
        </div>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      <div className="px-5 pb-5">
        {booking.status === "confirmed" ? (
          <>
            <div className="mx-auto w-fit rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
              <QRCodeSVG
                value={ticketQrValue(booking.code)}
                size={148}
                level="M"
                bgColor="#ffffff"
                fgColor="#111114"
              />
            </div>
            <p className="mt-3 text-center text-[11px] text-muted">
              Tunjukkan QR ini ke resepsionis saat datang
            </p>
          </>
        ) : (
          <div className="mx-auto mt-1 w-fit max-w-[290px] rounded-2xl bg-white/5 px-6 py-5 text-center ring-1 ring-white/10">
            <p className="text-3xl">
              {booking.status === "cancelled" ? "🚫" : booking.status === "completed" ? "🎉" : "⌛"}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              E-ticket sudah tidak berlaku untuk pesanan berstatus {status.label.toLowerCase()}.
            </p>
          </div>
        )}

        <div className="relative my-5 border-t border-dashed border-white/15">
          <span className="absolute -left-8 -top-3 h-6 w-6 rounded-full bg-bg" />
          <span className="absolute -right-8 -top-3 h-6 w-6 rounded-full bg-bg" />
        </div>

        <div className="grid gap-3">
          <DetailRow
            icon={CalendarDays}
            label="Tanggal"
            value={formatDateLong(booking.date)}
          />
          <DetailRow
            icon={Clock}
            label="Jam"
            value={`${booking.startTime} – ${booking.endTime} (${booking.durationHours} jam)`}
          />
          <DetailRow
            icon={TicketIcon}
            label="Ruangan"
            value={`${booking.roomName} • ${booking.guests} tamu`}
          />
          <DetailRow icon={Wallet} label="Metode bayar" value={booking.paymentMethod} />
        </div>

        {booking.addons.length > 0 ? (
          <div className="mt-5 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
              Tambahan
            </p>
            <ul className="mt-2 space-y-1.5">
              {booking.addons.map((line) => (
                <li key={line.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-zinc-300">
                    {line.qty}× {line.name}
                  </span>
                  <span className="shrink-0 font-medium text-zinc-200">
                    {formatIDR(line.price * line.qty)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-5">
          <PriceBreakdown summary={booking.pricing} voucherCode={booking.voucherCode} />
        </div>

        <p className="mt-4 text-center text-[10px] text-white/30">
          Demo InulVista • Pembayaran disimulasikan
        </p>
      </div>
    </article>
  );
}

function DetailRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-zinc-300">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wide text-muted">{label}</p>
        <p className="text-sm font-semibold leading-snug text-zinc-100">{value}</p>
      </div>
    </div>
  );
}
