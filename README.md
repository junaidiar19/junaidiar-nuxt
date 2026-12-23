# Junaidi Abdul Rahman — Personal Portfolio (`junaidi.web.id`)

Website portofolio dan arsip studi kasus personal **Junaidi Abdul Rahman** (*Backend Architecture & Full Stack Web Developer*), dibangun menggunakan **Nuxt 4**, **Vue 3**, dan **Tailwind CSS v4** dengan arsitektur statis (*prerendered*) yang cepat, ringan, dan SEO-friendly.

---

## Fitur Utama & Global Experience

- **Bilingual (`ID` / `EN`)**: Default Bahasa Indonesia dengan gaya copywriting kasual & natural (mempertahankan istilah teknis yang lebih familiar dalam Bahasa Inggris), serta dukungan penuh Bahasa Inggris.
- **Theme & Typography Customizer**: 7 preset tema warna (default **Cobalt & Amber**) dan kombinasi tipografi (default **Modern Editorial**), preferensi tersimpan otomatis di `localStorage`.
- **Quick Search (`Ctrl + /` atau `Cmd + /`)**: Modal pencarian cepat lintas halaman, daftar project, web tools, dan artikel.
- **Brand Identity**: Logo utama *Vector Face Replica* (`BrandLogo.vue`) yang seragam di navbar, footer, dan favicon (`public/favicon.png`).
- **Scroll Animation & Floating Actions**: Animasi scroll ringan menggunakan `AOS` dan tombol cepat WhatsApp.
- **SEO & Social Sharing**: Metadata dinamis via `usePageSeo`, `sitemap.xml`, JSON-LD *structured data*, dan OG Image kustom terkompresi.

---

## Penjelasan Tiap Halaman

### 1. `/` (`app/pages/index.vue`) — Homepage
Halaman utama yang merangkum profil, keahlian, dan karya unggulan:
- **Hero (*Open Canvas + Oversized Watermark*)**: Menampilkan sapaan, watermark `FULL STACK DEVELOPER`, ringkasan pengalaman, dan CTA utama.
- **Featured Projects (`3` Project Unggulan)**: Menampilkan 3 project pilihan (*ELA*, *ZEA RENT FLEET SYSTEM*, *Board by Spinotek*) dengan thumbnail berasio `16:10` dan card penjelasan seukuran thumbnail.
- **Expertise, Experiences & AI Workflow**: Ringkasan kapabilitas teknis, riwayat karier sejak 2018, dan alur kerja berbantuan AI.
- **Latest Articles & CTA**: Cuplikan 3 artikel terbaru dan ajakan kolaborasi.

### 2. `/about` (`app/pages/about.vue`) — Tentang Saya
Halaman profil mendalam yang memperkenalkan latar belakang dan kebiasaan belajar:
- **Profil & Fokus Utama**: Menyoroti peran *Backend Architecture & Full Stack Web Developer* beserta cerita perjalanan karier dari 2018 hingga sekarang.
- **Technical Toolkit**: Daftar teknologi, framework, database, dan infrastruktur cloud yang digunakan.
- **Activities & Self Growth**: Galeri momen kegiatan/presentasi serta grid buku bacaan pilihan.

### 3. `/projects` (`app/pages/projects.vue`) — Arsip Proyek & Studi Kasus
Katalog lengkap **54+ project** (2018–2026) yang dirancang agar nyaman dijelajahi:
- **Featured Section**: Menampilkan 3 project unggulan di bagian atas pada tampilan default.
- **Toolbar Filter**: Pencarian teks bebas (judul, deskripsi, tech stack), filter rentang tahun (`Semua Tahun`, `2026`, `2025`, `2023–2024`, `2018–2022`), toggle urutan (`Terbaru` / `Terlama`), serta filter kategori 1 baris *horizontal scroll* lengkap dengan jumlah item per domain.
- **Progressive Loading**: Menampilkan arsip secara bertahap per **12 project** (*Load More* / *Show All*) agar halaman tetap ringan.
- **Detail Modal (`ProjectDetailModal.vue`)**: Mendukung **galeri multi-image** tanpa crop (`16:10`), strip thumbnail, navigasi keyboard, serta tombol **Sebelumnya / Berikutnya** untuk berpindah antar-project langsung dari modal.

### 4. `/tools` (`app/pages/tools.vue`) — Utilitas Web Gratis
Kumpulan **6 tools interaktif** yang berjalan langsung di browser:
1. **Image Compressor** *(100% client-side, tanpa upload ke server)*
2. **QR Code Generator**
3. **WhatsApp Link Generator** *(lengkap dengan bubble preview menyerupai WhatsApp Chat)*
4. **Focus / Pomodoro Timer** *(mendukung custom timer dan full-screen dark focus mode)*
5. **Password Generator**
6. **Word & Character Counter**

### 5. `/articles` & `/articles/[slug]` (`app/pages/articles/`) — Artikel
- **Daftar Artikel (`index.vue`)**: Menampilkan artikel yang dipublikasikan melalui `@nuxt/content` lengkap dengan pencarian dan filter kategori.
- **Detail Artikel (`[slug].vue`)**: Tata letak baca modern dengan profil penulis (`Junaidi A. Rahman | Software Engineer`), estimasi waktu baca, *Table of Contents* (TOC), dan tombol salin tautan.

### 6. `/contact` (`app/pages/contact.vue`) — Kontak
Halaman khusus untuk terhubung langsung via WhatsApp, Email, LinkedIn, maupun GitHub untuk diskusi proyek atau konsultasi teknis.

---

## Tech Stack

| Kategori | Teknologi |
| :--- | :--- |
| Framework | Nuxt `4.7.1`, Vue `3.5`, TypeScript `5.8` |
| Styling | Tailwind CSS `v4` (`@tailwindcss/vite`) |
| Konten & Media | `@nuxt/content` `v3`, `@nuxt/image`, `qrcode`, `AOS` |
| Testing & Quality | Vitest, `@vue/test-utils`, `happy-dom`, ESLint (`@nuxt/eslint`) |

---

## Struktur Direktori

```text
├── app/
│   ├── assets/css/        # Konfigurasi Tailwind v4 & tema global
│   ├── components/        # Komponen UI, Navbar, Footer, Modal, & 6 Web Tools
│   ├── composables/       # State & helper (useLang, usePortfolio, useThemeCustomizer, usePageSeo)
│   ├── data/              # Data terpusat portfolio (experiences, projects, activities, books)
│   ├── locales/           # Kamus terjemahan ID & EN
│   ├── pages/             # Halaman rute (index, about, projects, tools, articles, contact)
│   └── utils/             # Fungsi utilitas murni (tanggal, URL, tools, stack icons)
├── content/articles/      # Artikel Markdown untuk @nuxt/content
├── public/img/projects/   # Thumbnail project standar 16:10 (.webp)
└── tests/                 # Unit test Vitest
```

---

## Pengembangan, Testing & Build

```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server (http://localhost:3000)
npm run dev

# 3. Verifikasi tipe, lint, dan unit test
npm run typecheck
npm run lint
npm run test

# 4. Build produksi & generate situs statis
npm run build
npm run generate
npm run preview
```
