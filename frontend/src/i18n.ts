/**
 * FUNGSI KODE: i18n.ts
 * Kamus dwibahasa Hata Batak Toba <-> Bahasa Indonesia untuk seluruh antarmuka.
 */

import { escapeHtml } from "./config.js";

export type AppLang = "batak" | "id";

export function getAppLang(): AppLang {
  return localStorage.getItem("tarombo_lang") === "id" ? "id" : "batak";
}

export function t(batak: string, id: string): string {
  return getAppLang() === "id" ? id : batak;
}

interface TranslationMap {
  [selector: string]: {
    batak: string;
    id: string;
    attr?: "placeholder" | "title";
  };
}

const staticTranslations: TranslationMap = {
  // Header Guest Nav
  '.ot-nav-guest [data-target="view-dashboard"]': { batak: "Bona", id: "Beranda" },
  '.ot-nav-guest [data-anchor="sec-cabang"]': { batak: "Dangka", id: "Cabang" },
  '.ot-nav-guest [data-anchor="sec-sejarah"]': { batak: "Turiturian", id: "Sejarah" },
  '.ot-nav-guest [data-anchor="sec-ajukan"]': { batak: "Pangidoan", id: "Ajukan Data" },
  '.ot-nav-guest [data-target="view-tree"]': { batak: "Bagan Tarombo", id: "Bagan Silsilah" },

  // Header Auth Nav
  '.ot-nav-auth [data-target="view-dashboard"]': { batak: "Barita & Bona", id: "Dashboard" },
  '.ot-nav-auth [data-target="view-tree"]': { batak: "Isi Tarombo", id: "Isi Silsilah" },
  '.ot-nav-auth [data-target="view-sejarah"]': { batak: "Turiturian", id: "Sejarah" },
  '.ot-nav-auth [data-target="view-gallery"]': { batak: "Gombar & Pustaha", id: "Galeri & Naskah" },

  // Auth & Controls
  "#btn-guest-login span": { batak: "Bongot Tu Akun", id: "Masuk Akun" },
  "#btn-dropdown-meeting": { batak: "Role & Token Pendaftaran", id: "Role & Token Registrasi" },
  "#btn-dropdown-gallery": { batak: "Gombar & Pustaha", id: "Galeri & Naskah" },
  "#btn-dropdown-settings": { batak: "Paraturan", id: "Pengaturan" },
  "#btn-pill-logout": { batak: "Haruar sian Akun", id: "Keluar Akun" },
  "#ot-center-brand": {
    batak: "Bungka Bagan Tarombo Raja Sidabukke",
    id: "Buka Bagan Silsilah Raja Sidabukke",
    attr: "title"
  },

  // Tree View
  "#master-banner-title": {
    batak: "Bagan Tarombo Ni Raja Sidabukke",
    id: "Bagan Silsilah Raja Sidabukke"
  },
  "#master-banner-desc": {
    batak: "Seret kanvas manang pangke panah di keyboard laho manulusuri dangka ni pinompar",
    id: "Seret kanvas atau gunakan tombol panah keyboard untuk menelusuri cabang keturunan"
  },
  "#input-tree-search": {
    batak: "Lului goar ni tokoh... (/)",
    id: "Cari nama tokoh... (/)",
    attr: "placeholder"
  },
  '.btn-sub-view[data-view="tree"]': { batak: "Grafik", id: "Grafik" },
  '.btn-sub-view[data-view="list"]': { batak: "Daftar", id: "Daftar" },
  '.btn-sub-view[data-view="generation"]': { batak: "Sundut", id: "Generasi" },
  '.btn-sub-view[data-view="table"]': { batak: "Tabel", id: "Tabel" },
  "#btn-tree-expand-all": { batak: "Bungka Sude", id: "Buka Semua" },
  "#btn-tree-collapse-all": { batak: "Tutup", id: "Tutup Semua" },
  "#btn-tree-center-root": { batak: "Pusat", id: "Pusat" },
  "#btn-tree-focus-mode": { batak: "Fokus", id: "Fokus" },
  "#btn-tree-export-svg": { batak: "Ekspor SVG", id: "Ekspor SVG" },
  "#btn-tree-export-png": { batak: "Ekspor PNG", id: "Ekspor PNG" },
  "#btn-tree-fullscreen": { batak: "Layar Gok", id: "Layar Penuh" },
  "#btn-open-partuturon": { batak: "Cek Partuturon", id: "Cek Partuturon" },
  "#btn-reset-tree-filters": { batak: "Reset Filter", id: "Reset Filter" },
  "#btn-export-csv": { batak: "Ekspor CSV", id: "Ekspor CSV" },
  "#btn-print-view": { batak: "Cetak", id: "Cetak" },
  "#btn-copy-share-link": { batak: "Bagihon", id: "Bagikan" },

  // Modals & Buttons
  "#partuturon-modal-title": { batak: "Cek Partuturon / Martutur", id: "Kalkulator Hubungan Kekerabatan" },
  "#partuturon-lbl-a": { batak: "Tokoh Parjolo (A)", id: "Tokoh Pertama (A)" },
  "#partuturon-lbl-b": { batak: "Tokoh Paduahon (B)", id: "Tokoh Kedua (B)" },
  "#partuturon-filter-a": { batak: "Lului goar tokoh A...", id: "Filter nama tokoh A...", attr: "placeholder" },
  "#partuturon-filter-b": { batak: "Lului goar tokoh B...", id: "Filter nama tokoh B...", attr: "placeholder" },
  "#btn-copy-partuturon": { batak: "Salin Hasil Partuturon", id: "Salin Hasil Kekerabatan" },
  "#gal-search-input": { batak: "Lului judul / tokoh...", id: "Cari judul / tokoh...", attr: "placeholder" },
  "#btn-detail-copy-tutur": { batak: "Salin Tutur", id: "Salin Bio" },
  "#btn-detail-focus-tree": { batak: "Lacak di Bagan", id: "Fokus di Bagan" },
  "#btn-detail-partuturon": { batak: "Partuturon", id: "Cek Kekerabatan" },
  "#btn-detail-download-card": { batak: "Unduh Kartu", id: "Unduh Kartu" },
  "#btn-open-edit-member": { batak: "Pature Data / Koreksi", id: "Koreksi / Edit Data" },
  "#btn-close-detail": { batak: "Tutup", id: "Tutup" },
  "#btn-cancel-edit": { batak: "Batal", id: "Batal" },
  "#btn-cancel-add": { batak: "Batal", id: "Batal" },
  "#btn-open-author-info": { batak: "Bona & Panyusun", id: "Sumber & Penyusun" },

  // Dashboard View
  "#dashboard-huta-title": { batak: "Rami Ni Bona Pasogit (Top Huta)", id: "Sebaran Kampung Asal (Top Huta)" },
  "#dashboard-spotlight-title": { batak: "Sorotan Ompu Sadarion", id: "Sorotan Tokoh Hari Ini" },
  "#btn-spotlight-shuffle": { batak: "Ganti Tokoh", id: "Acak Tokoh" },
  "#btn-spotlight-open": { batak: "Bungka di Bagan", id: "Lihat di Bagan" },
  "#btn-open-shortcuts": { batak: "Pintasan ?", id: "Pintasan ?" },
  "#shortcuts-modal-title": { batak: "Pintasan Keyboard", id: "Pintasan Keyboard" },
  '#master-branch-filter option[value=""]': { batak: "Sude Dangka (Raja Sinalin)", id: "Semua Cabang (Raja Sinalin)" },
  '#master-gen-filter option[value="0"]': { batak: "Sude Sundut", id: "Semua Generasi" },
  '#master-status-filter option[value="all"]': { batak: "Sude Status", id: "Semua Status" },
  '#master-status-filter option[value="alive"]': { batak: "Mangolu Dope", id: "Masih Hidup" },
  '#master-status-filter option[value="deceased"]': { batak: "Nunga Monding", id: "Sudah Wafat" },
  '#gal-filter-category option[value="all"]': { batak: "Sude Kategori", id: "Semua Kategori" },
  '#gal-filter-category option[value="foto_leluhur"]': { batak: "Gombar Ni Ompu", id: "Foto Leluhur" },
  '#gal-filter-category option[value="prasasti"]': { batak: "Batu Prasasti Tugu", id: "Prasasti Tugu" },
  '#gal-filter-category option[value="surat_1950"]': { batak: "Surat Parpadanan 1950", id: "Surat Parpadanan 1950" },
  '#gal-filter-category option[value="acara_adat"]': { batak: "Ulaon Adat / Pesta", id: "Acara Adat / Pesta" },
  '#add-gender option[value="MALE"]': { batak: "Baoa (Laki-laki)", id: "Laki-laki" },
  '#add-gender option[value="FEMALE"]': { batak: "Boru-boru (Perempuan)", id: "Perempuan" },
  '#add-is-alive option[value="true"]': { batak: "Mangolu Dope", id: "Masih Hidup" },
  '#add-is-alive option[value="false"]': { batak: "Nunga Monding", id: "Sudah Wafat" },
  "#dash-history-search": { batak: "Lului goar tokoh...", id: "Cari nama tokoh...", attr: "placeholder" },
  "#view-dashboard .ot-page-title": {
    batak: "Barita Singkat & Turiturian Raja Sidabukke",
    id: "Ringkasan & Sejarah Raja Sidabukke"
  },
  "#view-dashboard .ot-page-subtitle": {
    batak: "Ringkasan ni pinompar Raja Sinalin, tolu dangka ompu bolon, dohot turiturian adat Batak Toba",
    id: "Ringkasan keturunan Raja Sinalin, tiga cabang leluhur utama, dan sejarah adat Batak Toba"
  },
  "#dashboard-main-banner h2": {
    batak: "Tugu & Bona Pasogit di Samosir",
    id: "Tugu & Kampung Halaman di Samosir"
  },
  "#dash-cta-tree": { batak: "Bungka Isi Tarombo", id: "Buka Isi Silsilah" },
  "#dash-cta-gallery": { batak: "Gombar & Pustaha", id: "Galeri & Naskah" },
  "#dashboard-branch-box h3": {
    batak: "Rami Ni Pomparan Mangihut Tolu Ompu",
    id: "Sebaran Keturunan Berdasarkan Tiga Cabang"
  },
  "#dashboard-history-box h3": {
    batak: "Riwayat Paturehon & Usulan Tarombo",
    id: "Riwayat Pembaruan & Usulan Silsilah"
  },

  // Role & Token
  "#dash-meeting-title": { batak: "Role & Token Pendaftaran", id: "Role & Token Registrasi" },
  "#dash-role-label": { batak: "Role Akun", id: "Role Akun" },
  "#dash-meeting-role-label": { batak: "Verifikasi WhatsApp", id: "Verifikasi WhatsApp" },
  "#dash-meeting-token-label": { batak: "Token Undangan Pendaftaran", id: "Token Undangan Registrasi" },
  "#dash-session-token-label": { batak: "Token Sesi", id: "Token Sesi" },
  "#btn-copy-meeting-token": { batak: "Salin", id: "Salin" },
  "#btn-copy-session-token": { batak: "Salin", id: "Salin" },

  // Gallery & Settings
  "#view-gallery .ot-page-title": {
    batak: "Gombar & Pustaha Naskah",
    id: "Galeri & Arsip Dokumen Naskah"
  },
  "#view-gallery .ot-page-subtitle": {
    batak: "Inventaris gombar ompu, prasasti batu tugu, surat parpadanan 1950, dohot dokumentasi ulaon adat",
    id: "Inventaris foto leluhur, prasasti batu tugu, surat parpadanan 1950, dan dokumentasi adat"
  },
  "#btn-upload-photo": {
    batak: "Tambai Gombar / Naskah",
    id: "Tambah Foto / Naskah"
  },
  "#gal-modal-title": {
    batak: "Tambai Gombar Ompu & Naskah",
    id: "Tambah Foto Leluhur & Naskah"
  },
  "#gal-lbl-category": { batak: "Tujuan / Kategori Arsip", id: "Tujuan / Kategori Arsip" },
  "#gal-lbl-title": { batak: "Goar / Barita Naskah", id: "Judul / Keterangan Arsip" },
  "#gal-lbl-person": { batak: "Tokoh / Ompu Terkait", id: "Tokoh / Leluhur Terkait" },
  "#gal-lbl-year": { batak: "Taon / Inganan", id: "Tahun / Lokasi" },
  "#gal-lbl-file": { batak: "Pillit Gombar (JPG / PNG / WebP)", id: "Pilih Foto / Gambar (JPG / PNG / WebP)" },
  "#btn-submit-gallery": { batak: "Simpan tu Galeri", id: "Simpan ke Galeri" },
  "#btn-cancel-upload-gallery": { batak: "Batal", id: "Batal" },

  "#view-settings .ot-page-title": { batak: "Paraturan Akun & Sistem", id: "Pengaturan Akun & Sistem" },
  "#view-settings .ot-page-subtitle": {
    batak: "Atur identitas pomparan, sandi akun, hata ni aplikasi, dohot rupa visual",
    id: "Kelola identitas keluarga, keamanan kata sandi, bahasa aplikasi, dan tema tampilan"
  },
  "#settings-data-title": { batak: "Data & Cache Tarombo", id: "Data & Cache Silsilah" },
  "#settings-data-desc": {
    batak: "Segarkan cache silsilah sian server manang ekspor cadangan data lokal tu file JSON.",
    id: "Segarkan cache silsilah dari server atau ekspor cadangan data lokal ke file JSON."
  },
  "#btn-refresh-tree-cache": { batak: "Segarkan Cache Tarombo", id: "Segarkan Cache Silsilah" },
  "#btn-export-local-backup": { batak: "Ekspor Cadangan JSON", id: "Ekspor Cadangan JSON" },
  "#btn-import-local-backup": { batak: "Impor Cadangan JSON", id: "Impor Cadangan JSON" },

  // Auth Modal Labels
  "#lbl-auth-identifier": { batak: "Goar Pangkeon / Email", id: "Username atau Email" },
  "#lbl-auth-password": { batak: "Hata Sandi", id: "Kata Sandi" },
  "#lbl-reg-token": { batak: "Token Undangan Role (Molo Adong)", id: "Token Undangan Role (Opsional)" },
  "#lbl-reg-password": { batak: "Hata Sandi", id: "Kata Sandi" },
  "#cmd-palette-input": {
    batak: "Lului tokoh tarombo, halaman, manang aksi...",
    id: "Cari tokoh silsilah, halaman, atau aksi...",
    attr: "placeholder"
  },

  // Landing / History Timeline Sections
  "#yv-btn-open-tree": { batak: "Bungka Bagan Tarombo", id: "Buka Bagan Silsilah" },
  "#yv-btn-scroll-about": { batak: "Parsiajari Bona Ni Marga", id: "Pelajari Asal-Usul Marga" },
  "#sec-cabang .ot-section-title": { batak: "Tolu Dangka Utama Ni Raja Sinalin", id: "Tiga Cabang Utama Raja Sinalin" },
  "#sec-sejarah .ot-section-title": { batak: "Kronologi 7 Babak & Kamus Tutur", id: "Kronologi 7 Babak & Kamus Istilah" },
  "#yv-btn-submit-claim": { batak: "Tongos Pangidoan Tu Pengurus", id: "Kirim Pengajuan ke Pengurus" },

  // Mobile Nav
  '.ot-mobile-slot[data-target="view-tree"] span': { batak: "Bagan", id: "Bagan" },
  '.ot-mobile-slot[data-target="view-dashboard"] span': { batak: "Bona", id: "Beranda" },
  '.ot-mobile-slot[data-target="view-gallery"] span': { batak: "Galeri", id: "Galeri" },
  '.ot-mobile-slot[data-target="view-settings"] span': { batak: "Paraturan", id: "Atur" },
  "#btn-mobile-account span": { batak: "Profil", id: "Profil" }
};

