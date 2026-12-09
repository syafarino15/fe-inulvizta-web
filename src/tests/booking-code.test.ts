import { describe, expect, it } from "vitest";

import { generateBookingCode, isBookingCode, ticketQrValue } from "@/lib/booking-code";

describe("booking code", () => {
  it("memakai format IVZ-YYMMDD-XXXX", () => {
    const code = generateBookingCode(new Date(2026, 11, 9));

    expect(code).toMatch(/^IVZ-261209-[A-Z0-9]{4}$/);
    expect(isBookingCode(code)).toBe(true);
  });

  it("menolak format yang salah", () => {
    expect(isBookingCode("IVZ-123-A")).toBe(false);
    expect(isBookingCode("BOOKING-261209-ABCD")).toBe(false);
  });

  it("membuat payload QR dari kode booking", () => {
    expect(ticketQrValue("IVZ-261209-ABCD")).toBe(
      "https://inulvista.demo/ticket/IVZ-261209-ABCD",
    );
  });
});
