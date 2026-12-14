# Arsitektur Sistem — Tarombo Raja Sidabukke

<p align="left">
  <img src="./assets/logo-icon.svg" alt="Tarombo Raja Sidabukke Logo" width="56" height="56" />
</p>

Dokumen ini menjelaskan struktur monorepo, alur data *offline-first*, arsitektur modul frontend (TypeScript + Vite + D3 + GSAP), serta layanan backend REST API (Express + Prisma + SQLite).

---

## 1. Struktur Monorepo

```text
tarombo-sidabukke-app/
├── convert-seed.js              # Konverter data silsilah mentah -> frontend/public/seed.json
├── package.json                 # Skrip root (convert:json, build:frontend, build)
├── CHANGELOG.md                 # Catatan rilis & riwayat perubahan
├── README.md                    # Dokumentasi utama repositori
├── docs/                        # Dokumentasi teknis & aset ikon SVG
│   ├── ARCHITECTURE.md
│   ├── DESIGN_SYSTEM.md
│   └── assets/
│       ├── logo-icon.svg
│       └── icons/
├── frontend/                    # Aplikasi web SPA (Vite + TypeScript)
│   ├── public/                  # Aset statis SVG & seed.json fallback
│   └── src/
│       ├── components/          # Komponen SVG animasi (TuguTaromboMotion.ts)
│       ├── styles/              # variables.css & dabukke.css
│       ├── appShell.ts          # Shell utama, dashboard statistik, & kontrol header
│       ├── config.ts            # Konfigurasi API, tema, cabang, & state global
│       ├── generationRenderer.ts# Tampilan kelompok per Sundut / generasi
│       ├── gorgaAssets.ts       # Pembantu aset motif Gorga & Ulos
│       ├── historyTimeline.ts   # Linimasa sejarah Tarombo Sidabukke
│       ├── i18n.ts              # Kamus lokalisasi (Indonesia / Batak Toba / Inggris)
│       ├── listRenderer.ts      # Tampilan daftar silsilah terstruktur
│       ├── main.ts              # Entry point, routing view, state & event wiring
│       ├── modalHelper.ts       # Dialog profil, form tambah anggota, & ekspor/cetak
│       ├── motion.ts            # Utilitas animasi GSAP & reduced-motion guard
│       ├── tableRenderer.ts     # Tabel direktori dengan sort, filter, & paginasi
│       ├── toast.ts             # Sistem notifikasi toast non-intrusif
│       ├── treeRenderer.ts      # Kanvas pohon D3.js (pan/zoom, minimap, jalur)
│       └── uiEnhancements.ts    # Command Palette (Ctrl/Cmd+K), pintasan, Mode Lansia
└── backend/                     # Layanan REST API (Express + Prisma + SQLite)
    ├── prisma/
    │   └── schema.prisma        # Skema relasional SQLite (10 model)
    └── src/
        ├── app.ts               # Konfigurasi Express, CORS, static /uploads, & routes
        ├── server.ts            # Bootstrap HTTP server
        ├── config/              # Konfigurasi environment & Prisma client
        ├── middlewares/         # Middleware JWT auth & RBAC
        └── modules/
            ├── auth/            # Registrasi, login, profil, & upload foto
            ├── claim/           # Pengajuan & moderasi koreksi data tarombo
            └── genealogy/       # Pengambilan pohon, statistik, & tambah anggota
```

---

## 2. Arsitektur Frontend

### 2.1 Mode *Offline-First* & Sinkronisasi Sumber Data
Frontend dirancang agar tetap dapat digunakan meski server backend belum aktif atau pengguna membuka aplikasi secara statis:
1. Saat inisialisasi (`main.ts`), aplikasi mencoba mengambil data terbaru dari endpoint backend (`GET /api/genealogy/tree`).
2. Jika backend tidak terjangkau, aplikasi otomatis melakukan *fallback* ke `frontend/public/seed.json` (hasil kompilasi `convert-seed.js`) dan menyimpan cache lokal di `localStorage` dengan status sumber data (`tarombo:data-source`).
3. Pengguna tetap dapat menelusuri pohon, melakukan pencarian, memfilter cabang, dan mencetak silsilah secara luring (*offline*).

