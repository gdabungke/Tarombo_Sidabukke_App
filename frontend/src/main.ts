/**
 * FUNGSI KODE: main.ts
 * Logika Pengendali Utama:
 * - Guest Mode (Sidebar tersembunyi sebelum login) vs Authenticated Mode (Sidebar aktif)
 * - Navigasi Topbar Tamu, Sidebar Desktop, & Mobile Bottom Nav
 * - Auth Modal (Linear/Vercel style) dengan password toggle & loading state
 * - Alih Mode Tampilan Silsilah Terpusat (Tree GitHub-style, List, Gen, Table)
 */
import "./styles/main.css";
import "./styles/dabukke.css";
import { gsap, animateModalEntrance, prefersReducedMotion } from "./motion.js";
import { applyLanguageTranslations, t, type AppLang } from "./i18n.js";
import { mountOverthinkerShell } from "./appShell.js";
import { mountTuguTaromboMotion } from "./components/TuguTaromboMotion.js";
import { navigateSearchMatch, renderGenealogyTree, searchAndFocusMember } from "./treeRenderer.js";
import { renderGenealogyList } from "./listRenderer.js";
import { renderByGeneration } from "./generationRenderer.js";
import { renderGenealogyTable } from "./tableRenderer.js";
import { closeActiveMemberModals, initModals, openModalFromRenderer } from "./modalHelper.js";
import { showToast } from "./toast.js";
import { initHistoryTimeline } from "./historyTimeline.js";
import { initCommandPalette, maybeStartTreeOnboardingTour } from "./uiEnhancements.js";
import { API_BASE_URL, escapeHtml, fetchGenealogyTreeData, fetchWithTimeout, fuzzyBatakMatch, getAuthHeaders, invalidateTreeCache, readJsonArrayStorage, trapFocusInContainer } from "./config.js";

let lastFocusedBeforeOverlay: HTMLElement | null = null;
const OVERLAY_SELECTOR = "#modal-auth, #ot-mobile-drawer, #modal-meeting-role, #modal-partuturon, #modal-shortcuts, #modal-upload-gallery, #modal-gallery-preview, #modal-command-palette";

function captureFocusBeforeOverlay() {
  const active = document.activeElement as HTMLElement | null;
  if (active && active !== document.body && !active.closest(OVERLAY_SELECTOR)) {
    lastFocusedBeforeOverlay = active;
  }
}

function restoreFocusAfterOverlay() {
  if (lastFocusedBeforeOverlay && lastFocusedBeforeOverlay.isConnected) {
    lastFocusedBeforeOverlay.focus();
  }
  lastFocusedBeforeOverlay = null;
}

const viewBannerMeta: Record<AppLang, Record<"tree" | "list" | "generation" | "table", { subtag: string; title: string; desc: string }>> = {
  batak: {
    tree: {
      subtag: "Bagan Tarombo Interaktif",
      title: "Bagan Tarombo Ni Raja Sidabukke",
      desc: "Seret kanvas manang pangke panah di keyboard laho manulusuri dangka ni pinompar"
    },
    list: {
      subtag: "Daftar Tarombo Marsusun",
      title: "Daftar Tutur & Sundut Marurutan",
      desc: "Manulusuri silsilah sian Ompu Parsadaan Raja Sidabukke sahat tu pinompar di ujung ni dangka"
    },
    generation: {
      subtag: "Rongkanan Sundut Pomparan",
      title: "Tarombo Hombar Tu Sundut (Generasi)",
      desc: "Pangkulinghonon ni tokoh keluarga hombar tu tingkatan sundut sian generasi parjolo sahat tu saonari"
    },
    table: {
      subtag: "Direktori Data Pomparan",
      title: "Daftar Tabel Tarombo Lengkap",
      desc: "Rangkuman data ni sude pomparan di format tabel laho mamereng amang, sundut, parripean, dohot bona pasogit"
    }
  },
  id: {
    tree: {
      subtag: "Bagan Silsilah Interaktif",
      title: "Bagan Silsilah Raja Sidabukke",
      desc: "Seret kanvas atau gunakan tombol panah keyboard untuk menelusuri cabang keturunan"
    },
    list: {
      subtag: "Daftar Silsilah Tersusun",
      title: "Daftar Tutur & Generasi Berurutan",
      desc: "Menelusuri silsilah dari Leluhur Utama Raja Sidabukke hingga keturunan di ujung cabang"
    },
    generation: {
      subtag: "Pengelompokan Generasi",
      title: "Silsilah Berdasarkan Generasi",
      desc: "Pengelompokan tokoh keluarga berdasarkan tingkatan generasi dari generasi pertama hingga saat ini"
    },
    table: {
      subtag: "Direktori Data Keturunan",
      title: "Daftar Tabel Silsilah Lengkap",
      desc: "Ringkasan data seluruh keturunan dalam format tabel untuk melihat ayah, generasi, istri, dan kampung asal"
    }
  }
};

