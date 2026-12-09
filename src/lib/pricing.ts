import type { PriceSummary, Promo } from "@/lib/types";

export const SERVICE_FEE_RATE = 0.05;

export function roundTo100(value: number): number {
  return Math.round(value / 100) * 100;
}

export function calcPromoDiscount(promo: Promo, subtotal: number): number {
  if (promo.type === "amount") return Math.min(promo.value, subtotal);
  const raw = Math.round((subtotal * promo.value) / 100);
  return Math.min(raw, promo.maxDiscount ?? raw, subtotal);
}

export interface PriceInput {
  roomPricePerHour: number;
  durationHours: number;
  addonLines: { price: number; qty: number }[];
  promo?: Promo | null;
}

export function buildPriceSummary({
  roomPricePerHour,
  durationHours,
  addonLines,
  promo,
}: PriceInput): PriceSummary {
  const roomSubtotal = roomPricePerHour * durationHours;
  const addonSubtotal = addonLines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const subtotal = roomSubtotal + addonSubtotal;
  const discount = promo
    ? Math.max(0, Math.min(calcPromoDiscount(promo, subtotal), subtotal))
    : 0;
  const serviceFee = roundTo100((subtotal - discount) * SERVICE_FEE_RATE);
  const total = subtotal - discount + serviceFee;

  return { roomSubtotal, addonSubtotal, subtotal, discount, serviceFee, total };
}
