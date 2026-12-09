"use client";

import Image from "next/image";
import { useState } from "react";
import { Copy, HelpCircle, Info, LogIn, MapPin, Shield, Ticket } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { outlet } from "@/data/outlet";
import { promos } from "@/data/promos";
import { copyToClipboard } from "@/lib/clipboard";
import { formatIDR } from "@/lib/format";
import { toast } from "@/lib/store/toast-store";

type SheetKind = "outlet" | "help" | "howto" | null;

const FAQ = [
  {
    question: "Apakah bisa booking untuk hari ini?",
    answer:
      "Bisa, selama masih ada slot room yang tersedia. Pilih tanggal hari ini, lalu pilih jam mulai yang masih aktif.",
  },
  {
    question: "Berapa lama saya bisa menggunakan room?",
    answer:
      "Durasi booking 1–4 jam sesuai pilihan. Perpanjangan dapat ditanyakan langsung ke resepsionis.",
  },
  {
    question: "Apakah makanan bisa dipesan di tempat?",
    answer:
      "Bisa. Pada demo ini, makanan dan layanan tambahan dapat dipesan sebelum pembayaran.",
  },
];

export default function ProfilePage() {
  const [sheet, setSheet] = useState<SheetKind>(null);

  const handleCopy = async (code: string) => {
    const copied = await copyToClipboard(code);
    toast(
      copied ? `Kode ${code} disalin.` : "Gagal menyalin kode.",
      copied ? "success" : "error",
    );
  };

  return (
    <div className="pb-28">
      <header className="px-5 pb-3 pt-[calc(20px+env(safe-area-inset-top))]">
        <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted">
          InulVista
        </p>
        <h1 className="mt-1 text-[22px] font-extrabold text-white">Profil</h1>
      </header>

      <div className="px-5">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7d1316] via-[#3d0a12] to-[#1a0206] p-5 ring-1 ring-white/10">
          <span className="pointer-events-none absolute -right-6 -top-10 text-[110px] opacity-10">
            🎤
          </span>

          <div className="relative flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-2xl bg-[#1b0508] ring-1 ring-white/15">
              <Image
                src="/brand/logo-inulvizta-semarang.png"
                alt="Logo Inul Vizta Semarang"
                width={56}
                height={56}
                className="h-full w-full object-contain p-1"
              />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-white">Tamu InulVista</p>
              <p className="text-[10px] text-white/50">Mode demo • belum masuk</p>
            </div>
            <Badge tone="gold">Silver</Badge>
          </div>

          <div className="relative mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-black/25 p-3 ring-1 ring-white/10">
              <p className="text-[9px] uppercase tracking-wide text-white/45">Poin member</p>
              <p className="mt-0.5 text-lg font-extrabold text-gold">1.250</p>
            </div>
            <div className="rounded-xl bg-black/25 p-3 ring-1 ring-white/10">
              <p className="text-[9px] uppercase tracking-wide text-white/45">Voucher aktif</p>
              <p className="mt-0.5 text-lg font-extrabold text-white">{promos.length}</p>
            </div>
          </div>

          <Button
            variant="secondary"
            fullWidth
            className="relative mt-3"
            onClick={() => toast("Login belum tersedia di demo ini.", "default")}
          >
            <LogIn className="h-4 w-4" />
            Masuk / Daftar
          </Button>
        </div>
      </div>

      <section className="mt-6 px-5">
        <div className="flex items-end justify-between">
          <h2 className="text-[15px] font-bold text-white">Voucher Saya</h2>
          <span className="text-[10px] text-muted">Ketuk untuk menyalin</span>
        </div>

        <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
          {promos.slice(0, 3).map((promo) => (
            <div
              key={promo.id}
              className="w-[176px] shrink-0 rounded-2xl bg-surface p-3 ring-1 ring-white/10"
            >
              <p className="text-[9px] uppercase tracking-wide text-muted">Voucher</p>
              <p className="mt-0.5 text-[15px] font-extrabold text-white">
                {promo.type === "percent" ? `${promo.value}% OFF` : formatIDR(promo.value)}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[10px] text-muted">{promo.title}</p>
              <button
                type="button"
                onClick={() => handleCopy(promo.code)}
                className="mt-2 flex w-full items-center justify-between rounded-lg bg-white/5 px-2 py-1.5 ring-1 ring-white/10"
              >
                <span className="font-mono text-[10px] font-semibold text-primary-soft">
                  {promo.code}
                </span>
                <Copy className="h-3 w-3 text-muted" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 px-5">
        <h2 className="text-[15px] font-bold text-white">Bantuan & Info</h2>
        <div className="mt-2.5 overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10">
          <Row
            icon={MapPin}
            label="Tentang outlet"
            hint="Alamat & jam operasional"
            onClick={() => setSheet("outlet")}
          />
          <Row
            icon={HelpCircle}
            label="Bantuan & FAQ"
            hint="Pertanyaan yang sering diajukan"
            onClick={() => setSheet("help")}
          />
          <Row
            icon={Ticket}
            label="Cara booking"
            hint="Alur pemesanan singkat"
            onClick={() => setSheet("howto")}
          />
          <Row
            icon={Shield}
            label="Kebijakan privasi"
            hint="Versi demo"
            onClick={() => toast("Halaman kebijakan privasi belum tersedia di demo.", "default")}
          />
          <Row
            icon={Info}
            label="Versi aplikasi"
            hint="InulVista demo v0.1.0"
            onClick={() => toast("InulVista demo v0.1.0 — Next.js + mock data.", "default")}
          />
        </div>
      </section>

      <p className="mt-6 px-5 text-center text-[10px] leading-relaxed text-white/25">
        Demo interaktif untuk presentasi alur booking karaoke.
        <br />
        Data dan pembayaran disimulasikan.
      </p>

      <Sheet
        open={sheet === "outlet"}
        onClose={() => setSheet(null)}
        title={outlet.name}
      >
        <div className="space-y-2 text-[12px] leading-relaxed text-zinc-300">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-soft" />
            {outlet.address}
          </p>
          <p>
            Buka setiap hari {outlet.openTime}–{outlet.closeTime} • Telp {outlet.phone}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {outlet.facilities.map((facility) => (
              <span
                key={facility}
                className="rounded-full bg-white/5 px-2 py-1 text-[9px] text-zinc-300 ring-1 ring-white/10"
              >
                {facility}
              </span>
            ))}
          </div>
          <a
            href={outlet.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex h-9 items-center justify-center rounded-xl bg-white/5 text-[11px] font-semibold text-zinc-200 ring-1 ring-white/10"
          >
            Buka di Google Maps
          </a>
        </div>
      </Sheet>

      <Sheet open={sheet === "help"} onClose={() => setSheet(null)} title="Bantuan & FAQ">
        <div className="space-y-3">
          {FAQ.map((item) => (
            <div key={item.question}>
              <p className="text-[12px] font-semibold text-zinc-100">{item.question}</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted">{item.answer}</p>
            </div>
          ))}
          <p className="rounded-xl bg-white/[0.03] px-3 py-2.5 text-[10px] text-muted ring-1 ring-white/5">
            Butuh bantuan lain? Hubungi resepsionis Inul Vizta Semarang di {outlet.phone}.
          </p>
        </div>
      </Sheet>

      <Sheet open={sheet === "howto"} onClose={() => setSheet(null)} title="Cara Booking">
        <ol className="space-y-2.5">
          {[
            "Pilih tanggal, jumlah tamu, durasi, dan jam mulai.",
            "Pilih tipe room yang tersedia sesuai kapasitas.",
            "Tambahkan makanan, minuman, atau layanan (opsional).",
            "Masukkan kode promo di langkah ringkasan bila ada.",
            "Lakukan pembayaran simulasi dan simpan e-ticket.",
            "Tunjukkan QR e-ticket ke resepsionis saat datang.",
          ].map((step, index) => (
            <li key={step} className="flex gap-2.5 text-[11px] leading-relaxed text-zinc-300">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-[9px] font-bold text-primary-soft ring-1 ring-primary/25">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </Sheet>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  hint,
  onClick,
}: {
  icon: typeof Info;
  label: string;
  hint: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 border-b border-white/5 px-4 py-3 text-left last:border-0 transition hover:bg-white/[0.03]"
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-zinc-300 ring-1 ring-white/10">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] font-medium text-zinc-100">{label}</span>
        <span className="block truncate text-[10px] text-muted">{hint}</span>
      </span>
      <span className="text-muted">›</span>
    </button>
  );
}
