import type { Outlet } from "@/lib/types";

export const outlet: Outlet = {
  id: "ivz-smg",
  name: "Inul Vizta Semarang",
  city: "Semarang",
  address: "Jl. Pemuda No. 150, Sekayu, Kec. Semarang Tengah, Kota Semarang, Jawa Tengah 50132",
  openTime: "10:00",
  closeTime: "24:00",
  phone: "024-3567890",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Inul+Vizta+Semarang",
  rating: 4.7,
  reviewCount: 1284,
  facilities: ["WiFi", "Parkir", "Musik Terbaru", "Ruang Ber-AC", "Smoke-free", "Karaoke Keluarga"],
};

export const outletHighlights = [
  { emoji: "🎤", label: "Ribuan lagu", value: "Update tiap minggu" },
  { emoji: "🎉", label: "Paket acara", value: "Ulang tahun & gathering" },
  { emoji: "🕙", label: "Jam operasional", value: "10:00 – 24:00" },
] as const;
