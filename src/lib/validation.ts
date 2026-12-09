import type { CustomerInfo } from "@/lib/types";

export type CustomerErrors = Partial<Record<keyof CustomerInfo, string>>;

const PHONE_PATTERN = /^(\+62|62|0)8[1-9][0-9]{6,10}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCustomer(customer: CustomerInfo): CustomerErrors {
  const errors: CustomerErrors = {};

  if (customer.name.trim().length < 2) {
    errors.name = "Nama minimal 2 karakter.";
  }

  const phone = customer.phone.replace(/[\s-]/g, "");
  if (!phone) {
    errors.phone = "Nomor HP wajib diisi.";
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Nomor HP tidak valid (contoh: 081234567890).";
  }

  if (customer.email.trim() && !EMAIL_PATTERN.test(customer.email.trim())) {
    errors.email = "Format email tidak valid.";
  }

  return errors;
}

export function isValidCustomer(customer: CustomerInfo): boolean {
  return Object.keys(validateCustomer(customer)).length === 0;
}
