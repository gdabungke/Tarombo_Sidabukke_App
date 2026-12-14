# Design System — Tarombo Raja Sidabukke

<p align="left">
  <img src="./assets/logo-icon.svg" alt="Tarombo Raja Sidabukke Logo" width="64" height="64" />
</p>

**Modern Batak Heritage** adalah bahasa desain resmi aplikasi silsilah keluarga **Tarombo Raja Sidabukke**. Sistem ini memadukan kehangatan arsip budaya Batak Toba (*Krem Heritage*, *Merah Gorga*, *Emas Adat*, dan *Hitam Arang*) dengan antarmuka modern berbasis CSS Design Tokens, animasi GSAP, ikonografi SVG tajam, aksesibilitas ramah lansia (*Mode Lansia*), dan tata letak cetak untuk Rapat Adat.

---

## 1. Struktur Folder Design System & Aset

Seluruh token gaya, utilitas animasi, ikon, dan aset brand tersusun terstruktur di dalam `frontend/` dan `docs/assets/`:

```text
tarombo-sidabukke-app/
├── frontend/
│   ├── public/                          # Aset brand & ilustrasi statis publik
│   │   ├── logo-icon.svg                # Brand Logo Ikon utama (Tugu + Gorga Emblem)
│   │   ├── logo-sidabukke.svg           # Ilustrasi penuh Tugu Raja Sidabukke
│   │   ├── favicon-tarombo.svg          # Favicon aplikasi
│   │   ├── logo-siluet.svg              # Siluet monumen ringkas
│   │   ├── samosir-heritage.svg         # Ilustrasi lanskap Danau Toba / Samosir
│   │   └── ulos-gorga-heritage.svg      # Pola latar motif Ulos & Gorga
│   └── src/
│       ├── styles/
│       │   ├── variables.css            # Design Tokens (warna, font, spasi, radius, shadow)
│       │   ├── dabukke.css              # Tema Modern Batak Heritage, komponen, & responsive
│       │   ├── layout.css               # Tata letak utama & grid kanvas
│       │   ├── main.css                 # Gaya dasar global & utilitas
│       │   ├── hover.css                # Interaksi hover kartu & node
│       │   ├── notification.css         # Gaya panel notifikasi
│       │   └── toast.css                # Gaya toast non-intrusif
│       ├── components/
│       │   └── TuguTaromboMotion.ts     # Komponen SVG logo tugu beranimasi (CSS Keyframes)
│       ├── gorgaAssets.ts               # Koleksi SVG ornamen Gorga inline (divider & crest)
│       └── motion.ts                    # Sistem animasi GSAP (Core + 4 Plugin)
└── docs/
    └── assets/
        ├── logo-icon.svg                # Salinan resmi Brand Logo Ikon untuk dokumentasi
        ├── icons/                       # Ikon SVG bagian README bertema Gorga & Emas
        └── badges/                      # Badge SVG lokal sesuai palet warna heritage
```

---

## 2. Brand Logo & Identitas Visual

| Aset Logo | Lokasi File | Kegunaan |
| :--- | :--- | :--- |
| **Brand Logo Ikon** | `frontend/public/logo-icon.svg` & `docs/assets/logo-icon.svg` | Ikon aplikasi, header dokumentasi, & emblem digital |
| **Logo Tugu Penuh** | `frontend/public/logo-sidabukke.svg` | Identitas visual Tugu Raja Sidabukke beresolusi vektor |
| **Tugu Motion Logo** | `frontend/src/components/TuguTaromboMotion.ts` | Logo interaktif *reveal* & *idle float* di halaman utama |
| **Favicon Tarombo** | `frontend/public/favicon-tarombo.svg` | Ikon tab browser |
| **Aset Latar Heritage** | `samosir-heritage.svg`, `ulos-gorga-heritage.svg` | Ornamen visual Samosir & Ulos Batak |

---

## 3. Nama Warna & Token CSS (*Color System*)

### 3.1 Mode Terang (*Light Mode* — Default)

| Nama Warna | Token CSS | Nilai Hex / RGBA | Peran |
| :--- | :--- | :--- | :--- |
| **Krem Heritage** | `--bg-primary` | `#F4EBDD` | Latar kanvas utama (*Oat / Krem*) |
| **Putih Hangat** | `--bg-elevated` | `#F7F5F0` | Permukaan panel, header, sidebar, & modal |
| **Putih Hangat Kartu** | `--bg-card` | `#F7F5F0` | Permukaan kartu anggota & kartu statistik |
| **Krem Hover** | `--bg-card-hover` | `#ECE1CF` | Status hover pada kartu & baris interaktif |
| **Putih Murni** | `--bg-input` | `#FFFFFF` | Kolom input formulir & kotak pencarian |
| **Hitam Arang** | `--text-main` | `#171717` | Teks utama, judul, dan nama tokoh |
| **Arang Sekunder** | `--text-secondary` | `#33302B` | Teks deskripsi, label data, & biografi |
| **Batu Redup** | `--text-muted` | `#6B655C` | Metadata, nomor generasi (*Sundut*), & caption |
| **Garis Tipis** | `--border-color` | `rgba(23, 23, 23, 0.10)` | *Hairline border* kartu & pemisah |

