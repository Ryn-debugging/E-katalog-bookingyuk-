# E-Catalog Resmi BookingYukk! 2026

Website **Interactive E-Catalog Resmi BookingYukk! Edisi 2026** — direktori digital interaktif untuk paket berlangganan sistem reservasi UMKM (B2B), perangkat kasir QR Code, modul ekstensi API/QRIS, spesifikasi modul aplikasi web, serta katalog 18 layanan & tarif mitra lokal (B2C).

---

## Ringkasan Proyek

- **Platform:** BookingYukk! — Sistem Reservasi & Etalase Digital UMKM
- **Identitas Usaha:** NIB `3110260001119` (KBLI `96400`) • Kec. Cisaat, Kab. Sukabumi
- **Teknologi:** HTML5 Semantik, CSS3 + Tailwind CSS (`v3.4.17`), Vanilla JavaScript (`ES6+` Strict Mode), Lucide Icons (`v0.468.0`)
- **Target Hosting:** GitHub Pages (`github.io`) — 100% statis tanpa ketergantungan *server-side*

---

## Fitur Utama

1. **Katalog Paket Sistem Reservasi UMKM (`BY-SYS`)**
   - Informasi dan tabel komparasi teknis untuk **Paket Starter (`BY-SYS-01`)**, **Promo Early Adopter (`BY-PROMO-50`)**, dan **Paket Pro Bisnis (`BY-SYS-02`)**.
   - Tombol pilih cepat yang langsung memilih paket pada formulir kalkulasi order.

2. **Katalog Perangkat Kasir, Modul Add-On & Alat Promosi (`BY-KIT / API / PAY / MKT`)**
   - Mencakup Stand QR Code Akrilik Meja Kasir, Modul WhatsApp Gateway Notifikasi Otomatis, Modul DP/Panjar Online QRIS, Cetak Brosur Katalog Toko, dan Standing X-Banner.

3. **Direktori Interaktif 18 Menu Layanan & Harga Mitra (B2C)**
   - Fitur pencarian *real-time* berdasarkan nama layanan, kategori, atau kode SKU.
   - Filter kategori instan (Sektor A: Barbershop & Salon; Sektor B: Refleksi, Laundry & Lapangan Olahraga).

4. **Spesifikasi 4 Modul Web & Simulasi Mesin Booking Tanpa Akun (`MOD-01` s/d `MOD-04`)**
   - Dilengkapi modal interaktif **Simulasi Reservasi 3-Langkah (`MOD-02`)** yang menerbitkan **Kode Booking Unik** dan tautan konfirmasi ke WhatsApp.

5. **Formulir Order & Kalkulator Kemitraan UMKM Interaktif**
   - Menghitung estimasi biaya awal secara otomatis, menampilkan *live preview* data mitra, memvalidasi nomor WhatsApp Indonesia, dan memformat pesanan resmi ke WhatsApp Admin.

---

## Keamanan Website (Security Hardening)

Proyek ini telah diperkuat agar aman dipublikasikan secara terbuka di **GitHub Pages (`github.io`)**:

