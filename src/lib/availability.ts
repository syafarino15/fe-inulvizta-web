import { rooms } from "@/data/rooms";
import { addDays, parseISODate, toISODate } from "@/lib/format";
import type { RoomType } from "@/lib/types";

export const OPEN_HOUR = 10;
export const CLOSE_HOUR = 24;
export const DURATION_OPTIONS = [1, 2, 3, 4] as const;
export const MAX_GUESTS = 15;

/** Pilihan jam mulai 10:00 sampai 23:00. */
export const START_TIMES: string[] = Array.from(
  { length: CLOSE_HOUR - OPEN_HOUR },
  (_, index) => `${String(OPEN_HOUR + index).padStart(2, "0")}:00`,
);

function fnv1a(input: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function isWeekend(dateISO: string): boolean {
  const day = parseISODate(dateISO).getDay();
  return day === 5 || day === 6;
}

/**
 * Sisa unit room untuk slot tertentu.
 * Deterministik: hash dari room + tanggal + jam, jadi hasil stabil setelah refresh.
 */
export function unitsLeft(
  roomType: RoomType,
  dateISO: string,
  startTime: string,
  durationHours: number,
): number {
  const startHour = Number(startTime.slice(0, 2));
  let left = roomType.totalUnits;

  for (let hour = startHour; hour < startHour + durationHours; hour += 1) {
    let pressure = fnv1a(`${roomType.id}|${dateISO}|${hour}`) % 100;
    if (hour >= 19 && hour <= 22) pressure = Math.min(99, pressure + 24);
    if (isWeekend(dateISO)) pressure = Math.min(99, pressure + 8);

    const occupied = Math.floor((pressure / 100) * (roomType.totalUnits + 1));
    const remaining = Math.max(0, roomType.totalUnits - occupied);
    left = Math.min(left, remaining);
  }

  return left;
}

export function isStartTimeValidForDuration(startTime: string, durationHours: number): boolean {
  return Number(startTime.slice(0, 2)) + durationHours <= CLOSE_HOUR;
}

export function isRoomAvailable(
  roomType: RoomType,
  dateISO: string,
  startTime: string,
  durationHours: number,
  guests: number,
): boolean {
  if (roomType.capacity < guests) return false;
  if (!isStartTimeValidForDuration(startTime, durationHours)) return false;
  return unitsLeft(roomType, dateISO, startTime, durationHours) > 0;
}

export function availableRooms(
  dateISO: string,
  startTime: string,
  durationHours: number,
  guests: number,
): RoomType[] {
  return rooms.filter((room) => isRoomAvailable(room, dateISO, startTime, durationHours, guests));
}

export function hasAvailableRoom(
  dateISO: string,
  startTime: string,
  durationHours: number,
  guests: number,
): boolean {
  return availableRooms(dateISO, startTime, durationHours, guests).length > 0;
}

/** Tanggal yang sudah lewat jam mulainya tidak bisa dipesan. */
export function isPastStart(dateISO: string, startTime: string): boolean {
  const now = new Date();
  if (dateISO !== toISODate(now)) return false;
  const [hour, minute] = startTime.split(":").map(Number);
  return (hour ?? 0) * 60 + (minute ?? 0) <= now.getHours() * 60 + now.getMinutes();
}

export function nextSevenDays(from: Date = new Date()): string[] {
  const base = new Date(from.getFullYear(), from.getMonth(), from.getDate(), 12, 0, 0, 0);
  return Array.from({ length: 7 }, (_, index) => toISODate(addDays(base, index)));
}
