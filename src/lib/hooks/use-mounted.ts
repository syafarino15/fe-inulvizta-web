"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True hanya setelah komponen ter-mount di client.
 * Dipakai untuk mencegah hydration mismatch pada data yang berasal dari
 * localStorage (Zustand persist).
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
