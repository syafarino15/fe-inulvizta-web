import type { Promo } from "@/lib/types";

const validUntil = "2027-06-30";

export const promos: Promo[] = [
  {
    id: "promo-weekday",
    code: "WEEKDAY20",
    title: "Diskon 20% Weekday",
    subtitle: "Booking Senin–Jumat, hemat sampai Rp100.000.",
    type: "percent",
    value: 20,
    maxDiscount: 100_000,
    minSpend: 150_000,
    days: [1, 2, 3, 4, 5],
    validUntil,
    terms: [
      "Berlaku Senin–Jumat, kecuali hari libur nasional.",
      "Minimal transaksi Rp150.000.",
      "Maksimal potongan Rp100.000 per transaksi.",
      "Tidak dapat digabung dengan promo lain.",
    ],
    emoji: "🌤️",
    gradient: "from-[#b31217] via-[#8c1114] to-[#3a0608]",
  },
  {
    id: "promo-hemat",
    code: "HEMAT50",
    title: "Potongan Rp50.000",
    subtitle: "Untuk booking minimal Rp250.000, kapan saja.",
    type: "amount",
    value: 50_000,
    minSpend: 250_000,
    validUntil,
    terms: [
      "Minimal transaksi Rp250.000.",
      "Berlaku setiap hari selama periode promo.",
      "Satu kode untuk satu transaksi.",
    ],
    emoji: "💸",
    gradient: "from-[#b35a05] via-[#7d3a03] to-[#3a1a01]",
  },
  {
    id: "promo-baru",
    code: "BARU15",
    title: "Member Baru 15%",
    subtitle: "Diskon 15% untuk transaksi pertama, maks Rp75.000.",
    type: "percent",
    value: 15,
    maxDiscount: 75_000,
    minSpend: 100_000,
    validUntil,
    terms: [
      "Minimal transaksi Rp100.000.",
      "Maksimal potongan Rp75.000.",
      "Berlaku untuk semua hari.",
      "Tidak dapat digabung dengan promo lain.",
    ],
    emoji: "🎁",
    gradient: "from-[#901878] via-[#6b1259] to-[#2a041f]",
  },
  {
    id: "promo-vvip",
    code: "VVIP10",
    title: "VVIP Experience 10%",
    subtitle: "Naik kelas ke VVIP Party dengan potongan 10%.",
    type: "percent",
    value: 10,
    maxDiscount: 150_000,
    minSpend: 300_000,
    validUntil,
    terms: [
      "Minimal transaksi Rp300.000.",
      "Maksimal potongan Rp150.000.",
      "Berlaku setiap hari.",
      "Bergantung ketersediaan room VVIP.",
    ],
    emoji: "🥂",
    gradient: "from-[#9a5f05] via-[#6b3f03] to-[#2a1701]",
  },
];

export function getPromo(code: string): Promo | undefined {
  return promos.find((promo) => promo.code === code.trim().toUpperCase());
}
