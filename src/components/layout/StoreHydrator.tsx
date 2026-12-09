"use client";

import { useEffect } from "react";

import { useBookingStore } from "@/lib/store/booking-store";
import { useOrderStore } from "@/lib/store/order-store";

export function StoreHydrator() {
  useEffect(() => {
    void useBookingStore.persist.rehydrate();
    void useOrderStore.persist.rehydrate();

    const timer = window.setTimeout(() => {
      useOrderStore.getState().ensureSeeded();
    }, 60);

    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