const breadcrumbLabels: Record<AppLang, Record<string, string>> = {
  batak: {
    "view-tree": "Bagan Tarombo",
    "view-dashboard": "Barita & Bona",
    "view-sejarah": "Turiturian & Sejarah",
    "view-gallery": "Gombar & Pustaha",
    "view-settings": "Paraturan"
  },
  id: {
    "view-tree": "Bagan Silsilah",
    "view-dashboard": "Beranda",
    "view-sejarah": "Sejarah",
    "view-gallery": "Galeri & Naskah",
    "view-settings": "Pengaturan"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  mountOverthinkerShell();
  initModals();

  mountTuguTaromboMotion("ot-tugu-header-slot", {
    width: "100%",
    height: "100%",
    mode: "reveal",
    glow: true,
    replayOnClick: false
  });
  mountTuguTaromboMotion("dashboard-tugu-showcase", {
    width: "100%",
    height: "100%",
    mode: "reveal",
    glow: true,
    replayOnClick: true
  });

  const splashEl = document.getElementById("ot-splash-screen");
  if (splashEl && !sessionStorage.getItem("tarombo_splash_seen")) {
    sessionStorage.setItem("tarombo_splash_seen", "1");
    splashEl.classList.add("show");
    mountTuguTaromboMotion("ot-splash-tugu-slot", {
      width: 260,
      height: 188,
      mode: "both",
      glow: true,
      replayOnClick: true
    });
    const dismissSplash = () => {
      splashEl.classList.add("fade-out");
      setTimeout(() => splashEl.classList.remove("show", "fade-out"), 460);
    };
    document.getElementById("btn-skip-splash")?.addEventListener("click", dismissSplash);
    setTimeout(dismissSplash, 2100);
  }

  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("username");
  const savedFullName = localStorage.getItem("full_name") || savedUser || "";
  let currentUsername = savedUser || "";
  const userRole = localStorage.getItem("role") || "Anggota Pomparan";
  const savedPhone = localStorage.getItem("user_phone") || "";
  const isLoggedIn = Boolean(token && savedUser);

  let currentBranchFilter = "";
  let currentMaxGenFilter: number | undefined = undefined;
  let currentStatusFilter: "all" | "alive" | "deceased" = "all";
  let currentTableInitialQuery = "";
  let currentActiveView: "tree" | "list" | "generation" | "table" = "tree";
  let currentSectionId = "view-dashboard";

  // 1. STATUS AUTENTIKASI: GUEST (SIDEBAR TERSEMBUNYI) VS LOGGED IN
  const otShell = document.getElementById("ot-shell");
  const btnGuestLogin = document.getElementById("btn-guest-login");
  const authOnlyEls = document.querySelectorAll(".ot-auth-only");
  const pillUserWrapper = document.getElementById("pill-user-wrapper");
  const pillUserName = document.getElementById("pill-user-name");
  const pillAvatar = document.getElementById("pill-avatar-initial");
  const dropdownInfoName = document.getElementById("dropdown-info-name");
  const dropdownInfoRole = document.getElementById("dropdown-info-role");
  const btnPillUser = document.getElementById("btn-pill-user");
  const pillDropdown = document.getElementById("pill-user-dropdown");
  const btnPillLogout = document.getElementById("btn-pill-logout");
  const modalAuth = document.getElementById("modal-auth");
  const authErrorBox = document.getElementById("auth-inline-error");

  const openAuthModal = () => {
    captureFocusBeforeOverlay();
    if (authErrorBox) {
      authErrorBox.style.display = "none";
      authErrorBox.textContent = "";
    }
    if (modalAuth) {
      modalAuth.classList.add("show");
      modalAuth.setAttribute("aria-hidden", "false");
      const authBox = modalAuth.querySelector(".modal-box-animated");
      animateModalEntrance(authBox);
      requestAnimationFrame(() => {
        const regVisible = formRegister && formRegister.style.display !== "none";
        const targetInput = document.getElementById(regVisible ? "reg-fullname" : "auth-identifier") as HTMLElement | null;
        (targetInput || document.getElementById("btn-close-auth"))?.focus();
      });
    }
  };

  if (isLoggedIn) {
    otShell?.classList.remove("ot-guest-mode");
    if (btnGuestLogin) btnGuestLogin.style.display = "none";
    authOnlyEls.forEach((el) => ((el as HTMLElement).style.display = "flex"));
    const displayName = savedFullName || savedUser!;
    if (pillUserWrapper) pillUserWrapper.style.display = "block";
    if (pillUserName) pillUserName.innerText = displayName;
    if (dropdownInfoName) dropdownInfoName.innerText = displayName;
    if (dropdownInfoRole) dropdownInfoRole.innerText = userRole;
    if (pillAvatar) pillAvatar.innerText = displayName.charAt(0).toUpperCase();

    const setFullName = document.getElementById("set-fullname") as HTMLInputElement;
    const setUsername = document.getElementById("set-username") as HTMLInputElement;
    const setPhone = document.getElementById("set-phone") as HTMLInputElement;

    if (setFullName) setFullName.value = displayName;
    if (setUsername) setUsername.value = savedUser!;
    if (setPhone) setPhone.value = savedPhone;

    btnPillUser?.setAttribute("aria-expanded", "false");
    btnPillUser?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!pillDropdown) return;
      const isShow = pillDropdown.style.display === "flex";
      pillDropdown.style.display = isShow ? "none" : "flex";
      btnPillUser.setAttribute("aria-expanded", String(!isShow));
      if (!isShow && !prefersReducedMotion()) {
        gsap.fromTo(pillDropdown, { opacity: 0, y: -8, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform" });
      }
    });

    btnPillLogout?.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("username");
      localStorage.removeItem("full_name");
      localStorage.removeItem("role");
      localStorage.removeItem("user_phone");
      showToast("Horas! Anda telah keluar dari akun.", "info");
      setTimeout(() => window.location.reload(), 500);
    });
  } else {
    otShell?.classList.add("ot-guest-mode");
    authOnlyEls.forEach((el) => ((el as HTMLElement).style.display = "none"));
    if (pillUserWrapper) pillUserWrapper.style.display = "none";
    if (btnGuestLogin) {
      btnGuestLogin.style.display = "inline-flex";
      btnGuestLogin.addEventListener("click", openAuthModal);
    }
  }

  document.addEventListener("click", (e) => {
    if (pillDropdown && !pillDropdown.contains(e.target as Node)) {
      pillDropdown.style.display = "none";
      btnPillUser?.setAttribute("aria-expanded", "false");
    }
  });

  // 2. NAVIGASI MENU UTAMA (HEADER KIRI + DROPDOWN PROFIL + MOBILE BOTTOM NAV)
  const navPillBtns = document.querySelectorAll(".nav-pill-btn");
  const mobileSlotBtns = document.querySelectorAll(".ot-mobile-slot[data-target]");
  const appSections = document.querySelectorAll(".app-viewport > section");
  const breadcrumbEl = document.getElementById("ot-active-breadcrumb");

  const moveNavIndicator = (targetBtn?: HTMLElement | null) => {
    const isUserLoggedIn = Boolean(localStorage.getItem("token") && localStorage.getItem("username"));
    const navSelector = isUserLoggedIn ? ".ot-header-nav.ot-nav-auth" : ".ot-header-nav.ot-nav-guest";
    const navContainer = document.querySelector(navSelector);
    const indicator = navContainer?.querySelector(".ot-nav-indicator") as HTMLElement | null;
    const activeBtn = targetBtn || (navContainer?.querySelector(".nav-pill-btn.active") as HTMLElement | null);
    if (!indicator || !navContainer || !activeBtn) return;

    const navRect = navContainer.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (navRect.width === 0 || btnRect.width === 0) return;
    const x = btnRect.left - navRect.left;
    const width = btnRect.width;

    if (prefersReducedMotion()) {
      indicator.style.transform = `translateX(${x}px)`;
      indicator.style.width = `${width}px`;
    } else {
      gsap.to(indicator, { x, width, duration: 0.32, ease: "power3.out" });
    }
  };

  const drawer = document.getElementById("ot-mobile-drawer");
  const drawerBackdrop = document.getElementById("ot-drawer-backdrop");
  const closeDrawer = (restoreFocus = true) => {
    if (!drawer?.classList.contains("show")) return;
    drawer.classList.remove("show");
    drawerBackdrop?.classList.remove("show");
    drawer.setAttribute("aria-hidden", "true");
    if (restoreFocus) restoreFocusAfterOverlay();
  };
  document.getElementById("btn-mobile-drawer")?.addEventListener("click", () => {
    captureFocusBeforeOverlay();
    drawer?.classList.add("show");
    drawer?.setAttribute("aria-hidden", "false");
    drawerBackdrop?.classList.add("show");
    if (drawer && !prefersReducedMotion()) {
      gsap.fromTo(drawer, { x: -280 }, { x: 0, duration: 0.28, ease: "power3.out", clearProps: "transform" });
    }
    setTimeout(() => document.getElementById("btn-close-drawer")?.focus(), 40);
  });
  document.getElementById("btn-close-drawer")?.addEventListener("click", () => closeDrawer());
  drawerBackdrop?.addEventListener("click", () => closeDrawer());

  function navigateToSection(targetId: string) {
    const isUserLoggedIn = Boolean(localStorage.getItem("token") && localStorage.getItem("username"));

    if ((targetId === "view-sejarah" || targetId === "view-gallery" || targetId === "view-settings") && !isUserLoggedIn) {
      openAuthModal();
      return;
    }

    navPillBtns.forEach((b) => {
      b.classList.remove("active");
      b.removeAttribute("aria-current");
    });
    mobileSlotBtns.forEach((b) => {
      b.classList.remove("active");
      b.removeAttribute("aria-current");
    });
    appSections.forEach((sec) => ((sec as HTMLElement).style.display = "none"));

    document.querySelectorAll(`.nav-pill-btn[data-target="${targetId}"], .ot-mobile-slot[data-target="${targetId}"]`).forEach((el) => {
      if (el.id !== "btn-brand-dashboard") {
        el.classList.add("active");
        el.setAttribute("aria-current", "page");
      }
    });

    currentSectionId = targetId;
    document.body.setAttribute("data-active-view", targetId);

    const activeLangNow: AppLang = localStorage.getItem("tarombo_lang") === "id" ? "id" : "batak";
    if (breadcrumbEl) {
      breadcrumbEl.textContent = breadcrumbLabels[activeLangNow][targetId] || breadcrumbLabels[activeLangNow]["view-tree"];
    }

    const targetSec = document.getElementById(targetId);
    if (targetSec) {
      targetSec.style.display = "flex";
      if (isUserLoggedIn && !prefersReducedMotion()) {
        gsap.fromTo(targetSec, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "transform,opacity" });
      }
    }

    if (targetId === "view-tree") {
      switchTreeView(currentActiveView, currentBranchFilter);
      maybeStartTreeOnboardingTour();
    } else if (targetId === "view-dashboard") {
      loadDashboardData(isUserLoggedIn);
    } else if (targetId === "view-sejarah") {
      const sejarahHost = document.getElementById("sejarah-view-container");
      if (sejarahHost && !sejarahHost.hasChildNodes()) {
        initHistoryTimeline("sejarah-view-container");
      }
    } else if (targetId === "view-gallery") {
      ensureGalleryModalsWired();
      renderGalleryItems();
    }
    requestAnimationFrame(() => moveNavIndicator());
    closeDrawer(false);
    document.querySelector(".ot-main-column")?.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  if (!prefersReducedMotion()) {
    document.querySelectorAll(".ot-nav-auth .nav-pill-btn").forEach((btn) => {
      btn.addEventListener("mouseenter", () => gsap.to(btn, { y: -1.5, scale: 1.03, duration: 0.18, ease: "power2.out" }));
      btn.addEventListener("mouseleave", () => gsap.to(btn, { y: 0, scale: 1, duration: 0.18, ease: "power2.out" }));
    });
  }

  const modalMeetingRole = document.getElementById("modal-meeting-role");
  const closeMeetingModal = () => {
    if (!modalMeetingRole?.classList.contains("show")) return;
    modalMeetingRole.classList.remove("show");
    modalMeetingRole.setAttribute("aria-hidden", "true");
    restoreFocusAfterOverlay();
  };
  document.getElementById("btn-dropdown-meeting")?.addEventListener("click", () => {
    captureFocusBeforeOverlay();
    if (pillDropdown) pillDropdown.style.display = "none";
    populateMeetingRoleAndToken();
    modalMeetingRole?.classList.add("show");
    modalMeetingRole?.setAttribute("aria-hidden", "false");
    animateModalEntrance(modalMeetingRole?.querySelector(".modal-box-animated") || null);
    setTimeout(() => document.getElementById("btn-close-meeting-modal")?.focus(), 40);
  });
  document.getElementById("btn-close-meeting-modal")?.addEventListener("click", closeMeetingModal);
  modalMeetingRole?.addEventListener("click", (e) => { if (e.target === modalMeetingRole) closeMeetingModal(); });

  document.getElementById("btn-dropdown-gallery")?.addEventListener("click", () => {
    if (pillDropdown) pillDropdown.style.display = "none";
    navigateToSection("view-gallery");
  });
  document.getElementById("btn-dropdown-settings")?.addEventListener("click", () => {
    if (pillDropdown) pillDropdown.style.display = "none";
    navigateToSection("view-settings");
  });

  // Logo & Identitas Tengah selalu mengarah langsung ke Bagan Tarombo
  const centerBrandBtn = document.getElementById("ot-center-brand");
  centerBrandBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    navigateToSection("view-tree");
  });

  document.getElementById("dash-cta-tree")?.addEventListener("click", () => navigateToSection("view-tree"));
  document.getElementById("dash-cta-gallery")?.addEventListener("click", () => navigateToSection("view-gallery"));
  document.getElementById("btn-dash-open-gallery")?.addEventListener("click", () => navigateToSection("view-gallery"));

  const bindCardAction = (id: string, action: () => void) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", action);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        action();
      }
    });
  };
  bindCardAction("kpi-card-members", () => {
    currentActiveView = "table";
    navigateToSection("view-tree");
  });
  bindCardAction("kpi-card-generations", () => {
    currentActiveView = "generation";
    navigateToSection("view-tree");
  });
  bindCardAction("kpi-card-claims", () => {
    document.getElementById("dashboard-history-box")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  });
  bindCardAction("kpi-card-parpadanan", () => navigateToSection("view-gallery"));

  document.querySelectorAll(".ot-branch-jump-row").forEach((row) => {
    row.addEventListener("click", () => {
      const branch = row.getAttribute("data-branch") || "";
      currentBranchFilter = branch;
      navigateToSection("view-tree");
    });
  });



  document.getElementById("btn-open-author-info")?.addEventListener("click", async () => {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/auth/author`, {}, 2000);
      if (res.ok) {
        const json = await res.json();
        const d = json?.data || json || {};
        const compiler = d.compiler || "Parsadaan Pomparan Raja Sidabukke";
        const sources = Array.isArray(d.sources) ? d.sources.join("; ") : (d.sources || "Prasasti Tugu 1982 & Naskah Parpadanan 1950");
        showToast(`Penyusun: ${compiler} · Sumber: ${sources}`, "info");
        return;
      }
    } catch {
      // Fallback offline
    }
    showToast("Penyusun: Parsadaan Pomparan Raja Sidabukke · Sumber: Prasasti Tugu 1982 & Naskah Parpadanan 1950", "info");
  });

  // Animasi GSAP Header Entrance + Hover Brand + 12 Ikon Batak
  const centerTuguSlot = document.getElementById("ot-tugu-header-slot");
  if (!prefersReducedMotion()) {
    gsap.from(".ot-header-inner > *", {
      y: -10,
      opacity: 0,
      duration: 0.45,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "transform,opacity"
    });

    if (centerTuguSlot) {
      centerBrandBtn?.addEventListener("mouseenter", () => {
        gsap.to(centerTuguSlot, { scale: 1.06, y: -3, duration: 0.24, ease: "back.out(1.7)" });
      });
      centerBrandBtn?.addEventListener("mouseleave", () => {
        gsap.to(centerTuguSlot, { scale: 1, y: 0, duration: 0.24, ease: "power2.out" });
      });
    }


  }
  window.addEventListener("resize", () => moveNavIndicator());

  navPillBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const anchorId = btn.getAttribute("data-anchor");
      if (anchorId) {
        navigateToSection("view-dashboard");
        setTimeout(() => {
          document.getElementById(anchorId)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        }, 80);
        return;
      }
      let targetId = btn.getAttribute("data-target");
      if (!targetId) return;
      if (btn.id === "btn-brand-dashboard") targetId = "view-dashboard";
      navigateToSection(targetId);
    });
  });

  mobileSlotBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute("data-target");
      if (targetId) navigateToSection(targetId);
    });
  });

  document.getElementById("btn-mobile-account")?.addEventListener("click", () => {
    const isUserLoggedIn = Boolean(localStorage.getItem("token") && localStorage.getItem("username"));
    if (isUserLoggedIn) {
      navigateToSection("view-settings");
    } else {
      openAuthModal();
    }
  });

  // 3. SAKLAR 4 TAMPILAN SILSILAH & QUICK BRANCH SIDEBAR
  const cGraphic = document.getElementById("container-tree-graphic");
  const cList = document.getElementById("container-tree-list");
  const cGen = document.getElementById("container-tree-gen");
  const cTable = document.getElementById("container-tree-table");
  const secTree = document.getElementById("view-tree");

  function hideAllTreeContainers() {
    if (cGraphic) cGraphic.style.display = "none";
    if (cList) {
      cList.style.display = "none";
      cList.innerHTML = "";
    }
    if (cGen) {
      cGen.style.display = "none";
      cGen.innerHTML = "";
    }
    if (cTable) {
      cTable.style.display = "none";
      cTable.innerHTML = "";
    }
  }

  function syncQuickBranchButtons(branch: string) {
    document.querySelectorAll(".ot-branch-quick-btn").forEach((btn) => {
      const btnBranch = btn.getAttribute("data-branch") || "";
      const isMatch = btnBranch === branch;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function switchTreeView(view: "tree" | "list" | "generation" | "table", branch = "") {
    currentActiveView = view;
    currentBranchFilter = branch;

    if (secTree) {
      secTree.style.display = "flex";
    }

    document.querySelectorAll(".btn-sub-view").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    const currentBtn = document.querySelector(`.btn-sub-view[data-view="${view}"]`) as HTMLElement;
    if (currentBtn) {
      currentBtn.classList.add("active");
      currentBtn.setAttribute("aria-pressed", "true");
    }

    const langNow: AppLang = localStorage.getItem("tarombo_lang") === "id" ? "id" : "batak";
    const meta = viewBannerMeta[langNow][view];
    if (meta) {
      const elSubtag = document.getElementById("master-banner-subtag");
      const elTitle = document.getElementById("master-banner-title");
      const elDesc = document.getElementById("master-banner-desc");
      if (elSubtag) elSubtag.textContent = meta.subtag;
      if (elTitle) elTitle.innerHTML = escapeHtml(meta.title).replace(/Sidabukke/g, '<span class="ot-sidabukke-red">Sidabukke</span>');
      if (elDesc) elDesc.textContent = meta.desc;
    }

    const masterFilter = document.getElementById("master-branch-filter") as HTMLSelectElement;
    if (masterFilter && masterFilter.value !== branch) {
      masterFilter.value = branch;
    }
    const btnResetFilters = document.getElementById("btn-reset-tree-filters");
    if (btnResetFilters) {
      btnResetFilters.style.display = currentBranchFilter || currentMaxGenFilter || currentStatusFilter !== "all" ? "inline-flex" : "none";
    }
    syncQuickBranchButtons(branch);

    if (currentSectionId === "view-tree") {
      const nextParams = new URLSearchParams();
      if (branch) nextParams.set("branch", branch);
      if (view !== "tree" || branch) nextParams.set("view", view);
      const qs = nextParams.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
      window.history.replaceState(null, "", nextUrl);
    }

    hideAllTreeContainers();

    if (view === "tree") {
      if (cGraphic) cGraphic.style.display = "block";
      renderGenealogyTree("#genealogy-svg", currentBranchFilter || undefined, currentMaxGenFilter, currentStatusFilter);
    } else if (view === "list") {
      if (cList) {
        cList.style.display = "block";
        cList.scrollTop = 0;
      }
      renderGenealogyList("#container-tree-list", currentBranchFilter || undefined, currentMaxGenFilter, currentStatusFilter);
    } else if (view === "generation") {
      if (cGen) {
        cGen.style.display = "block";
        cGen.scrollTop = 0;
      }
      renderByGeneration("#container-tree-gen", currentBranchFilter || undefined, currentMaxGenFilter, currentStatusFilter);
    } else if (view === "table") {
      if (cTable) {
        cTable.style.display = "block";
        cTable.scrollTop = 0;
      }
      const qInit = currentTableInitialQuery;
      currentTableInitialQuery = "";
      renderGenealogyTable("#container-tree-table", currentBranchFilter || undefined, currentMaxGenFilter, qInit, currentStatusFilter);
    }
  }

  window.addEventListener("tarombo:open-branch", (e: Event) => {
    const branch = (e as CustomEvent<string>).detail || "";
    currentBranchFilter = branch;
    navigateToSection("view-tree");
  });

  window.addEventListener("tarombo:filter-huta", (e: Event) => {
    const huta = (e as CustomEvent<string>).detail?.trim() || "";
    currentTableInitialQuery = huta;
    currentActiveView = "table";
    navigateToSection("view-tree");
  });

  window.addEventListener("tarombo:open-gen", (e: Event) => {
    const gen = Number((e as CustomEvent<number>).detail || 0);
    currentBranchFilter = "";
    currentMaxGenFilter = gen > 0 ? gen : undefined;
    const branchSelect = document.getElementById("master-branch-filter") as HTMLSelectElement | null;
    const genSelect = document.getElementById("master-gen-filter") as HTMLSelectElement | null;
    if (branchSelect) branchSelect.value = "";
    if (genSelect) genSelect.value = String(gen > 0 ? gen : 0);
    currentActiveView = "generation";
    navigateToSection("view-tree");
  });

  window.addEventListener("tarombo:data-source", (e: Event) => {
    const isLive = Boolean((e as CustomEvent<{ isLiveServer?: boolean }>).detail?.isLiveServer);
    const labelEl = document.getElementById("dash-data-source-label");
    const dotEl = document.getElementById("dash-data-source-dot");
    if (labelEl) labelEl.textContent = isLive ? "Server API Aktif" : "Arsip Lokal (Seed)";
    if (dotEl) dotEl.style.background = isLive ? "var(--accent-emerald)" : "var(--accent-gold)";
  });

  document.getElementById("btn-sync-data")?.addEventListener("click", async () => {
    const btnSync = document.getElementById("btn-sync-data") as HTMLButtonElement | null;
    if (btnSync) btnSync.disabled = true;
    invalidateTreeCache();
    try {
      const { isLiveServer } = await fetchGenealogyTreeData(true);
      await loadDashboardData(Boolean(localStorage.getItem("token") && localStorage.getItem("username")));
      showToast(isLiveServer ? "Data tersinkron dari Server API!" : "Mode offline: memuat arsip lokal (seed).", isLiveServer ? "success" : "info");
    } finally {
      if (btnSync) btnSync.disabled = false;
    }
  });

  window.addEventListener("tarombo:focus-member", (e: Event) => {
    const name = (e as CustomEvent<string>).detail?.trim();
    if (!name) return;
    currentActiveView = "tree";
    navigateToSection("view-tree");
    setTimeout(() => {
      const inputEl = document.getElementById("input-tree-search") as HTMLInputElement | null;
      if (inputEl) inputEl.value = name;
      const found = searchAndFocusMember(name);
      if (!found && (currentBranchFilter || currentMaxGenFilter || currentStatusFilter !== "all")) {
        currentBranchFilter = "";
        currentMaxGenFilter = undefined;
        currentStatusFilter = "all";
        const branchSel = document.getElementById("master-branch-filter") as HTMLSelectElement | null;
        const genSel = document.getElementById("master-gen-filter") as HTMLSelectElement | null;
        const statusSel = document.getElementById("master-status-filter") as HTMLSelectElement | null;
        if (branchSel) branchSel.value = "";
        if (genSel) genSel.value = "0";
        if (statusSel) statusSel.value = "all";
        switchTreeView("tree", "");
        setTimeout(() => {
          const retried = searchAndFocusMember(name);
          if (!retried) {
            showToast(`Tokoh "${name}" ndang tardapot di bagan saat ini.`, "info");
          }
        }, 350);
      } else if (!found) {
        showToast(`Tokoh "${name}" ndang tardapot di bagan saat ini.`, "info");
      }
    }, 280);
  });

  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement;
    const subBtn = target.closest(".btn-sub-view") as HTMLElement;
    if (subBtn) {
      const viewMode = subBtn.getAttribute("data-view") as "tree" | "list" | "generation" | "table";
      if (viewMode) {
        switchTreeView(viewMode, currentBranchFilter);
      }
      return;
    }

    const quickBranchBtn = target.closest(".ot-branch-quick-btn") as HTMLElement;
    if (quickBranchBtn) {
      const branch = quickBranchBtn.getAttribute("data-branch") || "";
      currentBranchFilter = branch;
      navigateToSection("view-tree");
    }
  });

  document.getElementById("btn-reset-tree-filters")?.addEventListener("click", () => {
    currentBranchFilter = "";
    currentMaxGenFilter = undefined;
    currentStatusFilter = "all";
    const branchSel = document.getElementById("master-branch-filter") as HTMLSelectElement | null;
    const genSel = document.getElementById("master-gen-filter") as HTMLSelectElement | null;
    const statusSel = document.getElementById("master-status-filter") as HTMLSelectElement | null;
    if (branchSel) branchSel.value = "";
    if (genSel) genSel.value = "0";
    if (statusSel) statusSel.value = "all";
    switchTreeView(currentActiveView, "");
    showToast("Filter bagan direset.", "info");
  });

  document.addEventListener("change", (e) => {
    const target = e.target as HTMLElement;
    if (target.id === "master-branch-filter") {
      const selected = (target as HTMLSelectElement).value;
      switchTreeView(currentActiveView, selected);
    } else if (target.id === "master-gen-filter") {
      const val = parseInt((target as HTMLSelectElement).value || "0", 10);
      currentMaxGenFilter = val > 0 ? val : undefined;
      switchTreeView(currentActiveView, currentBranchFilter);
    } else if (target.id === "master-status-filter") {
      const statusVal = (target as HTMLSelectElement).value as "all" | "alive" | "deceased";
      currentStatusFilter = statusVal === "alive" || statusVal === "deceased" ? statusVal : "all";
      switchTreeView(currentActiveView, currentBranchFilter);
    }
  });

  // Render awal: cek URL query param (?branch=...&view=...) sebelum default ke Landing Page
  const urlParams = new URLSearchParams(window.location.search);
  const qpBranch = urlParams.get("branch") || "";
  const qpView = urlParams.get("view") as "tree" | "list" | "generation" | "table" | null;
  const validViews = new Set(["tree", "list", "generation", "table"]);
  if (qpBranch || (qpView && validViews.has(qpView))) {
    currentBranchFilter = qpBranch;
    currentActiveView = qpView && validViews.has(qpView) ? qpView : "tree";
    navigateToSection("view-tree");
  } else {
    navigateToSection("view-dashboard");
  }

  // Pencarian Tokoh + Autocomplete Dropdown + Pintasan Keyboard '/'
  const inputSearch = document.getElementById("input-tree-search") as HTMLInputElement;
  const btnSearch = document.getElementById("btn-tree-search");
  const acDropdown = document.getElementById("ot-search-autocomplete");

  inputSearch?.setAttribute("aria-autocomplete", "list");
  inputSearch?.setAttribute("aria-controls", "ot-search-autocomplete");
  inputSearch?.setAttribute("aria-expanded", "false");
  acDropdown?.setAttribute("role", "listbox");

  const setAcOpen = (open: boolean) => {
    if (!acDropdown) return;
    acDropdown.style.display = open ? "flex" : "none";
    inputSearch?.setAttribute("aria-expanded", String(open));
  };

  const handleSearch = () => {
    const val = inputSearch?.value.trim();
    if (!val) return;
    setAcOpen(false);
    const found = searchAndFocusMember(val);
    if (!found) {
      showToast(`Tokoh "${val}" ndang tardapot (tidak ditemukan).`, "info");
    }
  };
  btnSearch?.addEventListener("click", handleSearch);
  document.getElementById("btn-search-prev")?.addEventListener("click", () => navigateSearchMatch(-1));
  document.getElementById("btn-search-next")?.addEventListener("click", () => navigateSearchMatch(1));
  inputSearch?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
    if (e.key === "Escape") {
      if (acDropdown && acDropdown.style.display !== "none") {
        e.preventDefault();
        e.stopPropagation();
      }
      setAcOpen(false);
    }
    if (e.key === "ArrowDown" && acDropdown && acDropdown.style.display !== "none") {
      const firstItem = acDropdown.querySelector(".ot-search-ac-item") as HTMLElement | null;
      if (firstItem) {
        e.preventDefault();
        firstItem.focus();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || currentSectionId !== "view-tree") return;
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target as HTMLElement)?.isContentEditable) return;
    e.preventDefault();
    inputSearch?.focus();
    inputSearch?.select();
  });

  type AcFlatNode = { fullName?: string; taromboName?: string; generationLevel?: number; generation?: number; originVillage?: string; children?: AcFlatNode[] };
  let acDebounceTimer: number | null = null;
  inputSearch?.addEventListener("input", () => {
    if (!acDropdown) return;
    if (acDebounceTimer !== null) window.clearTimeout(acDebounceTimer);
    const q = inputSearch.value.trim().toLowerCase();
    if (!q) {
      const matchNav = document.getElementById("ot-search-match-nav");
      if (matchNav) matchNav.style.display = "none";
    }
    if (q.length < 2) {
      setAcOpen(false);
      acDropdown.innerHTML = "";
      return;
    }
    acDebounceTimer = window.setTimeout(async () => {
      try {
        const { rootData } = await fetchGenealogyTreeData();
        const flat: AcFlatNode[] = [];
        const walk = (node: AcFlatNode) => {
          if (!node) return;
          flat.push(node);
          if (Array.isArray(node.children)) node.children.forEach(walk);
        };
        if (Array.isArray(rootData)) rootData.forEach(walk);
        else walk(rootData);

        const matches = flat
          .filter((n) => fuzzyBatakMatch(`${n.fullName || ""} ${n.taromboName || ""} ${n.originVillage || ""}`, q))
          .slice(0, 8);

        if (matches.length === 0) {
          setAcOpen(false);
          acDropdown.innerHTML = "";
          return;
        }

        acDropdown.innerHTML = matches
          .map((m) => {
            const name = m.fullName || m.taromboName || "-";
            const gen = m.generationLevel || m.generation || 1;
            const huta = m.originVillage || "Samosir";
            return `<button type="button" role="option" class="ot-search-ac-item" data-name="${escapeHtml(name)}">
            <span><strong>${escapeHtml(name)}</strong></span>
            <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono);">G${gen} · ${escapeHtml(huta)}</span>
          </button>`;
          })
          .join("");
        setAcOpen(true);
      } catch {
        setAcOpen(false);
      }
    }, 120);
  });

  const selectAcItem = (item: HTMLElement) => {
    if (!inputSearch) return;
    const chosen = item.getAttribute("data-name") || "";
    inputSearch.value = chosen;
    setAcOpen(false);
    handleSearch();
  };

  acDropdown?.addEventListener("mousedown", (e) => {
    const item = (e.target as HTMLElement).closest(".ot-search-ac-item") as HTMLElement | null;
    if (!item) return;
    e.preventDefault();
    selectAcItem(item);
  });

  acDropdown?.addEventListener("keydown", (e) => {
    const items = Array.from(acDropdown.querySelectorAll(".ot-search-ac-item")) as HTMLElement[];
    const current = (e.target as HTMLElement).closest(".ot-search-ac-item") as HTMLElement | null;
    if (!current || items.length === 0) return;
    const idx = items.indexOf(current);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (idx <= 0) inputSearch?.focus();
      else items[idx - 1]?.focus();
    } else if (e.key === "Enter") {
      e.preventDefault();
      selectAcItem(current);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setAcOpen(false);
      inputSearch?.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (acDropdown && !acDropdown.contains(e.target as Node) && e.target !== inputSearch) {
      setAcOpen(false);
    }
  });


  // TAHAP 2: SCROLL PROGRESS BAR & BACK TO TOP
  const mainColEl = document.querySelector(".ot-main-column") as HTMLElement | null;
  const scrollProgressEl = document.getElementById("ot-scroll-progress");
  const btnBackToTop = document.getElementById("btn-back-to-top");
  let mainScrollRaf = 0;
  mainColEl?.addEventListener("scroll", () => {
    if (mainScrollRaf) return;
    mainScrollRaf = requestAnimationFrame(() => {
      mainScrollRaf = 0;
      const st = mainColEl.scrollTop;
      const maxSt = mainColEl.scrollHeight - mainColEl.clientHeight;
      if (scrollProgressEl) {
        const pct = maxSt > 0 ? Math.min(100, Math.max(0, (st / maxSt) * 100)) : 0;
        scrollProgressEl.style.width = `${pct.toFixed(1)}%`;
      }
      btnBackToTop?.classList.toggle("show", st > 320);
    });
  }, { passive: true });
  btnBackToTop?.addEventListener("click", () => {
    mainColEl?.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });

  // TAHAP 2: BAGIKAN LINK, CETAK, & EKSPOR CSV
  const btnShareLink = document.getElementById("btn-copy-share-link");
  btnShareLink?.addEventListener("click", async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
      const orig = btnShareLink.textContent || "Bagikan";
      btnShareLink.textContent = "Tersalin ✓";
      setTimeout(() => { btnShareLink.textContent = orig; }, 2000);
      showToast("Tautan tarombo berhasil disalin ke clipboard!", "success");
    } catch {
      showToast("Salin URL dari address bar browser.", "info");
    }
  });

  document.getElementById("btn-print-view")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-export-csv")?.addEventListener("click", async () => {
    try {
      const { rootData } = await fetchGenealogyTreeData();
      type CsvNode = {
        id?: string | number;
        fullName?: string;
        taromboName?: string;
        generationLevel?: number;
        generation?: number;
        isAlive?: boolean;
        spouseInfo?: string;
        spouse?: string;
        originVillage?: string;
        origin?: string;
        status?: string;
        children?: CsvNode[];
      };
      const rows: Array<{ name: string; tarombo: string; gen: number; parent: string; spouse: string; origin: string; status: string }> = [];
      const findBranchNode = (node: CsvNode, branch: string): CsvNode | null => {
        if (!node) return null;
        const name = (node.fullName || node.taromboName || "").toLowerCase();
        if (name.includes(branch.toLowerCase())) return node;
        if (Array.isArray(node.children)) {
          for (const ch of node.children) {
            const found = findBranchNode(ch, branch);
            if (found) return found;
          }
        }
        return null;
      };
      const walk = (node: CsvNode, parentName: string) => {
        if (!node) return;
        const name = node.fullName || node.taromboName || "-";
        const gen = node.generationLevel || node.generation || 1;
        if (!currentMaxGenFilter || gen <= currentMaxGenFilter) {
          const matchStatus =
            currentStatusFilter === "all" ||
            (currentStatusFilter === "alive" ? Boolean(node.isAlive) : !node.isAlive);
          if (matchStatus) {
            rows.push({
              name,
              tarombo: node.taromboName || "-",
              gen,
              parent: parentName,
              spouse: node.spouseInfo || node.spouse || "-",
              origin: node.originVillage || node.origin || "Samosir",
              status: node.status || "APPROVED"
            });
          }
          if (Array.isArray(node.children)) {
            node.children.forEach((ch) => walk(ch, name));
          }
        }
      };
      let startNodes: CsvNode[] = Array.isArray(rootData) ? rootData : [rootData];
      if (currentBranchFilter) {
        for (const rn of startNodes) {
          const bNode = findBranchNode(rn, currentBranchFilter);
          if (bNode) {
            startNodes = [bNode];
            break;
          }
        }
      }
      startNodes.forEach((n) => walk(n, "Raja Sidabukke (Bona)"));
      const escCsv = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
      const header = ["No", "Nama Lengkap", "Goar Tarombo", "Sundut", "Amang / Pangkal", "Parripean", "Huta", "Status"].map(escCsv).join(",");
      const body = rows.map((r, idx) => [idx + 1, r.name, r.tarombo, `G${r.gen}`, r.parent, r.spouse, r.origin, r.status].map(escCsv).join(",")).join("\n");
      const blob = new Blob(["\uFEFF" + header + "\n" + body], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tarombo-sidabukke${currentBranchFilter ? `-${currentBranchFilter.toLowerCase().replace(/\s+/g, "-")}` : ""}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(`Berhasil ekspor ${rows.length} tokoh tu file CSV!`, "success");
    } catch {
      showToast("Gagal mengekspor data CSV.", "error");
    }
  });

  // TAHAP 2: KALKULATOR PARTUTURON / MARTUTUR (LCA KINSHIP)
  const modalPartuturon = document.getElementById("modal-partuturon");
  const selPersonA = document.getElementById("partuturon-person-a") as HTMLSelectElement | null;
  const selPersonB = document.getElementById("partuturon-person-b") as HTMLSelectElement | null;
  const partuturonResultBox = document.getElementById("partuturon-result-box");
  type KinNode = { id?: string | number; fullName?: string; taromboName?: string; generationLevel?: number; generation?: number; children?: KinNode[] };
  type KinFlat = { key: string; name: string; gen: number; path: Array<{ key: string; name: string; gen: number }> };
  let partuturonIndex: KinFlat[] = [];
  let lastPartuturonSummary = "";

  const describePartuturon = (dA: number, dB: number, nameA: string, nameB: string) => {
    if (dA === 0 && dB === 0) return { title: t("Diri Sandiri (Tokoh na Sarupa)", "Diri Sendiri (Tokoh yang Sama)"), desc: t(`${nameA} i ma tokoh na sarupa dohot ${nameB}.`, `${nameA} adalah tokoh yang sama dengan ${nameB}.`) };
    if (dA === 0) {
      if (dB === 1) return { title: "Amang / Inang -> Anak", desc: t(`${nameA} i ma Amang (Natoras) langsung ni ${nameB}.`, `${nameA} adalah Amang (Orangtua) langsung dari ${nameB}.`) };
      if (dB === 2) return { title: "Ompu -> Pahompu", desc: t(`${nameA} i ma Ompu ni ${nameB}.`, `${nameA} adalah Ompu (Kakek) dari ${nameB}.`) };
      return { title: t(`Ompu Parsadaan (Holang ${dB} Sundut)`, `Leluhur Utama (Jarak ${dB} Generasi)`), desc: t(`${nameA} i ma ompu parsadaan ${dB} sundut di ginjang ni ${nameB}.`, `${nameA} adalah leluhur langsung ${dB} generasi di atas ${nameB}.`) };
    }
    if (dB === 0) {
      if (dA === 1) return { title: "Anak -> Amang / Inang", desc: t(`${nameA} manjou ${nameB} songon Amang (Bapa).`, `${nameA} memanggil ${nameB} sebagai Amang (Ayah).`) };
      if (dA === 2) return { title: "Pahompu -> Ompu", desc: t(`${nameA} i ma Pahompu ni ${nameB}.`, `${nameA} adalah Pahompu (Cucu) dari ${nameB}.`) };
      return { title: t(`Pinompar (Holang ${dA} Sundut)`, `Keturunan (Jarak ${dA} Generasi)`), desc: t(`${nameA} i ma pinompar langsung ${dA} sundut di toru ni ${nameB}.`, `${nameA} adalah keturunan langsung ${dA} generasi di bawah ${nameB}.`) };
    }
    if (dA === 1 && dB === 1) return { title: "Haha / Anggi (Marhahamaranggi)", desc: t(`${nameA} dohot ${nameB} i ma haha-anggi (sada Amang).`, `${nameA} dan ${nameB} adalah saudara sekandung (satu Amang).`) };
    if (dA === dB) return { title: t("Haha / Anggi Sapomparan (Sundut Sarupa)", "Haha / Anggi Seketurunan (Generasi Sama)"), desc: t(`${nameA} dohot ${nameB} di sundut na sarupa (holang ${dA} sundut sian Ompu Parsadaan), jadi martutur Haha/Anggi.`, `${nameA} dan ${nameB} berada pada generasi yang sama (jarak ${dA} generasi dari leluhur), sehingga martutur Haha/Anggi.`) };
    if (dA < dB) {
      const diff = dB - dA;
      if (diff === 1) return { title: "Amangtua / Amanguda -> Anak", desc: t(`${nameA} sasundut di ginjang ni ${nameB} (martutur Amangtua/Amanguda).`, `${nameA} satu generasi di atas ${nameB} (martutur Amangtua/Amanguda).`) };
      return { title: t(`Ompu -> Pahompu (${diff} Sundut di ginjang)`, `Ompu -> Pahompu (${diff} Generasi di atas)`), desc: t(`${nameA} ${diff} sundut umtimbo sian ${nameB}.`, `${nameA} berada ${diff} generasi lebih tinggi dari ${nameB}.`) };
    }
    const diff = dA - dB;
    if (diff === 1) return { title: "Anak -> Amangtua / Amanguda", desc: t(`${nameA} manjou ${nameB} songon Amangtua/Amanguda (1 sundut di ginjang).`, `${nameA} memanggil ${nameB} sebagai Amangtua/Amanguda (1 generasi di atas).`) };
    return { title: t(`Pahompu -> Ompu (${diff} Sundut di toru)`, `Pahompu -> Ompu (${diff} Generasi di bawah)`), desc: t(`${nameA} ${diff} sundut di toru ni ${nameB}.`, `${nameA} berada ${diff} generasi di bawah ${nameB}.`) };
  };

  const renderPartuturonCalculation = () => {
    if (!selPersonA || !selPersonB || !partuturonResultBox) return;
    const a = partuturonIndex.find((x) => x.key === selPersonA.value);
    const b = partuturonIndex.find((x) => x.key === selPersonB.value);
    if (!a || !b) return;

    let lcaIdx = 0;
    const minLen = Math.min(a.path.length, b.path.length);
    for (let i = 0; i < minLen; i++) {
      if (a.path[i].key === b.path[i].key) lcaIdx = i;
      else break;
    }
    const lca = a.path[lcaIdx];
    const dA = a.path.length - 1 - lcaIdx;
    const dB = b.path.length - 1 - lcaIdx;
    const rel = describePartuturon(dA, dB, a.name, b.name);
    const fmtPath = (p: Array<{ name: string; gen: number }>) => p.slice(lcaIdx).map((n) => `<strong>${escapeHtml(n.name)}</strong> (G${n.gen})`).join(" &rsaquo; ");
    const fmtPlainPath = (p: Array<{ name: string; gen: number }>) => p.slice(lcaIdx).map((n) => `${n.name} (G${n.gen})`).join(" > ");

    lastPartuturonSummary = [
      `Partuturon: ${rel.title}`,
      rel.desc,
      `Ompu Parsadaan: ${lca.name} (Sundut G${lca.gen})`,
      `Jalur A (${dA} langkah): ${fmtPlainPath(a.path)}`,
      `Jalur B (${dB} langkah): ${fmtPlainPath(b.path)}`
    ].join("\n");

    partuturonResultBox.innerHTML = `
      <span class="ot-partuturon-badge">${escapeHtml(rel.title)}</span>
      <p style="margin: 0; font-size: 13px; color: var(--text-main); line-height: 1.55;">${escapeHtml(rel.desc)}</p>
      <div class="ot-lca-diagram" aria-label="Diagram titik temu leluhur">
        <span class="ot-lca-node">${escapeHtml(a.name)} (G${a.gen})</span>
        <span class="ot-lca-arrow">&rarr; ${dA} sundut &rarr;</span>
        <span class="ot-lca-node is-hub">${escapeHtml(lca.name)} (G${lca.gen})</span>
        <span class="ot-lca-arrow">&larr; ${dB} sundut &larr;</span>
        <span class="ot-lca-node">${escapeHtml(b.name)} (G${b.gen})</span>
      </div>
      <div class="ot-partuturon-paths">
        <div class="ot-partuturon-path"><div style="font-weight:600; color:var(--text-main); margin-bottom:4px;">Jalur A (${dA} langkah)</div>${fmtPath(a.path)}</div>
        <div class="ot-partuturon-path"><div style="font-weight:600; color:var(--text-main); margin-bottom:4px;">Jalur B (${dB} langkah)</div>${fmtPath(b.path)}</div>
      </div>
    `;
  };

  const filterAInput = document.getElementById("partuturon-filter-a") as HTMLInputElement | null;
  const filterBInput = document.getElementById("partuturon-filter-b") as HTMLInputElement | null;
  const applyPartuturonSelectFilter = (sel: HTMLSelectElement | null, query: string) => {
    if (!sel || partuturonIndex.length === 0) return;
    const q = query.trim().toLowerCase();
    const prevVal = sel.value;
    const filtered = partuturonIndex.filter((n) => !q || fuzzyBatakMatch(`${n.name} g${n.gen}`, q));
    sel.innerHTML = filtered.length > 0
      ? filtered.map((n) => `<option value="${escapeHtml(n.key)}">${escapeHtml(n.name)} (G${n.gen})</option>`).join("")
      : `<option value="">Ndang adong hasil...</option>`;
    if (filtered.some((n) => n.key === prevVal)) sel.value = prevVal;
    renderPartuturonCalculation();
  };
  filterAInput?.addEventListener("input", () => applyPartuturonSelectFilter(selPersonA, filterAInput.value));
  filterBInput?.addEventListener("input", () => applyPartuturonSelectFilter(selPersonB, filterBInput.value));

  const openPartuturonModal = async (preselectName?: string) => {
    if (!modalPartuturon || !selPersonA || !selPersonB) return;
    try {
      const { rootData } = await fetchGenealogyTreeData();
      partuturonIndex = [];
      let autoSeq = 0;
      const walk = (node: KinNode, lineage: Array<{ key: string; name: string; gen: number }>) => {
        if (!node) return;
        autoSeq += 1;
        const key = String(node.id ?? `k-${autoSeq}`);
        const name = node.fullName || node.taromboName || "-";
        const gen = node.generationLevel || node.generation || 1;
        const nextPath = [...lineage, { key, name, gen }];
        partuturonIndex.push({ key, name, gen, path: nextPath });
        if (Array.isArray(node.children)) node.children.forEach((ch) => walk(ch, nextPath));
      };
      if (Array.isArray(rootData)) rootData.forEach((rn) => walk(rn, []));
      else walk(rootData, []);

      if (filterAInput) filterAInput.value = "";
      if (filterBInput) filterBInput.value = "";
      const optsHtml = partuturonIndex
        .map((n) => `<option value="${escapeHtml(n.key)}">${escapeHtml(n.name)} (G${n.gen})</option>`)
        .join("");
      selPersonA.innerHTML = optsHtml;
      selPersonB.innerHTML = optsHtml;
      if (partuturonIndex.length > 2) {
        selPersonA.selectedIndex = 1;
        selPersonB.selectedIndex = 2;
      }
      if (preselectName && preselectName.trim() !== "") {
        const q = preselectName.trim().toLowerCase();
        const exactIdx = partuturonIndex.findIndex((n) => n.name.toLowerCase() === q);
        const resolvedIdx = exactIdx >= 0 ? exactIdx : partuturonIndex.findIndex((n) => n.name.toLowerCase().includes(q));
        if (resolvedIdx >= 0) {
          selPersonA.selectedIndex = resolvedIdx;
          if (selPersonB.selectedIndex === resolvedIdx && partuturonIndex.length > 1) {
            selPersonB.selectedIndex = resolvedIdx === 0 ? 1 : 0;
          }
        }
      }
      renderPartuturonCalculation();
      captureFocusBeforeOverlay();
      modalPartuturon.classList.add("show");
      modalPartuturon.setAttribute("aria-hidden", "false");
      animateModalEntrance(modalPartuturon.querySelector(".modal-box-animated"));
      setTimeout(() => (preselectName ? filterBInput || selPersonB : filterAInput || selPersonA).focus(), 40);
    } catch {
      showToast("Gagal memuat data tarombo untuk Partuturon.", "error");
    }
  };

  const closePartuturon = () => {
    if (!modalPartuturon?.classList.contains("show")) return;
    modalPartuturon.classList.remove("show");
    modalPartuturon.setAttribute("aria-hidden", "true");
    restoreFocusAfterOverlay();
  };

  document.getElementById("btn-open-partuturon")?.addEventListener("click", () => openPartuturonModal());
  window.addEventListener("tarombo:open-partuturon", (e: Event) => {
    openPartuturonModal((e as CustomEvent<string>).detail);
  });

  selPersonA?.addEventListener("change", renderPartuturonCalculation);
  selPersonB?.addEventListener("change", renderPartuturonCalculation);
  document.getElementById("btn-swap-partuturon")?.addEventListener("click", () => {
    if (!selPersonA || !selPersonB) return;
    const tmp = selPersonA.value;
    selPersonA.value = selPersonB.value;
    selPersonB.value = tmp;
    renderPartuturonCalculation();
  });
  const btnCopyPartuturon = document.getElementById("btn-copy-partuturon");
  btnCopyPartuturon?.addEventListener("click", async () => {
    if (!lastPartuturonSummary) return;
    try {
      await navigator.clipboard?.writeText(lastPartuturonSummary);
      const orig = btnCopyPartuturon.textContent || "Salin Hasil Partuturon";
      btnCopyPartuturon.textContent = "Tersalin ✓";
      setTimeout(() => { btnCopyPartuturon.textContent = orig; }, 2000);
      showToast("Hasil Partuturon berhasil disalin ke clipboard!", "success");
    } catch {
      showToast("Gagal menyalin hasil Partuturon.", "error");
    }
  });
  document.getElementById("btn-close-partuturon")?.addEventListener("click", closePartuturon);
  modalPartuturon?.addEventListener("click", (e) => {
    if (e.target === modalPartuturon) closePartuturon();
  });

  // TAHAP 3: MODAL PINTASAN KEYBOARD (?) & GLOBAL ESCAPE
  const modalShortcuts = document.getElementById("modal-shortcuts");
  const openShortcuts = () => {
    if (!modalShortcuts) return;
    captureFocusBeforeOverlay();
    modalShortcuts.classList.add("show");
    modalShortcuts.setAttribute("aria-hidden", "false");
    animateModalEntrance(modalShortcuts.querySelector(".modal-box-animated"));
    setTimeout(() => document.getElementById("btn-close-shortcuts")?.focus(), 40);
  };
  const closeShortcuts = () => {
    if (!modalShortcuts?.classList.contains("show")) return;
    modalShortcuts.classList.remove("show");
    modalShortcuts.setAttribute("aria-hidden", "true");
    restoreFocusAfterOverlay();
  };
  document.getElementById("btn-open-shortcuts")?.addEventListener("click", openShortcuts);
  document.getElementById("btn-close-shortcuts")?.addEventListener("click", closeShortcuts);
  modalShortcuts?.addEventListener("click", (e) => {
    if (e.target === modalShortcuts) closeShortcuts();
  });

  initCommandPalette({
    navigateToSection,
    toggleTheme: () => document.getElementById("btn-quick-theme")?.click(),
    openPartuturon: () => openPartuturonModal(),
    openShortcuts,
    focusMember: (name: string) => window.dispatchEvent(new CustomEvent("tarombo:focus-member", { detail: name }))
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      const activeOverlayId = [
        "modal-command-palette",
        "modal-add-member",
        "modal-member-detail",
        "modal-gallery-preview",
        "modal-upload-gallery",
        "modal-partuturon",
        "modal-shortcuts",
        "modal-meeting-role",
        "modal-auth",
        "ot-mobile-drawer"
      ].find((id) => document.getElementById(id)?.classList.contains("show"));
      if (activeOverlayId) {
        trapFocusInContainer(document.getElementById(activeOverlayId), e);
      }
      return;
    }
    if (e.key === "?") {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target as HTMLElement)?.isContentEditable) return;
      e.preventDefault();
      if (modalShortcuts?.classList.contains("show")) closeShortcuts();
      else openShortcuts();
      return;
    }
    if (e.key === "Escape") {
      if (pillDropdown) pillDropdown.style.display = "none";
      btnPillUser?.setAttribute("aria-expanded", "false");
      const langMenu = document.getElementById("lang-dropdown-menu");
      if (langMenu) langMenu.style.display = "none";
      document.getElementById("btn-lang-dropdown")?.setAttribute("aria-expanded", "false");
      closeActiveMemberModals();
      closeDrawer();
      let closedOverlay = false;
      ["modal-command-palette", "modal-partuturon", "modal-upload-gallery", "modal-gallery-preview", "modal-auth", "modal-meeting-role", "modal-shortcuts"].forEach((id) => {
        const m = document.getElementById(id);
        if (m?.classList.contains("show")) {
          m.classList.remove("show");
          m.setAttribute("aria-hidden", "true");
          closedOverlay = true;
        }
      });
      if (closedOverlay) restoreFocusAfterOverlay();
    }
  });

  // 4. SUBMIT FORM USULAN KOREKSI DATA SILSILAH
  const formEdit = document.getElementById("form-edit-member") as HTMLFormElement;
  const viewMode = document.getElementById("detail-view-mode");

  window.addEventListener("tarombo:proposals-updated", () => {
    const isAdm = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
    renderPendingProposals(isAdm);
  });

  window.addEventListener("tarombo:tree-updated", () => {
    const isUserLoggedIn = Boolean(localStorage.getItem("token") && localStorage.getItem("username"));
    if (isUserLoggedIn) loadDashboardData(true);
  });

  formEdit?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = formEdit.querySelector('button[type="submit"]') as HTMLButtonElement | null;
    if (submitBtn) submitBtn.disabled = true;

    const personId = (document.getElementById("edit-member-id") as HTMLInputElement).value.trim();
    const personName = (document.getElementById("detail-name") as HTMLElement).innerText.trim();
    const spouse = (document.getElementById("edit-spouse") as HTMLInputElement).value.trim();
    const origin = (document.getElementById("edit-origin") as HTMLInputElement).value.trim();
    const notes = (document.getElementById("edit-notes") as HTMLTextAreaElement).value.trim();
    const proposer = (document.getElementById("edit-proposer") as HTMLInputElement)?.value.trim() || (currentUsername || "Tamu Pomparan");

    const authHeaders = getAuthHeaders();
    const payload = {
      personId: personId || undefined,
      proposedName: personName,
      proposedNotes: JSON.stringify({ type: "edit", personId, spouse, origin, notes, proposer }),
      reason: `[Pengusul: ${proposer}] [Tokoh ID: ${personId}] Parripean: ${spouse || "-"} | Huta: ${origin || "-"} | Catatan: ${notes || "-"}`
    };

    const queueProposalLocally = () => {
      const pending = readJsonArrayStorage("tarombo_pending_proposals");
      pending.unshift({
        id: `prop-${Date.now()}`,
        time: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
        name: personName,
        desc: notes || `Koreksi parripean: ${spouse || "-"} · Huta: ${origin || "-"}`,
        proposer,
        type: "edit",
        status: "pending"
      });
      localStorage.setItem("tarombo_pending_proposals", JSON.stringify(pending));
      const isAdm = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
      renderPendingProposals(isAdm);
    };

    if (!authHeaders.Authorization) {
      queueProposalLocally();
      showToast("Usulan paturehon disimpan di antrean lokal (Mode Offline).", "info");
      formEdit.reset();
      formEdit.style.display = "none";
      if (viewMode) viewMode.style.display = "block";
      if (submitBtn) submitBtn.disabled = false;
      return;
    }

    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/claims`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify(payload)
      }, 2000);

      if (res.ok) {
        const isAdm = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
        await renderPendingProposals(isAdm);
        showToast("Mauliate! Usulan paturehon data nunga dikirim tu Admin.", "success");
        formEdit.reset();
        formEdit.style.display = "none";
        if (viewMode) viewMode.style.display = "block";
      } else {
        const errData = await res.json().catch(() => ({}));
        showToast(errData.message || "Gagal mengirim usulan paturehon data.", "error");
      }
    } catch {
      queueProposalLocally();
      showToast("Usulan disimpan lokal tu verifikasi Admin.", "success");
      formEdit.reset();
      formEdit.style.display = "none";
      if (viewMode) viewMode.style.display = "block";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  // 5. PENGATURAN PROFIL & AKUN
  const formUserSettings = document.getElementById("form-user-settings") as HTMLFormElement;
  formUserSettings?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fullName = (document.getElementById("set-fullname") as HTMLInputElement).value.trim();
    const phone = (document.getElementById("set-phone") as HTMLInputElement).value.trim();
    const passOld = (document.getElementById("set-password-old") as HTMLInputElement | null)?.value || "";
    const passNew = (document.getElementById("set-password-new") as HTMLInputElement).value;
    const passConfirm = (document.getElementById("set-password-confirm") as HTMLInputElement).value;

    if (passNew && passNew !== passConfirm) {
      showToast("Konfirmasi kata sandi baru tidak cocok.", "error");
      return;
    }
    if (passNew && !passOld) {
      showToast("Masukkan sandi lama untuk mengubah kata sandi.", "error");
      return;
    }

    const syncProfileUi = () => {
      const displayName = fullName || currentUsername;
      localStorage.setItem("full_name", displayName);
      localStorage.setItem("user_phone", phone);
      if (pillUserName) pillUserName.innerText = displayName;
      if (dropdownInfoName) dropdownInfoName.innerText = displayName;
      if (pillAvatar && displayName) pillAvatar.innerText = displayName.charAt(0).toUpperCase();
    };

    const authHeaders = getAuthHeaders();
    if (!authHeaders.Authorization) {
      syncProfileUi();
      showToast("Perubahan profil disimpan lokal (Mode Offline).", "info");
      return;
    }

    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify({ fullName, phone })
      }, 2000);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        showToast(errData.message || "Gagal memperbarui profil.", "error");
        return;
      }

      const profileJson = await res.json().catch(() => ({}));
      if (profileJson?.token) {
        localStorage.setItem("token", profileJson.token);
      }

      if (passNew) {
        const passRes = await fetchWithTimeout(`${API_BASE_URL}/api/auth/password`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            ...authHeaders
          },
          body: JSON.stringify({ oldPassword: passOld, newPassword: passNew })
        }, 2000);
        if (!passRes.ok) {
          const errData = await passRes.json().catch(() => ({}));
          showToast(errData.message || "Gagal mengubah kata sandi.", "error");
          return;
        }
      }

      syncProfileUi();
      showToast("Profil dan preferensi akun berhasil diperbarui.", "success");
      const elOld = document.getElementById("set-password-old") as HTMLInputElement | null;
      if (elOld) elOld.value = "";
      (document.getElementById("set-password-new") as HTMLInputElement).value = "";
      (document.getElementById("set-password-confirm") as HTMLInputElement).value = "";
    } catch {
      syncProfileUi();
      showToast("Profil disimpan secara offline.", "info");
    }
  });

  // 6. PENGATURAN TEMA & BAHASA
  const selectTheme = document.getElementById("select-theme") as HTMLSelectElement;
  const selectLang = document.getElementById("select-lang") as HTMLSelectElement;
  const btnQuickTheme = document.getElementById("btn-quick-theme");
  const themeIcon = document.getElementById("ot-theme-icon");

  const sunSvg = `<svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  const moonSvg = `<svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  const applyTheme = (theme: string) => {
    const resolved = theme === "dark" ? "dark" : "normal";
    document.body.setAttribute("data-theme", resolved);
    localStorage.setItem("tarombo_theme", resolved);
    if (selectTheme) selectTheme.value = resolved;
    if (themeIcon) themeIcon.innerHTML = resolved === "dark" ? moonSvg : sunSvg;
    btnQuickTheme?.setAttribute("aria-pressed", String(resolved === "dark"));
  };

  applyTheme(localStorage.getItem("tarombo_theme") || "normal");

  if (selectTheme) {
    selectTheme.addEventListener("change", () => applyTheme(selectTheme.value));
  }

  btnQuickTheme?.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme") || "normal";
    applyTheme(current === "dark" ? "normal" : "dark");
  });

  const selectA11y = document.getElementById("select-accessibility-mode") as HTMLSelectElement | null;
  const applyA11yMode = (mode: string) => {
    const resolved = mode === "elder" ? "elder" : "normal";
    document.body.setAttribute("data-a11y", resolved);
    localStorage.setItem("tarombo_a11y", resolved);
    if (selectA11y) selectA11y.value = resolved;
  };
  applyA11yMode(localStorage.getItem("tarombo_a11y") || "normal");
  selectA11y?.addEventListener("change", () => applyA11yMode(selectA11y.value));

  const btnRefreshCache = document.getElementById("btn-refresh-tree-cache") as HTMLButtonElement | null;
  btnRefreshCache?.addEventListener("click", async () => {
    if (btnRefreshCache) btnRefreshCache.disabled = true;
    invalidateTreeCache();
    try {
      const { isLiveServer } = await fetchGenealogyTreeData(true);
      showToast(
        isLiveServer
          ? "Cache tarombo disegarkan langsung dari server aktif!"
          : "Cache tarombo disegarkan dari arsip lokal (Mode Offline).",
        "success"
      );
    } catch {
      showToast("Gagal menyegarkan data tarombo.", "error");
    } finally {
      if (btnRefreshCache) btnRefreshCache.disabled = false;
    }
  });

  document.getElementById("btn-export-local-backup")?.addEventListener("click", async () => {
    try {
      const { rootData } = await fetchGenealogyTreeData();
      const backupPayload = {
        exportedAt: new Date().toISOString(),
        app: "Tarombo Raja Sidabukke",
        gallery: readJsonArrayStorage("tarombo_gallery_items"),
        proposals: readJsonArrayStorage("tarombo_pending_proposals"),
        genealogy: rootData
      };
      const blob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: "application/json;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tarombo-sidabukke-backup.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Cadangan JSON tarombo berhasil diunduh!", "success");
    } catch {
      showToast("Gagal mengekspor cadangan JSON.", "error");
    }
  });

  const inputImportBackup = document.getElementById("input-import-local-backup") as HTMLInputElement | null;
  document.getElementById("btn-import-local-backup")?.addEventListener("click", () => {
    inputImportBackup?.click();
  });
  inputImportBackup?.addEventListener("change", async () => {
    const file = inputImportBackup.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const parsed = JSON.parse(raw);
      let galCount = 0;
      let propCount = 0;
      if (Array.isArray(parsed?.gallery)) {
        localStorage.setItem("tarombo_gallery_items", JSON.stringify(parsed.gallery));
        galCount = parsed.gallery.length;
      }
      if (Array.isArray(parsed?.proposals)) {
        localStorage.setItem("tarombo_pending_proposals", JSON.stringify(parsed.proposals));
        propCount = parsed.proposals.length;
      }
      renderGalleryItems();
      renderDashboardGalleryMini();
      const isAdm = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
      await renderPendingProposals(isAdm);
      showToast(`Cadangan dipulihkan: ${galCount} arsip galeri & ${propCount} usulan.`, "success");
    } catch {
      showToast("File cadangan JSON tidak valid.", "error");
    } finally {
      inputImportBackup.value = "";
    }
  });

  const btnLangDropdown = document.getElementById("btn-lang-dropdown");
  const langDropdownMenu = document.getElementById("lang-dropdown-menu");
  const langBadge = document.getElementById("ot-lang-badge");

  const applyLanguage = (lang: string) => {
    const resolved: AppLang = lang === "id" ? "id" : "batak";
    localStorage.setItem("tarombo_lang", resolved);
    if (selectLang) selectLang.value = resolved;
    if (langBadge) langBadge.textContent = resolved === "id" ? "ID" : "BATAK";
    document.querySelectorAll(".ot-lang-option").forEach((opt) => {
      const isMatch = opt.getAttribute("data-lang") === resolved;
      opt.classList.toggle("active", isMatch);
      opt.setAttribute("aria-pressed", String(isMatch));
    });
    applyLanguageTranslations(resolved);
    if (breadcrumbEl) {
      breadcrumbEl.textContent = breadcrumbLabels[resolved][currentSectionId] || breadcrumbLabels[resolved]["view-tree"];
    }
    const meta = viewBannerMeta[resolved][currentActiveView];
    if (meta && currentSectionId === "view-tree") {
      const elSubtag = document.getElementById("master-banner-subtag");
      const elTitle = document.getElementById("master-banner-title");
      const elDesc = document.getElementById("master-banner-desc");
      if (elSubtag) elSubtag.textContent = meta.subtag;
      if (elTitle) elTitle.innerHTML = escapeHtml(meta.title).replace(/Sidabukke/g, '<span class="ot-sidabukke-red">Sidabukke</span>');
      if (elDesc) elDesc.textContent = meta.desc;
    }
    requestAnimationFrame(() => moveNavIndicator());
    document.fonts?.ready?.then(() => moveNavIndicator());
  };

  applyLanguage(localStorage.getItem("tarombo_lang") || "batak");

  btnLangDropdown?.setAttribute("aria-expanded", "false");
  btnLangDropdown?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!langDropdownMenu) return;
    const isOpen = langDropdownMenu.style.display === "flex";
    langDropdownMenu.style.display = isOpen ? "none" : "flex";
    btnLangDropdown.setAttribute("aria-expanded", String(!isOpen));
    if (!isOpen && !prefersReducedMotion()) {
      gsap.fromTo(langDropdownMenu, { opacity: 0, y: -6, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out", clearProps: "transform" });
    }
  });

  document.querySelectorAll(".ot-lang-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.getAttribute("data-lang") || "batak");
      if (langDropdownMenu) langDropdownMenu.style.display = "none";
      btnLangDropdown?.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (langDropdownMenu && !langDropdownMenu.contains(e.target as Node)) {
      langDropdownMenu.style.display = "none";
      btnLangDropdown?.setAttribute("aria-expanded", "false");
    }
  });

  if (selectLang) {
    selectLang.addEventListener("change", () => applyLanguage(selectLang.value));
  }

  // 7. MODAL AUTH (LOGIN & REGISTER — OVERTHINKER WEB UI ENGINEER)
  const tabBtnLogin = document.getElementById("tab-btn-login");
  const tabBtnRegister = document.getElementById("tab-btn-register");
  const formAuth = document.getElementById("form-auth") as HTMLFormElement;
  const formRegister = document.getElementById("form-register") as HTMLFormElement;
  const btnCloseAuth = document.getElementById("btn-close-auth");
  const btnSubmitLogin = document.getElementById("btn-submit-login") as HTMLButtonElement;
  const btnSubmitRegister = document.getElementById("btn-submit-register") as HTMLButtonElement;

  const wirePasswordToggle = (btnId: string, inputId: string) => {
    const btn = document.getElementById(btnId);
    const input = document.getElementById(inputId) as HTMLInputElement;
    btn?.addEventListener("click", () => {
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
    });
  };
  wirePasswordToggle("btn-toggle-auth-pass", "auth-password");
  wirePasswordToggle("btn-toggle-reg-pass", "reg-password");

  const showAuthError = (msg: string) => {
    if (!authErrorBox) return;
    authErrorBox.textContent = msg;
    authErrorBox.style.display = "block";
  };

  const clearAuthError = () => {
    if (!authErrorBox) return;
    authErrorBox.style.display = "none";
    authErrorBox.textContent = "";
  };

  tabBtnLogin?.addEventListener("click", () => {
    clearAuthError();
    tabBtnLogin.classList.add("active");
    tabBtnRegister?.classList.remove("active");
    if (formAuth) formAuth.style.display = "flex";
    if (formRegister) formRegister.style.display = "none";
  });

  tabBtnRegister?.addEventListener("click", () => {
    clearAuthError();
    tabBtnRegister.classList.add("active");
    tabBtnLogin?.classList.remove("active");
    if (formAuth) formAuth.style.display = "none";
    if (formRegister) formRegister.style.display = "flex";
  });

  const closeAuth = () => {
    if (!modalAuth?.classList.contains("show")) return;
    modalAuth.classList.remove("show");
    modalAuth.setAttribute("aria-hidden", "true");
    restoreFocusAfterOverlay();
  };

  btnCloseAuth?.addEventListener("click", closeAuth);
  modalAuth?.addEventListener("click", (e) => {
    if (e.target === modalAuth) closeAuth();
  });

  const hashPasswordSha256 = async (plain: string): Promise<string> => {
    try {
      if (window.crypto?.subtle) {
        const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(plain));
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      }
    } catch {
      // Fallback jika crypto.subtle tidak tersedia
    }
    const bytes = new TextEncoder().encode(plain);
    let bin = "";
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return `legacy:${btoa(bin)}`;
  };

  formAuth?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAuthError();
    const identifier = (document.getElementById("auth-identifier") as HTMLInputElement).value.trim();
    const password = (document.getElementById("auth-password") as HTMLInputElement).value;

    if (!identifier || !password) {
      showAuthError("Isi username/WhatsApp dan kata sandi.");
      return;
    }

    if (btnSubmitLogin) {
      btnSubmitLogin.disabled = true;
      btnSubmitLogin.textContent = "Memverifikasi...";
    }

    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password })
      }, 2000);
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const uname = data.user?.username || identifier;
        const fname = data.user?.fullName || uname;
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", uname);
        localStorage.setItem("full_name", fname);
        localStorage.setItem("role", data.user?.role || "Anggota Pomparan");
        const phoneVal = data.user?.phone || data.user?.contact;
        if (phoneVal) localStorage.setItem("user_phone", phoneVal);

        showToast("Horas! Marhasil bongot tu akun.", "success");
        closeAuth();
        setTimeout(() => window.location.reload(), 400);
      } else {
        showAuthError(data.message || "Username manang kata sandi ndang sintong.");
      }
    } catch {
      const idLower = identifier.toLowerCase();
      const passHash = await hashPasswordSha256(password);
      const localUsers = readJsonArrayStorage<{ username: string; fullName: string; passwordHash?: string; password?: string; phone?: string; role?: string }>("tarombo_local_users");
      const seededMatches =
        ((idLower === "admin_tarombo" || idLower === "admin@sidabukke.org") && password === "Sidabukke2026!")
          ? { username: "admin_tarombo", fullName: "Admin Tarombo", role: "ADMIN · Pengurus Parsadaan", phone: "081234567890" }
          : ((idLower === "keluarga_sidabukke" || idLower === "keluarga@sidabukke.org") && password === "Sidabukke2026!")
            ? { username: "keluarga_sidabukke", fullName: "Keluarga Sidabukke", role: "MEMBER · Ruas Pomparan", phone: "081298765432" }
            : null;
      const localMatch = localUsers.find(
        (u) =>
          (u.username.toLowerCase() === idLower || (u.phone && u.phone.toLowerCase() === idLower)) &&
          ((u.passwordHash && u.passwordHash === passHash) || (!u.passwordHash && u.password === password))
      );

      if (seededMatches || localMatch) {
        const matched = seededMatches || {
          username: localMatch!.username,
          fullName: localMatch!.fullName || localMatch!.username,
          role: localMatch!.role || "MEMBER · Ruas Pomparan",
          phone: localMatch!.phone || ""
        };
        localStorage.setItem("token", "offline-demo-token");
        localStorage.setItem("username", matched.username);
        localStorage.setItem("full_name", matched.fullName);
        localStorage.setItem("role", matched.role);
        if (matched.phone) localStorage.setItem("user_phone", matched.phone);
        showToast("Horas! Marhasil bongot (Mode Arsip Offline).", "success");
        closeAuth();
        setTimeout(() => window.location.reload(), 400);
      } else {
        showAuthError("Server offline & username/kata sandi ndang sintong (pakai admin_tarombo / Sidabukke2026!).");
      }
    } finally {
      if (btnSubmitLogin) {
        btnSubmitLogin.disabled = false;
        btnSubmitLogin.textContent = "Mambongoti Akun";
      }
    }
  });

  formRegister?.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearAuthError();
    const fullName = (document.getElementById("reg-fullname") as HTMLInputElement).value.trim();
    const username = (document.getElementById("reg-username") as HTMLInputElement).value.trim();
    const phone = (document.getElementById("reg-phone") as HTMLInputElement).value.trim();
    const password = (document.getElementById("reg-password") as HTMLInputElement).value;
    const inviteToken = (document.getElementById("reg-token") as HTMLInputElement | null)?.value.trim() || "";

    if (fullName.length < 2) {
      showAuthError("Nama lengkap minimal 2 karakter.");
      return;
    }
    if (username.length < 3) {
      showAuthError("Username minimal 3 karakter.");
      return;
    }
    if (phone.length < 9) {
      showAuthError("Nomor WhatsApp minimal 9 digit.");
      return;
    }
    if (password.length < 6) {
      showAuthError("Kata sandi minimal 6 karakter.");
      return;
    }

    if (btnSubmitRegister) {
      btnSubmitRegister.disabled = true;
      btnSubmitRegister.textContent = "Mendaftarkan...";
    }

    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, username, password, phone, ...(inviteToken ? { inviteToken } : {}) })
      }, 2000);
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        showToast("Akun marhasil dibahen! Silakan bongot.", "success");
        formRegister.reset();
        tabBtnLogin?.click();
      } else {
        showAuthError(data.message || "Pendaftaran gagal. Pareso muse data muna.");
      }
    } catch {
      const assignedRole = "MEMBER · Ruas Pomparan";
      if (inviteToken) {
        showAuthError(t("Token undangan holan boi diverifikasi tingki server aktif (online).", "Token undangan hanya dapat diverifikasi saat server online."));
        return;
      }

      const localUsers = readJsonArrayStorage<{ username: string; fullName: string; passwordHash?: string; password?: string; phone?: string; role?: string; pendingSync?: boolean }>("tarombo_local_users");
      const unameLower = username.toLowerCase();
      const seededReserved = new Set(["admin_tarombo", "keluarga_sidabukke", "admin@sidabukke.org", "keluarga@sidabukke.org"]);
      const seededPhones = new Set(["081234567890", "081298765432"]);
      const isDuplicate =
        seededReserved.has(unameLower) ||
        seededPhones.has(phone) ||
        localUsers.some((u) => u.username.toLowerCase() === unameLower || (phone && u.phone === phone));
      if (isDuplicate) {
        showAuthError("Username manang nomor WhatsApp nunga terdaftar.");
        return;
      }
      const passwordHash = await hashPasswordSha256(password);
      localUsers.push({ username, fullName, passwordHash, phone, role: assignedRole, pendingSync: true });
      localStorage.setItem("tarombo_local_users", JSON.stringify(localUsers));
      showToast(`Akun terdaftar lokal (${assignedRole}). Catatan: belum tersinkron ke server.`, "info");
      formRegister.reset();
      tabBtnLogin?.click();
    } finally {
      if (btnSubmitRegister) {
        btnSubmitRegister.disabled = false;
        btnSubmitRegister.textContent = "Pajongjong Akun";
      }
    }
  });
});

