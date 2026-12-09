import type { MenuCategory, MenuItem } from "@/lib/types";

export const menuCategories: MenuCategory[] = [
  { id: "paket", label: "Paket", emoji: "🍱" },
  { id: "makanan", label: "Makanan", emoji: "🍜" },
  { id: "minuman", label: "Minuman", emoji: "🥤" },
  { id: "camilan", label: "Camilan", emoji: "🍿" },
  { id: "layanan", label: "Layanan Tambahan", emoji: "🎉" },
];

export const menuItems: MenuItem[] = [
  // Paket
  {
    id: "pkg-snack",
    name: "Paket Nongkrong",
    category: "paket",
    price: 85_000,
    description: "Pisang goreng, kentang goreng, dan 4 gelas es teh.",
    emoji: "🍟",
    badge: "best",
    available: true,
  },
  {
    id: "pkg-party",
    name: "Paket Party",
    category: "paket",
    price: 185_000,
    description: "Chicken wings, nachos, fruit platter, dan 6 minuman.",
    emoji: "🍗",
    available: true,
  },
  {
    id: "pkg-birthday",
    name: "Paket Ulang Tahun",
    category: "paket",
    price: 250_000,
    description: "Kue tart mini, balon, tiup lilin, dan lagu selamat ulang tahun.",
    emoji: "🎂",
    badge: "new",
    available: true,
  },

  // Makanan
  {
    id: "food-nasgor",
    name: "Nasi Goreng Spesial",
    category: "makanan",
    price: 38_000,
    description: "Nasi goreng kampung dengan telur, ayam, dan kerupuk.",
    emoji: "🍚",
    badge: "best",
    available: true,
  },
  {
    id: "food-mie",
    name: "Mie Goreng Jawa",
    category: "makanan",
    price: 35_000,
    description: "Mie goreng dengan bumbu khas Jawa dan sayuran.",
    emoji: "🍜",
    available: true,
  },
  {
    id: "food-wings",
    name: "Chicken Wings (6 pcs)",
    category: "makanan",
    price: 48_000,
    description: "Sayap ayam goreng crispy dengan saus pilihan.",
    emoji: "🍗",
    badge: "best",
    available: true,
  },
  {
    id: "food-pizza",
    name: "Mini Pizza",
    category: "makanan",
    price: 55_000,
    description: "Pizza personal dengan topping beef dan keju mozzarella.",
    emoji: "🍕",
    available: true,
  },

  // Minuman
  {
    id: "drink-teh",
    name: "Es Teh Manis",
    category: "minuman",
    price: 12_000,
    description: "Teh manis dingin segar, tersedia per gelas.",
    emoji: "🧋",
    available: true,
  },
  {
    id: "drink-lemon",
    name: "Lemon Tea",
    category: "minuman",
    price: 18_000,
    description: "Teh dengan perasan lemon asli dan es batu.",
    emoji: "🍋",
    badge: "best",
    available: true,
  },
  {
    id: "drink-mocktail",
    name: "Mocktail Sunset",
    category: "minuman",
    price: 28_000,
    description: "Campuran jeruk, sirup grenadine, dan soda.",
    emoji: "🍹",
    badge: "new",
    available: true,
  },
  {
    id: "drink-coffee",
    name: "Kopi Susu Gula Aren",
    category: "minuman",
    price: 25_000,
    description: "Espresso dengan susu dan gula aren.",
    emoji: "☕",
    available: true,
  },
  {
    id: "drink-water",
    name: "Air Mineral 600ml",
    category: "minuman",
    price: 8_000,
    description: "Air mineral dingin dalam botol.",
    emoji: "💧",
    available: true,
  },

  // Camilan
  {
    id: "snack-fries",
    name: "French Fries",
    category: "camilan",
    price: 25_000,
    description: "Kentang goreng renyah dengan saus tomat dan mayo.",
    emoji: "🍟",
    badge: "best",
    available: true,
  },
  {
    id: "snack-nachos",
    name: "Nachos Cheese",
    category: "camilan",
    price: 32_000,
    description: "Keripik tortilla dengan saus keju dan salsa.",
    emoji: "🧀",
    available: true,
  },
  {
    id: "snack-pisang",
    name: "Pisang Goreng Keju",
    category: "camilan",
    price: 22_000,
    description: "Pisang goreng dengan topping keju dan susu kental.",
    emoji: "🍌",
    available: true,
  },
  {
    id: "snack-platter",
    name: "Fruit Platter",
    category: "camilan",
    price: 45_000,
    description: "Potongan buah segar musiman.",
    emoji: "🍉",
    available: true,
  },

  // Layanan tambahan
  {
    id: "svc-mic",
    name: "Extra Mic Wireless",
    category: "layanan",
    price: 30_000,
    description: "Tambah satu mic wireless untuk room Anda.",
    emoji: "🎙️",
    available: true,
  },
  {
    id: "svc-decor",
    name: "Dekorasi Ulang Tahun",
    category: "layanan",
    price: 150_000,
    description: "Balon, banner, dan dekorasi meja untuk perayaan.",
    emoji: "🎈",
    badge: "new",
    available: true,
  },
  {
    id: "svc-cake",
    name: "Kue Ulang Tahun Mini",
    category: "layanan",
    price: 120_000,
    description: "Kue tart mini dengan lilin dan piring.",
    emoji: "🎂",
    available: true,
  },
  {
    id: "svc-photo",
    name: "Foto & Cetak Polaroid",
    category: "layanan",
    price: 50_000,
    description: "Sesi foto dan cetak 3 lembar polaroid.",
    emoji: "📸",
    available: true,
  },
  {
    id: "svc-song",
    name: "Request Lagu Spesial",
    category: "layanan",
    price: 25_000,
    description: "Tim kami menyiapkan lagu request Anda sebelum datang.",
    emoji: "🎵",
    available: true,
  },
];

export function getMenuItem(id: string): MenuItem | undefined {
  return menuItems.find((item) => item.id === id);
}

export function menuByCategory(category: MenuCategoryIdLike): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}

type MenuCategoryIdLike = MenuItem["category"];

export const featuredMenuIds = [
  "pkg-snack",
  "food-wings",
  "drink-mocktail",
  "snack-nachos",
  "svc-decor",
  "svc-mic",
];