function setTextPreservingIcons(el: Element, text: string) {
  if (el.querySelector(".ot-sidabukke-red") || (el.children.length === 0 && text.includes("Sidabukke"))) {
    el.innerHTML = escapeHtml(text).replace(/Sidabukke/g, '<span class="ot-sidabukke-red">Sidabukke</span>');
    return;
  }
  if (el.children.length === 0) {
    el.textContent = text;
    return;
  }
  const hasOnlyTextOrTextNode = Array.from(el.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim());
  if (hasOnlyTextOrTextNode.length > 0) {
    const lastText = hasOnlyTextOrTextNode[hasOnlyTextOrTextNode.length - 1];
    lastText.textContent = ` ${text}`;
    return;
  }
  const span = el.querySelector("span:not(.ui-icon)");
  if (span) {
    span.textContent = text;
  }
}

export function applyLanguageTranslations(lang: AppLang) {
  document.documentElement.lang = lang === "id" ? "id" : "bbc";
  Object.entries(staticTranslations).forEach(([selector, cfg]) => {
    document.querySelectorAll(selector).forEach((el) => {
      const value = lang === "id" ? cfg.id : cfg.batak;
      if (cfg.attr === "placeholder" && el instanceof HTMLInputElement) {
        el.placeholder = value;
      } else if (cfg.attr === "title") {
        el.setAttribute("title", value);
      } else {
        setTextPreservingIcons(el, value);
      }
    });
  });

  // KPI Labels & Notes (ordered 1..4)
  const kpiLabels = document.querySelectorAll("#dashboard-stats-grid .ot-kpi-label");
  const kpiBatak = ["Torop Ni Pomparan", "Rongkanan Sundut", "Pangidoan Paturehon", "Naskah Sah Parpadanan"];
  const kpiId = ["Total Keturunan", "Jumlah Generasi", "Usulan Pembaruan", "Naskah Sah Parpadanan"];
  kpiLabels.forEach((el, idx) => {
    if (kpiBatak[idx]) el.textContent = lang === "id" ? kpiId[idx] : kpiBatak[idx];
  });

  const kpiNotes = document.querySelectorAll("#dashboard-stats-grid .ot-kpi-note");
  const noteBatak = ["Sude ruas naung tarsurat", "Rongkanan sundut na aktif", "Pangidoan paturehon tarombo", "Sah hombar tu prasasti"];
  const noteId = ["Total anggota terdata", "Tingkatan generasi aktif", "Usulan pembaruan silsilah", "Terverifikasi prasasti"];
  kpiNotes.forEach((el, idx) => {
    if (noteBatak[idx]) el.textContent = lang === "id" ? noteId[idx] : noteBatak[idx];
  });

  // Shortcut Modal Rows
  const shortcutLabels = document.querySelectorAll("#modal-shortcuts .ot-shortcut-row span");
  const scBatak = [
    "Lului Tokoh di Bagan Tarombo",
    "Bungka Daftar Pintasan",
    "Tutup Modal / Hapus Fokus",
    "Geser Kanvas Tarombo",
    "Pabalga / Paetek Kanvas",
    "Reset Zoom & Posisi Kanvas"
  ];
  const scId = [
    "Cari Tokoh di Bagan Tarombo",
    "Buka Daftar Pintasan",
    "Tutup Modal / Bersihkan Fokus",
    "Geser Kanvas Tarombo",
    "Zoom In / Out Kanvas",
    "Reset Zoom & Posisi Kanvas"
  ];
  shortcutLabels.forEach((el, idx) => {
    if (scBatak[idx]) el.textContent = lang === "id" ? scId[idx] : scBatak[idx];
  });
}