// 8. GALERI & NASKAH + VERIFIKASI ADMIN + DASHBOARD ROLE/TOKEN & SEED FALLBACK
interface GalleryItem {
  id: string;
  category: string;
  title: string;
  person: string;
  year: string;
  author: string;
  imageUrl: string;
}

interface PendingProposal {
  id: string;
  time: string;
  name: string;
  desc: string;
  proposer: string;
  status: "pending" | "approved" | "rejected";
  fromApi?: boolean;
  type?: "add" | "edit";
  parentId?: string;
  fullName?: string;
  taromboName?: string;
  generationLevel?: number;
  gender?: "MALE" | "FEMALE";
  isAlive?: boolean;
  spouseInfo?: string;
  originVillage?: string;
}

const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1982",
    category: "Prasasti & Tugu",
    title: "Prasasti Pamasu-masuon Tugu 1982",
    person: "Pomparan Tugu Raja Sidabukke",
    year: "1982 · Tomok, Samosir",
    author: "Pengurus Tugu",
    imageUrl: "./samosir-heritage.svg"
  },
  {
    id: "gal-1950",
    category: "Naskah Parpadanan",
    title: "Naskah Parpadanan Pomparan 1950",
    person: "Raja Sinalin & Tolu Ompu",
    year: "1950 · Sangkal Sibatubatu",
    author: "Arsip Parsadaan",
    imageUrl: "./ulos-gorga-heritage.svg"
  }
];

