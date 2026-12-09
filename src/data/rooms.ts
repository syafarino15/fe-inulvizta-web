import type { RoomType } from "@/lib/types";

export const rooms: RoomType[] = [
  {
    id: "regular",
    name: "Regular",
    tagline: "Nongkrong santai bareng teman",
    capacity: 4,
    pricePerHour: 75_000,
    totalUnits: 6,
    facilities: ["2 Mic Wireless", "TV 42\"", "Sofa", "AC"],
    emoji: "🎤",
    theme: {
      gradient: "from-slate-700/70 via-slate-800/60 to-slate-900/80",
      accent: "text-slate-200",
      ring: "ring-slate-500/40",
    },
  },
  {
    id: "medium",
    name: "Medium",
    tagline: "Pas untuk keluarga kecil",
    capacity: 6,
    pricePerHour: 110_000,
    totalUnits: 4,
    facilities: ["2 Mic Wireless", "TV 50\"", "Sofa L", "AC", "Meja Tamu"],
    emoji: "🎶",
    theme: {
      gradient: "from-sky-700/70 via-sky-900/60 to-slate-900/80",
      accent: "text-sky-200",
      ring: "ring-sky-500/40",
    },
  },
  {
    id: "large",
    name: "Large",
    tagline: "Ruang lega untuk 10 orang",
    capacity: 10,
    pricePerHour: 150_000,
    totalUnits: 3,
    facilities: ["3 Mic Wireless", "TV 55\"", "Sofa L + Kursi", "AC", "Meja Panjang"],
    emoji: "🎧",
    theme: {
      gradient: "from-emerald-700/70 via-emerald-900/60 to-slate-900/80",
      accent: "text-emerald-200",
      ring: "ring-emerald-500/40",
    },
  },
  {
    id: "vip",
    name: "VIP",
    tagline: "Private room dengan lighting panggung",
    capacity: 8,
    pricePerHour: 200_000,
    totalUnits: 3,
    facilities: ["3 Mic Wireless", "Smart TV 65\"", "Sofa Premium", "Lighting Panggung", "AC", "Mini Bar"],
    emoji: "👑",
    theme: {
      gradient: "from-rose-700/70 via-rose-900/60 to-slate-900/80",
      accent: "text-rose-200",
      ring: "ring-rose-500/40",
    },
  },
  {
    id: "vvip",
    name: "VVIP Party",
    tagline: "Panggung privat untuk acara seru",
    capacity: 15,
    pricePerHour: 300_000,
    totalUnits: 2,
    facilities: [
      "4 Mic Wireless",
      "LED Wall 120\"",
      "Sofa Lounge",
      "Lighting & Smoke",
      "Sound System Pro",
      "Butler Service",
    ],
    emoji: "🥂",
    theme: {
      gradient: "from-amber-600/70 via-amber-800/60 to-slate-900/80",
      accent: "text-amber-200",
      ring: "ring-amber-500/40",
    },
  },
];

export function getRoom(id: string): RoomType | undefined {
  return rooms.find((room) => room.id === id);
}