### 3.2 Mode Gelap (*Dark Mode* — `body[data-theme="dark"]`)

| Nama Warna | Token CSS | Nilai Hex / RGBA | Peran |
| :--- | :--- | :--- | :--- |
| **Hitam Arang** | `--bg-primary` | `#171717` | Latar kanvas gelap utama |
| **Arang Terangkat** | `--bg-elevated` | `#1E1E1E` | Permukaan header, drawer, & panel |
| **Arang Kartu** | `--bg-card` | `#212121` | Permukaan kartu anggota & statistik |
| **Arang Hover** | `--bg-card-hover` | `#2A2A2A` | Status hover kartu mode gelap |
| **Hitam Pekat** | `--bg-input` | `#121212` | Kolom input & filter |
| **Krem Heritage** | `--text-main` | `#F4EBDD` | Teks utama hangat pada latar gelap |
| **Krem Sekunder** | `--text-secondary` | `#D9CFC0` | Teks sekunder |
| **Abu Hangat** | `--text-muted` | `#9E9589` | Metadata & caption |

### 3.3 Aksen Heritage & Status

| Nama Warna | Token CSS | Light Mode | Dark Mode | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Merah Gorga** | `--accent-red` | `#9D2929` | `#C43C3C` | CTA utama, fokus input, & sorotan jalur leluhur |
| **Emas Adat** | `--accent-gold` | `#C69B52` | `#C69B52` | Mahkota *Ompung*, penanda cabang, lencana verifikasi |
| **Hijau Hutan** | `--accent-forest` | `#2D4F3E` | `#528A6D` | Aksi sekunder & aksen tenang |
| **Hijau Zamrud** | `--accent-emerald` | `#2D6A4F` | `#52B788` | Indikator *Masih Hidup* & data terverifikasi |
| **Biru Batu** | `--accent-blue` | `#3B5B75` | `#6B8BA4` | Indikator cabang & tautan informasional |

### 3.4 Kode Warna 4 Cabang Utama (*Branch Palette*)

| Cabang Keturunan | Nama Warna | Kode Hex |
| :--- | :--- | :--- |
| **Bona / Raja Sinalin** | Hitam Arang | `#171717` |
| **Op. Dukit Talun** | Merah Gorga | `#9D2929` |
| **Op. Guru Marsait Lipan** | Emas Adat | `#C69B52` |
| **Op. Ni Unggul** | Biru Batu | `#3B5B75` |

---

## 4. Sistem Animasi (*GSAP & CSS Motion*)

Aplikasi menggabungkan **GSAP v3.15.1** (`frontend/src/motion.ts`) untuk interaksi dinamis dan **CSS Keyframes** untuk transisi mikro serta logo Tugu.

### 4.1 GSAP (`frontend/src/motion.ts`)
Plugin GSAP yang diregistrasi:
- `ScrollTrigger`
- `ScrollToPlugin`
- `MotionPathPlugin`
- `Flip`

Fungsi animasi utama:
| Fungsi / Aturan | Target | Detail Animasi |
| :--- | :--- | :--- |
| `animateModalEntrance(el)` | Kotak dialog modal | `opacity: 0 -> 1`, `y: 18 -> 0`, `scale: 0.95 -> 1`, durasi `0.28s`, easing `power3.out` |
| `bindPerspectiveTilt(container)` | Kartu `.ot-card-tilt` | Efek *3D perspective tilt* (`rotationX/Y` maks ±6°, `transformPerspective: 850`, reset `0.4s power3.out`) |
| `animateGorgaPaths(container)` | Path `.gorga-stroke-anim` | Animasi gambar garis (*stroke-dashoffset*) ornamen Gorga durasi `0.9s`, easing `power2.out` |

### 4.2 Animasi SVG Tugu (`frontend/src/components/TuguTaromboMotion.ts`)
Menggunakan CSS Keyframes dengan dukungan `replayOnClick` dan mode `reveal` / `idle` / `both`:
- `taromboFadeUp`: Muncul bertahap dari dasar, pilar, hingga mahkota (`0.75s–0.85s`).
- `taromboDrawLine`: Animasi lukis garis ornamen Gorga (`stroke-dasharray: 650`, `1.5s ease-out`).
- `taromboFloat`: Efek mengambang halus pada kondisi diam (`4.2s ease-in-out infinite`).
- `taromboPulse`: Denyut lembut pada pusat *Bindu* (`2.8s ease-in-out infinite`).