let galleryModalsWired = false;
let uploadedImageDataUrl = "";
let isReadingGalleryFile = false;

function sanitizeImageUrl(url: string): string {
  const trimmed = (url || "").trim();
  if (
    trimmed.startsWith("./") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:image/")
  ) {
    return escapeHtml(trimmed);
  }
  return "./samosir-heritage.svg";
}

function getStoredGallery(): GalleryItem[] {
  try {
    const raw = localStorage.getItem("tarombo_gallery_items");
    if (!raw) return DEFAULT_GALLERY_ITEMS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_GALLERY_ITEMS;
  } catch {
    return DEFAULT_GALLERY_ITEMS;
  }
}

let galleryViewMode: "grid" | "table" = "grid";
let galleryFilterCategory = "all";
let gallerySearchQuery = "";
let galleryToolbarWired = false;

function compressImageFile(file: File, maxDim = 960, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round((img.width || maxDim) * scale));
        const h = Math.max(1, Math.round((img.height || maxDim) * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result || ""));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed || String(reader.result || ""));
      };
      img.onerror = () => reject(new Error("Invalid image"));
      img.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Read error"));
    reader.readAsDataURL(file);
  });
}

function renderGalleryItems() {
  const gridHost = document.getElementById("gallery-grid-container");
  const tableCard = document.getElementById("gallery-table-card");
  const tbody = document.getElementById("table-archive-body");
  if (!tbody && !gridHost) return;

  if (!galleryToolbarWired) {
    galleryToolbarWired = true;
    document.getElementById("gal-filter-category")?.addEventListener("change", (e) => {
      galleryFilterCategory = (e.target as HTMLSelectElement).value || "all";
      renderGalleryItems();
    });
    document.getElementById("gal-search-input")?.addEventListener("input", (e) => {
      gallerySearchQuery = (e.target as HTMLInputElement).value.trim().toLowerCase();
      renderGalleryItems();
    });
    document.querySelectorAll("#gal-view-mode-group .btn-gal-mode").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
      btn.addEventListener("click", () => {
        document.querySelectorAll("#gal-view-mode-group .btn-gal-mode").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        galleryViewMode = (btn.getAttribute("data-gal-mode") as "grid" | "table") || "grid";
        renderGalleryItems();
      });
    });
  }

  const allItems = getStoredGallery();
  const items = allItems.filter((item) => {
    const matchCat = galleryFilterCategory === "all" || item.category === galleryFilterCategory;
    const matchQ =
      !gallerySearchQuery ||
      item.title.toLowerCase().includes(gallerySearchQuery) ||
      item.person.toLowerCase().includes(gallerySearchQuery) ||
      item.year.toLowerCase().includes(gallerySearchQuery);
    return matchCat && matchQ;
  });

  const countEl = document.getElementById("ot-gallery-count");
  if (countEl) {
    countEl.textContent = `${items.length} / ${allItems.length} Arsip`;
  }

  const lang = localStorage.getItem("tarombo_lang") === "id" ? "id" : "batak";
  const viewText = lang === "id" ? "Lihat" : "Bereng";

  if (gridHost && tableCard) {
    gridHost.style.display = galleryViewMode === "grid" ? "grid" : "none";
    tableCard.style.display = galleryViewMode === "table" ? "block" : "none";
  }

  if (gridHost) {
    gridHost.innerHTML =
      items.length === 0
        ? `<div style="grid-column: 1 / -1; text-align: center; padding: 36px 16px; color: var(--text-muted); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;"><span>Ndang adong arsip galeri na hombar tu filter.</span><button type="button" class="ot-btn-secondary btn-gal-reset-filter" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button></div>`
        : items
            .map(
              (item) => `
              <article class="ot-gallery-card dashboard-card-hover">
                <div class="ot-gallery-thumb-wrap">
                  <img src="${sanitizeImageUrl(item.imageUrl)}" alt="${escapeHtml(item.title)}" loading="lazy" />
                  <span class="ot-gallery-cat-badge">${escapeHtml(item.category)}</span>
                </div>
                <div class="ot-gallery-card-body">
                  <h4>${escapeHtml(item.title)}</h4>
                  <p class="ot-gallery-meta">${escapeHtml(item.person)} · ${escapeHtml(item.year || "Samosir")}</p>
                  <div class="ot-gallery-card-foot">
                    <span style="font-size: 11px; color: var(--text-muted);">${escapeHtml(item.author)}</span>
                    <div style="display: flex; gap: 6px;">
                      <button class="ot-btn-secondary btn-gal-preview" data-gal-id="${escapeHtml(item.id)}" type="button" style="height: 28px; padding: 0 10px; font-size: 11px;">${viewText}</button>
                      <button class="ot-btn-ghost btn-gal-delete" data-gal-id="${escapeHtml(item.id)}" type="button" style="height: 28px; padding: 0 8px; font-size: 11px; color: var(--accent-red);" title="Hapus arsip">&times;</button>
                    </div>
                  </div>
                </div>
              </article>`
            )
            .join("");
  }

  if (tbody) {
    tbody.innerHTML =
      items.length === 0
        ? `<tr><td colspan="6" style="text-align: center; padding: 28px; color: var(--text-muted);"><div style="display: flex; flex-direction: column; align-items: center; gap: 10px;"><span>Ndang adong arsip galeri na hombar tu filter.</span><button type="button" class="ot-btn-secondary btn-gal-reset-filter" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button></div></td></tr>`
        : items
            .map(
              (item, idx) => `
              <tr class="dashboard-row-hover">
                <td style="font-family: var(--font-mono);">${idx + 1}</td>
                <td>
                  <img src="${sanitizeImageUrl(item.imageUrl)}" alt="${escapeHtml(item.title)}" style="width: 60px; height: 42px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color); display: block;" />
                </td>
                <td>
                  <strong style="color: var(--text-main);">${escapeHtml(item.title)}</strong><br>
                  <span style="color: var(--accent-red); font-size: 11px; font-weight: 600;">${escapeHtml(item.category)}</span>
                  <span style="color: var(--text-muted); font-size: 11px;"> · ${escapeHtml(item.year || "Samosir")}</span>
                </td>
                <td>${escapeHtml(item.person)}</td>
                <td>${escapeHtml(item.author)}</td>
                <td style="text-align: right; white-space: nowrap;">
                  <button class="ot-btn-secondary btn-gal-preview" data-gal-id="${escapeHtml(item.id)}" type="button" style="height: 30px; padding: 0 10px; font-size: 11.5px;">${viewText}</button>
                  <button class="ot-btn-ghost btn-gal-delete" data-gal-id="${escapeHtml(item.id)}" type="button" style="height: 30px; padding: 0 8px; font-size: 12px; color: var(--accent-red);" title="Hapus arsip">&times;</button>
                </td>
              </tr>`
            )
            .join("");
  }

  document.querySelectorAll(".btn-gal-reset-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryFilterCategory = "all";
      gallerySearchQuery = "";
      const catEl = document.getElementById("gal-filter-category") as HTMLSelectElement | null;
      const searchEl = document.getElementById("gal-search-input") as HTMLInputElement | null;
      if (catEl) catEl.value = "all";
      if (searchEl) searchEl.value = "";
      renderGalleryItems();
    });
  });
}

