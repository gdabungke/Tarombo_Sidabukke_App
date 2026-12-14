/**
 * FUNGSI KODE: tableRenderer.ts
 * Visualisasi Silsilah Mode Tabel Direktori Lengkap
 * Overthinker Web UI Architect: Search Bar, Pagination, & Tabular-Nums
 */
import gsap from "gsap";
import { prefersReducedMotion } from "./motion.js";
import { escapeHtml, findBranchNodeRecursive, fetchGenealogyTreeData, fuzzyBatakMatch, pruneByMaxGen } from "./config.js";
import { openModalFromRenderer, openAddChildModalFromRenderer } from "./modalHelper.js";
import { t } from "./i18n.js";

export async function renderGenealogyTable(
  containerSelector: string,
  branchFilter?: string,
  maxGenFilter?: number,
  initialQuery = "",
  initialStatusFilter: "all" | "alive" | "deceased" = "all"
) {
  const container = document.querySelector(containerSelector) as HTMLElement;
  if (!container) return;

  container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">${t("Mamillit data tabel...", "Memuat data tabel...")}</div>`;

  try {
    const fetched = await fetchGenealogyTreeData();
    let rootData = fetched.rootData;

    if (!rootData) {
      container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">Data silsilah kosong.</div>`;
      return;
    }

    let branchRootName = "";
    if (branchFilter && branchFilter.trim() !== "") {
      const match = findBranchNodeRecursive(rootData, branchFilter);
      if (match) {
        rootData = match;
        branchRootName = match.fullName || branchFilter;
      }
    }

    if (maxGenFilter && maxGenFilter > 0) {
      rootData = pruneByMaxGen(rootData, maxGenFilter);
    }

function getBranchMeta(branchName: string): { color: string; label: string } {
  const lower = branchName.toLowerCase();
  if (lower.includes("dukit talun")) return { color: "#9D2929", label: "op-dukit-talun" };
  if (lower.includes("marsait lipan") || lower.includes("guru marsait")) return { color: "#C69B52", label: "op-marsait-lipan" };
  if (lower.includes("ni unggul")) return { color: "#3B5B75", label: "op-ni-unggul" };
  return { color: "#171717", label: "bona" };
}

    const flatList: any[] = [];
    function flatten(node: any, parentName = "-", depth = 0, inheritedBranch = "") {
      const children = node.children || node._children || [];
      const hasChildren = children.length > 0;
      const branchOwner = inheritedBranch ? inheritedBranch : (depth === 1 ? (node.fullName || "") : "");
      flatList.push({ ...node, parentName, hasChildren, branchOwner });
      for (const child of children) {
        flatten(child, node.fullName || "-", depth + 1, branchOwner);
      }
    }
    flatten(rootData, "-", 0, branchRootName);

    // State pencarian, filter status, sorting & paginasi tabel
    let searchQuery = initialQuery;
    let statusFilter: "all" | "alive" | "deceased" = initialStatusFilter;
    let sortBy: "gen" | "name" | "origin" | "parent" | "status" = "gen";
    let sortDir: "asc" | "desc" = "asc";
    let currentPage = 1;
    let totalPages = 1;
    let pageSize = 10;

    container.innerHTML = `
      <div class="ot-table-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 14px 16px; border-bottom: 1px solid var(--border-color); background: var(--bg-elevated);">
          <div class="ot-search-box" style="flex: 1; max-width: 340px;">
            <svg class="ui-icon" style="color: var(--text-muted); width: 14px; height: 14px; flex-shrink: 0;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input id="ot-table-search-input" type="text" placeholder="Lului goar, amang, parripean, manang huta..." />
          </div>
          <div style="display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--text-muted); flex-wrap: wrap;">
            <select id="ot-table-status-filter" class="ot-select" style="height: 32px;">
              <option value="all"${statusFilter === "all" ? " selected" : ""}>${t("Sude Status", "Semua Status")}</option>
              <option value="alive"${statusFilter === "alive" ? " selected" : ""}>${t("Mangolu", "Hidup")}</option>
              <option value="deceased"${statusFilter === "deceased" ? " selected" : ""}>${t("Marujung Ngolu", "Wafat")}</option>
            </select>
            <label for="ot-table-page-size">${t("Baris:", "Baris:")}</label>
            <select id="ot-table-page-size" class="ot-select" style="height: 32px;">
              <option value="10" selected>10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="9999">${t("Sude", "Semua")}</option>
            </select>
          </div>
        </div>

        <div class="ot-table-scroll">
          <table class="ot-table">
            <thead>
              <tr>
                <th class="ot-sortable-th" data-sort="gen" aria-sort="ascending" tabindex="0" style="width: 96px;">Sundut <span class="ot-sort-indicator">↑</span></th>
                <th class="ot-sortable-th" data-sort="name" aria-sort="none" tabindex="0">Goar Lengkap <span class="ot-sort-indicator"></span></th>
                <th class="ot-sortable-th" data-sort="parent" aria-sort="none" tabindex="0">Amang / Ompu <span class="ot-sort-indicator"></span></th>
                <th>Parripean</th>
                <th class="ot-sortable-th" data-sort="origin" aria-sort="none" tabindex="0">Huta / Bona Pasogit <span class="ot-sort-indicator"></span></th>
                <th class="ot-sortable-th" data-sort="status" aria-sort="none" tabindex="0" style="text-align: center; width: 120px;">Status <span class="ot-sort-indicator"></span></th>
                <th style="text-align: center; width: 185px;">Pambahenan</th>
              </tr>
            </thead>
            <tbody id="ot-table-body"></tbody>
          </table>
        </div>

        <div class="ot-pagination-bar">
          <span id="ot-table-summary" style="font-family: var(--font-mono); font-variant-numeric: tabular-nums;">-</span>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button id="ot-table-prev" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Najolo</button>
            <span id="ot-table-page-info" style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-size: 12px; color: var(--text-main); min-width: 72px; text-align: center;">1 / 1</span>
            <button id="ot-table-next" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Muse</button>
          </div>
        </div>
      </div>
    `;

    const tbody = container.querySelector("#ot-table-body") as HTMLElement;
    const summaryEl = container.querySelector("#ot-table-summary") as HTMLElement;
    const pageInfoEl = container.querySelector("#ot-table-page-info") as HTMLElement;
    const btnPrev = container.querySelector("#ot-table-prev") as HTMLButtonElement;
    const btnNext = container.querySelector("#ot-table-next") as HTMLButtonElement;
    const searchInput = container.querySelector("#ot-table-search-input") as HTMLInputElement;
    const statusFilterSelect = container.querySelector("#ot-table-status-filter") as HTMLSelectElement;
    const pageSizeSelect = container.querySelector("#ot-table-page-size") as HTMLSelectElement;

    if (searchInput && initialQuery) searchInput.value = initialQuery;
    const renderRows = () => {
      const q = searchQuery.trim();
      let filtered = flatList.filter((item) => {
        if (statusFilter === "alive" && !item.isAlive) return false;
        if (statusFilter === "deceased" && item.isAlive) return false;
        if (!q) return true;
        const haystack = [
          item.fullName || "",
          item.taromboName || "",
          item.parentName || "",
          item.spouseInfo || "",
          item.originVillage || "",
          `sundut ${item.generationLevel || ""}`,
        ].join(" ");
        return fuzzyBatakMatch(haystack, q);
      });

      filtered = filtered.slice().sort((a, b) => {
        let cmp = 0;
        if (sortBy === "gen") {
          cmp = (Number(a.generationLevel) || 0) - (Number(b.generationLevel) || 0);
          if (cmp === 0) cmp = (a.fullName || "").localeCompare(b.fullName || "", "id");
        } else if (sortBy === "name") {
          cmp = (a.fullName || "").localeCompare(b.fullName || "", "id");
        } else if (sortBy === "parent") {
          cmp = (a.parentName || "").localeCompare(b.parentName || "", "id");
        } else if (sortBy === "origin") {
          cmp = (a.originVillage || "").localeCompare(b.originVillage || "", "id");
        } else if (sortBy === "status") {
          cmp = Number(Boolean(b.isAlive)) - Number(Boolean(a.isAlive));
        }
        return sortDir === "asc" ? cmp : -cmp;
      });

      const totalItems = filtered.length;
      totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      if (currentPage > totalPages) currentPage = totalPages;

      const startIdx = (currentPage - 1) * pageSize;
      const endIdx = Math.min(startIdx + pageSize, totalItems);
      const pageItems = filtered.slice(startIdx, endIdx);

      if (pageItems.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="7" style="text-align: center; padding: 32px; color: var(--text-muted);">
              <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
                <span>${t("Ndang adong data tokoh na hombar tu filter saonari.", "Tidak ada data tokoh yang cocok dengan filter saat ini.")}</span>
                <button id="btn-table-reset-filter" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button>
              </div>
            </td>
          </tr>
        `;
      } else {
        tbody.innerHTML = pageItems
          .map((item) => {
            const isAlive = Boolean(item.isAlive);
            const statusLabel = isAlive ? "Mangolu" : "Marujung Ngolu";
            const badgeBg = isAlive ? "rgba(45, 106, 79, 0.14)" : "rgba(107, 114, 128, 0.14)";
            const badgeColor = isAlive ? "var(--accent-emerald)" : "var(--text-muted)";
            const spouse =
              item.spouseInfo && item.spouseInfo.trim() !== ""
                ? escapeHtml(item.spouseInfo)
                : `<span style="color: var(--text-muted); font-style: italic;">Belum diisi</span>`;
            const origin =
              item.originVillage && item.originVillage.trim() !== ""
                ? escapeHtml(item.originVillage)
                : `<span style="color: var(--text-muted); font-style: italic;">Belum diisi</span>`;

            const branch = getBranchMeta(item.branchOwner || "");
            return `
              <tr class="dashboard-row-hover">
                <td style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-weight: 600; color: var(--accent-red); white-space: nowrap;">
                  <span style="background: var(--accent-red-soft); padding: 2px 7px; border-radius: 6px;">G${escapeHtml(String(item.generationLevel || "-"))}</span>
                </td>
                <td>
                  <div style="display: flex; align-items: center; gap: 7px;">
                    <span style="width: 8px; height: 8px; border-radius: 9999px; background: ${branch.color}; flex-shrink: 0;"></span>
                    <strong style="color: var(--text-main);">${escapeHtml(item.fullName || "Tanpa Nama")}</strong>
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px; margin-top: 3px; padding-left: 15px;">
                    <span style="font-family: var(--font-mono); font-size: 10px; color: ${branch.color};">${branch.label}</span>
                    ${
                      item.taromboName && item.taromboName !== item.fullName
                        ? `<span style="font-size: 11px; color: var(--text-muted);">· ${escapeHtml(item.taromboName)}</span>`
                        : ""
                    }
                  </div>
                </td>
                <td style="color: var(--text-muted);">${escapeHtml(item.parentName || "-")}</td>
                <td>${spouse}</td>
                <td>${origin}</td>
                <td style="text-align: center;">
                  <span style="font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 99px; background: ${badgeBg}; color: ${badgeColor}; white-space: nowrap;">
                    ${statusLabel}
                  </span>
                </td>
                <td style="text-align: center;">
                  <div style="display: flex; align-items: center; justify-content: center; gap: 6px;">
                    <button class="ot-btn-secondary btn-table-focus"
                      type="button"
                      data-name="${escapeHtml(item.fullName || "")}"
                      title="Lacak di Bagan Tarombo"
                      style="height: 28px; padding: 0 8px; font-size: 11.5px;">
                      Lacak
                    </button>
                    <button class="ot-btn-secondary btn-table-view"
                      type="button"
                      data-id="${escapeHtml(item.id || "")}"
                      data-name="${escapeHtml(item.fullName || "Tanpa Nama")}"
                      data-alias="${escapeHtml(item.taromboName || "")}"
                      data-alive="${isAlive}"
                      data-gen="${escapeHtml(String(item.generationLevel || "-"))}"
                      data-spouse="${escapeHtml(item.spouseInfo || "")}"
                      data-origin="${escapeHtml(item.originVillage || "")}"
                      data-notes="${escapeHtml(item.notes || "")}"
                      style="height: 28px; padding: 0 9px; font-size: 11.5px;">
                      <svg class="ui-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                      Detail
                    </button>
                    ${
                      !item.hasChildren
                        ? `<button class="ot-btn-primary btn-table-add"
                            type="button"
                            data-parent-id="${escapeHtml(item.id || "")}"
                            data-parent-name="${escapeHtml(item.fullName || "Tanpa Nama")}"
                            data-gen="${escapeHtml(String(item.generationLevel || 1))}"
                            title="Tambah anak"
                            style="height: 28px; width: 28px; padding: 0; background: var(--accent-emerald);">
                            <svg class="ui-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                          </button>`
                        : ""
                    }
                  </div>
                </td>
              </tr>
            `;
          })
          .join("");
      }

      summaryEl.textContent =
        totalItems === 0
          ? t("0 tokoh jumpang", "0 tokoh ditemukan")
          : t(
              `Pataridahon ${startIdx + 1}–${endIdx} sian ${totalItems} tokoh`,
              `Menampilkan ${startIdx + 1}–${endIdx} dari ${totalItems} tokoh`
            );
      pageInfoEl.textContent = `${currentPage} / ${totalPages}`;
      btnPrev.disabled = currentPage <= 1;
      btnNext.disabled = currentPage >= totalPages;
      btnPrev.style.opacity = btnPrev.disabled ? "0.45" : "1";
      btnNext.style.opacity = btnNext.disabled ? "0.45" : "1";

      // Bind reset filter jika tabel kosong
      tbody.querySelector("#btn-table-reset-filter")?.addEventListener("click", () => {
        searchQuery = "";
        statusFilter = "all";
        currentPage = 1;
        searchInput.value = "";
        statusFilterSelect.value = "all";
        const masterStatus = document.getElementById("master-status-filter") as HTMLSelectElement | null;
        if (masterStatus) masterStatus.value = "all";
        renderRows();
      });

      // Bind modal actions untuk baris yang sedang tampil
      tbody.querySelectorAll(".btn-table-focus").forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.getAttribute("data-name") || "";
          if (name) window.dispatchEvent(new CustomEvent("tarombo:focus-member", { detail: name }));
        });
      });

      tbody.querySelectorAll(".btn-table-view").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = {
            id: btn.getAttribute("data-id"),
            fullName: btn.getAttribute("data-name"),
            taromboName: btn.getAttribute("data-alias"),
            isAlive: btn.getAttribute("data-alive") === "true",
            generationLevel: parseInt(btn.getAttribute("data-gen") || "1"),
            spouseInfo: btn.getAttribute("data-spouse"),
            originVillage: btn.getAttribute("data-origin"),
            notes: btn.getAttribute("data-notes"),
          };
          openModalFromRenderer(item);
        });
      });

      tbody.querySelectorAll(".btn-table-add").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          e.preventDefault();
          const parentId = btn.getAttribute("data-parent-id") || "";
          const parentName = btn.getAttribute("data-parent-name") || "Tokoh Ini";
          const currentGen = parseInt(btn.getAttribute("data-gen") || "1") || 1;
          openAddChildModalFromRenderer({ id: parentId, fullName: parentName }, currentGen);
        });
      });
    };

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      currentPage = 1;
      renderRows();
    });

    statusFilterSelect.addEventListener("change", () => {
      statusFilter = (statusFilterSelect.value as "all" | "alive" | "deceased") || "all";
      const masterStatus = document.getElementById("master-status-filter") as HTMLSelectElement | null;
      if (masterStatus && masterStatus.value !== statusFilter) {
        masterStatus.value = statusFilter;
      }
      currentPage = 1;
      renderRows();
    });

    container.querySelectorAll(".ot-sortable-th").forEach((th) => {
      const triggerSort = () => {
        const key = th.getAttribute("data-sort") as "gen" | "name" | "origin" | "parent" | "status";
        if (!key) return;
        if (sortBy === key) {
          sortDir = sortDir === "asc" ? "desc" : "asc";
        } else {
          sortBy = key;
          sortDir = "asc";
        }
        container.querySelectorAll(".ot-sortable-th").forEach((h) => {
          h.setAttribute("aria-sort", "none");
          const span = h.querySelector(".ot-sort-indicator");
          if (span) span.textContent = "";
        });
        th.setAttribute("aria-sort", sortDir === "asc" ? "ascending" : "descending");
        const ind = th.querySelector(".ot-sort-indicator");
        if (ind) ind.textContent = sortDir === "asc" ? "↑" : "↓";
        currentPage = 1;
        renderRows();
      };
      th.addEventListener("click", triggerSort);
      th.addEventListener("keydown", (e: Event) => {
        const ke = e as KeyboardEvent;
        if (ke.key === "Enter" || ke.key === " ") {
          ke.preventDefault();
          triggerSort();
        }
      });
    });

    pageSizeSelect.addEventListener("change", () => {
      pageSize = parseInt(pageSizeSelect.value, 10) || 10;
      currentPage = 1;
      renderRows();
    });

    btnPrev.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage -= 1;
        renderRows();
      }
    });

    btnNext.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage += 1;
        renderRows();
      }
    });

    renderRows();
  } catch (err) {
    console.error("Gagal memuat tabel silsilah:", err);
    container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--accent-red); padding: 40px;">Gagal memuat tabel silsilah.</div>`;
  }
}
