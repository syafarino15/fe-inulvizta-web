"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Mic2, Tag, Ticket, User } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/promos", label: "Promo", icon: Tag },
  { href: "/orders", label: "Pesanan", icon: Ticket },
  { href: "/profile", label: "Profil", icon: User },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function BottomNav() {
  const pathname = usePathname() ?? "/";

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[430px] -translate-x-1/2 border-t border-white/10 bg-[#0a0a0e]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
      <div className="grid grid-cols-5 items-end px-2 pt-2">
        {[items[0], items[1]].map((item) => (
          <NavItem key={item.href} {...item} active={isActive(pathname, item.href)} />
        ))}

        <div className="flex justify-center">
          <Link href="/booking" className="group -mt-7 flex flex-col items-center gap-1">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#ff3d68] to-[#b3123f] text-white shadow-[0_10px_30px_-8px_rgba(225,29,72,0.9)] ring-4 ring-bg transition group-active:scale-95">
              <Mic2 className="h-6 w-6" />
            </span>
            <span className="text-[10px] font-semibold text-primary-soft">Booking</span>
          </Link>
        </div>

        {[items[2], items[3]].map((item) => (
          <NavItem key={item.href} {...item} active={isActive(pathname, item.href)} />
        ))}
      </div>
    </nav>
  );
}

interface NavItemProps {
  href: string;
  label: string;
  icon: typeof Home;
  active: boolean;
}

function NavItem({ href, label, icon: Icon, active }: NavItemProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col items-center gap-1 rounded-xl px-1 pb-2 pt-1.5 transition",
        active ? "text-white" : "text-muted hover:text-zinc-300",
      )}
    >
      <Icon className={cn("h-5 w-5", active && "text-primary-soft")} />
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}
