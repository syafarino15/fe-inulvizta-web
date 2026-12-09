import type { Banner } from "@/lib/types";

export const banners: Banner[] = [
  {
    id: "banner-weekday",
    tag: "PROMO WEEKDAY",
    title: "Diskon 20% di hari kerja",
    subtitle: "Booking Senin–Jumat dan hemat sampai Rp100.000.",
    ctaLabel: "Pakai promo",
    href: "/booking?promo=WEEKDAY20",
    emoji: "🎉",
    gradient: "from-rose-600 via-rose-700 to-rose-950",
  },
  {
    id: "banner-3jam",
    tag: "PAKET HEMAT",
    title: "Booking 3 jam, gratis 1 jam",
    subtitle: "Berlaku untuk room Large dan VIP setiap hari.",
    ctaLabel: "Pesan sekarang",
    href: "/booking?promo=HEMAT50",
    emoji: "⏱️",
    gradient: "from-amber-500 via-orange-600 to-rose-900",
  },
  {
    id: "banner-menu",
    tag: "MENU BARU",
    title: "Mocktail Sunset & Mini Pizza",
    subtitle: "Camilan baru siap menemani sesi karaoke Anda.",
    ctaLabel: "Lihat menu",
    href: "/menu",
    emoji: "🍹",
    gradient: "from-sky-500 via-indigo-700 to-slate-950",
  },
  {
    id: "banner-vvip",
    tag: "VVIP EXPERIENCE",
    title: "Panggung privat untuk acara seru",
    subtitle: "LED wall, lighting panggung, dan butler service.",
    ctaLabel: "Cek room VVIP",
    href: "/booking",
    emoji: "🥂",
    gradient: "from-violet-600 via-purple-800 to-slate-950",
  },
];