- **Proteksi Penuh DOM-Based XSS:** Seluruh proses *rendering* dinamis di `script.js` menggunakan DOM API aman (`document.createElement`, `textContent`, `replaceChildren`) tanpa penggunaan `innerHTML` pada input pengguna.
- **Content Security Policy (CSP) & Referrer-Policy:** Diterapkan melalui `<meta http-equiv="Content-Security-Policy">` dan `<meta name="referrer" content="strict-origin-when-cross-origin">` untuk memblokir eksekusi *inline script* liar (`script-src` tanpa `'unsafe-inline'`), membatasi sumber skrip eksternal, memblokir `<object>`/`<embed>`, dan memaksa koneksi HTTPS (`upgrade-insecure-requests`).
- **Anti-Tampering Harga & Katalog:** Sumber data harga paket dan *add-on* dikunci menggunakan `Object.freeze()` di dalam lingkup tertutup (*IIFE `'use strict'*), sehingga perubahan atribut HTML melalui *Inspect Element / DevTools* tidak dapat memanipulasi perhitungan harga.
- **Validasi Input & Sanitasi Pesan WhatsApp:** Memvalidasi format nomor WhatsApp Indonesia (`08xx` / `+628xx`), membatasi panjang karakter (`maxlength`), memvalidasi tanggal kunjungan minimal hari ini, serta membersihkan karakter kontrol dan pemformatan WhatsApp (`*`, `_`, `~`, `` ` ``) agar pengguna tidak dapat memalsukan isi pesan order.
- **Kriptografi Kode Booking (`CSPRNG`):** Menggunakan Web Crypto API (`window.crypto.getRandomValues`) tanpa *modulo bias* untuk menghasilkan kode tiket simulasi reservasi.
- **Proteksi Reverse Tabnabbing:** Seluruh tautan eksternal (`target="_blank"`) dan `window.open()` dilengkapi atribut `rel="noopener noreferrer"` serta validasi *origin* URL WhatsApp resmi.
- **Pinning Versi Pustaka Eksternal & `.gitignore`:** Mengunci versi pustaka CDN (`tailwindcss@3.4.17` dan `lucide@0.468.0`) untuk mencegah risiko perubahan mendadak dari `@latest`, serta menyertakan `.gitignore` agar file sensitif (`.env`, kunci privat, konfigurasi editor lokal) tidak ikut terunggah ke repositori publik.

---

## Struktur Direktori

```text
E-katalog bookingyuk!/
├── assets/          # Direktori aset gambar/media statis (opsional)
├── index.html       # Halaman utama E-Catalog beserta kebijakan CSP & struktur UI
├── style.css        # Kustomisasi tipografi & tampilan scrollbar
├── script.js        # Logika katalog, filter, kalkulator order, modal booking & validasi keamanan
├── .gitignore       # Pencegahan eksposur file rahasia/konfigurasi lokal ke Git
├── .gitattributes   # Normalisasi baris teks lintas sistem operasi
├── .nojekyll        # Penanda GitHub Pages agar menyajikan aset statis secara langsung
└── README.md        # Dokumentasi proyek
```

---

## Cara Menjalankan Secara Lokal

Karena menggunakan arsitektur web statis murni, Anda tidak memerlukan instalasi *build tool* tambahan:

1. Clone repositori ini:
   ```bash
   git clone https://github.com/Ryn-debugging/E-katalog-bookingyuk-.git
   cd E-katalog-bookingyuk-
   ```
2. Buka file `index.html` langsung di peramban modern (Chrome, Edge, Firefox, Safari), atau gunakan ekstensi **Live Server** di VS Code.

---

## Panduan Publikasi ke GitHub Pages (`github.io`)

1. Simpan dan *push* seluruh perubahan ke *branch* `main`:
   ```bash
   git add .
   git commit -m "chore: harden security for GitHub Pages and add README"
   git push origin main
   ```
2. Buka halaman repositori di GitHub: `https://github.com/Ryn-debugging/E-katalog-bookingyuk-`
3. Masuk ke menu **Settings** > **Pages** (di bilah samping kiri).
4. Pada bagian **Build and deployment**:
   - **Source:** Pilih `Deploy from a branch`
   - **Branch:** Pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu sekitar 1–2 menit hingga proses *deployment* selesai. Website Anda akan aktif dan dapat diakses melalui:
   - `https://ryn-debugging.github.io/E-katalog-bookingyuk-/`
6. *(Disarankan)* Pastikan opsi **Enforce HTTPS** pada menu **Settings > Pages** dalam keadaan tercentang.

---

## Ekosistem & Kontak Resmi BookingYukk!

- **Web Aplikasi Pelanggan (B2C):** [marciltni.github.io/SistemBooking](https://marciltni.github.io/SistemBooking/)
- **Web Portal Mitra UMKM (B2B):** [ryn-debugging.github.io/Booking-Yukk-](https://ryn-debugging.github.io/Booking-Yukk-/)
- **Instagram:** [@booking.yukk](https://instagram.com/booking.yukk)
- **WhatsApp Resmi:** [+62 857-9383-0821](https://wa.me/6285793830821)

---

© 2026 **BookingYukk!** — Hak Cipta Dilindungi.
