"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { BottomNav } from "@/components/layout/BottomNav";
import { ToastHost } from "@/components/ui/ToastHost";
import { cn } from "@/lib/utils";

const HIDDEN_NAV_PREFIXES = ["/booking", "/payment", "/success"];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const isOrderDetail = pathname.startsWith("/orders/");
  const hideNav =
    HIDDEN_NAV_PREFIXES.some((prefix) => pathname.startsWith(prefix)) || isOrderDetail;

  return (
    <div
      className={cn(
        "relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col",
        "bg-bg shadow-[0_0_120px_rgba(0,0,0,0.85)] ring-1 ring-white/5",
      )}
    >
      <main className={cn("flex min-h-dvh flex-1 flex-col", hideNav && "pb-4")}>
        {children}
      </main>
      {hideNav ? null : <BottomNav />}
      <ToastHost bottomClass={hideNav ? "bottom-6" : "bottom-24"} />
    </div>
  );
}
