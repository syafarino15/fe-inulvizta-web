export type RoomTypeId = "regular" | "medium" | "large" | "vip" | "vvip";

export type MenuCategoryId = "paket" | "makanan" | "minuman" | "camilan" | "layanan";

export type PromoType = "percent" | "amount";

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled" | "expired";

export type PaymentGroup = "qris" | "va" | "ewallet" | "card";

export type BadgeTone =
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "gold"
  | "info"
  | "primary";

export interface Outlet {
  id: string;
  name: string;
  city: string;
  address: string;
  openTime: string;
  closeTime: string;
  phone: string;
  mapsUrl: string;
  rating: number;
  reviewCount: number;
  facilities: string[];
}

export interface RoomTheme {
  gradient: string;
  accent: string;
  ring: string;
}

export interface RoomType {
  id: RoomTypeId;
  name: string;
  tagline: string;
  capacity: number;
  pricePerHour: number;
  totalUnits: number;
  facilities: string[];
  emoji: string;
  theme: RoomTheme;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  emoji: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  emoji: string;
  badge?: "best" | "new";
  available: boolean;
}

export interface Banner {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  emoji: string;
  gradient: string;
  image?: string;
  imageAlt?: string;
}

export interface Promo {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  type: PromoType;
  value: number;
  maxDiscount?: number;
  minSpend: number;
  days?: number[];
  validUntil: string;
  terms: string[];
  emoji: string;
  gradient: string;
}

export interface PaymentMethod {
  id: string;
  group: PaymentGroup;
  name: string;
  description: string;
  emoji: string;
  vaNumber?: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
  note: string;
}

export interface BookingDraft {
  outletId: string;
  date: string;
  startTime: string | null;
  durationHours: number;
  guests: number;
  roomTypeId: RoomTypeId | null;
  addons: Record<string, number>;
  voucherCode: string | null;
  customer: CustomerInfo;
}

export interface PriceSummary {
  roomSubtotal: number;
  addonSubtotal: number;
  subtotal: number;
  discount: number;
  serviceFee: number;
  total: number;
}

export interface AddonLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface Booking {
  code: string;
  outletId: string;
  outletName: string;
  date: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  roomTypeId: RoomTypeId;
  roomName: string;
  roomPricePerHour: number;
  guests: number;
  addons: AddonLine[];
  customer: CustomerInfo;
  pricing: PriceSummary;
  paymentMethod: string;
  status: BookingStatus;
  createdAt: string;
  paidAt?: string;
  voucherCode?: string;
}
