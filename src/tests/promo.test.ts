import { describe, expect, it } from "vitest";

import { promos } from "@/data/promos";
import { addDays, parseISODate, startOfToday, toISODate } from "@/lib/format";
import { validatePromoCode } from "@/lib/promo";

function nextWeekday(): string {
  let date = addDays(startOfToday(), 1);
  while (date.getDay() === 0 || date.getDay() === 6) {
    date = addDays(date, 1);
  }
  return toISODate(date);
}

function nextSunday(): string {
  let date = addDays(startOfToday(), 1);
  while (date.getDay() !== 0) {
    date = addDays(date, 1);
  }
  return toISODate(date);
}

function getPromo(code: string) {
  const promo = promos.find((item) => item.code === code);
  if (!promo) throw new Error(`Promo ${code} tidak ditemukan`);
  return promo;
}

describe("validatePromoCode", () => {
  it("menerima kode valid tanpa peduli huruf besar/kecil", () => {
    const result = validatePromoCode("weekday20", 300_000, nextWeekday());

    expect(result.valid).toBe(true);
    expect(result.discount).toBe(60_000);
    expect(result.promo?.code).toBe("WEEKDAY20");
    expect(result.message).toContain("berhasil");
  });

  it("menolak kode yang tidak ada", () => {
    const result = validatePromoCode("TIDAKADA", 300_000, nextWeekday());

    expect(result.valid).toBe(false);
    expect(result.discount).toBe(0);
    expect(result.message).toBe("Kode promo tidak ditemukan.");
  });

  it("menolak kode kosong", () => {
    const result = validatePromoCode("   ", 300_000, nextWeekday());

    expect(result.valid).toBe(false);
    expect(result.message).toContain("Masukkan kode promo");
  });

  it("menolak saat subtotal di bawah minimal transaksi", () => {
    const result = validatePromoCode("WEEKDAY20", 100_000, nextWeekday());

    expect(result.valid).toBe(false);
    expect(result.message).toContain("Minimal transaksi");
  });

  it("menolak promo weekday saat tanggal jatuh di hari Minggu", () => {
    const result = validatePromoCode("WEEKDAY20", 300_000, nextSunday());

    expect(result.valid).toBe(false);
    expect(result.message).toContain("hanya berlaku");
  });

  it("menolak kode yang sudah kedaluwarsa", () => {
    const promo = getPromo("WEEKDAY20");
    const afterExpiry = toISODate(addDays(parseISODate(promo.validUntil), 1));

    const result = validatePromoCode("WEEKDAY20", 300_000, afterExpiry);

    expect(result.valid).toBe(false);
    expect(result.message).toContain("kedaluwarsa");
  });

  it("menerapkan diskon nominal HEMAT50", () => {
    const result = validatePromoCode("HEMAT50", 300_000, nextWeekday());

    expect(result.valid).toBe(true);
    expect(result.discount).toBe(50_000);
  });
});
