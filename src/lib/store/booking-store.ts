"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { outlet } from "@/data/outlet";
import { rooms } from "@/data/rooms";
import { MAX_GUESTS } from "@/lib/availability";
import { startOfToday, toISODate } from "@/lib/format";
import type { BookingDraft, CustomerInfo, RoomTypeId } from "@/lib/types";

export function createDraft(): BookingDraft {
  return {
    outletId: outlet.id,
    date: toISODate(startOfToday()),
    startTime: null,
    durationHours: 2,
    guests: 2,
    roomTypeId: null,
    addons: {},
    voucherCode: null,
    customer: { name: "", phone: "", email: "", note: "" },
  };
}

interface BookingStore {
  step: 1 | 2 | 3 | 4;
  draft: BookingDraft;
  setStep: (step: 1 | 2 | 3 | 4) => void;
  nextStep: () => void;
  prevStep: () => void;
  setDate: (date: string) => void;
  setStartTime: (startTime: string | null) => void;
  setDuration: (durationHours: number) => void;
  setGuests: (guests: number) => void;
  selectRoom: (roomTypeId: RoomTypeId | null) => void;
  setAddonQty: (itemId: string, qty: number) => void;
  clearAddons: () => void;
  applyVoucher: (code: string | null) => void;
  setCustomer: (patch: Partial<CustomerInfo>) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      step: 1,
      draft: createDraft(),

      setStep: (step) => set({ step }),
      nextStep: () =>
        set((state) => ({ step: Math.min(4, state.step + 1) as 1 | 2 | 3 | 4 })),
      prevStep: () =>
        set((state) => ({ step: Math.max(1, state.step - 1) as 1 | 2 | 3 | 4 })),

      setDate: (date) =>
        set((state) => ({ draft: { ...state.draft, date } })),

      setStartTime: (startTime) =>
        set((state) => ({ draft: { ...state.draft, startTime } })),

      setDuration: (durationHours) =>
        set((state) => {
          const duration = Math.min(4, Math.max(1, Math.round(durationHours)));
          const startHour = state.draft.startTime
            ? Number(state.draft.startTime.slice(0, 2))
            : null;
          const startTime =
            startHour !== null && startHour + duration > 24
              ? null
              : state.draft.startTime;
          return { draft: { ...state.draft, durationHours: duration, startTime } };
        }),

      setGuests: (guests) =>
        set((state) => {
          const value = Math.min(MAX_GUESTS, Math.max(1, Math.round(guests)));
          const selectedRoom = state.draft.roomTypeId
            ? rooms.find((room) => room.id === state.draft.roomTypeId)
            : undefined;
          const roomTypeId =
            selectedRoom && selectedRoom.capacity < value
              ? null
              : state.draft.roomTypeId;
          return { draft: { ...state.draft, guests: value, roomTypeId } };
        }),

      selectRoom: (roomTypeId) =>
        set((state) => ({ draft: { ...state.draft, roomTypeId } })),

      setAddonQty: (itemId, qty) =>
        set((state) => {
          const value = Math.min(20, Math.max(0, Math.round(qty)));
          const addons = { ...state.draft.addons };
          if (value === 0) {
            delete addons[itemId];
          } else {
            addons[itemId] = value;
          }
          return { draft: { ...state.draft, addons } };
        }),

      clearAddons: () =>
        set((state) => ({ draft: { ...state.draft, addons: {} } })),

      applyVoucher: (code) =>
        set((state) => ({
          draft: {
            ...state.draft,
            voucherCode: code ? code.trim().toUpperCase() : null,
          },
        })),

      setCustomer: (patch) =>
        set((state) => ({
          draft: {
            ...state.draft,
            customer: { ...state.draft.customer, ...patch },
          },
        })),

      reset: () => set({ step: 1, draft: createDraft() }),
    }),
    {
      name: "inulvista-booking-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ step: state.step, draft: state.draft }),
    },
  ),
);
