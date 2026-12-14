<p align="center">
  <img src="./docs/assets/logo-icon.svg" alt="Logo Tarombo Raja Sidabukke" width="112" height="112" />
</p>

<h1 align="center">Tarombo Raja Sidabukke</h1>

<p align="center">
  <strong>Platform Digital Silsilah, Arsip Sejarah, Kalkulator Partuturon, &amp; Direktori Keluarga Marga Sidabukke</strong>
</p>

<p align="center">
  <img src="./docs/assets/badges/version.svg" alt="Versi 1.2.3" />
  <img src="./docs/assets/badges/theme.svg" alt="Tema Modern Batak Heritage" />
  <img src="./docs/assets/badges/typescript.svg" alt="TypeScript 5.x" />
  <img src="./docs/assets/badges/vite.svg" alt="Vite 5.4" />
  <img src="./docs/assets/badges/d3.svg" alt="D3.js v7.9" />
  <img src="./docs/assets/badges/prisma.svg" alt="Prisma SQLite" />
</p>

---

**Tarombo Raja Sidabukke** adalah aplikasi web interaktif (*offline-first*) untuk menjaga, menelusuri, menghitung hubungan kekerabatan (*partuturon*), dan memverifikasi silsilah (*tarombo*) keturunan **Raja Sinalin (Raja Sidabukke)** dari **Huta Sangkal Sibatubatu, Samosir**. Dirancang dengan sistem desain **Modern Batak Heritage** agar nyaman digunakan lintas generasi—baik melalui ponsel saat acara adat maupun desktop saat Rapat Adat dan verifikasi pengurus.

---

## Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Identitas Visual & Design System](#-identitas-visual--design-system)
- [Arsitektur & Stack Teknologi](#-arsitektur--stack-teknologi)
- [Ringkasan Endpoint API](#-ringkasan-endpoint-api)
- [Struktur Proyek](#-struktur-proyek)
- [Instalasi & Menjalankan Secara Lokal](#-instalasi--menjalankan-secara-lokal)
- [Akun Demo & Pengujian](#-akun-demo--pengujian)
- [Variabel Lingkungan (.env)](#-variabel-lingkungan-env)
- [Pintasan Keyboard](#-pintasan-keyboard)
- [Dokumentasi Terkait & Kredit](#-dokumentasi-terkait--kredit)

---

## <img src="./docs/assets/icons/tree-gorga.svg" width="22" height="22" align="absmiddle" /> Fitur Utama

- **Dashboard Ringkas & Interaktif**:
  - **4 Kartu KPI Dapat Diklik** (*Total Anggota* -> Tabel Direktori, *Total Generasi* -> Kelompok Generasi, *Usulan Masuk* -> Panel Riwayat & Usulan, *Dokumen Parpadanan* -> Galeri & Pustaha) lengkap dengan navigasi keyboard (`Enter`/`Space`).
  - **Spotlight Tokoh Interaktif**, diagram distribusi *Sundut* (G1–G10), pratinjau linimasa sejarah, serta *skeleton loader* saat data dimuat.
- **Bagan Tarombo Interaktif (D3.js v7)**:
  - Kanvas *pan & zoom* dua arah, *expand/collapse* cabang (menghormati filter generasi aktif), *Minimap* navigasi stabil, *Focus Mode* dengan *breadcrumb*, tombol *Pusat* responsif, ekspor **SVG/PNG**, serta kode warna untuk 4 cabang utama (*Raja Sinalin*, *Op. Dukit Talun*, *Op. Guru Marsait Lipan*, dan *Op. Ni Unggul*).
- **4 Mode Tampilan Terpadu**:
  - Beralih instan antara **Grafik Pohon**, **Daftar Tutur Tersusun**, **Kelompok Generasi (*Sundut* G1–G10)**, dan **Tabel Direktori** (sortir kolom *Nama*, *Sundut*, *Amang/Ompu*, *Status*; filter cabang/status tersinkronisasi; ekspor **CSV** sesuai filter aktif; dan paginasi).
- **Kalkulator Partuturon / Martutur**:
  - Menghitung hubungan kekerabatan Batak Toba (*Amang*, *Ompu*, *Haha/Anggi*, *Amangtua/Amanguda*, *Pahompu*) antara dua tokoh secara otomatis berbasis *Lowest Common Ancestor (LCA)* lengkap dengan diagram jalur kekerabatan.
- **Linimasa Sejarah 7 Babak & Kamus Tutur**:
  - Narasi sejarah Raja Sidabukke dari Sangkal Sibatubatu hingga parserahan beserta kamus istilah adat interaktif (*Sundut*, *Parripean*, *Bona Pasogit*, *Hulahula*, *Boru/Bere*).
- **Command Palette & Pencarian Cepat (`Ctrl/Cmd + K`)**:
  - Cari nama tokoh (termasuk pencocokan ejaan Batak), lompat ke bagian halaman, atau jalankan aksi cepat dengan sinkronisasi cache otomatis saat pohon diperbarui.
- **Galeri & Pustaha Naskah**:
  - Inventaris prasasti tugu, surat parpadanan 1950, dan dokumentasi foto dengan filter kategori dwibahasa, *lightbox zoom*, serta kompresi unggahan otomatis.
- **Moderasi Usulan & Hak Akses (RBAC)**:
  - Anggota (*Member*) dapat mengajukan usulan tambah anak atau koreksi data yang dimoderasi oleh *Pengurus/Admin/Superadmin* melalui REST API dengan validasi Zod.
- **Aksesibilitas, Dwibahasa & Mode Cetak**:
  - Mendukung Bahasa Batak Toba & Bahasa Indonesia, *Light/Dark Mode*, **Mode Lansia (*Natua-tua*)**, serta tata letak cetak khusus Rapat Adat (`@media print`).
- **Arsitektur *Offline-First***:
  - Otomatis melakukan *fallback* cepat ke `frontend/public/seed.json` dan antrean lokal `localStorage` ketika server backend tidak aktif.

---

## <img src="./docs/assets/icons/design-system.svg" width="22" height="22" align="absmiddle" /> Identitas Visual & Design System

Tema **Modern Batak Heritage** terinspirasi dari **Tugu Raja Sidabukke**, **Gorga Batak**, dan **Kain Ulos**:

| Elemen | Kode Warna | Peran Visual |
| :--- | :--- | :--- |
| **Krem Heritage** | `#F4EBDD` | Latar kanvas utama mode terang yang nyaman dibaca |
| **Hitam Arang** | `#171717` | Teks utama & latar mode gelap |
| **Merah Gorga** | `#9D2929` | Aksen utama, tombol aksi, dan sorotan jalur silsilah |
| **Emas Adat** | `#C69B52` | Penanda generasi *Ompu*, lencana verifikasi, & bingkai |
| **Hijau Hutan** | `#2D6A4F` | Indikator status *Mangolu* (Masih Hidup) & konfirmasi |

Detail token warna, skala tipografi, komponen, dan aturan aksesibilitas terdokumentasi di [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).

---

## <img src="./docs/assets/icons/architecture.svg" width="22" height="22" align="absmiddle" /> Arsitektur & Stack Teknologi

| Lapisan | Teknologi |
| :--- | :--- |
| **Frontend** | TypeScript 5, Vite 5, D3.js v7, GSAP 3, CSS Design Tokens |
| **Backend API** | Node.js, Express 4, TypeScript, Zod, Multer, JWT, Bcrypt |
| **Basis Data** | Prisma ORM + SQLite (`backend/prisma/schema.prisma`) |
| **Data Seed** | `convert-seed.js` -> `frontend/public/seed.json` |

---

## Ringkasan Endpoint API

| Modul | Endpoint Utama | Keterangan |
| :--- | :--- | :--- |
| **Auth** | `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me` | Autentikasi JWT, registrasi dengan token undangan, & profil pengguna |
| **Genealogy** | `GET /api/genealogy/tree`, `POST /api/genealogy/members`, `PATCH /api/genealogy/members/:id` | Mengambil pohon silsilah, statistik cabang, & pengelolaan anggota (*Admin/Superadmin*) |
| **Claims** | `GET /api/claims`, `POST /api/claims`, `PATCH /api/claims/:id/review` | Pengajuan usulan tambah anak/koreksi data serta moderasi *Pengurus/Admin* |

Penjelasan lengkap skema 10 tabel Prisma, alur data *offline-first*, dan detail payload tersedia di [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).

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

## <img src="./docs/assets/icons/quickstart.svg" width="22" height="22" align="absmiddle" /> Instalasi & Menjalankan Secara Lokal

### Prasyarat
- **Node.js** `>= 18.x` dan **npm** `>= 9.x`

### 1. Menjalankan Frontend (Mode Pengembangan / Offline-First)

```bash
cd frontend
npm install
npm run dev
```

Aplikasi frontend akan berjalan di `http://localhost:5173` dan otomatis menggunakan `seed.json` lokal apabila backend belum dijalankan.

### 2. Build Produksi (Root)

```bash
# Dari root repositori: generate seed.json lalu build bundle Vite
npm run build
```

### 3. Menjalankan Backend API (Opsional — untuk Auth, Database, & Moderasi Klaim)

```bash
cd backend
npm install

# Sinkronisasi skema database SQLite & isi data awal (seed)
npx prisma generate
npx prisma db push
npx prisma db seed

# Jalankan server development (default port 5001)
npm run dev
```

---

## Akun Demo & Pengujian

Berikut kredensial bawaan hasil `backend/prisma/seed.ts` (berlaku baik saat backend aktif maupun pada mode fallback offline):

| Peran | Username | Email | No. WhatsApp | Kata Sandi | Hak Akses |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Admin / Pengurus** | `admin_tarombo` | `admin@sidabukke.org` | `081234567890` | `Sidabukke2026!` | Tambah keturunan langsung, setujui/tolak usulan klaim, akses penuh |
| **User / Anggota** | `keluarga_sidabukke` | `keluarga@sidabukke.org` | `081298765432` | `Sidabukke2026!` | Lihat seluruh data privat, ajukan usulan tambah anak & koreksi data |

> **Token Undangan Registrasi (Mode Development):**
> - Role `ADMIN`: `SIDABUKKE-ADMIN-2026`
> - Role `PENGURUS`: `SIDABUKKE-REG-2026`
>
> Pada mode produksi (`NODE_ENV=production`), token undangan wajib diatur melalui variabel lingkungan.

---

## Variabel Lingkungan (`.env`)

### Backend (`backend/.env`)

| Variabel | Keterangan | Default / Contoh |
| :--- | :--- | :--- |
| `DATABASE_URL` | Koneksi database SQLite Prisma | `file:./dev.db` |
| `PORT` | Port HTTP server Express | `5001` |
| `JWT_SECRET` | Kunci rahasia penandatanganan JWT | *(wajib diisi di produksi)* |
| `CORS_ORIGINS` | Daftar origin tambahan dipisahkan koma | `http://localhost:5173` |
| `ADMIN_INVITE_TOKEN` | Token undangan registrasi role `ADMIN` | `SIDABUKKE-ADMIN-2026` (dev) |
| `PENGURUS_INVITE_TOKEN` | Token undangan registrasi role `PENGURUS` | `SIDABUKKE-REG-2026` (dev) |

### Frontend (`frontend/.env`)

| Variabel | Keterangan | Default |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | URL dasar backend REST API | `http://localhost:5001` |

---

## <img src="./docs/assets/icons/keyboard.svg" width="22" height="22" align="absmiddle" /> Pintasan Keyboard

| Pintasan | Aksi |
| :--- | :--- |
| `Ctrl + K` / `Cmd + K` | Buka **Command Palette** (pencarian & navigasi cepat) |
| `/` | Fokus langsung ke kolom pencarian tokoh di halaman Bagan Tarombo |
| `0` | Reset *zoom* dan pusatkan ulang kanvas Bagan Tarombo |
| `?` | Tampilkan panel bantuan pintasan keyboard |
| `Esc` | Tutup modal, *bottom sheet*, *drawer*, atau *Command Palette* |

---

## <img src="./docs/assets/icons/docs.svg" width="22" height="22" align="absmiddle" /> Dokumentasi Terkait & Kredit

- [Design System](./docs/DESIGN_SYSTEM.md) — Token warna, tipografi, komponen, aksesibilitas, dan aturan cetak.
- [Arsitektur Sistem](./docs/ARCHITECTURE.md) — Struktur folder, modul frontend, skema Prisma, dan API backend.
- [Changelog](./CHANGELOG.md) — Catatan rilis versi `1.0.0` hingga `1.2.3`.

## Changelog Terbaru

- **v1.2.3 (2026-12-14):** Mengganti preview blur & popup sejarah di dashboard menjadi menu **Turiturian / Sejarah** (`view-sejarah`), menghapus seluruh efek `blur`/`backdrop-filter` berat GPU, serta membersihkan kode usang dan indeks Git.

**Penyusun & Sumber Naskah Tarombo:**
Dikompilasi dan ditulis ulang oleh **Barita Esman Sidabukke, S.Pd., M.Psi.** berdasarkan sumber naskah A. Hertep & A. Toga Napitu (1950), Pertemuan Ulang Tahun I Tugu Raja Sidabukke Sibatu-batu (10 Agustus 2019), Musyawarah Yayasan Raja Sidabukke Pematang Siantar (29 Februari 2020), dan penelusuran Tim Tarombo (*Op. Giyandra, A. Endang, A. Livan, A. Tasya*).
