import { promos } from "@/data/promos";
import { DAY_SHORT, dayIndex, formatIDR } from "@/lib/format";
import { calcPromoDiscount } from "@/lib/pricing";
import type { Promo } from "@/lib/types";

export interface PromoValidation {
  valid: boolean;
  discount: number;
  message: string;
  promo: Promo | null;
}

export function findPromo(code: string): Promo | null {
  const normalized = code.trim().toUpperCase();
  return promos.find((promo) => promo.code === normalized) ?? null;
}

export function validatePromoCode(
  rawCode: string,
  subtotal: number,
  dateISO: string,
): PromoValidation {
  const code = rawCode.trim().toUpperCase();

  if (!code) {
    return {
      valid: false,
      discount: 0,
      message: "Masukkan kode promo terlebih dahulu.",
      promo: null,
    };
  }

  const promo = findPromo(code);
  if (!promo) {
    return {
      valid: false,
      discount: 0,
      message: "Kode promo tidak ditemukan.",
      promo: null,
    };
  }

  if (promo.validUntil < dateISO) {
    return {
      valid: false,
      discount: 0,
      message: "Kode promo sudah kedaluwarsa.",
      promo,
    };
  }

  if (subtotal < promo.minSpend) {
    return {
      valid: false,
      discount: 0,
      message: `Minimal transaksi ${formatIDR(promo.minSpend)} untuk memakai kode ini.`,
      promo,
    };
  }

  if (promo.days && !promo.days.includes(dayIndex(dateISO))) {
    const allowed = promo.days.map((day) => DAY_SHORT[day]).join(", ");
    return {
      valid: false,
      discount: 0,
      message: `Kode ini hanya berlaku ${allowed}.`,
      promo,
    };
  }

  const discount = calcPromoDiscount(promo, subtotal);
  if (discount <= 0) {
    return {
      valid: false,
      discount: 0,
      message: "Kode promo tidak dapat digunakan untuk pesanan ini.",
      promo,
    };
  }

  return {
    valid: true,
    discount,
    message: `Kode ${promo.code} berhasil dipakai.`,
    promo,
  };
}
