# Portofolio v2 — Prasetyo Angga Permana

Versi revamp portofolio dengan desain **Editorial Bento**, mode gelap/terang, Command Palette (`Ctrl+K`), modal detail proyek, lightbox sertifikat, dan arsitektur statis murni tanpa bloat backend sehingga langsung siap deploy gratis di **Vercel**.

## Struktur Folder

- `index.html` — Halaman utama
- `css/style.css` — Stylesheet (Dark/Light theme, Bento grid, animasi, responsif)
- `js/data.js` — **Semua konten portofolio** (profil, proyek, pengalaman, skills, sertifikat). Edit file ini saja untuk update isi!
- `js/app.js` — Logika interaktif (Ctrl+K, filter, modal, lightbox, form pesan cepat)
- `assets/img/` — Foto profil, icon, screenshot proyek, dan sertifikat
- `assets/cv/` — File CV PDF
- `vercel.json` — Konfigurasi header keamanan & caching untuk Vercel

## Cara Menjalankan Lokal

Cukup jalankan server statis ringan di folder ini, misalnya:

```bash
npx serve .
```

atau dengan Python:

```bash
python -m http.server 8000
```

## Cara Deploy ke Vercel (Gratis)

1. Push folder ini ke repository GitHub baru (atau drag-and-drop via Vercel CLI `npx vercel`).
2. Di dashboard Vercel, pilih **Import Project** → pilih repo tersebut.
3. Framework Preset: **Other** (Output Directory kosong / root `.`), lalu klik **Deploy**.
