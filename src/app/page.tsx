"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, ChevronDown, Gift, Mic2, UtensilsCrossed } from "lucide-react";

import { BannerCarousel } from "@/components/home/BannerCarousel";
import { MenuTeaserCard } from "@/components/home/MenuTeaserCard";
import { OutletCard, OutletMiniStats } from "@/components/home/OutletCard";
import { PromoCard } from "@/components/home/PromoCard";
import { RoomTypeCard } from "@/components/home/RoomTypeCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { featuredMenuIds, getMenuItem } from "@/data/menu";
import { outlet } from "@/data/outlet";
import { promos } from "@/data/promos";
import { rooms } from "@/data/rooms";
import { toast } from "@/lib/store/toast-store";

const featuredItems = featuredMenuIds.flatMap((id) => {
  const item = getMenuItem(id);
  return item ? [item] : [];
});

const quickActions = [
  {
    href: "/booking",
    label: "Booking",
    description: "Pilih room",
    icon: Mic2,
    iconClass: "bg-primary/15 text-primary-soft",
  },  {
    href: "/promos",
    label: "Promo",
    description: "Diskon spesial",
    icon: Gift,
    iconClass: "bg-gold/10 text-gold",
  },
  {
    href: "/menu",
    label: "Menu",
    description: "F&B & layanan",
    icon: UtensilsCrossed,
    iconClass: "bg-info/10 text-info",
  },
] as const;

export default function HomePage() {
  return (
    <div className="pb-28">
      <header className="flex items-center justify-between px-5 pb-1 pt-[calc(18px+env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#1b0508] ring-1 ring-white/10">
            <Image
              src="/brand/logo-inulvizta-semarang.png"
              alt="Logo Inul Vizta Semarang"
              width={44}
              height={44}
              className="h-full w-full object-contain p-0.5"
              priority
            />
          </span>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
              Karaoke Booking
            </p>
            <div className="flex items-center gap-1">
              <h1 className="text-[17px] font-extrabold leading-tight text-white">
                {outlet.name}
              </h1>
              <ChevronDown className="h-4 w-4 text-muted" />
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Notifikasi"
          onClick={() => toast("Belum ada notifikasi baru")}
          className="relative grid h-10 w-10 place-items-center rounded-full bg-white/5 text-zinc-200 ring-1 ring-white/10"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-primary-soft ring-2 ring-bg" />
        </button>
      </header>

      <p className="px-5 pt-4 text-[13px] text-muted">
        Halo! Mau nyanyi bareng siapa hari ini?
      </p>

      <div className="px-5 pt-4">
        <BannerCarousel />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2.5 px-5">
        {quickActions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="flex flex-col gap-2 rounded-2xl bg-surface p-3 ring-1 ring-white/10 transition active:scale-[0.98]"
          >
            <span className={`grid h-9 w-9 place-items-center rounded-xl ${action.iconClass}`}>
              <action.icon className="h-[18px] w-[18px]" />
            </span>
            <span>
              <span className="block text-[12px] font-semibold text-zinc-100">{action.label}</span>
              <span className="block text-[10px] text-muted">{action.description}</span>
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-7">
        <div className="px-5">
          <SectionHeader
            title="Promo Spesial"
            hint="Kode promo bisa langsung dipakai saat booking"
            actionLabel="Semua"
            actionHref="/promos"
          />
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
          {promos.map((promo) => (
            <PromoCard key={promo.id} promo={promo} />
          ))}
        </div>
      </section>

      <section className="mt-7">
        <div className="px-5">
          <SectionHeader
            title="Pilih Ruangan"
            hint="Semua room ber-AC dan bebas asap rokok"
            actionLabel="Booking"
            actionHref="/booking"
          />
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
          {rooms.map((room) => (
            <RoomTypeCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      <section className="mt-7">
        <div className="px-5">
          <SectionHeader
            title="Favorit di Inul Vizta"
            hint="Camilan & layanan yang paling sering dipesan"
            actionLabel="Lihat menu"
            actionHref="/menu"
          />
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
          {featuredItems.map((item) => (
            <MenuTeaserCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="mt-7 space-y-3 px-5">
        <SectionHeader title="Outlet" hint="Inul Vizta Semarang" />
        <OutletMiniStats />
        <OutletCard />
      </section>

      <p className="mt-6 px-5 text-center text-[10px] text-white/25">
        Demo interaktif • data & pembayaran disimulasikan
      </p>
    </div>
  );
}
