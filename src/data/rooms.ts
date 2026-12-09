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
      gradient: "from-[#3a1016]/85 via-[#240a0e]/75 to-[#140407]/90",
      accent: "text-rose-100",
      ring: "ring-white/15",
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
      gradient: "from-[#7d1316]/85 via-[#4a0b0f]/75 to-[#1a0206]/90",
      accent: "text-amber-100",
      ring: "ring-amber-500/25",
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
      gradient: "from-[#8c1114]/85 via-[#5a0d11]/75 to-[#20050a]/90",
      accent: "text-orange-100",
      ring: "ring-orange-500/25",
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
      gradient: "from-[#901878]/85 via-[#5d1250]/75 to-[#1a0416]/90",
      accent: "text-fuchsia-100",
      ring: "ring-fuchsia-500/30",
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
      gradient: "from-[#f2a81b]/85 via-[#b31217]/70 to-[#2a0a05]/95",
      accent: "text-yellow-100",
      ring: "ring-gold/40",
    },
  },
];

export function getRoom(id: string): RoomType | undefined {
  return rooms.find((room) => room.id === id);
}