function ensureGalleryModalsWired() {
  if (galleryModalsWired) return;
  galleryModalsWired = true;

  const modalUpload = document.getElementById("modal-upload-gallery");
  const modalPreview = document.getElementById("modal-gallery-preview");
  const fileInput = document.getElementById("gal-file") as HTMLInputElement | null;
  const dropzone = document.getElementById("gal-dropzone");
  const fileMetaEl = document.getElementById("gal-file-meta");
  const previewWrap = document.getElementById("gal-preview-wrap");
  const previewImg = document.getElementById("gal-preview-img") as HTMLImageElement | null;
  const formUpload = document.getElementById("form-upload-gallery") as HTMLFormElement | null;

  let activePreviewItems: GalleryItem[] = [];
  let activePreviewIndex = 0;

  const closeUpload = () => {
    if (!modalUpload?.classList.contains("show")) return;
    modalUpload.classList.remove("show");
    modalUpload.setAttribute("aria-hidden", "true");
    restoreFocusAfterOverlay();
  };
  const closePreview = () => {
    if (!modalPreview?.classList.contains("show")) return;
    document.getElementById("gp-img")?.classList.remove("is-zoomed");
    modalPreview.classList.remove("show");
    modalPreview.setAttribute("aria-hidden", "true");
    restoreFocusAfterOverlay();
  };

  const processSelectedImage = async (file: File) => {
    isReadingGalleryFile = true;
    try {
      uploadedImageDataUrl = await compressImageFile(file);
      isReadingGalleryFile = false;
      if (previewImg && uploadedImageDataUrl) {
        previewImg.src = uploadedImageDataUrl;
        if (previewWrap) previewWrap.style.display = "block";
      }
      if (fileMetaEl) {
        const origKb = Math.max(1, Math.round(file.size / 1024));
        const compKb = Math.max(1, Math.round((uploadedImageDataUrl.length * 0.75) / 1024));
        fileMetaEl.textContent = `${file.name} · ${origKb} KB → ${compKb} KB (terkompresi)`;
        fileMetaEl.style.display = "block";
      }
    } catch {
      isReadingGalleryFile = false;
      showToast("Gagal memproses file gambar.", "error");
    }
  };

  document.getElementById("btn-upload-photo")?.addEventListener("click", () => {
    captureFocusBeforeOverlay();
    uploadedImageDataUrl = "";
    isReadingGalleryFile = false;
    if (previewWrap) previewWrap.style.display = "none";
    if (fileMetaEl) { fileMetaEl.textContent = ""; fileMetaEl.style.display = "none"; }
    formUpload?.reset();
    modalUpload?.classList.add("show");
    modalUpload?.setAttribute("aria-hidden", "false");
    animateModalEntrance(modalUpload?.querySelector(".modal-box-animated") || null);
    setTimeout(() => document.getElementById("gal-title")?.focus(), 40);
  });

  document.getElementById("btn-close-upload-gallery")?.addEventListener("click", closeUpload);
  document.getElementById("btn-cancel-upload-gallery")?.addEventListener("click", closeUpload);
  document.getElementById("btn-close-gp")?.addEventListener("click", closePreview);
  modalUpload?.addEventListener("click", (e) => { if (e.target === modalUpload) closeUpload(); });
  modalPreview?.addEventListener("click", (e) => { if (e.target === modalPreview) closePreview(); });

  dropzone?.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });
  dropzone?.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });
  dropzone?.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      processSelectedImage(file);
    } else if (file) {
      showToast("Pilih file gambar (PNG, JPG, WebP).", "info");
    }
  });

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    await processSelectedImage(file);
  });

  formUpload?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (isReadingGalleryFile) {
      showToast("Sedang mengompres gambar, tunggu sebentar...", "info");
      return;
    }
    const category = (document.getElementById("gal-category") as HTMLSelectElement)?.value || "Foto Ompu / Tokoh";
    const title = (document.getElementById("gal-title") as HTMLInputElement)?.value.trim();
    const person = (document.getElementById("gal-person") as HTMLInputElement)?.value.trim();
    const year = (document.getElementById("gal-year") as HTMLInputElement)?.value.trim() || "2026";
    if (!title || !person) return;

    const items = getStoredGallery();
    items.unshift({
      id: `gal-${Date.now()}`,
      category,
      title,
      person,
      year,
      author: localStorage.getItem("username") || "Ruas Pomparan",
      imageUrl: uploadedImageDataUrl || "./samosir-heritage.svg"
    });
    try {
      localStorage.setItem("tarombo_gallery_items", JSON.stringify(items));
    } catch {
      showToast("Penyimpanan browser penuh. Gunakan gambar yang lebih kecil.", "error");
      return;
    }
    renderGalleryItems();
    renderDashboardGalleryMini();
    closeUpload();
    showToast("Mauliate! Gombar/naskah berhasil ditambahkan ke galeri.", "success");
  });

  const renderLightboxAt = (idx: number) => {
    if (activePreviewItems.length === 0) return;
    const len = activePreviewItems.length;
    activePreviewIndex = ((idx % len) + len) % len;
    const item = activePreviewItems[activePreviewIndex];
    const catEl = document.getElementById("gp-category");
    const titleEl = document.getElementById("gp-title");
    const imgEl = document.getElementById("gp-img") as HTMLImageElement | null;
    const descEl = document.getElementById("gp-desc");
    const counterEl = document.getElementById("gp-counter");
    if (catEl) catEl.textContent = `${item.category} · ${item.year}`;
    if (titleEl) titleEl.textContent = item.title;
    if (counterEl) counterEl.textContent = `${activePreviewIndex + 1} / ${len}`;
    if (imgEl) {
      imgEl.classList.remove("is-zoomed");
      const rawUrl = (item.imageUrl || "").trim();
      imgEl.src =
        rawUrl.startsWith("./") || rawUrl.startsWith("/") || rawUrl.startsWith("http://") || rawUrl.startsWith("https://") || rawUrl.startsWith("data:image/")
          ? rawUrl
          : "./samosir-heritage.svg";
    }
    if (descEl) descEl.textContent = `Tokoh: ${item.person} · Diunggah oleh: ${item.author}`;
  };

  document.getElementById("btn-gp-prev")?.addEventListener("click", () => renderLightboxAt(activePreviewIndex - 1));
  document.getElementById("btn-gp-next")?.addEventListener("click", () => renderLightboxAt(activePreviewIndex + 1));
  document.getElementById("btn-gp-zoom")?.addEventListener("click", () => {
    document.getElementById("gp-img")?.classList.toggle("is-zoomed");
  });
  document.addEventListener("keydown", (e) => {
    if (!modalPreview?.classList.contains("show")) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); renderLightboxAt(activePreviewIndex - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); renderLightboxAt(activePreviewIndex + 1); }
  });

  const handleGalleryAction = (e: Event) => {
    const targetEl = e.target as HTMLElement;
    const delBtn = targetEl.closest(".btn-gal-delete") as HTMLElement | null;
    if (delBtn) {
      const id = delBtn.getAttribute("data-gal-id");
      const prevItems = getStoredGallery();
      const remaining = prevItems.filter((g) => g.id !== id);
      localStorage.setItem("tarombo_gallery_items", JSON.stringify(remaining));
      renderGalleryItems();
      renderDashboardGalleryMini();
      showToast("Arsip galeri dihapus.", "info", 4500, {
        label: "Batalkan",
        onClick: () => {
          localStorage.setItem("tarombo_gallery_items", JSON.stringify(prevItems));
          renderGalleryItems();
          renderDashboardGalleryMini();
        }
      });
      return;
    }

    const btn = targetEl.closest(".btn-gal-preview") as HTMLElement | null;
    if (!btn || !modalPreview) return;
    const id = btn.getAttribute("data-gal-id");
    activePreviewItems = getStoredGallery();
    const idx = activePreviewItems.findIndex((g) => g.id === id);
    if (idx < 0) return;
    renderLightboxAt(idx);
    captureFocusBeforeOverlay();
    modalPreview.classList.add("show");
    modalPreview.setAttribute("aria-hidden", "false");
    animateModalEntrance(modalPreview.querySelector(".modal-box-animated"));
    setTimeout(() => document.getElementById("btn-close-gp")?.focus(), 40);
  };

  document.getElementById("table-archive-body")?.addEventListener("click", handleGalleryAction);
  document.getElementById("gallery-grid-container")?.addEventListener("click", handleGalleryAction);
}

