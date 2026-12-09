"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { buildSeedOrders } from "@/data/seed-orders";
import type { Booking, BookingStatus } from "@/lib/types";

interface OrderStore {
  orders: Booking[];
  seeded: boolean;
  addOrder: (booking: Booking) => void;
  updateStatus: (code: string, status: BookingStatus) => void;
  ensureSeeded: () => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      seeded: false,

      addOrder: (booking) =>
        set((state) => ({ orders: [booking, ...state.orders] })),

      updateStatus: (code, status) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.code === code ? { ...order, status } : order,
          ),
        })),

      ensureSeeded: () => {
        if (get().seeded) return;
        const seeds = buildSeedOrders();
        set((state) => ({
          seeded: true,
          orders:
            state.orders.length > 0 ? state.orders : [...seeds, ...state.orders],
        }));
      },
    }),
    {
      name: "inulvista-orders-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ orders: state.orders, seeded: state.seeded }),
    },
  ),
);

export function findOrder(orders: Booking[], code: string): Booking | undefined {
  return orders.find((order) => order.code.toUpperCase() === code.toUpperCase());
}
