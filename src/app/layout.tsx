import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/AppShell";
import { StoreHydrator } from "@/components/layout/StoreHydrator";

import "./globals.css";

export const metadata: Metadata = {
  title: "InulVista — Booking Karaoke Semarang",
  description:
    "Demo booking karaoke Inul Vizta Semarang: pilih room, pesan F&B, pakai promo, dan bayar dalam satu alur.",
  applicationName: "InulVista",
};

export const viewport: Viewport = {
  themeColor: "#08080B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <StoreHydrator />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
