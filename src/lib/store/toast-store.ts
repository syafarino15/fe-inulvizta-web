"use client";

import { create } from "zustand";

export type ToastTone = "default" | "success" | "error";

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastStore {
  toasts: ToastItem[];
  push: (message: string, tone?: ToastTone) => void;
  dismiss: (id: number) => void;
}

let counter = 0;

export const useToastStore = create<ToastStore>((set, get) => ({
  toasts: [],
  push: (message, tone = "default") => {
    counter += 1;
    const id = counter;
    set((state) => ({ toasts: [...state.toasts, { id, message, tone }] }));
    if (typeof window !== "undefined") {
      window.setTimeout(() => get().dismiss(id), 2800);
    }
  },
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((toastItem) => toastItem.id !== id) })),
}));

export function toast(message: string, tone: ToastTone = "default"): void {
  useToastStore.getState().push(message, tone);
}
