import type { Banner } from "@/lib/types";

export const banners: Banner[] = [
  {
    id: "banner-free-2jam",
    tag: "PROMO SPESIAL",
    title: "Free Karaoke 2 Jam",
    subtitle: "Setiap minimal pembelian makanan & minuman. Mulai 200rb.",
    ctaLabel: "Lihat promo",
    href: "/promos",
    emoji: "🎤",
    gradient: "from-[#7d1316] via-[#5a0d11] to-[#2a0407]",
    image: "/banners/promo-free-karaoke-2jam.webp",
    imageAlt:
      "Poster promo Inul Vizta Semarang: free karaoke 2 jam setiap minimal pembelian makanan dan minuman.",
  },
  {
    id: "banner-lifestyle",
    tag: "INUL VIZTA SEMARANG",
    title: "Lebih dari Sekadar Karaoke",
    subtitle: "Nyanyi bareng, kumpul bareng, pasti makin seru.",
    ctaLabel: "Booking sekarang",
    href: "/booking",
    emoji: "✨",
    gradient: "from-[#2a0407] via-[#3d0a12] to-[#1a0206]",
    image: "/banners/brand-lifestyle.webp",
    imageAlt:
      "Suasana ruang karaoke Inul Vizta Semarang dengan sofa merah dan layar besar.",
  },
  {
    id: "banner-weekday",
    tag: "PROMO WEEKDAY",
    title: "Diskon 20% di hari kerja",
    subtitle: "Booking Senin–Jumat dan hemat sampai Rp100.000.",
    ctaLabel: "Pakai promo",
    href: "/booking?promo=WEEKDAY20",
    emoji: "🎉",
    gradient: "from-[#b31217] via-[#8c1114] to-[#3a0608]",
  },
  {
    id: "banner-vvip",
    tag: "VVIP EXPERIENCE",
    title: "Panggung privat untuk acara seru",
    subtitle: "LED wall, lighting panggung, dan butler service.",
    ctaLabel: "Cek room VVIP",
    href: "/booking",
    emoji: "🥂",
    gradient: "from-[#901878] via-[#5d1250] to-[#1a0416]",
  },
];
