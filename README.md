<div align="center">
  <img src="./docs/assets/logo-icon.svg" alt="Logo Tarombo Raja Sidabukke" width="96" height="96" />
  <h1>Tarombo Raja Sidabukke</h1>
  <p>
    <strong>Platform Digital Silsilah, Arsip Sejarah, Kalkulator Partuturon, &amp; Direktori Keluarga Marga Sidabukke</strong>
  </p>
  <p>
    <img src="./docs/assets/badges/version.svg" alt="Versi 1.2.3" />
    <img src="./docs/assets/badges/theme.svg" alt="Tema Modern Batak Heritage" />
    <img src="./docs/assets/badges/typescript.svg" alt="TypeScript 5.x" />
    <img src="./docs/assets/badges/vite.svg" alt="Vite 5.4" />
    <img src="./docs/assets/badges/d3.svg" alt="D3.js v7.9" />
    <img src="./docs/assets/badges/prisma.svg" alt="Prisma SQLite" />
  </p>
</div>

---

**Tarombo Raja Sidabukke** adalah aplikasi web interaktif (*offline-first*) untuk menjaga, menelusuri, menghitung hubungan kekerabatan (*partuturon*), dan memverifikasi silsilah (*tarombo*) keturunan **Raja Sinalin (Raja Sidabukke)** dari **Huta Sangkal Sibatubatu, Samosir**. Dirancang dengan sistem desain **Modern Batak Heritage** agar nyaman dipakai lintas generasi—baik lewat ponsel saat acara adat maupun desktop saat Rapat Adat dan verifikasi pengurus.

---

## Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Identitas Visual & Design System](#identitas-visual--design-system)
- [Arsitektur & Stack Teknologi](#arsitektur--stack-teknologi)
- [Ringkasan Endpoint API](#ringkasan-endpoint-api)
- [Struktur Proyek](#struktur-proyek)
- [Instalasi & Menjalankan Lokal](#instalasi--menjalankan-lokal)
- [Variabel Lingkungan](#variabel-lingkungan)
- [Pintasan Keyboard](#pintasan-keyboard)
- [Changelog & Dokumentasi](#changelog--dokumentasi)

---

## Fitur Utama

### Dashboard & Navigasi Cepat
- **Kartu KPI Interaktif**: Klik kartu *Total Anggota*, *Total Generasi*, *Usulan Masuk*, atau *Dokumen Parpadanan* untuk langsung menuju tampilan terkait (mendukung navigasi keyboard `Enter`/`Space`).
- **Spotlight Tokoh & Distribusi Sundut**: Sorotan tokoh harian dengan tombol acak, grafik distribusi generasi (`G1–G10`), serta sebaran *Huta* teratas.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Pencarian instan nama tokoh (termasuk variasi ejaan Batak), lompat antar-halaman, dan akses aksi cepat.

### Bagan Tarombo & 4 Mode Tampilan
- **Bagan Pohon Interaktif (D3.js v7)**: Kanvas *pan & zoom* dua arah, *expand/collapse* cabang, *Minimap* navigasi, *Focus Mode* dengan *breadcrumb*, tombol *Pusat* responsif, serta ekspor **SVG** dan **PNG**.
- **Pewarnaan 4 Cabang Utama**: Membedakan jalur *Raja Sinalin*, *Op. Dukit Talun*, *Op. Guru Marsait Lipan*, dan *Op. Ni Unggul*.
- **4 Mode Terpadu**: Beralih instan antara **Grafik Pohon**, **Daftar Tutur**, **Kelompok Generasi (*Sundut*)**, dan **Tabel Direktori** lengkap dengan sortir kolom, paginasi, dan ekspor **CSV**.

### Partuturon, Turiturian, & Galeri
- **Kalkulator Partuturon / Martutur**: Menghitung hubungan kekerabatan Batak Toba (*Amang*, *Ompu*, *Haha/Anggi*, *Amangtua/Amanguda*, *Pahompu*) berbasis *Lowest Common Ancestor (LCA)* beserta diagram jalur.
- **Menu Turiturian / Sejarah**: Narasi lengkap 7 babak sejarah Raja Sidabukke dan *Kamus Tutur* interaktif yang tampil seragam baik di halaman tamu maupun setelah login.
- **Galeri & Pustaha Naskah**: Arsip prasasti tugu, surat parpadanan 1950, dan dokumentasi foto dengan filter kategori, *lightbox zoom*, serta kompresi unggahan otomatis.

### Aksesibilitas, Moderasi, & Offline-First
- **Dwibahasa & Tema**: Mendukung **Hata Batak Toba** dan **Bahasa Indonesia**, *Light/Dark Mode*, **Mode Lansia (*Natua-tua*)**, serta tata letak cetak Rapat Adat (`@media print`).
- **Moderasi Usulan (RBAC)**: Pengajuan tambah anak dan koreksi data diverifikasi oleh pengurus melalui REST API dengan validasi Zod.
- **Offline-First**: Otomatis beralih ke `frontend/public/seed.json` dan antrean `localStorage` ketika server backend tidak aktif.

---

## Identitas Visual & Design System

Tema **Modern Batak Heritage** terinspirasi dari **Tugu Raja Sidabukke**, **Gorga Batak**, dan **Kain Ulos**:

| Elemen | Kode Warna | Peran Visual |
| :--- | :--- | :--- |
| **Krem Heritage** | `#F4EBDD` | Latar kanvas utama mode terang |
| **Hitam Arang** | `#171717` | Teks utama & latar mode gelap |
| **Merah Gorga** | `#9D2929` | Aksen utama, tombol aksi, & sorotan jalur |
| **Emas Adat** | `#C69B52` | Penanda generasi *Ompu* & lencana verifikasi |
| **Hijau Hutan** | `#2D6A4F` | Indikator status *Mangolu* & konfirmasi |

Detail token warna, skala tipografi, komponen, dan aturan aksesibilitas tersedia di [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).

---

## Arsitektur & Stack Teknologi

| Lapisan | Teknologi |
| :--- | :--- |
| **Frontend** | TypeScript 5, Vite 5, D3.js v7, GSAP 3, CSS Design Tokens |
| **Backend API** | Node.js, Express 4, TypeScript, Zod, Multer, JWT, Bcrypt |
| **Basis Data** | Prisma ORM + SQLite (`backend/prisma/schema.prisma`) |
| **Data Seed** | `convert-seed.js` &rarr; `frontend/public/seed.json` |

---

## Ringkasan Endpoint API

| Modul | Endpoint Utama | Keterangan |
| :--- | :--- | :--- |
| **Auth** | `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me` | Autentikasi JWT, registrasi, & profil pengguna |
| **Genealogy** | `GET /api/genealogy/tree`, `POST /api/genealogy/members`, `PATCH /api/genealogy/members/:id` | Pohon silsilah, statistik cabang, & kelola anggota |
| **Claims** | `GET /api/claims`, `POST /api/claims`, `PATCH /api/claims/:id/review` | Usulan tambah anak/koreksi & moderasi pengurus |

Penjelasan lengkap skema tabel Prisma, alur *offline-first*, dan struktur payload tersedia di [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

---

## Struktur Proyek

```text
tarombo-sidabukke-app/
├── convert-seed.js              # Konverter seed.ts -> frontend/public/seed.json
├── package.json                 # Skrip root (convert:json, build:frontend, build)
├── CHANGELOG.md                 # Catatan rilis & riwayat perubahan
├── README.md                    # Dokumentasi utama proyek
├── docs/                        # Dokumentasi arsitektur, design system, & aset SVG
├── frontend/                    # Aplikasi SPA (Vite + TypeScript + D3 + GSAP)
│   ├── public/                  # Aset statis SVG & seed.json
│   └── src/                     # Komponen, renderer (tree/list/gen/table), i18n, modal
└── backend/                     # REST API (Express + Prisma + SQLite)
    ├── prisma/                  # Skema Prisma & seed database
    └── src/modules/             # Modul auth, genealogy, & claim
```

---

## Instalasi & Menjalankan Lokal

**Prasyarat:** Node.js `>= 18.x` dan npm `>= 9.x`

### 1. Frontend (Mode Pengembangan / Offline-First)

```bash
cd frontend
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:5173` dan otomatis menggunakan `seed.json` lokal bila backend belum aktif.

### 2. Build Produksi (Root)

```bash
npm run build
```

### 3. Backend API (Opsional)

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run dev
```

---

## Variabel Lingkungan

### Backend (`backend/.env`)

| Variabel | Keterangan | Contoh / Default |
| :--- | :--- | :--- |
| `DATABASE_URL` | Koneksi database SQLite Prisma | `file:./dev.db` |
| `PORT` | Port HTTP server Express | `5001` |
| `JWT_SECRET` | Kunci rahasia penandatanganan JWT | `<isi-secret-jwt-anda>` |
| `CORS_ORIGINS` | Daftar origin tambahan (dipisahkan koma) | `http://localhost:5173` |
| `ADMIN_INVITE_TOKEN` | Token undangan registrasi role `ADMIN` | `<token-rahasia-admin>` |
| `PENGURUS_INVITE_TOKEN` | Token undangan registrasi role `PENGURUS` | `<token-rahasia-pengurus>` |

### Frontend (`frontend/.env`)

| Variabel | Keterangan | Default |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | URL dasar backend REST API | `http://localhost:5001` |

---

## Pintasan Keyboard

| Pintasan | Aksi |
| :--- | :--- |
| `Ctrl + K` / `Cmd + K` | Buka **Command Palette** (pencarian & navigasi cepat) |
| `/` | Fokus langsung ke kolom pencarian tokoh di Bagan Tarombo |
| `0` | Reset *zoom* dan pusatkan ulang kanvas Bagan Tarombo |
| `?` | Tampilkan panel bantuan pintasan keyboard |
| `Esc` | Tutup modal, *drawer*, atau *Command Palette* |

---

## Changelog & Dokumentasi

### Rilis Terbaru — `v1.2.3` (2026-12-14)
- Mengganti preview blur & popup sejarah di dashboard menjadi menu navigasi **Turiturian / Sejarah** (`view-sejarah`) khusus saat login.
- Menghapus efek `filter: blur` dan `backdrop-filter: blur` berat GPU agar interaksi dashboard dan modal lebih ringan.
- Membersihkan kode/CSS usang serta melepas `node_modules/`, `dist/`, dan `.DS_Store` dari indeks Git.

### Dokumentasi Terkait
- [Changelog Lengkap](./CHANGELOG.md) — Riwayat versi `1.0.0` hingga `1.2.3`.
- [Design System](./docs/DESIGN_SYSTEM.md) — Token warna, tipografi, komponen, aksesibilitas, dan aturan cetak.
- [Arsitektur Sistem](./docs/ARCHITECTURE.md) — Struktur folder, modul frontend, skema Prisma, dan API backend.

---

**Penyusun & Sumber Naskah Tarombo:**  
Dikompilasi dan ditulis ulang oleh **Barita Esman Sidabukke, S.Pd., M.Psi.** berdasarkan sumber naskah A. Hertep & A. Toga Napitu (1950), Pertemuan Ulang Tahun I Tugu Raja Sidabukke Sibatu-batu (10 Agustus 2019), Musyawarah Yayasan Raja Sidabukke Pematang Siantar (29 Februari 2020), dan penelusuran Tim Tarombo (*Op. Giyandra, A. Endang, A. Livan, A. Tasya*).
