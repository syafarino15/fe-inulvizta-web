import { describe, expect, it } from "vitest";

import { rooms } from "@/data/rooms";
import {
  START_TIMES,
  isRoomAvailable,
  nextSevenDays,
  unitsLeft,
} from "@/lib/availability";
import { addDays, startOfToday, toISODate } from "@/lib/format";
import type { RoomType } from "@/lib/types";

function getRoom(id: string): RoomType {
  const room = rooms.find((item) => item.id === id);
  if (!room) throw new Error(`Room ${id} tidak ditemukan`);
  return room;
}

const regular = getRoom("regular");
const tomorrow = toISODate(addDays(startOfToday(), 1));

describe("unitsLeft", () => {
  it("deterministik untuk input yang sama", () => {
    const first = unitsLeft(regular, tomorrow, "19:00", 2);
    const second = unitsLeft(regular, tomorrow, "19:00", 2);

    expect(first).toBe(second);
  });

  it("berada dalam rentang 0 sampai total unit", () => {
    for (const time of ["10:00", "15:00", "19:00", "22:00"]) {
      const left = unitsLeft(regular, tomorrow, time, 2);
      expect(left).toBeGreaterThanOrEqual(0);
      expect(left).toBeLessThanOrEqual(regular.totalUnits);
    }
  });
});

describe("isRoomAvailable", () => {
  it("menolak room yang kapasitasnya kurang dari jumlah tamu", () => {
    expect(isRoomAvailable(regular, tomorrow, "19:00", 2, regular.capacity + 1)).toBe(false);
  });

  it("menolak slot yang melewati jam tutup", () => {
    expect(isRoomAvailable(regular, tomorrow, "22:00", 4, 2)).toBe(false);
  });

  it("menerima slot yang valid pada jam normal", () => {
    expect(isRoomAvailable(regular, tomorrow, "13:00", 2, 2)).toBe(true);
  });
});

describe("START_TIMES", () => {
  it("berisi jam mulai dari 10:00 sampai 23:00", () => {
    expect(START_TIMES[0]).toBe("10:00");
    expect(START_TIMES[START_TIMES.length - 1]).toBe("23:00");
    expect(START_TIMES).toHaveLength(14);
  });
});

describe("nextSevenDays", () => {
  it("mengembalikan 7 tanggal unik mulai hari ini", () => {
    const days = nextSevenDays();

    expect(days).toHaveLength(7);
    expect(new Set(days).size).toBe(7);
    expect(days[0]).toBe(toISODate(startOfToday()));
  });
});
