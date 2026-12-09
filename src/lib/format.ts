export const DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
] as const;

export const DAY_SHORT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"] as const;

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

export const MONTH_LONG = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

/** Format angka ke Rupiah tanpa Intl agar konsisten antara server dan client. */
export function formatIDR(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "-" : "";
  const digits = String(Math.abs(rounded));
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}Rp${grouped}`;
}

/** "75rb", "1,2jt" — untuk label ringkas di kartu. */
export function formatCompactIDR(value: number): string {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    const text = Number.isInteger(millions)
      ? String(millions)
      : millions.toFixed(1).replace(".", ",");
    return `${text}jt`;
  }
  if (value >= 1_000) return `${Math.round(value / 1_000)}rb`;
  return String(value);
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseISODate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year ?? 2000, (month ?? 1) - 1, day ?? 1, 12, 0, 0, 0);
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
}

export function formatDateLong(iso: string): string {
  const date = parseISODate(iso);
  return `${DAY_NAMES[date.getDay()]}, ${date.getDate()} ${MONTH_LONG[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDateMedium(iso: string): string {
  const date = parseISODate(iso);
  return `${DAY_SHORT[date.getDay()]}, ${date.getDate()} ${MONTH_SHORT[date.getMonth()]}`;
}

export function formatDateShort(iso: string): string {
  const date = parseISODate(iso);
  return `${date.getDate()} ${MONTH_SHORT[date.getMonth()]}`;
}

export function formatDateTimeShort(isoDateTime: string): string {
  const date = new Date(isoDateTime);
  return `${date.getDate()} ${MONTH_SHORT[date.getMonth()]} ${date.getFullYear()}, ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

export function dayIndex(iso: string): number {
  return parseISODate(iso).getDay();
}

export function hoursToTime(hour: number): string {
  return `${pad2(hour)}:00`;
}

export function addHoursToTime(start: string, hours: number): string {
  const hour = Number(start.slice(0, 2)) + hours;
  return `${pad2(hour)}:00`;
}

export function formatTimeRange(startTime: string, durationHours: number): string {
  return `${startTime}–${addHoursToTime(startTime, durationHours)}`;
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  return `${pad2(Math.floor(safe / 60))}:${pad2(safe % 60)}`;
}
