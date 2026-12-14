# Changelog

Seluruh perubahan penting pada aplikasi **Tarombo Raja Sidabukke** dicatat dalam berkas ini.

---

## [1.2.3] — 2026-12-14 — Menu Turiturian/Sejarah & Penghapusan Blur Dashboard

### Changed & Fixed
- **Menu Dedicated Turiturian / Sejarah (`frontend/src/appShell.ts`, `frontend/src/main.ts`, `frontend/src/i18n.ts`, `frontend/src/uiEnhancements.ts`)**:
  - Mengganti zona pratinjau blur sejarah (`#dashboard-sejarah-blur-bridge`), popup `#modal-full-sejarah`, dan tirai transisi `#ot-smoke-curtain` menjadi menu navigasi **Turiturian / Sejarah** (`view-sejarah`) khusus saat login pada header dan mobile drawer.
  - Merender `initHistoryTimeline("sejarah-view-container")` secara penuh di `#view-sejarah` sehingga tampilannya identik dengan halaman sejarah sebelum login.
  - Memisahkan aksi **Command Palette** (`Ctrl/Cmd + K`) untuk membuka Beranda/Dashboard dan Halaman Sejarah Lengkap, serta menambahkan terjemahan Batak Toba–Indonesia (`Turiturian` / `Sejarah`).
- **Penghapusan Efek Blur Berat GPU (`frontend/src/styles/variables.css`, `frontend/src/styles/layout.css`, `frontend/src/styles/dabukke.css`)**:
  - Menghapus `filter: blur(...)` dan `backdrop-filter: blur(...)` pada dashboard, navbar, dan overlay agar scrolling dan interaksi tetap mulus tanpa macet.
- **Pembersihan Kode Usang & Indeks Git (`frontend/src/treeRenderer.ts`, `frontend/src/historyTimeline.ts`, `frontend/src/styles/layout.css`, `.gitignore`)**:
  - Menghapus percabangan `dashboard-sejarah-blur-preview`, `full-sejarah-body`, `.ot-full-sejarah-modal`, dan seluruh aturan CSS zona blur/asap yang sudah tidak terpakai.
  - Membersihkan indeks Git dari file build dan sampah lokal (`node_modules/`, `dist/`, `.DS_Store`) agar tidak ikut ter-commit.

---

## [1.2.2] — 2026-12-14

### Peningkatan Interaktivitas Dashboard & Sinkronisasi Filter
- **Kartu KPI & Spotlight Interaktif (`frontend/src/appShell.ts`, `frontend/src/main.ts`)**:
  - Kartu KPI **Total Anggota** (`#kpi-card-members`) mengarahkan ke tampilan **Tabel Direktori**, **Total Generasi** (`#kpi-card-generations`) ke tampilan **Kelompok Generasi**, **Usulan Masuk** (`#kpi-card-claims`) menggulir halus ke panel **Riwayat & Usulan**, dan **Dokumen Parpadanan** (`#kpi-card-parpadanan`) membuka halaman **Galeri & Pustaha**. Seluruh kartu dilengkapi `role="button"`, `tabindex="0"`, serta dukungan pintasan keyboard `Enter`/`Space`.
  - Kartu **Spotlight Tokoh** (`#dashboard-spotlight-card`) kini dapat diklik maupun diaktifkan via keyboard untuk langsung membuka modal profil detail tokoh (`openModalFromRenderer`).
- **Perbaikan Dashboard, AppShell & Dwibahasa (`frontend/src/main.ts`, `frontend/src/appShell.ts`, `frontend/src/i18n.ts`)**:
  - Menambahkan filter generasi **G8–G10** (`#master-gen-filter`), placeholder `.ot-skeleton` untuk area *Huta* dan *Spotlight*, serta menyetel `#view-dashboard` agar menggunakan `display: flex`.
  - Menghapus baris dummy statis pada `#table-archive-body` dan atribut `readonly` pada `#set-username`.
  - Mengganti duplikasi `initHistoryTimeline` di pratinjau sejarah dashboard dengan pratinjau statis 3 kartu, memperbaiki tinggi batang diagram *Sundut* (`0%` saat `count === 0`), dan menjaga animasi GSAP dashboard hanya berjalan sekali (`dashboardAnimatedOnce`).
  - Menyaring ekspor CSV berdasarkan `currentStatusFilter` sambil tetap menelusuri cabang anak, mencegah penghitungan ganda klaim berprefiks API pada KPI, dan menampilkan *fallback* `base-1982` hanya ketika daftar arsip kosong.
  - Melengkapi terjemahan Batak Toba–Indonesia di `i18n.ts` untuk opsi `#gal-filter-category`, `#add-gender`, dan `#add-is-alive`.

