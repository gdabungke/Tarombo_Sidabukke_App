/**
 * FUNGSI KODE: uiEnhancements.ts
 * Fitur UI/UX Tambahan Terpadu:
 * - Command Palette Global (Cmd/Ctrl + K) dengan ESC konsisten & cache invalidation
 * - Tur Pengenalan Singkat 3 Langkah (Onboarding Bagan Tarombo) dwibahasa
 * - Ekspor Kartu Tutur Tokoh Siap Bagikan (PNG / SVG) dwibahasa
 */
import { escapeHtml, fetchGenealogyTreeData, fuzzyBatakMatch, trapFocusInContainer } from "./config.js";
import { t } from "./i18n.js";
import { showToast } from "./toast.js";

export interface CommandPaletteCallbacks {
  navigateToSection: (sectionId: string) => void;
  toggleTheme: () => void;
  openPartuturon: () => void;
  openShortcuts: () => void;
  focusMember: (name: string) => void;
}

interface PaletteEntry {
  kind: "action" | "member";
  label: string;
  sublabel: string;
  badge: string;
  run: () => void;
}

export function initCommandPalette(callbacks: CommandPaletteCallbacks) {
  const modal = document.getElementById("modal-command-palette");
  const input = document.getElementById("cmd-palette-input") as HTMLInputElement | null;
  const listEl = document.getElementById("cmd-palette-list");
  if (!modal || !input || !listEl) return;

  let activeIdx = 0;
  let currentEntries: PaletteEntry[] = [];
  let cachedMembers: Array<{ name: string; gen: number; huta: string }> = [];
  let lastFocused: HTMLElement | null = null;

  window.addEventListener("tarombo:proposals-updated", () => {
    cachedMembers = [];
  });
  window.addEventListener("tarombo:tree-updated", () => {
    cachedMembers = [];
  });

  const ensureMembersLoaded = async () => {
    if (cachedMembers.length > 0) return cachedMembers;
    try {
      const { rootData } = await fetchGenealogyTreeData();
      const out: Array<{ name: string; gen: number; huta: string }> = [];
      const walk = (n: any) => {
        if (!n) return;
        out.push({
          name: n.fullName || n.taromboName || "-",
          gen: Number(n.generationLevel || n.generation || 1),
          huta: n.originVillage || n.origin || "Samosir"
        });
        const kids = n.children || n._children || [];
        if (Array.isArray(kids)) kids.forEach(walk);
      };
      if (Array.isArray(rootData)) rootData.forEach(walk);
      else walk(rootData);
      cachedMembers = out;
    } catch {
      cachedMembers = [];
    }
    return cachedMembers;
  };

  const closePalette = () => {
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    input.value = "";
    if (lastFocused && lastFocused.isConnected) lastFocused.focus();
    lastFocused = null;
  };

  const renderEntries = async (query: string) => {
    const q = query.trim().toLowerCase();
    const baseActions: PaletteEntry[] = [
      {
        kind: "action",
        label: t("Bungka Bagan Tarombo", "Buka Bagan Silsilah"),
        sublabel: t("Tampilan grafik pohon tarombo interaktif", "Tampilan grafik pohon silsilah interaktif"),
        badge: t("Navigasi", "Navigasi"),
        run: () => callbacks.navigateToSection("view-tree")
      },
      {
        kind: "action",
        label: t("Bungka Halaman Bona & Dashboard", "Buka Halaman Beranda & Dashboard"),
        sublabel: t("Ringkasan KPI, dangka ompu, & usulan tarombo", "Ringkasan KPI, cabang leluhur, & usulan silsilah"),
        badge: t("Navigasi", "Navigasi"),
        run: () => callbacks.navigateToSection("view-dashboard")
      },
      {
        kind: "action",
        label: t("Bungka Turiturian & Sejarah", "Buka Halaman Sejarah Lengkap"),
        sublabel: t("Kronologi 7 babak, kamus tutur, & formulir pangidoan", "Kronologi 7 babak, kamus istilah, & formulir usulan"),
        badge: t("Navigasi", "Navigasi"),
        run: () => callbacks.navigateToSection("view-sejarah")
      },
      {
        kind: "action",
        label: t("Cek Partuturon / Martutur", "Cek Kekerabatan / Partuturon"),
        sublabel: t("Etong parhundulan tutur ni dua tokoh", "Hitung hubungan kekerabatan antar dua tokoh"),
        badge: t("Ulaon", "Alat"),
        run: () => callbacks.openPartuturon()
      },
      {
        kind: "action",
        label: t("Bungka Gombar & Pustaha", "Buka Galeri & Naskah"),
        sublabel: t("Inventaris prasasti tugu & surat parpadanan", "Inventaris prasasti tugu & surat parpadanan"),
        badge: t("Navigasi", "Navigasi"),
        run: () => callbacks.navigateToSection("view-gallery")
      },
      {
        kind: "action",
        label: t("Paraturan Akun & Sistem", "Pengaturan Akun & Sistem"),
        sublabel: t("Profil, sandi, hata, tema, & cadangan JSON", "Profil, kata sandi, bahasa, tema, & cadangan JSON"),
        badge: t("Navigasi", "Navigasi"),
        run: () => callbacks.navigateToSection("view-settings")
      },
      {
        kind: "action",
        label: t("Ganti Tema Visual (Tiur / Golap)", "Ganti Tema Visual (Terang / Gelap)"),
        sublabel: t("Ubah rupa tampilan tiur manang golap", "Ubah tampilan terang atau gelap"),
        badge: t("Tema", "Tema"),
        run: () => callbacks.toggleTheme()
      },
      {
        kind: "action",
        label: t("Pintasan Keyboard (?)", "Pintasan Keyboard (?)"),
        sublabel: t("Bereng daftar tombol hatop kanvas & aplikasi", "Lihat daftar tombol cepat kanvas & aplikasi"),
        badge: t("Pangurupion", "Bantuan"),
        run: () => callbacks.openShortcuts()
      }
    ];

    const members = await ensureMembersLoaded();
    const matchedActions = baseActions.filter(
      (a) => !q || fuzzyBatakMatch(`${a.label} ${a.sublabel}`, q)
    );
    const matchedMembers: PaletteEntry[] = members
      .filter((m) => !q || fuzzyBatakMatch(`${m.name} ${m.huta}`, q))
      .slice(0, q ? 8 : 5)
      .map((m) => ({
        kind: "member",
        label: m.name,
        sublabel: `Sundut G${m.gen} · ${m.huta}`,
        badge: `G${m.gen}`,
        run: () => callbacks.focusMember(m.name)
      }));

    currentEntries = [...matchedActions, ...matchedMembers];
    if (activeIdx >= currentEntries.length) activeIdx = 0;

    if (currentEntries.length === 0) {
      listEl.innerHTML = `<div style="padding: 24px 16px; text-align: center; font-size: 12.5px; color: var(--text-muted);">${t("Ndang adong hasil na hombar tu", "Tidak ada hasil yang cocok untuk")} "${escapeHtml(query)}".</div>`;
      return;
    }

    listEl.innerHTML = currentEntries
      .map(
        (entry, idx) => `
        <button type="button" class="ot-cmd-item${idx === activeIdx ? " active" : ""}" data-cmd-idx="${idx}" role="option" aria-selected="${idx === activeIdx}">
          <div style="min-width: 0;">
            <strong style="display: block; font-size: 13px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(entry.label)}</strong>
            <span style="display: block; font-size: 11.5px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(entry.sublabel)}</span>
          </div>
          <span class="ot-cmd-badge">${escapeHtml(entry.badge)}</span>
        </button>`
      )
      .join("");
  };

  const openPalette = async () => {
    lastFocused = document.activeElement as HTMLElement | null;
    input.value = "";
    activeIdx = 0;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    await renderEntries("");
    setTimeout(() => input.focus(), 30);
  };

  const executeEntry = (idx: number) => {
    const entry = currentEntries[idx];
    if (!entry) return;
    closePalette();
    entry.run();
  };

  input.addEventListener("input", () => {
    activeIdx = 0;
    renderEntries(input.value);
  });

  modal.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closePalette();
      return;
    }
    if (e.key === "Tab") {
      trapFocusInContainer(modal, e);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (currentEntries.length > 0) {
        activeIdx = (activeIdx + 1) % currentEntries.length;
        renderEntries(input.value);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (currentEntries.length > 0) {
        activeIdx = (activeIdx - 1 + currentEntries.length) % currentEntries.length;
        renderEntries(input.value);
      }
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      executeEntry(activeIdx);
    }
  });

  listEl.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest(".ot-cmd-item") as HTMLElement | null;
    if (!btn) return;
    const idx = parseInt(btn.getAttribute("data-cmd-idx") || "0", 10);
    executeEntry(idx);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePalette();
  });

  document.getElementById("btn-close-cmd-palette")?.addEventListener("click", closePalette);
  document.getElementById("btn-open-cmd-palette")?.addEventListener("click", openPalette);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      e.preventDefault();
      e.stopPropagation();
      closePalette();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.classList.contains("show")) closePalette();
      else openPalette();
    }
  });
}