let historyFilterStatus: "all" | "pending" | "approved" | "rejected" = "all";
let historySearchQuery = "";
let historyFiltersWired = false;

function parseClaimReason(reason: string, proposedNotes?: string | null): Partial<PendingProposal> {
  if (proposedNotes && proposedNotes.trim().startsWith("{")) {
    try {
      const parsed = JSON.parse(proposedNotes);
      if (parsed && parsed.type === "add") {
        return {
          type: "add",
          parentId: parsed.parentId ? String(parsed.parentId).trim() : undefined,
          taromboName: parsed.taromboName ? String(parsed.taromboName).trim() : undefined,
          generationLevel: Number(parsed.generationLevel) || undefined,
          gender: parsed.gender === "FEMALE" ? "FEMALE" : "MALE",
          isAlive: parsed.isAlive !== false,
          spouseInfo: parsed.spouseInfo ? String(parsed.spouseInfo).trim() : undefined,
          originVillage: parsed.originVillage ? String(parsed.originVillage).trim() : undefined
        };
      }
    } catch {
      // Lanjutkan ke parser teks lama bila bukan JSON valid
    }
  }
  if (!reason.includes("[USULAN TAMBAH ANAK]")) return {};
  const pick = (tag: string) => {
    const m = reason.match(new RegExp(`\\[${tag}:\\s*([^\\]]+)\\]`));
    return m ? m[1].trim() : "";
  };
  const genRaw = pick("Sundut").replace(/^G/i, "");
  const genderRaw = pick("Gender").toUpperCase();
  const statusRaw = pick("Status").toLowerCase();
  return {
    type: "add",
    parentId: pick("Parent") || undefined,
    generationLevel: parseInt(genRaw, 10) || undefined,
    gender: genderRaw === "FEMALE" ? "FEMALE" : "MALE",
    isAlive: statusRaw ? statusRaw !== "wafat" && statusRaw !== "false" : true,
    spouseInfo: pick("Parripean") || undefined,
    originVillage: pick("Huta") || undefined
  };
}