### 2.2 Tanggung Jawab Modul Utama
- **`appShell.ts`**: Merender kerangka navigasi, *Hero Dashboard* dengan metrik ringkas (Total Anggota, Generasi/Sundut, Masih Hidup, Cabang), pemilih cabang, dan bilah alat tampilan.
- **`treeRenderer.ts`**: Mengelola SVG/HTML tree layout berbasis **D3.js v7** dengan dukungan *pan & zoom*, *expand/collapse* node, sorotan jalur leluhur hingga ke *Ompung* (*Lineage Tracer*), pencarian langsung, dan *minimap*.
- **`uiEnhancements.ts`**: Mengelola *Command Palette* (`Ctrl+K` / `Cmd+K`), modal bantuan pintasan (`?`), toggle **Mode Lansia**, dan peningkatan aksesibilitas fokus keyboard.
- **`modalHelper.ts`**: Menangani modal detail tokoh (informasi *Sundut*, pasangan/pernikahan, daftar anak, biografi), modal tambah/ubah anggota, dan modal pengajuan klaim/koreksi data.
- **`tableRenderer.ts`, `listRenderer.ts`, `generationRenderer.ts`**: Menyediakan tiga perspektif alternatif selain kanvas pohon untuk kebutuhan audit data, pencarian massal, dan penelusuran per generasi.
- **`historyTimeline.ts`**: Menyajikan sejarah ringkas dan kronologi migrasi/keturunan Raja Sidabukke.

---

## 3. Arsitektur Backend & Basis Data

### 3.1 Stack Teknologi
- **Runtime & Framework**: Node.js + Express (`^4.19.2`) + TypeScript (`^5.9.3`)
- **ORM & Database**: Prisma (`^5.16.0`) dengan SQLite (`dev.db`)
- **Keamanan & Validasi**: JWT (`jsonwebtoken`), `bcrypt`, `zod`, serta `multer` untuk unggah foto profil (`/uploads`, maks. 5 MB, format JPG/PNG/WEBP/GIF).
- **CORS**: Mengizinkan `localhost` / `127.0.0.1` serta daftar domain di `CORS_ORIGINS` dengan dukungan `OPTIONS` preflight.

### 3.2 Model Data Prisma (`backend/prisma/schema.prisma`)
- **`User`**: Akun pengguna dengan peran RBAC (`MEMBER`, `PENGURUS`, `ADMIN`, `SUPERADMIN`).
- **`Person`**: Entitas individu silsilah (`fullName`, `taromboName`, `nickname`, `gender`, `generationLevel`, `birthDateEst`, `deathDateEst`, `isAlive`, `verification`, `notes`).
- **`Union`**: Relasi pernikahan/pasangan antar `Person`.
- **`ChildRelation`**: Relasi orang tua–anak lengkap dengan `unionId`, `isBiological`, dan `orderIndex` (urutan kelahiran).
- **`Biography`**: Narasi biografi dwibahasa (`contentBatak`, `contentIndo`, `sourceCitation`).
- **`Branch` & `BranchMember`**: Pengelompokan cabang keturunan (*ompu*).
- **`MediaLink`**: Tautan foto atau dokumen arsip milik tokoh.
- **`Claim`**: Sistem kurasi komunitas bagi anggota untuk mengusulkan koreksi nama, *tarombo*, atau catatan (`PENDING` -> disetujui/ditolak oleh Pengurus/Admin).
- **`AuditLog`**: Jejak audit setiap perubahan data penting beserta `userId` dan `timestamp`.

### 3.3 Ringkasan Endpoint API

| Prefix | Method & Path | Akses | Fungsi |
| :--- | :--- | :--- | :--- |
| `/api/health` | `GET /api/health` | Publik | Cek status server (`{ status: 'online' }`) |
| `/api/auth` | `POST /register`, `POST /login` | Publik | Autentikasi & penerbitan token JWT |
| `/api/auth` | `GET /me`, `PUT /profile`, `PUT /password`, `PUT /profile-pic`, `DELETE /account` | Token JWT | Manajemen profil pengguna & unggah avatar |
| `/api/genealogy` | `GET /tree`, `GET /stats` | Publik / Opsional Token | Mengambil struktur pohon & statistik dashboard |
| `/api/genealogy` | `POST /add-and-seed` | `ADMIN`, `SUPERADMIN`, `PENGURUS` | Menambahkan tokoh baru sekaligus sinkronisasi |
| `/api/claims` | `GET /`, `POST /` | Token JWT | Melihat daftar & mengirim usulan koreksi data |
| `/api/claims` | `PUT /:id/status` | `ADMIN`, `SUPERADMIN`, `PENGURUS` | Memverifikasi atau menolak klaim koreksi |
