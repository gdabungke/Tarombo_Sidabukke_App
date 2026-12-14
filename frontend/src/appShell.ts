/**
 * FUNGSI KODE: appShell.ts
 * Merakit arsitektur antarmuka lengkap Overthinker Web UI Architect & Engineer:
 * - Sidebar tersembunyi sebelum login (ot-guest-mode), muncul saat sudah login
 * - Sticky Floating Capsule Header (Yovela style) + Navigasi Tamu di Topbar
 * - Legend Cabang GitHub pada Kanvas Silsilah
 * - Modal Login & Register bergaya Linear / Vercel
 */

export function mountOverthinkerShell() {
  const appHtml = `
    <div id="ot-splash-screen" class="ot-splash-screen" aria-hidden="true">
      <div class="ot-splash-inner">
        <div id="ot-splash-tugu-slot" class="ot-splash-tugu-slot"></div>
        <div class="ot-splash-caption">
          <strong>Tarombo Raja <span class="ot-sidabukke-red">Sidabukke</span></strong>
          <span class="font-batak">ᯖᯒᯔᯬ᯲ᯅᯬ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
        </div>
        <button id="btn-skip-splash" type="button" class="ot-btn-secondary" style="height: 32px; border-radius: 9999px; font-size: 11.5px; padding: 0 14px;">Bungka Tarombo &rsaquo;</button>
      </div>
    </div>
    <div id="ot-scroll-progress"></div>
    <div id="ot-shell" class="ot-shell ot-guest-mode">
      <!-- MAIN SHELL TANPA SIDEBAR -->

      <!-- MAIN COLUMN -->
      <div class="ot-main-column">
        <!-- 2-SIDED FLOATING HEADER CAPSULES (LEFT NAV + RIGHT CONTROLS) -->
        <header class="ot-header-bar">
          <div class="ot-header-inner">
            <!-- ZONA KIRI: FLOATING GLASSY CAPSULE NAVIGATION -->
            <div class="ot-header-left">
              <button id="btn-mobile-drawer" class="ot-hamburger-btn" type="button" title="Bungka Menu Navigasi" aria-label="Bungka Menu Navigasi">
                <svg class="ui-icon" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>

              <div class="ot-header-left-pill">
                <!-- Menu Saat Belum Login (Guest Mode) -->
                <nav class="ot-header-nav ot-nav-guest" aria-label="Navigasi Tamu">
                  <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Bona</button>
                  <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-cabang" type="button">Dangka</button>
                  <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-sejarah" type="button">Turiturian</button>
                  <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-ajukan" type="button">Pangidoan</button>
                  <button class="nav-pill-btn" data-target="view-tree" type="button">Bagan Tarombo</button>
                  <span class="ot-nav-indicator"></span>
                </nav>

                <!-- Menu Saat Sudah Login (Authenticated Mode) -->
                <nav class="ot-header-nav ot-nav-auth" aria-label="Navigasi Anggota">
                  <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Barita &amp; Bona</button>
                  <button class="nav-pill-btn" data-target="view-tree" type="button">Isi Tarombo</button>
                  <button class="nav-pill-btn" data-target="view-sejarah" type="button">Turiturian</button>
                  <button class="nav-pill-btn" data-target="view-gallery" type="button">Gombar &amp; Pustaha</button>
                  <span class="ot-nav-indicator"></span>
                </nav>
              </div>
            </div>

            <!-- ZONA KANAN: CONTROL ACTIONS -->
            <div class="ot-header-right">
              <div class="ot-header-controls-pill">
                <!-- Global Command Palette Trigger (Cmd/Ctrl+K) -->
                <button id="btn-open-cmd-palette" class="ot-btn-ghost" type="button" title="Lului Hatop (Cmd/Ctrl+K)" aria-label="Bungka Command Palette" style="height: 28px; padding: 0 9px; font-size: 11.5px; border-radius: 9999px; gap: 6px;">
                  <svg class="ui-icon" style="width: 13px; height: 13px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <kbd class="ot-kbd" style="font-size: 10px; padding: 1px 5px;">⌘K</kbd>
                </button>
                <!-- Language Switcher -->
                <div class="ot-lang-menu">
                  <button id="btn-lang-dropdown" class="ot-lang-btn" type="button" title="Pillit Hata Ni Aplikasi" aria-label="Pillit Hata">
                    <svg class="ui-icon" style="width: 13px; height: 13px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    <span id="ot-lang-badge">BATAK</span>
                    <svg class="ui-icon" style="width: 11px; height: 11px;" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div id="lang-dropdown-menu" class="ot-lang-dropdown">
                    <button class="ot-lang-option active" data-lang="batak" type="button">Hata Batak Toba</button>
                    <button class="ot-lang-option" data-lang="id" type="button">Bahasa Indonesia</button>
                  </div>
                </div>

                <!-- Light/Dark Mode Switcher -->
                <button id="btn-quick-theme" class="ot-theme-switch" type="button" title="Ganti Rupa Visual" aria-label="Ganti Rupa Visual">
                  <span id="ot-theme-icon" class="ot-theme-switch-pill">
                    <svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                  </span>
                </button>

                <!-- Guest Login Button -->
                <button id="btn-guest-login" class="ot-btn-primary" type="button" style="height: 30px; border-radius: 9999px; padding: 0 12px;">
                  <svg class="ui-icon" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
                  <span>Bongot Tu Akun</span>
                </button>

                <!-- Authenticated User Menu -->
                <div id="pill-user-wrapper" class="pill-user-menu" style="display: none;">
                  <button id="btn-pill-user" class="pill-user-btn" type="button" style="height: 30px; background: var(--bg-card);">
                    <div id="pill-avatar-initial" class="pill-user-avatar">P</div>
                    <span id="pill-user-name">Pomparan</span>
                    <span id="ot-pill-notif-dot" class="ot-notif-dot" title="Adong usulan paimahon Admin"></span>
                    <svg class="ui-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>

                  <div id="pill-user-dropdown" class="pill-dropdown-box">
                    <div style="padding: 6px 8px 8px; border-bottom: 1px solid var(--border-color); margin-bottom: 4px;">
                      <strong id="dropdown-info-name" style="display:block; font-size: 12px; color: var(--text-main);">Goar Akun</strong>
                      <small id="dropdown-info-role" style="color: var(--accent-red); font-size: 11px; font-weight: 500;">Ruas Pomparan</small>
                    </div>
                    <button id="btn-dropdown-meeting" class="dropdown-btn" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      Role &amp; Token Registrasi
                    </button>
                    <button id="btn-dropdown-gallery" class="dropdown-btn" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                      Galeri &amp; Naskah
                    </button>
                    <button id="btn-dropdown-settings" class="dropdown-btn" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                      Paraturan
                    </button>
                    <button id="btn-pill-logout" class="dropdown-btn logout" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                      Haruar sian Akun
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- MOBILE / TABLET DRAWER -->
        <div id="ot-drawer-backdrop" class="ot-drawer-backdrop"></div>
        <aside id="ot-mobile-drawer" class="ot-mobile-drawer" aria-label="Menu Navigasi Seluler">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
            <strong class="font-heritage" style="font-size: 14px; color: var(--text-main);">Tarombo <span class="ot-sidabukke-red">Sidabukke</span></strong>
            <button id="btn-close-drawer" type="button" aria-label="Tutup Menu" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
          </div>
          <nav class="ot-nav-guest" style="flex-direction: column; gap: 6px;">
            <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Bona</button>
            <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-cabang" type="button">Dangka</button>
            <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-sejarah" type="button">Turiturian</button>
            <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-ajukan" type="button">Pangidoan</button>
            <button class="nav-pill-btn" data-target="view-tree" type="button">Bagan Tarombo</button>
          </nav>
          <nav class="ot-nav-auth" style="flex-direction: column; gap: 6px;">
            <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Barita &amp; Bona</button>
            <button class="nav-pill-btn" data-target="view-tree" type="button">Isi Tarombo</button>
            <button class="nav-pill-btn" data-target="view-sejarah" type="button">Turiturian</button>
            <button class="nav-pill-btn" data-target="view-gallery" type="button">Gombar &amp; Pustaha</button>
          </nav>
        </aside>

        <!-- VIEWPORT -->
        <main class="app-viewport">
          <!-- ELECTRON-STYLE STANDALONE CENTER TUGU LOGO + 6 KIRI & 6 KANAN BATAK ICONS -->
          <div class="ot-electron-showcase">
            <div class="ot-electron-stage">
              <div class="ot-batak-orbit ot-batak-orbit-left" aria-hidden="true">
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 11v8h14v-8"/><path d="M10 19v-5h4v5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><path d="M12 12c0-1.5 1.5-2.5 3-2.5 2.5 0 4 2 4 4.5 0 3.5-3 6-7 6-4.5 0-8-3.5-8-8 0-5.5 4.5-9.5 10-9.5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><path d="M4 5h12a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3V5z"/><line x1="8" y1="9" x2="15" y2="9"/><line x1="8" y1="13" x2="15" y2="13"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><path d="M2 12c3-5 7-5 10 0s7 5 10 0"/><path d="M2 17c3-5 7-5 10 0s7 5 10 0"/><circle cx="12" cy="6" r="2"/></svg>
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><path d="M12 3v18M5 8l7-5 7 5M6 16l6 5 6-5"/></svg>
              </div>

              <button id="ot-center-brand" class="ot-center-brand" data-target="view-tree" type="button" title="Bungka Bagan Tarombo Raja Sidabukke">
                <div id="ot-tugu-header-slot" class="ot-center-tugu-slot"></div>
                <div class="ot-center-brand-text">
                  <strong>Tarombo <span class="ot-sidabukke-red">Sidabukke</span></strong>
                  <span class="font-batak">ᯖᯒᯔᯬ᯲ᯅᯬ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
                </div>
              </button>

              <div class="ot-batak-orbit ot-batak-orbit-right" aria-hidden="true">
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/><line x1="10.5" y1="8.2" x2="7.5" y2="14.8"/><line x1="13.5" y1="8.2" x2="16.5" y2="14.8"/><line x1="8.5" y1="17" x2="15.5" y2="17"/></svg>
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><path d="M4 17h16v3H4z"/><path d="M5 17l3-9 4 5 4-5 3 9"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><polyline points="8 7 12 11 16 7"/><polyline points="8 13 12 17 16 13"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 7v5M12 12H6v5M12 12h6v5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/></svg>
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><path d="M7 20V7l5-4 5 4v13"/><line x1="4" y1="20" x2="20" y2="20"/><line x1="12" y1="10" x2="12" y2="20"/></svg>
              </div>
            </div>
          </div>

          <!-- VIEW 1: BAGAN TAROMBO -->
          <section id="view-tree" class="app-main-section" style="display: none;">
            <div class="ot-page-header">
              <div>
                <span class="font-batak" style="display: block; font-size: 12px; color: var(--accent-red); margin-bottom: 4px;">ᯅᯎᯉ᯲ ᯖᯒᯔᯬ᯲ᯅᯬ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
                <h1 id="master-banner-title" class="ot-page-title">Bagan Tarombo Ni Raja <span class="ot-sidabukke-red">Sidabukke</span></h1>
                <p id="master-banner-desc" class="ot-page-subtitle">Seret kanvas manang pangke panah di keyboard laho manulusuri dangka ni pinompar</p>
              </div>
              <span id="master-banner-tag" class="ot-status-badge">
                <span class="ot-live-dot-wrap"><span class="ot-live-dot-ping"></span><span class="ot-live-dot-core"></span></span>
                <span id="master-banner-subtag">Bagan Tarombo Interaktif · LIVE</span>
              </span>
            </div>

            <div id="tree-master-subbar" class="ot-toolbar">
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <select id="master-branch-filter" class="ot-select" aria-label="Pillit dangka ni Ompu">
                  <option value="">Sude Dangka (Raja Sinalin)</option>
                  <option value="Dukit Talun">Op. Dukit Talun</option>
                  <option value="Guru Marsait Lipan">Op. Guru Marsait Lipan</option>
                  <option value="Ni Unggul">Op. Ni Unggul</option>
                </select>

                <select id="master-gen-filter" class="ot-select" aria-label="Pillit sundut">
                  <option value="0">Sude Sundut</option>
                  <option value="1">Sahat Sundut G1</option>
                  <option value="2">Sahat Sundut G2</option>
                  <option value="3">Sahat Sundut G3</option>
                  <option value="4">Sahat Sundut G4</option>
                  <option value="5">Sahat Sundut G5</option>
                  <option value="6">Sahat Sundut G6</option>
                  <option value="7">Sahat Sundut G7</option>
                  <option value="8">Sahat Sundut G8</option>
                  <option value="9">Sahat Sundut G9</option>
                  <option value="10">Sahat Sundut G10</option>
                </select>

                <select id="master-status-filter" class="ot-select" aria-label="Pillit status ngolu">
                  <option value="all">Sude Status</option>
                  <option value="alive">Mangolu Dope</option>
                  <option value="deceased">Nunga Monding</option>
                </select>

                <div class="ot-search-box" style="position: relative;">
                  <svg class="ui-icon" style="color: var(--text-muted); width: 14px; height: 14px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <input id="input-tree-search" type="text" placeholder="Lului goar ni tokoh... (/)" autocomplete="off" />
                  <button id="btn-tree-search" type="button" title="Lului tokoh">
                    <svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                  <div id="ot-search-autocomplete" class="ot-search-autocomplete" role="listbox"></div>
                </div>

                <div id="ot-search-match-nav" class="ot-search-match-nav" style="display: none;">
                  <button id="btn-search-prev" type="button" class="ot-btn-ghost" title="Hasil sabolumnya" style="height: 26px; width: 26px; padding: 0;">&lsaquo;</button>
                  <span id="ot-search-match-count" style="font-family: var(--font-mono); font-size: 11px; padding: 0 4px;">0/0</span>
                  <button id="btn-search-next" type="button" class="ot-btn-ghost" title="Hasil mangihut" style="height: 26px; width: 26px; padding: 0;">&rsaquo;</button>
                </div>

                <button id="btn-reset-tree-filters" type="button" class="ot-btn-secondary" style="display: none; height: 34px; padding: 0 11px; font-size: 12px; color: var(--accent-red); border-color: rgba(157, 41, 41, 0.35);">Reset Filter</button>
              </div>

              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <div class="ot-tree-action-group">
                  <button id="btn-open-partuturon" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Cek Partuturon</button>
                  <button id="btn-export-csv" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Ekspor CSV</button>
                  <button id="btn-print-view" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Cetak</button>
                  <button id="btn-copy-share-link" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Bagikan</button>
                </div>
                <div class="ot-segmented-group">
                  <button type="button" class="btn-sub-view active" data-view="tree">Grafik</button>
                  <button type="button" class="btn-sub-view" data-view="list">Daftar</button>
                  <button type="button" class="btn-sub-view" data-view="generation">Sundut</button>
                  <button type="button" class="btn-sub-view" data-view="table">Tabel</button>
                </div>
              </div>
            </div>

            <div id="tree-render-workspace" style="width: 100%; position: relative;">
              <div id="container-tree-graphic" class="ot-tree-canvas">
                <!-- Heritage Branch Network Legend -->
                <div class="ot-branch-legend" aria-label="Tanda Dangka Tarombo">
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #171717;"></span>bona · Raja Sinalin</span>
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #9D2929;"></span>op-dukit-talun</span>
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #C69B52;"></span>op-marsait-lipan</span>
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #3B5B75;"></span>op-ni-unggul</span>
                </div>

                <!-- Tree Controls Dock Inside Canvas -->
                <div class="ot-tree-controls-dock" aria-label="Kontrol Bagan Tarombo">
                  <button id="btn-tree-expand-all" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Bungka sude dangka">Bungka Sude</button>
                  <button id="btn-tree-collapse-all" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Tutup dangka">Tutup</button>
                  <button id="btn-tree-center-root" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Pusat tu Raja Sinalin">Pusat</button>
                  <button id="btn-tree-focus-mode" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Mode Fokus Garis Ompu">Fokus</button>
                  <button id="btn-tree-export-svg" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px; color: var(--accent-red);" title="Simpan bagan tarombo tu file SVG">Ekspor SVG</button>
                  <button id="btn-tree-export-png" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Simpan bagan tarombo tu file PNG resolusi tinggi">Ekspor PNG</button>
                  <button id="btn-tree-fullscreen" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Mode Layar Penuh Kanvas">Layar Penuh</button>
                </div>

                <!-- Bottom Left Breadcrumb & Server Mode Pill -->
                <div class="ot-tree-bottom-dock" aria-label="Jalur Ompu dohot Status Server">
                  <span id="ot-tree-source-badge" style="display: inline-flex; align-items: center; gap: 5px; font-weight: 600; color: var(--text-main);">
                    <span id="ot-tree-source-dot" style="width: 6px; height: 6px; border-radius: 9999px; background: var(--accent-gold);"></span>
                    <span id="ot-tree-source-text">Mode Arsip Offline</span>
                  </span>
                  <span style="color: var(--border-strong);">·</span>
                  <span id="ot-tree-breadcrumb" style="color: var(--text-muted);">Raja Sinalin</span>
                </div>

                <div id="tree-hover-tooltip">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; gap: 10px;">
                    <strong id="tt-name" class="font-editorial" style="color: var(--text-main); font-size: 17px; font-weight: 700; line-height: 1.2;">-</strong>
                    <span id="tt-gen" style="font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; color: var(--accent-red); background: var(--accent-red-soft); padding: 2px 7px; border-radius: 6px; white-space: nowrap;">-</span>
                  </div>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 11.5px; margin-bottom: 10px;">
                    <div style="background: var(--bg-subtle); padding: 7px 9px; border-radius: 8px;">
                      <span style="display: block; font-size: 10px; color: var(--text-muted); margin-bottom: 2px;">Parripean</span>
                      <span id="tt-spouse" style="font-weight: 600; color: var(--text-main);">-</span>
                    </div>
                    <div style="background: var(--bg-subtle); padding: 7px 9px; border-radius: 8px;">
                      <span style="display: block; font-size: 10px; color: var(--text-muted); margin-bottom: 2px;">Huta</span>
                      <span id="tt-origin" style="font-weight: 600; color: var(--text-main);">-</span>
                    </div>
                  </div>
                  <div id="tt-notes-box" style="color: var(--text-secondary); border-top: 1px solid var(--border-color); padding-top: 8px; font-size: 11.5px; line-height: 1.5;">-</div>
                </div>

                <div class="ot-zoom-dock">
                  <button id="btn-zoom-in" type="button" title="Perbesar">+</button>
                  <span id="ot-zoom-pct" class="ot-zoom-pct">68%</span>
                  <button id="btn-zoom-out" type="button" title="Perkecil">−</button>
                  <button id="btn-zoom-reset" type="button" title="Reset posisi">Fit</button>
                </div>

                <div id="ot-tree-minimap" class="ot-tree-minimap" title="Klik laho manggeser kanvas">
                  <svg id="ot-minimap-svg" viewBox="0 0 160 110">
                    <g id="ot-minimap-nodes"></g>
                    <rect id="ot-minimap-viewport" x="10" y="10" width="40" height="30" rx="2"></rect>
                  </svg>
                </div>

                <svg id="genealogy-svg" style="width: 100%; height: 100%;"></svg>
              </div>

              <div id="container-tree-list" style="display: none; width: 100%;"></div>
              <div id="container-tree-gen" style="display: none; width: 100%;"></div>
              <div id="container-tree-table" style="display: none; width: 100%;"></div>
            </div>
          </section>

          <!-- VIEW 2: BARITA & SEJARAH / LANDING PAGE YOVELA -->
          <section id="view-dashboard" class="app-main-section" style="display: flex;">
            <div class="ot-page-header">
              <div>
                <span class="font-batak" style="display: block; font-size: 12px; color: var(--accent-red); margin-bottom: 4px;">ᯅᯒᯪᯖ ᯑᯬᯂᯬᯖ᯲ ᯘᯩᯐᯒᯂ᯲</span>
                <h1 class="ot-page-title">Barita Singkat &amp; Turiturian Raja <span class="ot-sidabukke-red">Sidabukke</span></h1>
                <p class="ot-page-subtitle">Ringkasan ni pinompar Raja Sinalin, tolu dangka ompu bolon, dohot turiturian adat Batak Toba</p>
              </div>
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <span id="dash-data-source-pill" class="ot-status-badge" style="background: var(--bg-subtle); color: var(--text-secondary);">
                  <span id="dash-data-source-dot" style="width: 7px; height: 7px; border-radius: 99px; background: var(--accent-gold); display: inline-block;"></span>
                  <span id="dash-data-source-label">Arsip Lokal (Seed)</span>
                </span>
                <button id="btn-sync-data" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 10px; font-size: 11.5px; border-radius: 999px;" title="Sinkronkan ulang data dari server">Sinkronkan</button>
                <span id="dashboard-parpadanan-badge" class="ot-status-badge">
                  <span class="ot-live-dot-wrap"><span class="ot-live-dot-ping"></span><span class="ot-live-dot-core"></span></span>
                  Naskah Parpadanan 1950 · LIVE
                </span>
              </div>
            </div>

            <div id="dashboard-main-banner" class="ot-dash-bento-banner">
              <div class="ot-dash-banner-main">
                <div id="dashboard-tugu-showcase" class="ot-dash-tugu-showcase"></div>
                <div>
                  <span style="font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; color: var(--accent-red); text-transform: uppercase; letter-spacing: 0.06em;">Bona Pasogit · Samosir</span>
                  <h2 style="margin: 4px 0 6px; font-size: 18px; font-weight: 700; color: var(--text-main);">Tugu &amp; Bona Pasogit di Samosir</h2>
                  <p style="margin: 0; font-size: 13px; line-height: 1.65; color: var(--text-secondary);">
                    Raja <span class="ot-sidabukke-red">Sidabukke</span> marbona pasogit di pulo Samosir. Marhite anakna <strong>Raja Sinalin</strong>, tubu ma tolu ompu bolon: <strong>Op. Dukit Talun</strong>, <strong>Op. Guru Marsait Lipan</strong>, dohot <strong>Op. Ni Unggul</strong>.
                  </p>
                </div>
              </div>
              <div class="ot-dash-banner-actions">
                <button id="dash-cta-tree" type="button" class="ot-btn-primary" style="height: 36px; border-radius: 10px; font-size: 12.5px;">Bungka Isi Silsilah</button>
                <button id="dash-cta-gallery" type="button" class="ot-btn-secondary" style="height: 36px; border-radius: 10px; font-size: 12.5px;">Galeri &amp; Naskah</button>
              </div>
            </div>

            <div id="dashboard-stats-grid" class="ot-kpi-grid">
              <div id="kpi-card-members" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng tabel sude tokoh">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Torop Ni Pomparan</span>
                  <span class="ot-kpi-batak-badge" title="Pustaha Pomparan">
                    <span class="font-batak">ᯇ</span>
                  </span>
                </div>
                <h3 id="stat-total-members" class="ot-kpi-value ot-skeleton" aria-busy="true">&nbsp;</h3>
                <span class="ot-kpi-note">Total anggota terdata</span>
              </div>
              <div id="kpi-card-generations" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng sude sundut">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Rongkanan Sundut</span>
                  <span class="ot-kpi-batak-badge ot-batak-gold" title="Sundut Gorga">
                    <span class="font-batak">ᯘ</span>
                  </span>
                </div>
                <h3 id="stat-total-generations" class="ot-kpi-value ot-skeleton" aria-busy="true">&nbsp;</h3>
                <span class="ot-kpi-note">Tingkatan generasi aktif</span>
              </div>
              <div id="kpi-card-claims" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng riwayat usulan">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Pangidoan Paturehon</span>
                  <span class="ot-kpi-batak-badge ot-batak-blue" title="Pangidoan Tutur">
                    <span class="font-batak">ᯖ</span>
                  </span>
                </div>
                <h3 id="stat-total-claims" class="ot-kpi-value ot-skeleton" aria-busy="true">&nbsp;</h3>
                <span class="ot-kpi-note">Usulan pembaruan silsilah</span>
              </div>
              <div id="kpi-card-parpadanan" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng galeri dohot naskah">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Naskah Sah Parpadanan</span>
                  <span class="ot-kpi-batak-badge ot-batak-emerald" title="Bindu Matoga">
                    <svg class="ui-icon" viewBox="0 0 24 24"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/><circle cx="12" cy="12" r="2.4"/></svg>
                  </span>
                </div>
                <h3 id="stat-total-values" class="ot-kpi-value">100%</h3>
                <span class="ot-kpi-note">Terverifikasi prasasti</span>
              </div>
            </div>

            <div id="dashboard-mid-grid" class="ot-dash-bento-mid">
              <div id="dashboard-branch-box" class="ot-card" style="gap: 18px; padding: 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <div>
                    <h3 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Rami Ni Pomparan Mangihut Tolu Ompu</h3>
                    <span style="font-size: 11.5px; color: var(--text-muted);">Klik dangka laho mambungka bagan tarombo</span>
                  </div>
                  <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted);">3 Dangka Bolon</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 14px; font-size: 12.5px;">
                  <button type="button" class="ot-branch-jump-row" data-branch="Dukit Talun">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                      <span style="color: var(--text-main); font-weight: 600;">1. Dangka Op. Dukit Talun &rsaquo;</span>
                      <strong id="badge-branch-1" style="font-family: var(--font-mono); color: var(--accent-red);">-</strong>
                    </div>
                    <div style="width:100%; height:8px; background: var(--bg-subtle); border-radius:99px; overflow:hidden;">
                      <div id="bar-branch-1" style="height:100%; width:0%; background: var(--accent-red); border-radius:99px; transition: width 0.6s ease;"></div>
                    </div>
                  </button>
                  <button type="button" class="ot-branch-jump-row" data-branch="Guru Marsait Lipan">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                      <span style="color: var(--text-main); font-weight: 600;">2. Dangka Op. Guru Marsait Lipan &rsaquo;</span>
                      <strong id="badge-branch-2" style="font-family: var(--font-mono); color: var(--accent-gold);">-</strong>
                    </div>
                    <div style="width:100%; height:8px; background: var(--bg-subtle); border-radius:99px; overflow:hidden;">
                      <div id="bar-branch-2" style="height:100%; width:0%; background: var(--accent-gold); border-radius:99px; transition: width 0.6s ease;"></div>
                    </div>
                  </button>
                  <button type="button" class="ot-branch-jump-row" data-branch="Ni Unggul">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                      <span style="color: var(--text-main); font-weight: 600;">3. Dangka Op. Ni Unggul &rsaquo;</span>
                      <strong id="badge-branch-3" style="font-family: var(--font-mono); color: var(--accent-emerald);">-</strong>
                    </div>
                    <div style="width:100%; height:8px; background: var(--bg-subtle); border-radius:99px; overflow:hidden;">
                      <div id="bar-branch-3" style="height:100%; width:0%; background: var(--accent-emerald); border-radius:99px; transition: width 0.6s ease;"></div>
                    </div>
                  </button>
                </div>
              </div>

              <!-- DISTRIBUSI SUNDUT G1-G7 & MINI GALERI PREVIEW -->
              <div id="dashboard-sundut-box" class="ot-card" style="gap: 16px; padding: 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <h3 id="dashboard-sundut-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Distribusi Sundut</h3>
                  <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯘᯮᯉ᯲ᯑᯮᯖ᯲</span>
                </div>
                <div id="dashboard-sundut-bars" class="ot-sundut-mini-chart"></div>
                <div style="border-top: 1px solid var(--border-color); padding-top: 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <div id="dashboard-gallery-mini" class="ot-gallery-mini-strip"></div>
                  <button id="btn-dash-open-gallery" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 10px; font-size: 11px; border-radius: 8px; flex-shrink: 0;">Galeri &rsaquo;</button>
                </div>
              </div>
            </div>

            <div id="dashboard-huta-spotlight-grid" class="ot-dash-bento-mid">
              <div class="ot-card" style="gap: 14px; padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <h3 id="dashboard-huta-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Sebaran Bona Pasogit (Top Huta)</h3>
                  <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯂᯮᯖ</span>
                </div>
                <div id="dashboard-huta-bars" style="display: flex; flex-direction: column; gap: 8px;">
                  <div class="ot-skeleton" style="height: 26px; width: 100%;"></div>
                  <div class="ot-skeleton" style="height: 26px; width: 85%;"></div>
                  <div class="ot-skeleton" style="height: 26px; width: 70%;"></div>
                </div>
              </div>
              <div class="ot-card" style="gap: 14px; padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <h3 id="dashboard-spotlight-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Sorotan Ompu Sadarion</h3>
                  <div style="display: flex; gap: 6px;">
                    <button id="btn-spotlight-shuffle" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Ganti Tokoh</button>
                    <button id="btn-spotlight-open" type="button" class="ot-btn-primary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Bungka di Bagan</button>
                  </div>
                </div>
                <div id="dashboard-spotlight-card" class="ot-spotlight-card">
                  <div class="ot-skeleton" style="height: 80px; width: 100%;"></div>
                </div>
              </div>
            </div>

            <div id="dashboard-history-box" class="ot-table-card">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 18px 22px; border-bottom: 1px solid var(--border-color);">
                <div>
                  <h3 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Riwayat Paturehon &amp; Usulan Tarombo</h3>
                  <span style="color: var(--text-muted); font-size: 12px;">Catatan pembaruan data dan verifikasi pengurus</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span id="dash-history-count" class="ot-status-badge" style="font-family: var(--font-mono); font-size: 11px;">-</span>
                  <input id="dash-history-search" type="text" class="ot-input" style="height: 30px; width: 170px; font-size: 11.5px; border-radius: 9999px;" placeholder="Lului goar tokoh..." />
                  <div class="ot-segmented-group" id="dash-history-filters">
                    <button type="button" class="btn-hist-filter active" data-status="all">Sude</button>
                    <button type="button" class="btn-hist-filter" data-status="pending">Paimahon</button>
                    <button type="button" class="btn-hist-filter" data-status="approved">Dipaloas</button>
                    <button type="button" class="btn-hist-filter" data-status="rejected">Ditolak</button>
                  </div>
                </div>
              </div>
              <div class="ot-table-scroll">
                <table class="ot-table">
                  <thead>
                    <tr>
                      <th>Tikki</th>
                      <th>Goar Tokoh</th>
                      <th>Hatorangan</th>
                      <th>Na Pangidohon</th>
                      <th style="text-align: right;">Status</th>
                    </tr>
                  </thead>
                  <tbody id="dashboard-history-body">
                    <tr class="dashboard-row-hover">
                      <td>26 Okt 2026</td>
                      <td style="font-weight: 600; color: var(--text-main);">Op. Dukit Talun</td>
                      <td>Penyelarasan urutan pomparan hombar tu batu ginjang prasasti 1982</td>
                      <td>Pengurus Parsadaan</td>
                      <td style="text-align: right;"><span class="ot-dash-status-pill approved">Dipaloas</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div id="history-timeline-container" style="width: 100%;"></div>
          </section>

          <!-- SECTION: HALAMAN SEJARAH & TURITURIAN (KHUSUS LOGIN) -->
          <section id="view-sejarah" class="app-main-section" style="display: none;">
            <div id="sejarah-view-container" style="width: 100%;"></div>
          </section>

          <!-- VIEW 3: GALERI & NASKAH -->
          <section id="view-gallery" class="app-main-section" style="display: none;">
            <div class="ot-page-header">
              <div>
                <h1 class="ot-page-title">Galeri &amp; Arsip Dokumen Naskah</h1>
                <p class="ot-page-subtitle">Inventaris prasasti batu tugu parningotan, surat parpadanan 1950, dan dokumentasi tokoh</p>
              </div>
              <button id="btn-upload-photo" class="ot-btn-primary" type="button">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
                Tambai Gombar / Naskah
              </button>
            </div>

            <div class="ot-toolbar" style="margin-bottom: 4px;">
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <select id="gal-filter-category" class="ot-select" aria-label="Filter kategori galeri">
                  <option value="all">Sude Kategori</option>
                  <option value="Foto Ompu / Tokoh">Foto Ompu / Tokoh</option>
                  <option value="Prasasti & Tugu">Prasasti &amp; Tugu</option>
                  <option value="Naskah Parpadanan">Naskah Parpadanan</option>
                  <option value="Dokumentasi Ulaon Adat">Dokumentasi Ulaon Adat</option>
                </select>
                <input id="gal-search-input" type="text" class="ot-input" style="height: 36px; width: 210px;" placeholder="Lului judul / tokoh..." />
              </div>
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <span id="ot-gallery-count" class="ot-status-badge" style="font-family: var(--font-mono);"></span>
                <div class="ot-segmented-group" id="gal-view-mode-group">
                  <button type="button" class="btn-gal-mode active" data-gal-mode="grid">Grid</button>
                  <button type="button" class="btn-gal-mode" data-gal-mode="table">Tabel</button>
                </div>
              </div>
            </div>

            <div id="gallery-grid-container" class="ot-gallery-grid"></div>

            <div id="gallery-table-card" class="ot-table-card" style="display: none;">
              <div class="ot-table-scroll">
                <table class="ot-table">
                  <thead>
                    <tr>
                      <th style="width: 52px;">No</th>
                      <th style="width: 96px;">Gombar</th>
                      <th>Barita Naskah / Dokumen</th>
                      <th>Keterangan Tokoh</th>
                      <th style="width: 140px;">Na Mambaen</th>
                      <th style="width: 96px; text-align: right;">Aksi</th>
                    </tr>
                  </thead>
                  <tbody id="table-archive-body"></tbody>
                </table>
              </div>
            </div>
          </section>

          <!-- VIEW 4: PARATURAN -->
          <section id="view-settings" class="app-main-section" style="display: none;">
            <div class="ot-page-header">
              <div>
                <h1 class="ot-page-title">Paraturan Akun &amp; Sistem</h1>
                <p class="ot-page-subtitle">Kelola identitas pomparan, keamanan kata sandi, bahasa aplikasi, dan tema tampilan</p>
              </div>
            </div>

            <div class="ot-settings-grid">
              <div class="ot-card">
                <h2 style="margin: 0 0 16px; font-size: 15px; font-weight: 600; color: var(--text-main); border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">Profil Pomparan &amp; Haundulon Akun</h2>
                <form id="form-user-settings" style="display: flex; flex-direction: column; gap: 14px;">
                  <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div>
                      <label class="ot-label" for="set-fullname">Goar Lengkap</label>
                      <input type="text" id="set-fullname" class="ot-input" style="width: 100%;" required>
                    </div>
                    <div>
                      <label class="ot-label" for="set-username">Username</label>
                      <input type="text" id="set-username" class="ot-input" style="width: 100%;">
                    </div>
                  </div>
                  <div>
                    <label class="ot-label" for="set-phone">Nomor WhatsApp</label>
                    <input type="text" id="set-phone" class="ot-input" style="width: 100%;" placeholder="0812xxxxxxxx">
                  </div>
                  <div>
                    <label class="ot-label" for="set-password-old">Sandi Na Leleng</label>
                    <input type="password" id="set-password-old" class="ot-input" style="width: 100%;" placeholder="Isi hanya jika ingin mengubah kata sandi">
                  </div>
                  <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div>
                      <label class="ot-label" for="set-password-new">Sandi Imbaru</label>
                      <input type="password" id="set-password-new" class="ot-input" style="width: 100%;" placeholder="Kosongkan jika tetap">
                    </div>
                    <div>
                      <label class="ot-label" for="set-password-confirm">Pangulahi Sandi Imbaru</label>
                      <input type="password" id="set-password-confirm" class="ot-input" style="width: 100%;" placeholder="Ulangi sandi baru">
                    </div>
                  </div>
                  <button type="submit" class="ot-btn-primary" style="align-self: flex-start;">Simpan Paturehon Akun</button>
                </form>
              </div>

              <div class="ot-card" style="gap: 16px;">
                <h2 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main); border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">Hata &amp; Rupa Visual</h2>
                <div>
                  <label class="ot-label" for="select-lang">Hata Ni Aplikasi</label>
                  <select id="select-lang" class="ot-select" style="width: 100%;">
                    <option value="batak" selected>Hata Batak (Toba)</option>
                    <option value="id">Bahasa Indonesia</option>
                  </select>
                </div>
                <div>
                  <label class="ot-label" for="select-theme">Rupa Visual (Tema)</label>
                  <select id="select-theme" class="ot-select" style="width: 100%;">
                    <option value="normal" selected>Tiur — Oat Milk Editorial (Light)</option>
                    <option value="dark">Golap — Deep Forest (Dark)</option>
                  </select>
                </div>
                <div>
                  <label class="ot-label" for="select-accessibility-mode">Aksesibilitas Natua-tua (Ukuran Teks &amp; Kontras)</label>
                  <select id="select-accessibility-mode" class="ot-select" style="width: 100%;">
                    <option value="normal" selected>Standar (Normal)</option>
                    <option value="elder">Mode Lansia — Teks Besar &amp; Kontras Tinggi</option>
                  </select>
                </div>
              </div>

              <div class="ot-card" style="gap: 14px;">
                <h2 id="settings-data-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main); border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">Data &amp; Cache Tarombo</h2>
                <p id="settings-data-desc" style="margin: 0; font-size: 12.5px; color: var(--text-muted); line-height: 1.55;">Segarkan cache silsilah sian server manang ekspor cadangan data lokal tu file JSON.</p>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                  <button id="btn-refresh-tree-cache" type="button" class="ot-btn-secondary">Segarkan Cache Tarombo</button>
                  <button id="btn-export-local-backup" type="button" class="ot-btn-primary">Ekspor Cadangan JSON</button>
                  <button id="btn-import-local-backup" type="button" class="ot-btn-secondary">Impor Cadangan JSON</button>
                  <input id="input-import-local-backup" type="file" accept="application/json,.json" style="display: none;" />
                </div>
              </div>
            </div>
          </section>

          <footer class="ot-footer">
            <div>&copy; 2026 <strong>Punguan Raja <span class="ot-sidabukke-red">Sidabukke</span> Dohot Boruna</strong></div>
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
              <span>Diramoti dohot hormat tu sude Pomparan Raja <span class="ot-sidabukke-red">Sidabukke</span></span>
              <button id="btn-open-shortcuts" type="button" class="ot-btn-ghost" style="height: 26px; padding: 0 8px; font-size: 11px;">Pintasan ?</button>
              <button id="btn-open-author-info" type="button" class="ot-btn-ghost" style="height: 26px; padding: 0 8px; font-size: 11px; color: var(--accent-red);">Sumber &amp; Penyusun</button>
            </div>
          </footer>
        </main>
      </div>
    </div>

    <!-- MOBILE BOTTOM NAVIGATION: KIRI BAGAN | TENGAH BONA/GALERI/PARATURAN | KANAN PROFIL -->
    <nav class="ot-mobile-nav" aria-label="Navigasi seluler">
      <button class="ot-mobile-slot" data-target="view-tree" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline></svg>
        <span>Bagan</span>
      </button>
      <button class="ot-mobile-slot active" data-target="view-dashboard" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        <span>Bona</span>
      </button>
      <button class="ot-mobile-slot ot-auth-only" data-target="view-gallery" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
        <span>Galeri</span>
      </button>
      <button class="ot-mobile-slot ot-auth-only" data-target="view-settings" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4"></path></svg>
        <span>Paraturan</span>
      </button>
      <button id="btn-mobile-account" class="ot-mobile-slot" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>Profil</span>
      </button>
    </nav>

    <!-- 1. MODAL DETAIL TOKOH -->
    <div id="modal-member-detail" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="detail-name" aria-hidden="true">
      <div class="modal-box-animated">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; gap: 11px;">
            <div id="detail-avatar" class="ot-detail-avatar" aria-hidden="true">RS</div>
            <div>
              <h3 id="detail-name" style="margin: 0; color: var(--text-main); font-size: 17px; font-weight: 600;">-</h3>
              <small id="detail-alias" style="color: var(--text-muted); font-size: 12px;"></small>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span id="detail-status" style="font-size: 11px; padding: 3px 8px; border-radius: 99px; font-weight: 500;">-</span>
            <button id="btn-close-detail-x" type="button" aria-label="Tutup Detail Tokoh" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer; line-height: 1;">&times;</button>
          </div>
        </div>

        <div id="detail-view-mode">
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12.5px; margin-bottom: 14px;">
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Sundut / Generasi</span>
              <strong id="detail-gen" style="font-family: var(--font-mono);">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Parripean (Istri / Boru)</span>
              <strong id="detail-spouse">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Huta / Bona Pasogit</span>
              <strong id="detail-origin">-</strong>
            </div>
          </div>

          <div>
            <span class="ot-label">Turi-turian &amp; Barita</span>
            <div id="detail-notes" style="font-size: 12.5px; line-height: 1.55; background: var(--bg-input); padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); color: var(--text-secondary);"></div>
          </div>

          <div id="detail-family-links" class="ot-detail-family-links"></div>

          <div style="display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap;">
            <button id="btn-detail-copy-tutur" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Salin Tutur</button>
            <button id="btn-detail-focus-tree" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Lacak di Bagan</button>
            <button id="btn-detail-partuturon" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Cek Tutur</button>
            <button id="btn-detail-download-card" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Unduh Kartu</button>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 8px;">
            <button id="btn-open-edit-member" class="ot-btn-primary" type="button" style="flex: 1;">Pature Data / Koreksi</button>
            <button id="btn-close-detail" class="ot-btn-secondary" type="button" style="flex: 1;">Tutup</button>
          </div>
        </div>

        <form id="form-edit-member" style="display: none; flex-direction: column; gap: 10px;">
          <input type="hidden" id="edit-member-id">
          <div>
            <label class="ot-label" for="edit-proposer">Goar &amp; No. WA Muna</label>
            <input type="text" id="edit-proposer" class="ot-input" style="width: 100%;" placeholder="Goar Muna / No. WA">
          </div>
          <div>
            <label class="ot-label" for="edit-spouse">Parripean (Istri / Boru aha)</label>
            <input type="text" id="edit-spouse" class="ot-input" style="width: 100%;" placeholder="Contoh: Boru Sinaga sian Urat">
          </div>
          <div>
            <label class="ot-label" for="edit-origin">Huta / Bona Pasogit</label>
            <input type="text" id="edit-origin" class="ot-input" style="width: 100%;" placeholder="Contoh: Tomok, Samosir">
          </div>
          <div>
            <label class="ot-label" for="edit-notes">Alasan Paturehon / Hatorangan Tutur</label>
            <textarea id="edit-notes" rows="3" class="ot-textarea" style="width: 100%;" placeholder="Suratkon data na sintong"></textarea>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button type="submit" class="ot-btn-primary" style="flex: 1; background: var(--accent-emerald);">Tongos Pangidoan</button>
            <button type="button" id="btn-cancel-edit" class="ot-btn-secondary" style="flex: 1;">Batal</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 2. MODAL TAMBAH POMPARAN -->
    <div id="modal-add-member" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-label="Tambai Pomparan / Sundut Imbaru" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 440px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <strong style="font-size: 14.5px; color: var(--text-main);">Tambai Pomparan / Sundut Imbaru</strong>
          <button id="btn-close-add-modal" type="button" aria-label="Tutup Form Tambah Pomparan" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <form id="form-add-member" style="display: flex; flex-direction: column; gap: 12px;">
          <input type="hidden" id="add-parent-id">
          <div style="background: var(--bg-input); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 10px 12px; font-size: 12px;">
            <span style="color: var(--text-muted);">Amang / Ompu Pangkal:</span>
            <strong id="add-parent-name" style="color: var(--accent-red); margin-left: 4px;">-</strong>
          </div>
          <div>
            <label class="ot-label" for="add-fullname">Goar Lengkap Tokoh</label>
            <input type="text" id="add-fullname" class="ot-input" style="width: 100%;" required minlength="2" placeholder="Contoh: Gindo Sidabukke">
          </div>
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label class="ot-label" for="add-tarombo-name">Goar Tutur / Panggilan</label>
              <input type="text" id="add-tarombo-name" class="ot-input" style="width: 100%;" placeholder="Contoh: Op. Ni Unggul II">
            </div>
            <div>
              <label class="ot-label" for="add-generation">Sundut (Generasi Pa)</label>
              <input type="number" id="add-generation" class="ot-input" style="width: 100%;" required min="1" max="30">
            </div>
          </div>
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label class="ot-label" for="add-gender">Jenis Kelamin</label>
              <select id="add-gender" class="ot-select" style="width: 100%;">
                <option value="MALE" selected>Baoa (Laki-laki)</option>
                <option value="FEMALE">Boru (Perempuan)</option>
              </select>
            </div>
            <div>
              <label class="ot-label" for="add-is-alive">Status Ngolu</label>
              <select id="add-is-alive" class="ot-select" style="width: 100%;">
                <option value="true" selected>Mangolu Dope (Hidup)</option>
                <option value="false">Nunga Marujung Ngolu (Wafat)</option>
              </select>
            </div>
          </div>
          <div>
            <label class="ot-label" for="add-spouse">Parripean (Istri / Boru aha)</label>
            <input type="text" id="add-spouse" class="ot-input" style="width: 100%;" placeholder="Contoh: Boru Simbolon sian Pangururan">
          </div>
          <div>
            <label class="ot-label" for="add-origin">Huta / Bona Pasogit</label>
            <input type="text" id="add-origin" class="ot-input" style="width: 100%;" placeholder="Contoh: Tomok, Samosir">
          </div>
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button type="submit" class="ot-btn-primary" style="flex: 1; background: var(--accent-emerald);">Simpan &amp; Sinkronhon</button>
            <button type="button" id="btn-cancel-add" class="ot-btn-secondary" style="flex: 1;">Batal</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 3. MODAL AUTH (OVERTHINKER WEB UI ENGINEER — LINEAR / VERCEL STYLE) -->
    <div id="modal-auth" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-label="Portal Pomparan Sidabukke" aria-hidden="true">
      <div class="modal-box-animated ot-auth-card">
        <div class="ot-auth-header">
          <div class="ot-auth-brand">
            <div class="ot-logo-circle" style="width: 40px; height: 40px; padding: 6px;">
              <img src="./logo-siluet.svg" alt="Logo Tarombo" />
            </div>
            <div>
              <h3 class="ot-auth-title">Portal Pomparan <span class="ot-sidabukke-red">Sidabukke</span></h3>
              <p class="ot-auth-subtitle">Akses dashboard silsilah, galeri naskah, dan usulan tutur</p>
            </div>
          </div>
          <button id="btn-close-auth" type="button" aria-label="Tutup Portal Akun" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer; line-height: 1;">&times;</button>
        </div>

        <div class="ot-auth-tabs">
          <button id="tab-btn-login" class="ot-auth-tab active" type="button">Bongot Akun</button>
          <button id="tab-btn-register" class="ot-auth-tab" type="button">Daftar Akun Imbaru</button>
        </div>

        <div id="auth-inline-error" class="ot-auth-error" role="alert"></div>

        <form id="form-auth" style="display: flex; flex-direction: column; gap: 14px;">
          <div>
            <label id="lbl-auth-identifier" class="ot-label" for="auth-identifier">Username atau Email</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </span>
              <input type="text" id="auth-identifier" class="ot-input ot-input-with-icon" required placeholder="Masukkan username atau email" autocomplete="username">
            </div>
          </div>

          <div>
            <label id="lbl-auth-password" class="ot-label" for="auth-password">Kata Sandi</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </span>
              <input type="password" id="auth-password" class="ot-input ot-input-with-icon" required placeholder="••••••••" autocomplete="current-password">
              <button id="btn-toggle-auth-pass" class="ot-pass-toggle" type="button" title="Tampilkan atau sembunyikan kata sandi" aria-label="Toggle password visibility">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
            </div>
          </div>

          <button id="btn-submit-login" type="submit" class="ot-btn-primary ot-auth-submit">Mambongoti Akun</button>
        </form>

        <form id="form-register" style="display: none; flex-direction: column; gap: 12px;">
          <div>
            <label class="ot-label" for="reg-fullname">Goar Lengkap</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </span>
              <input type="text" id="reg-fullname" class="ot-input ot-input-with-icon" required placeholder="Contoh: Gindo Sidabukke">
            </div>
          </div>

          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label class="ot-label" for="reg-username">Username</label>
              <input type="text" id="reg-username" class="ot-input" style="width: 100%; height: 40px; border-radius: 10px;" required minlength="3" placeholder="username">
            </div>
            <div>
              <label class="ot-label" for="reg-phone">Nomor WhatsApp (Verifikasi WA)</label>
              <input type="text" id="reg-phone" class="ot-input" style="width: 100%; height: 40px; border-radius: 10px;" required minlength="9" placeholder="0812xxxxxxx">
            </div>
          </div>
          <div>
            <label id="lbl-reg-token" class="ot-label" for="reg-token">Token Undangan Role (Opsional)</label>
            <input type="text" id="reg-token" class="ot-input" style="width: 100%; height: 40px; border-radius: 10px;" placeholder="Kosongkan untuk Anggota, atau masukkan token">
          </div>

          <div>
            <label id="lbl-reg-password" class="ot-label" for="reg-password">Kata Sandi</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </span>
              <input type="password" id="reg-password" class="ot-input ot-input-with-icon" required minlength="6" placeholder="Minimal 6 karakter" autocomplete="new-password">
              <button id="btn-toggle-reg-pass" class="ot-pass-toggle" type="button" title="Tampilkan atau sembunyikan kata sandi" aria-label="Toggle register password visibility">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
            </div>
          </div>

          <button id="btn-submit-register" type="submit" class="ot-btn-primary ot-auth-submit" style="background: var(--accent-emerald);">Pajongjong Akun</button>
        </form>
      </div>
    </div>


    <!-- 5. MODAL TAMBAH GALERI & NASKAH (FOTO OMPU / PRASASTI / NASKAH / ADAT) -->
    <div id="modal-upload-gallery" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="gal-modal-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 480px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <strong id="gal-modal-title" style="font-size: 15px; color: var(--text-main);">Tambai Gombar Ompu &amp; Naskah</strong>
          <button id="btn-close-upload-gallery" type="button" aria-label="Tutup Form Galeri" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <form id="form-upload-gallery" style="display: flex; flex-direction: column; gap: 12px;">
          <div>
            <label id="gal-lbl-category" class="ot-label" for="gal-category">Tujuan / Kategori Arsip</label>
            <select id="gal-category" class="ot-select" style="width: 100%; height: 38px;">
              <option value="Foto Ompu / Tokoh">Foto Ompu / Tokoh Keluarga</option>
              <option value="Prasasti & Tugu">Prasasti &amp; Tugu Parningotan</option>
              <option value="Naskah Parpadanan">Naskah Parpadanan / Surat Kuno</option>
              <option value="Dokumentasi Ulaon Adat">Dokumentasi Ulaon Adat</option>
            </select>
          </div>
          <div>
            <label id="gal-lbl-title" class="ot-label" for="gal-title">Goar / Barita Naskah</label>
            <input id="gal-title" type="text" class="ot-input" style="width: 100%;" required placeholder="Umpama: Foto Op. Dukit Talun / Tugu 1982" />
          </div>
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label id="gal-lbl-person" class="ot-label" for="gal-person">Tokoh / Ompu Terkait</label>
              <input id="gal-person" type="text" class="ot-input" style="width: 100%;" required placeholder="Umpama: Op. Dukit Talun" />
            </div>
            <div>
              <label id="gal-lbl-year" class="ot-label" for="gal-year">Taon / Lokasi</label>
              <input id="gal-year" type="text" class="ot-input" style="width: 100%;" placeholder="Umpama: 1982 · Samosir" />
            </div>
          </div>
          <div>
            <label id="gal-lbl-file" class="ot-label" for="gal-file">Pillit Gombar (JPG / PNG / WebP)</label>
            <div id="gal-dropzone" class="ot-dropzone">
              <p class="ot-dropzone-hint">Tarik &amp; lepas gombar di son manang klik laho mamillit file</p>
              <input id="gal-file" type="file" accept="image/*" class="ot-input" style="width: 100%; padding: 6px;" />
              <div id="gal-file-meta" class="ot-dropzone-meta" style="display: none;"></div>
            </div>
            <div id="gal-preview-wrap" style="display: none; margin-top: 8px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border-color); max-height: 150px;">
              <img id="gal-preview-img" src="" alt="Pratinjau" style="width: 100%; height: 140px; object-fit: cover; display: block;" />
            </div>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button id="btn-submit-gallery" type="submit" class="ot-btn-primary" style="flex: 1;">Simpan tu Galeri</button>
            <button id="btn-cancel-upload-gallery" type="button" class="ot-btn-secondary" style="flex: 1;">Batal</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 6. MODAL PREVIEW GALERI -->
    <div id="modal-gallery-preview" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="gp-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 620px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px; gap: 10px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span id="gp-category" style="font-family: var(--font-mono); font-size: 10.5px; color: var(--accent-red); font-weight: 600;">-</span>
              <span id="gp-counter" class="ot-gp-counter">1 / 1</span>
            </div>
            <h3 id="gp-title" style="margin: 2px 0 0; font-size: 17px; color: var(--text-main);">-</h3>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <button id="btn-gp-zoom" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 9px; font-size: 11px;">Zoom</button>
            <button id="btn-close-gp" type="button" aria-label="Tutup Pratinjau Galeri" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
          </div>
        </div>
        <div class="ot-gp-stage">
          <button id="btn-gp-prev" type="button" class="ot-gp-nav ot-gp-prev" aria-label="Gombar sabolumnya">&lsaquo;</button>
          <img id="gp-img" src="" alt="Dokumen Galeri" class="ot-gp-img" style="width: 100%; max-height: 360px; object-fit: cover;" />
          <button id="btn-gp-next" type="button" class="ot-gp-nav ot-gp-next" aria-label="Gombar mangihut">&rsaquo;</button>
        </div>
        <p id="gp-desc" style="margin: 12px 0 0; font-size: 13px; color: var(--text-secondary); line-height: 1.6;">-</p>
      </div>
    </div>

    <!-- 7. MODAL ROLE & TOKEN REGISTRASI (DIAKSES DARI DROPDOWN PROFIL) -->
    <div id="modal-meeting-role" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="dash-meeting-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 440px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <strong id="dash-meeting-title" style="font-size: 15px; color: var(--text-main);">Role &amp; Token Registrasi</strong>
            <span class="ot-status-badge" style="font-size: 10.5px;"><span class="ot-status-dot"></span>Aktif</span>
          </div>
          <button id="btn-close-meeting-modal" type="button" aria-label="Tutup Info Role dan Token" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12.5px;">
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <span id="dash-role-label" style="color: var(--text-muted);">Role Akun</span>
            <strong id="dash-user-role" style="color: var(--accent-red); font-weight: 600;">-</strong>
          </div>
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <span id="dash-meeting-role-label" style="color: var(--text-muted);">Verifikasi WhatsApp</span>
            <strong id="dash-meeting-role" style="color: var(--accent-emerald); font-weight: 600;">Terverifikasi WA</strong>
          </div>
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <div style="min-width: 0;">
              <span id="dash-meeting-token-label" style="display: block; font-size: 10.5px; color: var(--text-muted);">Token Undangan Registrasi</span>
              <code id="dash-meeting-token" style="font-family: var(--font-mono); font-size: 11.5px; color: var(--text-main); font-weight: 600;">SIDABUKKE-REG-2026</code>
            </div>
            <button id="btn-copy-meeting-token" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Salin</button>
          </div>
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <div style="min-width: 0;">
              <span id="dash-session-token-label" style="display: block; font-size: 10.5px; color: var(--text-muted);">Token Sesi</span>
              <code id="dash-session-token" style="font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary);">-</code>
            </div>
            <button id="btn-copy-session-token" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Salin</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 8. MODAL CEK PARTUTURON (KALKULATOR HUBUNGAN KEKERABATAN BATAK TOBA) -->
    <div id="modal-partuturon" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="partuturon-modal-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 560px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div>
            <strong id="partuturon-modal-title" style="font-size: 15px; color: var(--text-main);">Cek Partuturon / Martutur</strong>
            <span class="font-batak" style="display: block; font-size: 11px; color: var(--accent-red);">ᯇᯒ᯲ᯖᯮᯖᯮᯒᯉᯬ᯲ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
          </div>
          <button id="btn-close-partuturon" type="button" aria-label="Tutup Kalkulator Partuturon" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <div class="ot-partuturon-grid" style="margin-bottom: 14px;">
          <div>
            <label id="partuturon-lbl-a" class="ot-label" for="partuturon-person-a">Tokoh Parjolo (A)</label>
            <input id="partuturon-filter-a" type="text" class="ot-input" style="width: 100%; height: 32px; font-size: 12px; margin-bottom: 6px;" placeholder="Filter goar tokoh A..." autocomplete="off" />
            <select id="partuturon-person-a" class="ot-select" style="width: 100%; height: 38px;"></select>
          </div>
          <button id="btn-swap-partuturon" type="button" class="ot-btn-secondary" style="height: 38px; padding: 0 12px;" title="Tukar posisi A dan B">&harr;</button>
          <div>
            <label id="partuturon-lbl-b" class="ot-label" for="partuturon-person-b">Tokoh Paduahon (B)</label>
            <input id="partuturon-filter-b" type="text" class="ot-input" style="width: 100%; height: 32px; font-size: 12px; margin-bottom: 6px;" placeholder="Filter goar tokoh B..." autocomplete="off" />
            <select id="partuturon-person-b" class="ot-select" style="width: 100%; height: 38px;"></select>
          </div>
        </div>
        <div id="partuturon-result-box" class="ot-partuturon-result"></div>
        <div style="display: flex; justify-content: flex-end; margin-top: 12px;">
          <button id="btn-copy-partuturon" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 14px; font-size: 12px;">Salin Hasil Partuturon</button>
        </div>
      </div>
    </div>

    <!-- 8B. MODAL PINTASAN KEYBOARD (?) -->
    <div id="modal-shortcuts" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="shortcuts-modal-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 440px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <strong id="shortcuts-modal-title" style="font-size: 15px; color: var(--text-main);">Pintasan Keyboard</strong>
          <button id="btn-close-shortcuts" type="button" aria-label="Tutup Pintasan Keyboard" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <div class="ot-shortcut-list">
          <div class="ot-shortcut-row"><span>Cari Tokoh di Bagan Tarombo</span><kbd class="ot-kbd">/</kbd></div>
          <div class="ot-shortcut-row"><span>Buka Daftar Pintasan</span><kbd class="ot-kbd">?</kbd></div>
          <div class="ot-shortcut-row"><span>Tutup Modal / Bersihkan Fokus</span><kbd class="ot-kbd">Esc</kbd></div>
          <div class="ot-shortcut-row"><span>Geser Kanvas Tarombo</span><kbd class="ot-kbd">Panah</kbd></div>
          <div class="ot-shortcut-row"><span>Zoom In / Out Kanvas</span><kbd class="ot-kbd">+ / -</kbd></div>
          <div class="ot-shortcut-row"><span>Reset Zoom &amp; Posisi Kanvas</span><kbd class="ot-kbd">0</kbd></div>
        </div>
      </div>
    </div>

    <!-- BACK TO TOP FLOATING BUTTON -->
    <button id="btn-back-to-top" class="ot-back-to-top" type="button" title="Mulak tu Ginjang / Kembali ke Atas" aria-label="Kembali ke Atas">
      <svg class="ui-icon" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
    </button>

    <!-- 8C. GLOBAL COMMAND PALETTE (Cmd/Ctrl + K) -->
    <div id="modal-command-palette" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-label="Command Palette" aria-hidden="true">
      <div class="modal-box-animated ot-cmd-palette-box">
        <div class="ot-cmd-input-row">
          <svg class="ui-icon" style="color: var(--text-muted); width: 16px; height: 16px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input id="cmd-palette-input" type="text" class="ot-cmd-input" placeholder="Lului tokoh tarombo, halaman, manang aksi..." autocomplete="off" />
          <kbd class="ot-kbd">Esc</kbd>
        </div>
        <div id="cmd-palette-list" class="ot-cmd-list"></div>
      </div>
    </div>


  `;

  document.body.innerHTML = appHtml;
}