async function renderPendingProposals(isAdmin: boolean) {
  const tbody = document.getElementById("dashboard-history-body");
  if (!tbody) return;

  if (!historyFiltersWired) {
    historyFiltersWired = true;
    document.getElementById("dash-history-search")?.addEventListener("input", (e) => {
      historySearchQuery = (e.target as HTMLInputElement).value.trim().toLowerCase();
      const isAdmNow = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
      renderPendingProposals(isAdmNow);
    });
    document.querySelectorAll("#dash-history-filters .btn-hist-filter").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dash-history-filters .btn-hist-filter").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        historyFilterStatus = (btn.getAttribute("data-status") as "all" | "pending" | "approved" | "rejected") || "all";
        const isAdmNow = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
        renderPendingProposals(isAdmNow);
      });
    });
  }

  const authHeaders = getAuthHeaders();
  let apiRows: PendingProposal[] = [];
  if (authHeaders.Authorization) {
    try {
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/claims`, { headers: authHeaders }, 2000);
      if (res.ok) {
        const json = await res.json();
        const claims = Array.isArray(json?.data) ? json.data : [];
        apiRows = claims.map((c: any) => {
          const parsed = parseClaimReason(c.reason || "", c.proposedNotes);
          const statusNorm = String(c.status || "PENDING").toLowerCase();
          return {
            id: String(c.id),
            time: c.createdAt ? new Date(c.createdAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) : "-",
            name: c.proposedName || c.person?.fullName || "Tokoh Tarombo",
            desc: c.reason || c.proposedNotes || "-",
            proposer: c.submitterName || "Ruas Pomparan",
            status: statusNorm === "approved" ? "approved" : statusNorm === "rejected" ? "rejected" : "pending",
            fromApi: true,
            fullName: c.proposedName || undefined,
            taromboName: parsed.taromboName || c.proposedTarombo || undefined,
            parentId: parsed.parentId || c.personId || undefined,
            type: parsed.type,
            generationLevel: parsed.generationLevel,
            gender: parsed.gender,
            isAlive: parsed.isAlive,
            spouseInfo: parsed.spouseInfo,
            originVillage: parsed.originVillage
          };
        });
      }
    } catch {
      // Fallback ke penyimpanan lokal bila backend offline
    }
  }

  const stored = readJsonArrayStorage<PendingProposal>("tarombo_pending_proposals");
  const localOnly = apiRows.length > 0
    ? stored.filter((s) => !apiRows.some((a) =>
        (a.name || "").trim().toLowerCase() === (s.name || "").trim().toLowerCase() &&
        (a.proposer || "").trim().toLowerCase() === (s.proposer || "").trim().toLowerCase()
      ))
    : stored;
  const allRows: PendingProposal[] = [
    ...apiRows,
    ...localOnly,
    ...(apiRows.length === 0 && localOnly.length === 0
      ? [{
          id: "base-1982",
          time: "26 Okt 2026",
          name: "Op. Dukit Talun",
          desc: "Penyelarasan urutan pomparan hombar tu batu ginjang prasasti 1982",
          proposer: "Pengurus Parsadaan",
          status: "approved" as const
        }]
      : [])
  ];

  const pendingCount = allRows.filter((p) => p.status === "pending").length;
  const notifDot = document.getElementById("ot-pill-notif-dot");
  if (notifDot) {
    notifDot.classList.toggle("show", isAdmin && pendingCount > 0);
  }

  const filtered = allRows.filter((p) => {
    const matchStatus = historyFilterStatus === "all" || p.status === historyFilterStatus;
    const matchQuery = !historySearchQuery || fuzzyBatakMatch(`${p.name} ${p.desc} ${p.proposer}`, historySearchQuery);
    return matchStatus && matchQuery;
  });

  const histCountEl = document.getElementById("dash-history-count");
  if (histCountEl) histCountEl.textContent = `${filtered.length} / ${allRows.length} usulan`;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 28px 16px; color: var(--text-muted);">
          <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
            <span>Ndang adong riwayat usulan na hombar tu filter.</span>
            <button id="btn-history-reset-filter" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button>
          </div>
        </td>
      </tr>`;
    document.getElementById("btn-history-reset-filter")?.addEventListener("click", () => {
      historyFilterStatus = "all";
      historySearchQuery = "";
      const searchEl = document.getElementById("dash-history-search") as HTMLInputElement | null;
      if (searchEl) searchEl.value = "";
      document.querySelectorAll("#dash-history-filters .btn-hist-filter").forEach((b) => {
        const isAll = b.getAttribute("data-status") === "all";
        b.classList.toggle("active", isAll);
        b.setAttribute("aria-pressed", String(isAll));
      });
      renderPendingProposals(isAdmin);
    });
    return;
  }

  tbody.innerHTML = filtered.map((p) => {
    const pill =
      p.status === "approved"
        ? `<span class="ot-dash-status-pill approved">Dipaloas</span>`
        : p.status === "rejected"
          ? `<span class="ot-dash-status-pill rejected">Ditolak</span>`
          : `<span class="ot-dash-status-pill pending">Paimahon Admin</span>`;
    const adminBtns =
      isAdmin && p.status === "pending"
        ? `<div style="display:inline-flex; gap:4px; margin-left:6px;">
             <button type="button" class="ot-btn-secondary btn-prop-action" data-prop-id="${escapeHtml(p.id)}" data-action="approved" style="height:24px; padding:0 8px; font-size:10.5px; color:var(--accent-emerald);">${t("Paloas", "Setujui")}</button>
             <button type="button" class="ot-btn-secondary btn-prop-action" data-prop-id="${escapeHtml(p.id)}" data-action="rejected" style="height:24px; padding:0 8px; font-size:10.5px; color:var(--accent-red);">${t("Tolak", "Tolak")}</button>
           </div>`
        : "";
    return `
      <tr class="dashboard-row-hover">
        <td>${escapeHtml(p.time)}</td>
        <td style="font-weight: 600; color: var(--text-main);">${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.desc)}</td>
        <td>${escapeHtml(p.proposer)}</td>
        <td style="text-align: right;">${pill}${adminBtns}</td>
      </tr>`;
  }).join("");

  tbody.querySelectorAll(".btn-prop-action").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-prop-id");
      const action = btn.getAttribute("data-action") as "approved" | "rejected";
      const target = allRows.find((item) => item.id === id);
      if (!target) return;

      const headers = getAuthHeaders();
      let addedToTree = false;
      if (target.fromApi && headers.Authorization) {
        try {
          const statusRes = await fetchWithTimeout(`${API_BASE_URL}/api/claims/${encodeURIComponent(target.id)}/status`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              ...headers
            },
            body: JSON.stringify({ status: action === "approved" ? "APPROVED" : "REJECTED" })
          }, 2000);
          if (!statusRes.ok) {
            const err = await statusRes.json().catch(() => ({}));
            showToast(err.message || "Gagal memperbarui status usulan.", "error");
            return;
          }
          const statusJson = await statusRes.json().catch(() => ({}));
          addedToTree = Boolean(statusJson?.addedToTree);
        } catch {
          showToast("Gagal menghubungi server untuk memperbarui usulan.", "error");
          return;
        }
      }

      if (!addedToTree && action === "approved" && target.type === "add" && target.fullName && headers.Authorization) {
        if (!target.parentId) {
          showToast("Usulan tidak memiliki ID tokoh induk (parentId) yang valid untuk ditambahkan ke bagan.", "warning");
        } else {
          try {
            const addRes = await fetchWithTimeout(`${API_BASE_URL}/api/genealogy/add-and-seed`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...headers
              },
              body: JSON.stringify({
                parentId: target.parentId,
                fullName: target.fullName,
                taromboName: target.taromboName || target.fullName,
                generationLevel: target.generationLevel || 8,
                gender: target.gender || "MALE",
                isAlive: target.isAlive !== false,
                spouseInfo: target.spouseInfo || "-",
                originVillage: target.originVillage || "Samosir"
              })
            }, 2000);
            if (addRes.ok) {
              addedToTree = true;
            } else {
              const addErr = await addRes.json().catch(() => ({}));
              showToast(addErr.message || "Status usulan diperbarui, tapi gagal menambah node ke bagan otomatis.", "warning");
            }
          } catch {
            showToast("Status usulan diperbarui, tapi koneksi bagan gagal.", "warning");
          }
        }
      }

      const list = readJsonArrayStorage<PendingProposal>("tarombo_pending_proposals");
      let localChanged = false;
      for (const item of list) {
        const matchById = item.id === id;
        const matchByIdentity =
          target.fromApi &&
          (item.name || "").trim().toLowerCase() === (target.name || "").trim().toLowerCase() &&
          (item.proposer || "").trim().toLowerCase() === (target.proposer || "").trim().toLowerCase();
        if (matchById || matchByIdentity) {
          item.status = action;
          localChanged = true;
        }
      }
      if (localChanged) {
        localStorage.setItem("tarombo_pending_proposals", JSON.stringify(list));
      }

      if (addedToTree) {
        invalidateTreeCache();
        await loadDashboardData(true);
      } else {
        await renderPendingProposals(isAdmin);
      }
      showToast(action === "approved" ? "Usulan disetujui Admin!" : "Usulan ditolak Admin.", action === "approved" ? "success" : "info");
    });
  });
}

let meetingButtonsWired = false;
function populateMeetingRoleAndToken() {
  const role = localStorage.getItem("role") || "MEMBER · Ruas Pomparan";
  const phone = localStorage.getItem("user_phone") || "-";
  const token = localStorage.getItem("token") || "offline-demo-token";
  const roleEl = document.getElementById("dash-user-role");
  const waEl = document.getElementById("dash-meeting-role");
  const sessEl = document.getElementById("dash-session-token");
  if (roleEl) roleEl.textContent = role;
  if (waEl) waEl.textContent = phone !== "-" ? `Terverifikasi WA (${phone})` : "Terverifikasi WA";
  if (sessEl) sessEl.textContent = token.length > 18 ? `${token.slice(0, 14)}...` : token;

  if (!meetingButtonsWired) {
    meetingButtonsWired = true;
    const flashCopyBtn = (btn: HTMLElement | null) => {
      if (!btn) return;
      const orig = btn.textContent || "Salin";
      btn.textContent = "Tersalin ✓";
      setTimeout(() => { btn.textContent = orig; }, 2000);
    };
    const btnMeeting = document.getElementById("btn-copy-meeting-token");
    btnMeeting?.addEventListener("click", () => {
      const val = document.getElementById("dash-meeting-token")?.textContent || "SIDABUKKE-REG-2026";
      navigator.clipboard?.writeText(val);
      flashCopyBtn(btnMeeting);
      showToast(`Token Undangan Registrasi (${val}) berhasil disalin.`, "success");
    });
    const btnSession = document.getElementById("btn-copy-session-token");
    btnSession?.addEventListener("click", () => {
      const val = localStorage.getItem("token") || "offline-demo-token";
      navigator.clipboard?.writeText(val);
      flashCopyBtn(btnSession);
      showToast("Token Sesi berhasil disalin.", "success");
    });
  }
}