/**
 * Tur Pengenalan Singkat 3 Langkah untuk Pengunjung Baru di Bagan Tarombo
 */
export function maybeStartTreeOnboardingTour() {
  if (localStorage.getItem("tarombo_tour_done") === "1") return;
  const host = document.getElementById("container-tree-graphic");
  if (!host) return;
  if (document.getElementById("ot-tree-tour-card")) return;

  const steps = [
    {
      title: t("1. Seret & Zoom Kanvas", "1. Geser & Zoom Kanvas"),
      desc: t(
        "Seret kanvas marhite mouse/jari, pangke scroll 2-arah, manang tombol + / − / Fit di siamun toru.",
        "Seret kanvas dengan mouse/sentuhan, gunakan scroll 2-arah, atau tombol + / − / Fit di kanan bawah."
      )
    },
    {
      title: t("2. Klik Tokoh & Bereng Keluarga", "2. Klik Tokoh & Lihat Keluarga"),
      desc: t(
        "Klik kartu tokoh laho mambungka Detail, navigasi Amang/Ianakhon, manang tekan / laho mangalului hatop.",
        "Klik kartu tokoh untuk membuka Detail, navigasi Amang/Ianakhon, atau tekan tombol / untuk mencari cepat."
      )
    },
    {
      title: t("3. Etong Partuturon", "3. Hitung Hubungan Partuturon"),
      desc: t(
        "Pangke tombol Cek Partuturon di toolbar manang Cmd/Ctrl + K laho mangalului tokoh dohot fitur.",
        "Gunakan tombol Cek Partuturon di toolbar atau Cmd/Ctrl + K untuk melompat ke tokoh & fitur mana saja."
      )
    }
  ];

  let stepIdx = 0;
  const card = document.createElement("aside");
  card.id = "ot-tree-tour-card";
  card.className = "ot-tree-tour-card";
  card.setAttribute("role", "region");
  card.setAttribute("aria-label", t("Panogunoguon Singkat Bagan Tarombo", "Panduan Singkat Bagan Tarombo"));

  const finishTour = () => {
    localStorage.setItem("tarombo_tour_done", "1");
    card.remove();
  };

  const renderStep = () => {
    const s = steps[stepIdx];
    const isLast = stepIdx === steps.length - 1;
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
        <span style="font-family: var(--font-mono); font-size: 10px; font-weight: 700; color: var(--accent-red); text-transform: uppercase;">${t("Panogunoguon", "Panduan")} ${stepIdx + 1} / ${steps.length}</span>
        <button id="ot-tour-skip" type="button" style="background: transparent; border: none; color: var(--text-muted); font-size: 11px; cursor: pointer;">${t("Boluson", "Lewati")}</button>
      </div>
      <strong style="font-size: 13.5px; color: var(--text-main);">${escapeHtml(s.title)}</strong>
      <p style="margin: 0; font-size: 12px; line-height: 1.5; color: var(--text-secondary);">${escapeHtml(s.desc)}</p>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
        <div style="display: flex; gap: 4px;">
          ${steps.map((_, i) => `<span style="width: ${i === stepIdx ? 16 : 6}px; height: 6px; border-radius: 99px; background: ${i === stepIdx ? "var(--accent-red)" : "var(--border-strong)"}; transition: width 0.2s;"></span>`).join("")}
        </div>
        <button id="ot-tour-next" type="button" class="ot-btn-primary" style="height: 28px; padding: 0 12px; font-size: 11.5px;">${isLast ? t("Sae", "Selesai") : t("Torushon", "Lanjut")}</button>
      </div>
    `;
    card.querySelector("#ot-tour-skip")?.addEventListener("click", finishTour);
    card.querySelector("#ot-tour-next")?.addEventListener("click", () => {
      if (isLast) finishTour();
      else {
        stepIdx += 1;
        renderStep();
      }
    });
  };

  renderStep();
  host.appendChild(card);
}

/**
 * Ekspor Kartu Tutur Tokoh Siap Bagikan (PNG / fallback SVG)
 */
export function downloadMemberTuturCard(item: {
  fullName: string;
  taromboName?: string;
  generationLevel?: number | string;
  spouseInfo?: string;
  originVillage?: string;
  isAlive?: boolean;
}) {
  const escXml = (s: string) =>
    String(s || "-")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const name = escXml(item.fullName || "Tokoh Tarombo");
  const alias = item.taromboName && item.taromboName !== item.fullName ? escXml(`(${item.taromboName})`) : "";
  const gen = escXml(`Sundut G${item.generationLevel || 1}`);
  const spouse = escXml(item.spouseInfo && item.spouseInfo.trim() !== "" ? item.spouseInfo : t("Ndang diisi dope", "Belum diisi"));
  const origin = escXml(item.originVillage && item.originVillage.trim() !== "" ? item.originVillage : "Samosir");
  const status = item.isAlive ? "Mangolu (Dihahipason)" : "Nunga Marujung Ngolu";

  const svgMarkup = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="420" viewBox="0 0 760 420">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="100%" stop-color="#EFE8DC"/>
    </linearGradient>
    <linearGradient id="accentBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9D2929"/>
      <stop offset="100%" stop-color="#C69B52"/>
    </linearGradient>
  </defs>
  <rect width="760" height="420" rx="20" fill="url(#bgGrad)"/>
  <rect x="14" y="14" width="732" height="392" rx="16" fill="none" stroke="#D8CEBE" stroke-width="1.5"/>
  <rect x="14" y="14" width="732" height="8" rx="4" fill="url(#accentBar)"/>

  <text x="44" y="64" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#9D2929" letter-spacing="2">TAROMBO RAJA SIDABUKKE · KARTU TUTUR</text>
  <rect x="600" y="42" width="116" height="30" rx="15" fill="#9D2929" fill-opacity="0.12"/>
  <text x="658" y="62" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#9D2929">${gen}</text>

  <text x="44" y="128" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#171717">${name}</text>
  ${alias ? `<text x="44" y="160" font-family="sans-serif" font-size="16" fill="#6B655B">${alias}</text>` : ""}

  <line x1="44" y1="186" x2="716" y2="186" stroke="#DFD6C7" stroke-width="1.5"/>

  <text x="44" y="226" font-family="sans-serif" font-size="12" font-weight="700" fill="#7A7267">PARRIPEAN (ISTRI / BORU)</text>
  <text x="44" y="252" font-family="sans-serif" font-size="18" font-weight="600" fill="#171717">${spouse}</text>

  <text x="400" y="226" font-family="sans-serif" font-size="12" font-weight="700" fill="#7A7267">HUTA / BONA PASOGIT</text>
  <text x="400" y="252" font-family="sans-serif" font-size="18" font-weight="600" fill="#171717">${origin}</text>

  <text x="44" y="308" font-family="sans-serif" font-size="12" font-weight="700" fill="#7A7267">STATUS</text>
  <text x="44" y="334" font-family="sans-serif" font-size="16" font-weight="600" fill="#2D6A4F">${escXml(status)}</text>

  <line x1="44" y1="362" x2="716" y2="362" stroke="#DFD6C7" stroke-width="1"/>
  <text x="44" y="388" font-family="sans-serif" font-size="12" fill="#7A7267">Punguan Raja Sidabukke Dohot Boruna · Sangkal Sibatubatu, Samosir</text>
</svg>`;

  const safeSlug = (item.fullName || "tokoh").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const svgUrl = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 760;
      canvas.height = 420;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("No canvas context");
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((pngBlob) => {
        URL.revokeObjectURL(svgUrl);
        if (!pngBlob) return;
        const pngUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `kartu-tutur-${safeSlug || "sidabukke"}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(pngUrl);
        showToast(t("Kartu Tutur PNG marhasil diunduh!", "Kartu Tutur PNG berhasil diunduh!"), "success");
      }, "image/png");
    } catch {
      URL.revokeObjectURL(svgUrl);
    }
  };
  img.onerror = () => {
    const a = document.createElement("a");
    a.href = svgUrl;
    a.download = `kartu-tutur-${safeSlug || "sidabukke"}.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(svgUrl);
    showToast(t("Kartu Tutur SVG marhasil diunduh!", "Kartu Tutur SVG berhasil diunduh!"), "success");
  };
  img.src = svgUrl;
}
