import { describe, expect, it } from "vitest";

import { promos } from "@/data/promos";
import { buildPriceSummary, calcPromoDiscount, roundTo100 } from "@/lib/pricing";
import type { Promo } from "@/lib/types";

function getPromo(code: string): Promo {
  const promo = promos.find((item) => item.code === code);
  if (!promo) throw new Error(`Promo ${code} tidak ditemukan`);
  return promo;
}

describe("roundTo100", () => {
  it("membulatkan ke ratusan terdekat", () => {
    expect(roundTo100(9_349)).toBe(9_300);
    expect(roundTo100(9_350)).toBe(9_400);
    expect(roundTo100(9_300)).toBe(9_300);
  });
});

describe("calcPromoDiscount", () => {
  it("menghitung diskon persen", () => {
    expect(calcPromoDiscount(getPromo("WEEKDAY20"), 300_000)).toBe(60_000);
  });

  it("menerapkan cap maksimal diskon persen", () => {
    expect(calcPromoDiscount(getPromo("WEEKDAY20"), 1_000_000)).toBe(100_000);
    expect(calcPromoDiscount(getPromo("BARU15"), 1_000_000)).toBe(75_000);
  });

  it("menghitung diskon nominal dan tidak melebihi subtotal", () => {
    expect(calcPromoDiscount(getPromo("HEMAT50"), 300_000)).toBe(50_000);
    expect(calcPromoDiscount(getPromo("HEMAT50"), 30_000)).toBe(30_000);
  });
});

describe("buildPriceSummary", () => {
  it("menghitung room + add-on + biaya layanan", () => {
    const summary = buildPriceSummary({
      roomPricePerHour: 75_000,
      durationHours: 2,
      addonLines: [{ price: 18_000, qty: 2 }],
    });

    expect(summary.roomSubtotal).toBe(150_000);
    expect(summary.addonSubtotal).toBe(36_000);
    expect(summary.subtotal).toBe(186_000);
    expect(summary.discount).toBe(0);
    expect(summary.serviceFee).toBe(9_300);
    expect(summary.total).toBe(195_300);
  });

  it("menerapkan diskon sebelum menghitung biaya layanan", () => {
    const summary = buildPriceSummary({
      roomPricePerHour: 75_000,
      durationHours: 2,
      addonLines: [{ price: 18_000, qty: 2 }],
      promo: getPromo("HEMAT50"),
    });

    expect(summary.discount).toBe(50_000);
    expect(summary.serviceFee).toBe(6_800);
    expect(summary.total).toBe(142_800);
  });

  it("menghitung total nol untuk booking kosong", () => {
    const summary = buildPriceSummary({
      roomPricePerHour: 0,
      durationHours: 2,
      addonLines: [],
    });

    expect(summary.total).toBe(0);
  });
});
