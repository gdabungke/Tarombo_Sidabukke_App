/**
 * FUNGSI KODE: listRenderer.ts
 * Visualisasi Silsilah Mode Daftar Hirarki Bergaya GitHub Branch Rail
 * Overthinker Web UI Architect: Kartu bersih, Aksara Batak, & branch color rail
 */
import gsap from "gsap";
import { prefersReducedMotion } from "./motion.js";
import { escapeHtml, findBranchNodeRecursive, fetchGenealogyTreeData, fuzzyBatakMatch, pruneByMaxGen } from "./config.js";
import { openModalFromRenderer, openAddChildModalFromRenderer } from "./modalHelper.js";
import { showToast } from "./toast.js";
import { t } from "./i18n.js";

function getBranchColorAndLabel(branchKey: string): { color: string; label: string } {
  const lower = branchKey.toLowerCase();
  if (lower.includes("dukit talun")) return { color: "#9D2929", label: "op-dukit-talun" };
  if (lower.includes("marsait lipan") || lower.includes("guru marsait")) return { color: "#C69B52", label: "op-marsait-lipan" };
  if (lower.includes("ni unggul")) return { color: "#3B5B75", label: "op-ni-unggul" };
  return { color: "#171717", label: "bona" };
}

export async function renderGenealogyList(
  containerSelector: string,
  branchFilter?: string,
  maxGenFilter?: number,
  statusFilter: "all" | "alive" | "deceased" = "all"
) {
  const container = document.querySelector(containerSelector) as HTMLElement;
  if (!container) return;

  container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">${t("Mamillit data silsilah...", "Memuat daftar silsilah...")}</div>`;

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

    function buildListHtml(node: any, depth = 0, inheritedBranchName = "", lineagePath: string[] = []): string {
      const isAlive = Boolean(node.isAlive);
      const statusLabel = isAlive ? "Mangolu" : "Marujung Ngolu";
      const badgeBg = isAlive ? "rgba(45, 106, 79, 0.14)" : "rgba(107, 114, 128, 0.14)";
      const badgeColor = isAlive ? "var(--accent-emerald)" : "var(--text-muted)";
      const spouse = node.spouseInfo && node.spouseInfo.trim() !== "" ? escapeHtml(node.spouseInfo) : "Ndang disurat dope";
      const origin = node.originVillage && node.originVillage.trim() !== "" ? escapeHtml(node.originVillage) : "Ndang disurat dope";
      const indent = Math.min(depth * 24, 120);

      const branchOwner = inheritedBranchName ? inheritedBranchName : (depth === 1 ? (node.fullName || "") : "");
      const branch = getBranchColorAndLabel(branchOwner);
      const currentPath = [...lineagePath, node.fullName || "Tanpa Nama"];

      const children = node.children || node._children || [];
      const hasChildren = children.length > 0;

      let html = `
        <div class="ot-list-card list-member-item"
          role="button"
          tabindex="0"
          aria-label="Lihat detail ${escapeHtml(node.fullName || "Tanpa Nama")}"
          data-id="${escapeHtml(node.id || "")}"
          data-name="${escapeHtml(node.fullName || "Tanpa Nama")}"
          data-alias="${escapeHtml(node.taromboName || "")}"
          data-alive="${isAlive}"
          data-gen="${escapeHtml(String(node.generationLevel || depth + 1))}"
          data-spouse="${escapeHtml(node.spouseInfo || "")}"
          data-origin="${escapeHtml(node.originVillage || "")}"
          data-notes="${escapeHtml(node.notes || "")}"
          style="margin-left: ${indent}px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span style="width: 9px; height: 9px; border-radius: 9999px; background: ${isAlive ? "var(--bg-card)" : branch.color}; border: 2px solid ${branch.color}; flex-shrink: 0;"></span>
              <strong style="color: var(--text-main); font-size: 13.5px; font-weight: 600;">${escapeHtml(node.fullName || "Tanpa Nama")}</strong>
              ${
                node.taromboName && node.taromboName !== node.fullName
                  ? `<small style="color: var(--text-muted); font-size: 11.5px;">(${escapeHtml(node.taromboName)})</small>`
                  : ""
              }
              <span style="font-family: var(--font-mono); font-size: 10.5px; color: ${branch.color}; background: var(--bg-subtle); padding: 2px 7px; border-radius: 6px; border: 1px solid var(--border-color);">${branch.label}</span>
            </div>

            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-size: 11px; font-weight: 600; color: var(--text-muted);">G${escapeHtml(String(node.generationLevel || depth + 1))}</span>
              <button type="button" class="ot-btn-secondary btn-list-focus-tree" data-focus-name="${escapeHtml(node.fullName || "")}" title="Lacak di Bagan" style="height: 26px; padding: 0 8px; font-size: 11px;">
                Lacak
              </button>
              <button type="button" class="ot-btn-secondary btn-list-copy-tutur" data-tutur="${escapeHtml(currentPath.join(" → "))}" title="Salin alur tutur" style="height: 26px; padding: 0 8px; font-size: 11px;">
                Salin Tutur
              </button>
              ${
                !hasChildren
                  ? `<button type="button" class="ot-btn-primary btn-list-add-child" data-parent-id="${escapeHtml(node.id || "")}" data-parent-name="${escapeHtml(node.fullName || "Tanpa Nama")}" data-gen="${escapeHtml(String(node.generationLevel || depth + 1))}" style="height: 26px; padding: 0 9px; font-size: 11px; background: var(--accent-emerald);">
                      + Anak
                    </button>`
                  : `<span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); background: var(--bg-subtle); padding: 2px 8px; border-radius: 6px; border: 1px solid var(--border-color);">${children.length} cabang</span>`
              }
              <span style="font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 99px; background: ${badgeBg}; color: ${badgeColor}; white-space: nowrap;">
                ${statusLabel}
              </span>
            </div>
          </div>

          <div style="margin-top: 8px; display: flex; gap: 18px; font-size: 12px; color: var(--text-muted); flex-wrap: wrap; padding-left: 19px;">
            <span>Parripean: <strong style="color: var(--text-secondary); font-weight: 500;">${spouse}</strong></span>
            <span>Huta: <strong style="color: var(--text-secondary); font-weight: 500;">${origin}</strong></span>
          </div>
        </div>
      `;

      for (const child of children) {
        html += buildListHtml(child, depth + 1, branchOwner, currentPath);
      }

      return html;
    }

    const listBodyHtml = buildListHtml(rootData, 0, branchRootName, []);
    container.innerHTML = `
      <div class="ot-toolbar" style="margin-bottom: 12px; padding: 10px 14px;">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <input id="ot-list-search-input" type="text" class="ot-input" style="height: 34px; width: 220px;" placeholder="Filter goar / huta..." aria-label="Filter nama atau huta tokoh" />
          <select id="ot-list-status-filter" class="ot-select" style="height: 34px;" aria-label="Filter status tokoh">
            <option value="all"${statusFilter === "all" ? " selected" : ""}>${t("Sude Status", "Semua Status")}</option>
            <option value="alive"${statusFilter === "alive" ? " selected" : ""}>${t("Mangolu", "Hidup")}</option>
            <option value="deceased"${statusFilter === "deceased" ? " selected" : ""}>${t("Marujung Ngolu", "Wafat")}</option>
          </select>
        </div>
        <span id="ot-list-count" class="ot-status-badge" style="font-family: var(--font-mono);"></span>
      </div>
      <div id="ot-list-animated" style="display: flex; flex-direction: column; gap: 10px; width: 100%;">
        ${listBodyHtml}
        <div id="ot-list-empty" class="ot-card" style="display: none; text-align: center; padding: 32px 20px; gap: 12px; align-items: center;">
          <p style="margin: 0; font-size: 13px; color: var(--text-muted);">${t("Ndang adong tokoh na hombar tu filter.", "Tidak ada tokoh yang cocok dengan filter.")}</p>
          <button id="btn-list-reset-filter" type="button" class="ot-btn-secondary" style="height: 32px; padding: 0 14px; font-size: 12px;">Reset Filter</button>
        </div>
      </div>
    `;

    const listCards = container.querySelectorAll("#ot-list-animated .ot-list-card");
    const emptyCard = container.querySelector("#ot-list-empty") as HTMLElement | null;
    const countBadge = container.querySelector("#ot-list-count") as HTMLElement | null;
    const updateListCount = (visible: number, total: number) => {
      if (countBadge) countBadge.textContent = `${visible} / ${total} Tokoh`;
      if (emptyCard) emptyCard.style.display = visible === 0 ? "flex" : "none";
    };
    updateListCount(listCards.length, listCards.length);

    const applyListFilter = () => {
      const q = ((container.querySelector("#ot-list-search-input") as HTMLInputElement)?.value || "").trim().toLowerCase();
      const statusVal = (container.querySelector("#ot-list-status-filter") as HTMLSelectElement)?.value || "all";
      let visible = 0;
      listCards.forEach((card) => {
        const el = card as HTMLElement;
        const name = el.getAttribute("data-name") || "";
        const alias = el.getAttribute("data-alias") || "";
        const origin = el.getAttribute("data-origin") || "";
        const isAlive = el.getAttribute("data-alive") === "true";
        const matchQ = !q || fuzzyBatakMatch(`${name} ${alias} ${origin}`, q);
        const matchS = statusVal === "all" || (statusVal === "alive" ? isAlive : !isAlive);
        const show = matchQ && matchS;
        el.style.display = show ? "" : "none";
        if (show) visible += 1;
      });
      updateListCount(visible, listCards.length);
    };

    container.querySelector("#ot-list-search-input")?.addEventListener("input", applyListFilter);
    container.querySelector("#ot-list-status-filter")?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value;
      const masterStatus = document.getElementById("master-status-filter") as HTMLSelectElement | null;
      if (masterStatus && masterStatus.value !== val) {
        masterStatus.value = val;
      }
      applyListFilter();
    });
    if (statusFilter !== "all") applyListFilter();
    container.querySelector("#btn-list-reset-filter")?.addEventListener("click", () => {
      const searchEl = container.querySelector("#ot-list-search-input") as HTMLInputElement | null;
      const statusEl = container.querySelector("#ot-list-status-filter") as HTMLSelectElement | null;
      const masterStatus = document.getElementById("master-status-filter") as HTMLSelectElement | null;
      if (searchEl) searchEl.value = "";
      if (statusEl) statusEl.value = "all";
      if (masterStatus) masterStatus.value = "all";
      applyListFilter();
    });

    if (!prefersReducedMotion()) {
      gsap.fromTo(
        listCards,
        { x: -18, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.42, stagger: 0.035, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }

    container.querySelectorAll(".list-member-item").forEach((el) => {
      const openDetailFromCard = () => {
        const item = {
          id: el.getAttribute("data-id"),
          fullName: el.getAttribute("data-name"),
          taromboName: el.getAttribute("data-alias"),
          isAlive: el.getAttribute("data-alive") === "true",
          generationLevel: parseInt(el.getAttribute("data-gen") || "1"),
          spouseInfo: el.getAttribute("data-spouse"),
          originVillage: el.getAttribute("data-origin"),
          notes: el.getAttribute("data-notes"),
        };
        openModalFromRenderer(item);
      };
      el.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        if (target.closest(".btn-list-add-child, .btn-list-copy-tutur, .btn-list-focus-tree")) return;
        openDetailFromCard();
      });
      el.addEventListener("keydown", (e: Event) => {
        const ke = e as KeyboardEvent;
        if (ke.key !== "Enter" && ke.key !== " ") return;
        const target = ke.target as HTMLElement;
        if (target.closest("button")) return;
        ke.preventDefault();
        openDetailFromCard();
      });
    });

    container.querySelectorAll(".btn-list-focus-tree").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        const name = btn.getAttribute("data-focus-name") || "";
        if (name) {
          window.dispatchEvent(new CustomEvent("tarombo:focus-member", { detail: name }));
        }
      });
    });

    container.querySelectorAll(".btn-list-copy-tutur").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        e.preventDefault();
        const pathText = btn.getAttribute("data-tutur") || "";
        if (!pathText) return;
        try {
          await navigator.clipboard.writeText(pathText);
          const original = btn.textContent;
          btn.textContent = "Tersalin ✓";
          showToast("Alur tutur disalin ke clipboard.", "success");
          setTimeout(() => {
            btn.textContent = original || "Salin Tutur";
          }, 1800);
        } catch {
          showToast("Gagal menyalin ke clipboard.", "error");
        }
      });
    });

    container.querySelectorAll(".btn-list-add-child").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        const parentId = btn.getAttribute("data-parent-id") || "";
        const parentName = btn.getAttribute("data-parent-name") || "Tokoh Ini";
        const currentGen = parseInt(btn.getAttribute("data-gen") || "1") || 1;
        openAddChildModalFromRenderer({ id: parentId, fullName: parentName }, currentGen);
      });
    });
  } catch (err) {
    console.error("Gagal memuat daftar silsilah:", err);
    container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--accent-red); padding: 40px;">Gagal memuat daftar silsilah.</div>`;
  }
}