function renderDashboardSundutChart(genCounts: Record<number, number>) {
  const host = document.getElementById("dashboard-sundut-bars");
  if (!host) return;
  const maxKey = Math.max(7, ...Object.keys(genCounts).map((k) => Number(k) || 0));
  const levels = Array.from({ length: maxKey }, (_, i) => i + 1);
  const titleEl = document.getElementById("dashboard-sundut-title");
  if (titleEl) titleEl.textContent = `Distribusi Sundut (G1–G${maxKey})`;
  const maxVal = Math.max(1, ...levels.map((g) => genCounts[g] || 0));
  host.innerHTML = levels
    .map((g) => {
      const count = genCounts[g] || 0;
      const pct = count === 0 ? 0 : Math.max(10, Math.round((count / maxVal) * 100));
      return `
        <div class="ot-sundut-bar-col" role="button" tabindex="0" aria-label="Lihat Sundut G${g} (${count} tokoh)" data-gen="${g}" style="cursor: pointer;" title="Klik untuk melihat Sundut G${g} (${count} tokoh)">
          <span style="font-family: var(--font-mono); font-size: 10px; color: var(--text-secondary);">${count}</span>
          <div class="ot-sundut-bar-track">
            <div class="ot-sundut-bar-fill" style="height: ${pct}%;"></div>
          </div>
          <span class="ot-sundut-bar-label">G${g}</span>
        </div>`;
    })
    .join("");

  host.querySelectorAll(".ot-sundut-bar-col").forEach((col) => {
    const openGenFilter = () => {
      const gen = parseInt(col.getAttribute("data-gen") || "0", 10);
      if (!gen) return;
      window.dispatchEvent(new CustomEvent("tarombo:open-gen", { detail: gen }));
    };
    col.addEventListener("click", openGenFilter);
    col.addEventListener("keydown", (e) => {
      const key = (e as KeyboardEvent).key;
      if (key === "Enter" || key === " ") {
        e.preventDefault();
        openGenFilter();
      }
    });
  });
}

function renderDashboardGalleryMini() {
  const host = document.getElementById("dashboard-gallery-mini");
  if (!host) return;
  const allItems = getStoredGallery();
  const items = allItems.slice(0, 2);
  host.innerHTML = items
    .map((it) => `<img class="ot-gallery-mini-thumb" src="${sanitizeImageUrl(it.imageUrl)}" alt="${escapeHtml(it.title)}" title="${escapeHtml(it.title)}" />`)
    .join("") + `<span style="font-size: 11.5px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${allItems.length} Arsip Tersimpan</span>`;
}

let dashboardAnimatedOnce = false;

async function loadDashboardData(isLoggedIn = false) {
  const dashIds = ["dashboard-main-banner", "dashboard-stats-grid", "dashboard-mid-grid", "dashboard-huta-spotlight-grid", "dashboard-history-box"];
  dashIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = isLoggedIn ? "" : "none";
  });

  const inlineContainer = document.getElementById("history-timeline-container");
  if (isLoggedIn) {
    if (inlineContainer) inlineContainer.innerHTML = "";
    populateMeetingRoleAndToken();
    renderDashboardGalleryMini();
    const isAdmin = (localStorage.getItem("role") || "").toUpperCase().includes("ADMIN");
    renderPendingProposals(isAdmin);
    if (!dashboardAnimatedOnce && !prefersReducedMotion()) {
      dashboardAnimatedOnce = true;
      gsap.from("#dashboard-main-banner, #dashboard-stats-grid .ot-kpi-card, #dashboard-mid-grid > *, #dashboard-history-box", {
        y: 16,
        opacity: 0,
        duration: 0.42,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }
  } else {
    await initHistoryTimeline("history-timeline-container");
  }

  const activeLang: AppLang = localStorage.getItem("tarombo_lang") === "id" ? "id" : "batak";
  applyLanguageTranslations(activeLang);

  setTimeout(() => {
    const btnBackTimeline = document.querySelector("#history-timeline-container button, .btn-back-dashboard") as HTMLElement;
    if (btnBackTimeline && !isLoggedIn) {
      btnBackTimeline.innerHTML = `&lsaquo; Mulak tu Bagan Tarombo`;
      btnBackTimeline.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const navTreeBtn = document.querySelector(".nav-pill-btn[data-target='view-tree']") as HTMLElement;
        if (navTreeBtn) {
          navTreeBtn.click();
        }
      };
    }
  }, 60);

  if (!isLoggedIn) return;

  const animateKpiValue = (el: HTMLElement | null, target: number) => {
    if (!el) return;
    (el as any)._kpiTween?.kill?.();
    el.classList.remove("ot-skeleton");
    el.removeAttribute("aria-busy");
    if (prefersReducedMotion()) {
      el.innerText = `${target}`;
      return;
    }
    const obj = { val: 0 };
    (el as any)._kpiTween = gsap.to(obj, {
      val: target,
      duration: 0.65,
      ease: "power2.out",
      onUpdate: () => {
        el.innerText = `${Math.round(obj.val)}`;
      }
    });
  };

  const applyStats = (totalMembers: number, totalGenerations: number, totalClaims: number, b1: number, b2: number, b3: number, genCounts?: Record<number, number>) => {
    const elMembers = document.getElementById("stat-total-members");
    const elGen = document.getElementById("stat-total-generations");
    const elClaims = document.getElementById("stat-total-claims");
    const pendingLocal = readJsonArrayStorage<{ id?: string; status?: string }>("tarombo_pending_proposals").filter((p) => (!p.status || p.status === "pending") && !String(p.id || "").startsWith("api-")).length;
    animateKpiValue(elMembers, totalMembers);
    animateKpiValue(elGen, totalGenerations);
    animateKpiValue(elClaims, totalClaims + pendingLocal);

    const total = totalMembers || 1;
    const badge1 = document.getElementById("badge-branch-1");
    const badge2 = document.getElementById("badge-branch-2");
    const badge3 = document.getElementById("badge-branch-3");
    if (badge1) badge1.innerText = `${b1} Jiwa`;
    if (badge2) badge2.innerText = `${b2} Jiwa`;
    if (badge3) badge3.innerText = `${b3} Jiwa`;

    const bar1 = document.getElementById("bar-branch-1");
    const bar2 = document.getElementById("bar-branch-2");
    const bar3 = document.getElementById("bar-branch-3");
    if (bar1) bar1.style.width = `${Math.min(100, Math.round((b1 / total) * 100))}%`;
    if (bar2) bar2.style.width = `${Math.min(100, Math.round((b2 / total) * 100))}%`;
    if (bar3) bar3.style.width = `${Math.min(100, Math.round((b3 / total) * 100))}%`;

    if (genCounts) {
      renderDashboardSundutChart(genCounts);
    }
  };

  type FlatTreeNode = {
    id?: string | number;
    parentId?: string | number | null;
    generationLevel?: number;
    generation?: number;
    fullName?: string;
    taromboName?: string;
    originVillage?: string;
    origin?: string;
    spouseInfo?: string;
    spouse?: string;
    children?: FlatTreeNode[];
  };
  let nodes: FlatTreeNode[] = [];

  // 1. Muat tree dari cache terpadu fetchGenealogyTreeData() (sinkron dengan Bagan Tarombo)
  let autoNodeSeq = 0;
  try {
    const { rootData } = await fetchGenealogyTreeData();
    if (rootData) {
      const flatten = (node: FlatTreeNode, parentId: string | number | null = null) => {
        autoNodeSeq += 1;
        const nodeId = node.id != null && node.id !== "" ? node.id : `__auto_${autoNodeSeq}`;
        nodes.push({ ...node, id: nodeId, parentId: node.parentId ?? parentId });
        if (Array.isArray(node.children)) {
          node.children.forEach((child) => flatten(child, nodeId));
        }
      };
      if (Array.isArray(rootData)) {
        rootData.forEach((n) => flatten(n, n.parentId ?? null));
      } else {
        flatten(rootData, rootData.parentId ?? null);
      }
    }
  } catch {
    // Abaikan jika gagal memuat data tarombo
  }

  const hutaHost = document.getElementById("dashboard-huta-bars");
  const spotlightHost = document.getElementById("dashboard-spotlight-card");

  if (nodes.length > 0) {
    const maxGen = nodes.reduce((m, r) => Math.max(m, r.generationLevel || r.generation || 1), 1);
    const genCounts: Record<number, number> = {};
    nodes.forEach((r) => {
      const g = r.generationLevel || r.generation || 1;
      genCounts[g] = (genCounts[g] || 0) + 1;
    });
    const countSubtree = (rootNameMatch: string) => {
      const root = nodes.find((r) => (r.fullName || "").toLowerCase().includes(rootNameMatch));
      if (!root || root.id == null) return 0;
      const visited = new Set<string>([String(root.id)]);
      let changed = true;
      while (changed) {
        changed = false;
        nodes.forEach((r) => {
          if (r.id != null && r.parentId != null && visited.has(String(r.parentId)) && !visited.has(String(r.id))) {
            visited.add(String(r.id));
            changed = true;
          }
        });
      }
      return visited.size;
    };
    applyStats(nodes.length, maxGen, 0, countSubtree("dukit talun"), countSubtree("marsait lipan"), countSubtree("ni unggul"), genCounts);

    // TAHAP 3: TOP HUTA BONA PASOGIT BARS (klik untuk filter tabel per Huta)
    if (hutaHost) {
      const hutaMap: Record<string, { count: number; sampleName: string }> = {};
      nodes.forEach((n) => {
        const h = (n.originVillage || n.origin || "Samosir").trim();
        if (!h || h === "-") return;
        if (!hutaMap[h]) hutaMap[h] = { count: 0, sampleName: n.fullName || n.taromboName || "" };
        hutaMap[h].count += 1;
      });
      const topHutas = Object.entries(hutaMap).sort((a, b) => b[1].count - a[1].count).slice(0, 5);
      const maxHuta = Math.max(1, topHutas[0]?.[1].count || 1);
      hutaHost.innerHTML = topHutas
        .map(([huta, info]) => {
          const pct = Math.max(12, Math.round((info.count / maxHuta) * 100));
          return `
            <button type="button" class="ot-dash-huta-row" data-huta="${escapeHtml(huta)}" title="Klik laho mangalului tokoh sian ${escapeHtml(huta)}">
              <div style="display: flex; justify-content: space-between; font-size: 12px;">
                <span style="font-weight: 600; color: var(--text-main);">${escapeHtml(huta)}</span>
                <span style="font-family: var(--font-mono); color: var(--accent-red); font-weight: 600;">${info.count} jiwa</span>
              </div>
              <div style="width: 100%; height: 6px; background: var(--bg-subtle); border-radius: 99px; overflow: hidden;">
                <div style="width: ${pct}%; height: 100%; background: linear-gradient(90deg, var(--accent-red), var(--accent-gold)); border-radius: 99px;"></div>
              </div>
            </button>`;
        })
        .join("");
      hutaHost.querySelectorAll(".ot-dash-huta-row").forEach((btn) => {
        btn.addEventListener("click", () => {
          const huta = btn.getAttribute("data-huta") || "";
          if (huta) window.dispatchEvent(new CustomEvent("tarombo:filter-huta", { detail: huta }));
        });
      });
    }

    // TAHAP 3: SOROTAN OMPU SADARION (SPOTLIGHT CARD)
    const btnShuffle = document.getElementById("btn-spotlight-shuffle");
    const btnOpenSpot = document.getElementById("btn-spotlight-open");
    if (spotlightHost) {
      let activeSpotName = "";
      let activeSpotNode: FlatTreeNode | null = null;
      let lastSpotIdx = -1;
      spotlightHost.setAttribute("role", "button");
      spotlightHost.setAttribute("tabindex", "0");
      spotlightHost.style.cursor = "pointer";
      spotlightHost.title = "Klik laho mamereng detail tokoh";
      const renderSpotlight = (pickIdx: number) => {
        const resolvedIdx = ((pickIdx % nodes.length) + nodes.length) % nodes.length;
        lastSpotIdx = resolvedIdx;
        const n = nodes[resolvedIdx];
        if (!n) return;
        activeSpotNode = n;
        const name = n.fullName || n.taromboName || "Raja Sidabukke";
        activeSpotName = name;
        const gen = n.generationLevel || n.generation || 1;
        const huta = n.originVillage || n.origin || "Samosir";
        const spouse = n.spouseInfo || n.spouse || "-";
        spotlightHost.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div>
              <strong style="font-size: 15px; color: var(--text-main); display: block;">${escapeHtml(name)}</strong>
              ${n.taromboName && n.taromboName !== name ? `<span style="font-size: 11.5px; color: var(--text-muted);">(${escapeHtml(n.taromboName)})</span>` : ""}
            </div>
            <span style="font-family: var(--font-mono); font-size: 10.5px; font-weight: 700; color: var(--accent-red); background: var(--accent-red-soft); padding: 3px 8px; border-radius: 99px;">Sundut G${gen}</span>
          </div>
          <div style="display: flex; gap: 14px; flex-wrap: wrap; font-size: 12px; color: var(--text-secondary); margin-top: 4px;">
            <span>Huta: <strong style="color: var(--text-main);">${escapeHtml(huta)}</strong></span>
            <span>Parripean: <strong style="color: var(--text-main);">${escapeHtml(spouse)}</strong></span>
          </div>
          <span style="font-size: 11px; color: var(--accent-red); font-weight: 600; margin-top: 4px;">Klik kartu laho mamereng Jujur Ngolu &rsaquo;</span>
        `;
      };
      const openSpotModal = () => {
        if (activeSpotNode) openModalFromRenderer(activeSpotNode);
      };
      spotlightHost.onclick = openSpotModal;
      spotlightHost.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSpotModal();
        }
      };
      const daySeed = new Date().getDate() % nodes.length;
      renderSpotlight(daySeed);
      if (btnShuffle) {
        btnShuffle.onclick = () => {
          if (nodes.length <= 1) return;
          let nextIdx = Math.floor(Math.random() * nodes.length);
          if (nextIdx === lastSpotIdx) nextIdx = (lastSpotIdx + 1) % nodes.length;
          renderSpotlight(nextIdx);
        };
      }
      if (btnOpenSpot) {
        btnOpenSpot.onclick = () => {
          if (activeSpotName) window.dispatchEvent(new CustomEvent("tarombo:focus-member", { detail: activeSpotName }));
        };
      }
    }
  } else {
    applyStats(0, 0, 0, 0, 0, 0, {});
    if (hutaHost) {
      hutaHost.innerHTML = `<div style="font-size: 12.5px; color: var(--text-muted); padding: 14px 0;">Ndang adong data huta tarombo na tampil saonari.</div>`;
    }
    if (spotlightHost) {
      spotlightHost.innerHTML = `<div style="font-size: 12.5px; color: var(--text-muted); padding: 14px 0;">Data tokoh sorotan ndang tardapot.</div>`;
    }
  }

  // 3. Sinkronkan jumlah usulan dari /api/genealogy/stats bila tersedia (tanpa menimpa distribusi tree)
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/api/genealogy/stats`, {}, 2000);
    if (res.ok) {
      const { data } = await res.json();
      if (data && typeof data.totalClaims === "number") {
        const elClaims = document.getElementById("stat-total-claims");
        const pendingLocal = readJsonArrayStorage<{ id?: string; status?: string }>("tarombo_pending_proposals").filter((p) => (!p.status || p.status === "pending") && !String(p.id || "").startsWith("api-")).length;
        animateKpiValue(elClaims, data.totalClaims + pendingLocal);
      }
    }
  } catch {
    // tetap gunakan hitungan lokal saat backend offline
  }
}
