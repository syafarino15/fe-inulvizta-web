const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomSuffix(length: number): string {
  let suffix = "";
  for (let index = 0; index < length; index += 1) {
    suffix += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return suffix;
}

/** Contoh: IVZ-261209-A1B2 */
export function generateBookingCode(date: Date = new Date()): string {
  const year = String(date.getFullYear()).slice(-2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `IVZ-${year}${month}${day}-${randomSuffix(4)}`;
}

export function isBookingCode(value: string): boolean {
  return /^IVZ-\d{6}-[A-Z0-9]{4}$/.test(value);
}

export function ticketQrValue(code: string): string {
  return `https://inulvista.demo/ticket/${code}`;
}
