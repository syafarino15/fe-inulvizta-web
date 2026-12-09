import type { BadgeTone, BookingStatus } from "@/lib/types";

interface StatusMeta {
  label: string;
  tone: BadgeTone;
  description: string;
}

export const BOOKING_STATUS_META: Record<BookingStatus, StatusMeta> = {
  pending: {
    label: "Menunggu Pembayaran",
    tone: "warning",
    description: "Selesaikan pembayaran sebelum waktu habis.",
  },
  confirmed: {
    label: "Terkonfirmasi",
    tone: "success",
    description: "Tunjukkan e-ticket ini di resepsionis saat datang.",
  },
  completed: {
    label: "Selesai",
    tone: "info",
    description: "Terima kasih sudah berkaraoke di Inul Vizta.",
  },
  cancelled: {
    label: "Dibatalkan",
    tone: "danger",
    description: "Pesanan ini sudah dibatalkan.",
  },
  expired: {
    label: "Kedaluwarsa",
    tone: "neutral",
    description: "Waktu pembayaran sudah habis.",
  },
};
