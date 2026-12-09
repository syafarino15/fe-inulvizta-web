import type { PaymentMethod } from "@/lib/types";

export const paymentMethods: PaymentMethod[] = [
  {
    id: "qris",
    group: "qris",
    name: "QRIS",
    description: "Scan pakai semua e-wallet & m-banking",
    emoji: "🔳",
  },
  {
    id: "va-bca",
    group: "va",
    name: "BCA Virtual Account",
    description: "Transfer dari m-BCA atau ATM BCA",
    emoji: "🏦",
    vaNumber: "8808123456789012",
  },
  {
    id: "va-bni",
    group: "va",
    name: "BNI Virtual Account",
    description: "Transfer dari BNI Mobile atau ATM BNI",
    emoji: "🏦",
    vaNumber: "8810123456789013",
  },
  {
    id: "va-mandiri",
    group: "va",
    name: "Mandiri Virtual Account",
    description: "Transfer dari Livin' atau ATM Mandiri",
    emoji: "🏦",
    vaNumber: "8820123456789014",
  },
  {
    id: "va-bri",
    group: "va",
    name: "BRI Virtual Account",
    description: "Transfer dari BRImo atau ATM BRI",
    emoji: "🏦",
    vaNumber: "8830123456789015",
  },
  {
    id: "gopay",
    group: "ewallet",
    name: "GoPay",
    description: "Bayar langsung dari saldo GoPay",
    emoji: "💚",
  },
  {
    id: "ovo",
    group: "ewallet",
    name: "OVO",
    description: "Bayar langsung dari saldo OVO",
    emoji: "💜",
  },
  {
    id: "dana",
    group: "ewallet",
    name: "DANA",
    description: "Bayar langsung dari saldo DANA",
    emoji: "💙",
  },
  {
    id: "shopeepay",
    group: "ewallet",
    name: "ShopeePay",
    description: "Bayar langsung dari saldo ShopeePay",
    emoji: "🧡",
  },
  {
    id: "card",
    group: "card",
    name: "Kartu Kredit / Debit",
    description: "Visa, Mastercard, JCB",
    emoji: "💳",
  },
];

export const paymentGroupLabels: { id: PaymentMethod["group"]; label: string }[] = [
  { id: "qris", label: "QRIS" },
  { id: "va", label: "Virtual Account" },
  { id: "ewallet", label: "E-Wallet" },
  { id: "card", label: "Kartu" },
];

export function getPaymentMethod(id: string): PaymentMethod | undefined {
  return paymentMethods.find((method) => method.id === id);
}
