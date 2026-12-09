import { describe, expect, it } from "vitest";

import { isValidCustomer, validateCustomer } from "@/lib/validation";
import type { CustomerInfo } from "@/lib/types";

const validCustomer: CustomerInfo = {
  name: "Rani Putri",
  phone: "081234567890",
  email: "rani@example.com",
  note: "",
};

describe("validateCustomer", () => {
  it("meloloskan data yang valid", () => {
    expect(validateCustomer(validCustomer)).toEqual({});
    expect(isValidCustomer(validCustomer)).toBe(true);
  });

  it("menolak nama terlalu pendek", () => {
    const errors = validateCustomer({ ...validCustomer, name: "R" });
    expect(errors.name).toContain("minimal 2 karakter");
  });

  it("menolak nomor HP tidak valid", () => {
    expect(validateCustomer({ ...validCustomer, phone: "12345" }).phone).toBeDefined();
    expect(validateCustomer({ ...validCustomer, phone: "" }).phone).toContain("wajib");
  });

  it("menerima nomor HP format +62 dan 62", () => {
    expect(validateCustomer({ ...validCustomer, phone: "+6281234567890" }).phone).toBeUndefined();
    expect(validateCustomer({ ...validCustomer, phone: "6281234567890" }).phone).toBeUndefined();
  });

  it("menolak email dengan format salah", () => {
    const errors = validateCustomer({ ...validCustomer, email: "bukan-email" });
    expect(errors.email).toBeDefined();
  });

  it("meloloskan email kosong karena opsional", () => {
    expect(validateCustomer({ ...validCustomer, email: "" }).email).toBeUndefined();
  });
});