### Perbaikan 4 Mode Renderer Silsilah
- **Bagan Pohon D3 (`frontend/src/treeRenderer.ts`)**:
  - Memperbaiki deteksi tombol `+` pada simpul daun (*leaf*) menggunakan `hasAnyKids`, menghitung titik pusat dinamis `(container?.clientWidth || width) / 2` saat klik tombol *Pusat*, reset zoom, dan pintasan `0`.
  - Menjaga *dblclick* agar tidak membuka modal di luar *Focus Mode*, mencegah `update()` menimpa *breadcrumb* Focus Mode, menghormati `maxGenFilter` pada tombol *Expand All* (`#btn-tree-expand-all`), dan menstabilkan `minimapBounds` saat cabang dilipat.
- **Daftar Tutur, Kelompok Generasi & Tabel Direktori**:
  - `frontend/src/listRenderer.ts`: Menyinkronkan `#ot-list-status-filter` dan tombol reset dengan `#master-status-filter`.
  - `frontend/src/generationRenderer.ts`: Menyinkronkan `#ot-gen-status-filter` dengan `#master-status-filter`, menambahkan `scroll-margin-top: 88px` pada `.ot-gen-section`, serta menganimasikan kartu yang terlihat saja dengan `clearProps: "transform,opacity"`.
  - `frontend/src/tableRenderer.ts`: Menambahkan sortir kolom **Amang / Ompu** (`parent`) dan **Status**, *tie-breaker* alfabetis nama pada sortir **Sundut**, penjagaan batas halaman `currentPage < totalPages` pada `btnNext`, dan sinkronisasi `#ot-table-status-filter`.

### Stabilitas Backend, Cache & Modal
- **Backend RBAC & Layanan Silsilah**:
  - `backend/src/middlewares/auth.ts`: Normalisasi `requireRole` secara *case-insensitive* dan memberikan akses penuh bagi peran `SUPERADMIN`.
  - `backend/src/modules/genealogy/genealogy.service.ts`: `computeBranchCounts` memprioritaskan tokoh dengan `generationLevel <= 3`.
- **Core Utils, Command Palette & Modal (`frontend/src/config.ts`, `frontend/src/uiEnhancements.ts`, `frontend/src/modalHelper.ts`)**:
  - `fetchGenealogyTreeData(true)` mengosongkan `cachedTreeRoot` dan fallback `seed.json` memakai `fetchWithTimeout(..., 4000)`.
  - Command Palette mengosongkan `cachedMembers` saat event `tarombo:tree-updated` dipicu.
  - Menambahkan guard *race-condition* `familyLinksSeq` pada `renderDetailFamilyLinks` serta mempertahankan nilai `#master-status-filter` setelah submit `formAdd`.

---

## [1.2.1] — 2026-12-14

### Optimasi Performa & Responsivitas Modal Auth
- **Perbaikan Lag Modal "Bongot Tu Akun" (`#modal-auth`)**:
  - Menghapus efek `backdrop-filter: blur(4px)` selayar penuh pada `.modal-backdrop-blur` di `frontend/src/styles/layout.css` dan menggantinya dengan latar solid transparan `rgba(14, 38, 28, 0.68)` serta menambahkan `contain: layout style;` pada `.modal-box-animated` untuk mencegah *GPU compositing bottleneck* di atas ilustrasi landing page.
  - Menyederhanakan `animateModalEntrance()` di `frontend/src/motion.ts` (`duration: 0.14s`, `force3D: true`, tanpa properti `scale`) dan memindahkan fokus input modal menggunakan `requestAnimationFrame` di `frontend/src/main.ts`.
  - Menerapkan `fetchWithTimeout(..., 2000)` pada proses submit login (`/api/auth/login`) dan registrasi (`/api/auth/register`) agar mode fallback offline merespons cepat tanpa menunggu timeout browser.
