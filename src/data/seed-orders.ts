import { getMenuItem } from "@/data/menu";
import { outlet } from "@/data/outlet";
import { getRoom } from "@/data/rooms";
import { generateBookingCode } from "@/lib/booking-code";
import {
  addDays,
  addHoursToTime,
  parseISODate,
  startOfToday,
  toISODate,
} from "@/lib/format";
import { buildPriceSummary } from "@/lib/pricing";
import { validatePromoCode } from "@/lib/promo";
import type {
  AddonLine,
  Booking,
  BookingStatus,
  CustomerInfo,
  RoomTypeId,
} from "@/lib/types";

function buildAddonLines(entries: [string, number][]): AddonLine[] {
  return entries.flatMap(([id, qty]) => {
    const item = getMenuItem(id);
    if (!item) return [];
    return [{ id: item.id, name: item.name, price: item.price, qty }];
  });
}

interface SeedInput {
  date: string;
  startTime: string;
  durationHours: number;
  roomTypeId: RoomTypeId;
  guests: number;
  addons: [string, number][];
  customer: CustomerInfo;
  paymentMethod: string;
  status: BookingStatus;
  promoCode?: string;
  createdDaysAgo: number;
  paidDaysAgo?: number;
}

const CUSTOMERS: CustomerInfo[] = [
  {
    name: "Rani Putri",
    phone: "081234567890",
    email: "rani@example.com",
    note: "Mohon siapkan 2 mic tambahan.",
  },
  {
    name: "Dimas Prakoso",
    phone: "081298765432",
    email: "dimas@example.com",
    note: "",
  },
  {
    name: "Sinta Maharani",
    phone: "081377788899",
    email: "",
    note: "Datang sekitar 15 menit lebih awal.",
  },
];

function makeSeed(input: SeedInput): Booking {
  const room = getRoom(input.roomTypeId);
  if (!room) throw new Error(`Room tidak ditemukan: ${input.roomTypeId}`);

  const addons = buildAddonLines(input.addons);
  const roomSubtotal = room.pricePerHour * input.durationHours;
  const addonSubtotal = addons.reduce((sum, line) => sum + line.price * line.qty, 0);
  const promoCheck = input.promoCode
    ? validatePromoCode(input.promoCode, roomSubtotal + addonSubtotal, input.date)
    : null;

  const pricing = buildPriceSummary({
    roomPricePerHour: room.pricePerHour,
    durationHours: input.durationHours,
    addonLines: addons,
    promo: promoCheck?.valid ? promoCheck.promo : null,
  });

  const createdAt = new Date(
    Date.now() - input.createdDaysAgo * 86_400_000,
  ).toISOString();
  const paidAt =
    input.paidDaysAgo !== undefined
      ? new Date(Date.now() - input.paidDaysAgo * 86_400_000).toISOString()
      : undefined;

  return {
    code: generateBookingCode(parseISODate(input.date)),
    outletId: outlet.id,
    outletName: outlet.name,
    date: input.date,
    startTime: input.startTime,
    endTime: addHoursToTime(input.startTime, input.durationHours),
    durationHours: input.durationHours,
    roomTypeId: room.id,
    roomName: room.name,
    roomPricePerHour: room.pricePerHour,
    guests: input.guests,
    addons,
    customer: input.customer,
    pricing,
    paymentMethod: input.paymentMethod,
    status: input.status,
    createdAt,
    paidAt,
    voucherCode: promoCheck?.valid ? promoCheck.promo?.code : undefined,
  };
}

export function buildSeedOrders(): Booking[] {
  const today = startOfToday();
  const upcoming = toISODate(addDays(today, 2));
  const past = toISODate(addDays(today, -9));
  const cancelled = toISODate(addDays(today, -2));

  return [
    makeSeed({
      date: upcoming,
      startTime: "19:00",
      durationHours: 2,
      roomTypeId: "medium",
      guests: 5,
      addons: [
        ["pkg-snack", 1],
        ["drink-lemon", 4],
      ],
      customer: CUSTOMERS[0],
      paymentMethod: "QRIS",
      status: "confirmed",
      createdDaysAgo: 0,
      paidDaysAgo: 0,
    }),
    makeSeed({
      date: past,
      startTime: "20:00",
      durationHours: 3,
      roomTypeId: "vip",
      guests: 6,
      addons: [
        ["food-wings", 1],
        ["drink-mocktail", 2],
        ["svc-photo", 1],
      ],
      customer: CUSTOMERS[1],
      paymentMethod: "BCA Virtual Account",
      status: "completed",
      promoCode: "HEMAT50",
      createdDaysAgo: 11,
      paidDaysAgo: 11,
    }),
    makeSeed({
      date: cancelled,
      startTime: "18:00",
      durationHours: 2,
      roomTypeId: "regular",
      guests: 3,
      addons: [],
      customer: CUSTOMERS[2],
      paymentMethod: "QRIS",
      status: "cancelled",
      createdDaysAgo: 3,
    }),
  ];
}