### 4.3 Token Transisi CSS & Reduced Motion
- `--transition-fast`: `180ms cubic-bezier(0.16, 1, 0.3, 1)`
- `--transition-smooth`: `280ms cubic-bezier(0.16, 1, 0.3, 1)`
- **Aksesibilitas Gerak**: Baik `prefersReducedMotion()` di `motion.ts` maupun `@media (prefers-reduced-motion: reduce)` di CSS otomatis menonaktifkan seluruh animasi gerak berlebih.

---

## 5. Sistem Ikon (*Iconography*)

Aplikasi **tidak bergantung pada library font ikon eksternal**, melainkan menggunakan **Inline SVG** tajam yang terintegrasi dengan CSS theme variables:

1. **UI Stroke Icons (`.ui-icon`)**:
   - Standar `viewBox="0 0 24 24"`, gaya *minimal stroke* (konsisten dengan gaya Lucide/Feather), ketebalan garis seragam, dan mewarisi warna teks (`currentColor`).
   - Digunakan untuk navigasi header, pencarian, tombol kontrol kanvas, modal profil, dan aksi tabel.
2. **Ornamen & Ikon Heritage (`gorgaAssets.ts` & `.ot-batak-float-icon`)**:
   - `GORGA_DIVIDER_SVG` (128×22) dan `GORGA_CREST_SVG` (44×44) menggunakan palet Merah Gorga (`#9D2929`) & Emas Adat (`#C69B52`) serta mendukung animasi garis GSAP.
   - Ikon dekoratif mengambang bergaya Ruma Batak, Pustaha, Ulos, dan simpul silsilah di latar hero.
3. **Ikon & Badge Dokumentasi (`docs/assets/icons/` & `docs/assets/badges/`)**:
   - Set ikon vektor 24×24 dan badge 28px kustom dengan warna `#171717`, `#9D2929`, `#C69B52`, `#2D6A4F`, dan `#F4EBDD` untuk `README.md`.

---

## 6. Tipografi (*Typography Scale*)

| Token CSS | Font Family | Peran |
| :--- | :--- | :--- |
| `--font-sans` | `'Plus Jakarta Sans', sans-serif` | Antarmuka utama, label, tabel, tombol, & formulir |
| `--font-heritage` | `'Cinzel', Georgia, serif` | Judul seremonial, nama *Ompung*, & header tugu |
| `--font-editorial` | `'Playfair Display', Georgia, serif` | Kutipan sejarah, biografi, & tajuk editorial |
| `--font-batak` | `'Noto Sans Batak', var(--font-sans)` | Penulisan Aksara Batak Toba otentik (`ᯖᯒᯬᯔ᯲ᯅᯬ`) |
| `--font-mono` | `'JetBrains Mono', monospace` | ID internal, nomor *Sundut*, & pintasan keyboard (`kbd`) |

Skala ukuran responsif menggunakan `clamp()`:
- `--text-hero`: `clamp(2.125rem, 4.2vw, 3.5rem)`
- `--text-page`: `clamp(1.625rem, 2.5vw, 2.25rem)`
- `--text-section`: `clamp(1.3125rem, 1.8vw, 1.75rem)`
- `--text-card`: `clamp(1.0625rem, 1.25vw, 1.25rem)`
- `--text-body`: `clamp(0.875rem, 1vw, 0.9375rem)`
- `--text-caption`: `clamp(0.6875rem, 0.8vw, 0.75rem)`

---

## 7. Spasi, Radius & Responsivitas

- **Skala Spasi (4px grid)**: `--space-1` (`4px`) hingga `--space-20` (`80px`).
- **Radius Sudut**: `--radius-sm` (`8px`), `--radius-md` (`12px`), `--radius-lg` (`16px`), `--radius-xl` (`18px`), `--radius-pill` (`9999px`).
- **Mode Lansia (`body[data-a11y="elder"]`)**: Memperbesar skala huruf dasar, memperlebar target sentuh tombol, dan meningkatkan kejelasan kontras label.
- **Mobile Bottom Sheet (`@media (max-width: 640px)`)**: Panel detail tokoh dan kontrol filter bertransformasi menjadi *bottom sheet* ergonomis dengan dukungan `env(safe-area-inset-bottom)`.
- **Mode Cetak Rapat Adat (`@media print`)**: Menyembunyikan kontrol navigasi/toolbar, memaksa latar putih bersih, dan merapikan margin agar siap cetak untuk musyawarah keluarga.