- **Optimasi Performa Kanvas & Rendering Global**:
  - Memisahkan chunk vendor `vendor_d3` dan `vendor_gsap` pada `frontend/vite.config.ts`.
  - Menonaktifkan filter `<feDropShadow>` SVG saat kondisi idle di `TuguTaromboMotion.ts` dan mengoptimalkan *rAF throttling* pada minimap, tooltip, serta listener scroll di `treeRenderer.ts` dan `main.ts`.
- **Dokumentasi & Audit**:
  - Pembaruan menyeluruh `README.md` versi profesional lengkap (fitur, arsitektur, akun demo, `.env`, pintasan keyboard, dan kredit penyusun).
  - Sinkronisasi versi `package.json` root dan audit 20 temuan bug lintas backend & frontend.

---

## [1.2.0] — 2026-12-13

### Peningkatan UI/UX Batch 2 (10 Bug Fixes & 10 Polish)
- **Perbaikan 10 Bug Dashboard & Interaksi**:
  - Memperbaiki sinkronisasi filter cabang dan penghitung statistik pada kartu dashboard saat berpindah mode tampilan.
  - Memperbaiki konsistensi selector `.ot-dropzone` di `dabukke.css` untuk area unggah/drag-and-drop.
  - Memperbaiki manajemen fokus dan penutupan modal bertumpuk serta pembersihan state `Escape` di `modalHelper.ts`.
  - Memperbaiki perhitungan posisi minimap dan *zoom-to-fit* di `treeRenderer.ts` saat kanvas di-resize.
  - Memperbaiki perenderan baris kosong, penyortiran generasi, dan pembaruan status paginasi pada `tableRenderer.ts` dan `listRenderer.ts`.
  - Memperbaiki penumpukan notifikasi `toast.ts` agar otomatis hilang dan tidak menutupi kontrol mobile.
  - Memperbaiki sinkronisasi tema gelap/terang serta indikator era pada `historyTimeline.ts`.
- **10 Peningkatan UI/UX Tambahan**:
  - Penambahan tombol *Quick Reset* filter dan indikator jumlah hasil aktif di toolbar.
  - Peningkatan responsivitas *bottom sheet* di layar ponsel (`<= 640px`) dengan `env(safe-area-inset-bottom)`.
  - Penyempurnaan kontras tombol, lencana status hidup/wafat, dan indikator cabang pada mode gelap.
  - Penambahan umpan balik visual yang lebih jelas pada *Command Palette* dan pencocokan pencarian nama Batak/alias.

---

## [1.1.0] — 2026-12-12

### 20 Peningkatan UI/UX Modern Batak Heritage
- **Navigasi & Produktivitas**:
  - Menambahkan **Command Palette** (`Ctrl+K` / `Cmd+K`) untuk lompat cepat ke tokoh, cabang, atau aksi tampilan.
  - Menambahkan modal **Pintasan Keyboard** (`?`) dan navigasi panah/Enter yang ramah aksesibilitas.
  - Menambahkan **Mode Lansia** (`data-a11y="elder"`) dengan skala teks dan tombol lebih besar.
- **Visualisasi & Desain**:
  - Menyatukan token **Modern Batak Heritage** (*Krem `#F4EBDD`*, *Merah Gorga `#9D2929`*, *Emas `#C69B52`*, *Hitam `#171717`*) di `variables.css` dan `dabukke.css`.
  - Menambahkan *Minimap* navigasi kanvas D3, pewarnaan 4 cabang utama, dan animasi transisi GSAP yang menghormati `prefers-reduced-motion`.
  - Menambahkan mode cetak khusus **Rapat Adat** (`@media print`) untuk mencetak bagan dan direktori keluarga.
  - Menyempurnakan tampilan *Linimasa Sejarah* (`historyTimeline.ts`) dan modal profil tokoh (`modalHelper.ts`).

---

## [1.0.0] — 2026-10-28

### Rilis Awal
- Inisialisasi monorepo **Tarombo Raja Sidabukke** (`frontend/` + `backend/` + `convert-seed.js`).
- Implementasi visualisasi pohon silsilah interaktif D3.js, tampilan daftar, tampilan per generasi (*Sundut*), dan tabel direktori.
- Implementasi backend Express + Prisma SQLite dengan autentikasi JWT, manajemen profil, dan sistem pengajuan koreksi (*Claim*).
- Dukungan mode luring (*offline-first*) melalui `frontend/public/seed.json`.
