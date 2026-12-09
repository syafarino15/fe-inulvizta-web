# InulVista — Demo Booking Karaoke

Demo web mobile-first untuk alur booking karaoke **Inul Vizta Semarang**: pilih jadwal & room,
tambah F&B/layanan, pakai promo, bayar (simulasi), lalu dapat e-ticket dengan QR.

> Demo ini memakai **mock data** dan **pembayaran simulasi**. Tidak ada backend, database,
> autentikasi, atau transaksi nyata. Seluruh data outlet, harga, menu, dan promo bersifat
> ilustratif untuk presentasi.

## Menjalankan

Prasyarat: Node.js 20.9+ (diuji pada Node 24) dan npm.

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Tampilan optimal di viewport ponsel
(390×844); di desktop konten tetap berada dalam shell selebar 430px.

Script lain:

```bash
npm run typecheck   # TypeScript strict
npm run test        # unit test logika harga, promo, ketersediaan, validasi
npm run build       # production build
npm run lint        # ESLint
```

## Alur Demo (happy path)

1. **Home** → banner promo, kartu promo, tipe room, menu favorit.
2. **Booking** → pilih tanggal, jumlah tamu, durasi, jam mulai.
3. **Ruangan** → pilih Regular / Medium / Large / VIP / VVIP Party.
4. **Tambahan** → pesan paket, makanan, minuman, camilan, atau layanan (opsional).
5. **Ringkasan** → isi data pemesan, masukkan kode promo, cek rincian harga.
6. **Pembayaran** → pilih QRIS / VA / e-wallet / kartu, lalu tekan
   **Simulasikan Pembayaran Berhasil** (atau Gagal).
7. **E-ticket** → QR, kode booking, detail, dan total tersimpan di menu Pesanan.

## Kode Promo Demo

| Kode | Diskon | Syarat |
| --- | --- | --- |
| `WEEKDAY20` | 20% (maks. Rp100.000) | Min. Rp150.000, Senin–Jumat |
| `HEMAT50` | Rp50.000 | Min. Rp250.000, semua hari |
| `BARU15` | 15% (maks. Rp75.000) | Min. Rp100.000, semua hari |
| `VVIP10` | 10% (maks. Rp150.000) | Min. Rp300.000, semua hari |

Promo juga bisa dibuka dari banner (`/booking?promo=WEEKDAY20`) atau dari halaman Promo.

## Yang Sudah Ada

- Home dengan banner carousel, quick action, promo, room, menu, info outlet.
- Banner promo memakai poster resmi Inul Vizta Semarang (Free Karaoke 2 Jam & brand lifestyle).
- Warna UI mengikuti brand: merah marun, emas/oranye, dan aksen ungu.
- Booking wizard 4 langkah dengan state persist (refresh tidak kehilangan draft).
- Ketersediaan room deterministik (slot prime-time bisa penuh).
- Voucher dengan validasi min. transaksi, hari berlaku, dan masa berlaku.
- Simulasi pembayaran 15 menit (QRIS QR, VA + salin nomor, e-wallet, kartu dummy).
- E-ticket dengan QR, daftar pesanan (akan datang / riwayat / dibatalkan), pembatalan demo.
- Profil member statis, voucher, FAQ, dan info outlet.
- Unit test untuk pricing, promo, availability, booking code, dan validasi customer.

## Aset Brand

```text
public/
  brand/logo-inulvizta-semarang.png   # logo di-upscale 4x + background transparan
  banners/promo-free-karaoke-2jam.webp
  banners/brand-lifestyle.webp
src/app/icon.png                      # app icon dari logo + latar marun
```

Logo sumber 225×225 di-upscale dengan Lanczos ke resolusi lebih tinggi dan latar hitamnya
dihapus. Banner poster dioptimasi ke WebP. Ganti file di folder di atas untuk memperbarui aset.

## Struktur Singkat

```text
src/
  app/              route: /, /booking, /payment, /success/[code], /orders, /promos, /menu, /profile
  components/       layout, ui, home, booking, payment, ticket
  data/             outlet, rooms, menu, promos, banners, payments, seed orders
  lib/              types, format, pricing, promo, availability, stores (zustand), hooks
  tests/            unit test Vitest
```

## Teknologi

Next.js 16 (App Router) · React 19 · TypeScript strict · Tailwind CSS v4 · Zustand 5
(persist) · lucide-react · qrcode.react · Vitest.

## Catatan & Roadmap

- Demo ini **belum** mencakup CMS admin, backend/DB, auth OTP, payment gateway asli, dan app
  native. Semua itu masuk fase berikutnya.
- Rekomendasi lanjutan: backend + CMS (modul outlet, room & harga, jadwal, menu, banner,
  promo, booking & check-in, laporan), lalu app Android/iOS (React Native/Expo direkomendasikan
  agar logika dan tipe bisa dipakai ulang), integrasi Midtrans/Xendit, dan notifikasi.
- Aset visual memakai gradient/SVG/emoji agar demo tetap jalan tanpa koneksi ke CDN; aset brand
  resmi tinggal menggantikan komponen terkait.
