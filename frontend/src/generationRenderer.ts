/**
 * FUNGSI KODE: generationRenderer.ts
 * Visualisasi Silsilah Dikelompokkan Berdasarkan Sundut / Generasi
 * Overthinker Web UI Architect: Kartu seragam, Aksara Batak, & branch accent
 */
import gsap from "gsap";
import { bindSpringButtons, captureLayoutPositions, playLayoutFlip, prefersReducedMotion } from "./motion.js";
import { escapeHtml, findBranchNodeRecursive, fetchGenealogyTreeData, fuzzyBatakMatch, pruneByMaxGen } from "./config.js";
import { openModalFromRenderer, openAddChildModalFromRenderer } from "./modalHelper.js";
import { t } from "./i18n.js";

function getBranchMeta(branchName: string): { color: string; label: string } {
  const lower = branchName.toLowerCase();
  if (lower.includes("dukit talun")) return { color: "#9D2929", label: "op-dukit-talun" };
  if (lower.includes("marsait lipan") || lower.includes("guru marsait")) return { color: "#C69B52", label: "op-marsait-lipan" };
  if (lower.includes("ni unggul")) return { color: "#3B5B75", label: "op-ni-unggul" };
  return { color: "#171717", label: "bona" };
}

export async function renderByGeneration(
  containerSelector: string,
  branchFilter?: string,
  maxGenFilter?: number,
  statusFilter: "all" | "alive" | "deceased" = "all"
) {
  const container = document.querySelector(containerSelector) as HTMLElement;
  if (!container) return;

  container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">${t("Mamillit data sundut...", "Memuat data generasi...")}</div>`;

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

    const genMap: Record<number, any[]> = {};
    function flatten(node: any, depth = 0, inheritedBranch = "") {
      const g = node.generationLevel || depth + 1;
      if (!genMap[g]) genMap[g] = [];
      const children = node.children || node._children || [];
      const hasChildren = children.length > 0;
      const branchOwner = inheritedBranch ? inheritedBranch : (depth === 1 ? (node.fullName || "") : "");
      genMap[g].push({ ...node, hasChildren, branchOwner });
      for (const child of children) {
        flatten(child, depth + 1, branchOwner);
      }
    }
    flatten(rootData, 0, branchRootName);

    const sortedGens = Object.keys(genMap).map(Number).sort((a, b) => a - b);

    const jumpPillsHtml = sortedGens
      .map(
        (g) => `<button type="button" class="ot-btn-secondary btn-gen-jump" data-gen-target="ot-gen-sec-G${g}" style="height: 30px; padding: 0 11px; font-size: 11.5px; border-radius: 9999px; font-family: var(--font-mono);">G${g} (${genMap[g].length})</button>`
      )
      .join("");

    let cardsHtml = `
      <div class="ot-toolbar" style="margin-bottom: 10px; padding: 10px 14px;">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <input id="ot-gen-search-input" type="text" class="ot-input" style="height: 34px; width: 220px;" placeholder="Filter goar / huta..." aria-label="Filter nama atau huta tokoh" />
          <select id="ot-gen-status-filter" class="ot-select" style="height: 34px;" aria-label="Filter status tokoh">
            <option value="all"${statusFilter === "all" ? " selected" : ""}>${t("Sude Status", "Semua Status")}</option>
            <option value="alive"${statusFilter === "alive" ? " selected" : ""}>${t("Mangolu", "Hidup")}</option>
            <option value="deceased"${statusFilter === "deceased" ? " selected" : ""}>${t("Marujung Ngolu", "Wafat")}</option>
          </select>
        </div>
        <span id="ot-gen-count" class="ot-status-badge" style="font-family: var(--font-mono);"></span>
      </div>
      <div id="ot-gen-jump-bar" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; padding: 10px 14px; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 12px;">
        <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 600; margin-right: 4px;">${t("Lompat Sundut:", "Lompat Generasi:")}</span>
        ${jumpPillsHtml}
      </div>
      <div id="ot-gen-empty" class="ot-card" style="display: none; text-align: center; padding: 32px 20px; gap: 12px; align-items: center; margin-bottom: 14px;">
        <p style="margin: 0; font-size: 13px; color: var(--text-muted);">${t("Ndang adong tokoh na hombar tu filter.", "Tidak ada tokoh yang cocok dengan filter.")}</p>
        <button id="btn-gen-reset-filter" type="button" class="ot-btn-secondary" style="height: 32px; padding: 0 14px; font-size: 12px;">Reset Filter</button>
      </div>
      <div id="ot-gen-sections-wrap" style="display: flex; flex-direction: column; gap: 18px; width: 100%;">`;

    for (const g of sortedGens) {
      const members = genMap[g];
      cardsHtml += `
        <section id="ot-gen-sec-G${g}" class="ot-gen-section" style="scroll-margin-top: 88px;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 14px; gap: 10px; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; background: var(--accent-red-soft); color: var(--accent-red); font-weight: 600; font-size: 11.5px; padding: 3px 9px; border-radius: 6px; border: 1px solid rgba(157, 41, 41, 0.22);">Sundut G${g}</span>
              <strong style="color: var(--text-main); font-size: 14px; font-weight: 600;">Sundut Pa-${g}</strong>
              <span class="font-batak" style="font-size: 11px; color: var(--text-muted);">ᯘᯮᯉ᯲ᯑᯮᯖ᯲</span>
            </div>
            <span class="ot-status-badge" style="font-family: var(--font-mono); font-variant-numeric: tabular-nums;">${members.length} Halak</span>
          </div>
          <div class="ot-gen-grid">
      `;

      for (const m of members) {
        const isAlive = Boolean(m.isAlive);
        const statusLabel = isAlive ? "Mangolu" : "Marujung Ngolu";
        const badgeBg = isAlive ? "rgba(45, 106, 79, 0.14)" : "rgba(107, 114, 128, 0.14)";
        const badgeColor = isAlive ? "var(--accent-emerald)" : "var(--text-muted)";
        const spouse = m.spouseInfo && m.spouseInfo.trim() !== "" ? escapeHtml(m.spouseInfo) : "Ndang disurat dope";
        const origin = m.originVillage && m.originVillage.trim() !== "" ? escapeHtml(m.originVillage) : "Ndang disurat dope";
        const branch = getBranchMeta(m.branchOwner || "");

        cardsHtml += `
          <div class="ot-gen-card gen-member-card" role="button" tabindex="0" aria-label="Lihat detail ${escapeHtml(m.fullName || "Tanpa Nama")}"
            data-id="${escapeHtml(m.id || "")}"
            data-name="${escapeHtml(m.fullName || "Tanpa Nama")}"
            data-alias="${escapeHtml(m.taromboName || "")}"
            data-alive="${isAlive}"
            data-gen="${escapeHtml(String(m.generationLevel || g))}"
            data-spouse="${escapeHtml(m.spouseInfo || "")}"
            data-origin="${escapeHtml(m.originVillage || "")}"
            data-notes="${escapeHtml(m.notes || "")}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 3px;">
                  <span style="width: 7px; height: 7px; border-radius: 9999px; background: ${branch.color};"></span>
                  <span style="font-family: var(--font-mono); font-size: 10px; color: ${branch.color};">${branch.label}</span>
                </div>
                <strong style="font-size: 13.5px; color: var(--text-main); font-weight: 600;">${escapeHtml(m.fullName || "Tanpa Nama")}</strong>
                ${
                  m.taromboName && m.taromboName !== m.fullName
                    ? `<div style="font-size: 11px; color: var(--text-muted);">(${escapeHtml(m.taromboName)})</div>`
                    : ""
                }
              </div>

              <div style="display: flex; align-items: center; gap: 6px;">
                <button type="button" class="ot-btn-secondary btn-gen-focus-tree" data-focus-name="${escapeHtml(m.fullName || "")}" title="Lacak di Bagan" style="height: 24px; padding: 0 7px; font-size: 10.5px;">Lacak</button>
                ${
                  !m.hasChildren
                    ? `<button type="button" class="ot-btn-primary btn-gen-add-child" data-parent-id="${escapeHtml(m.id || "")}" data-parent-name="${escapeHtml(m.fullName || "Tanpa Nama")}" data-gen="${escapeHtml(String(m.generationLevel || g))}" title="+ Tambah Anak Baru" style="height: 24px; width: 24px; padding: 0; background: var(--accent-emerald);">
                        <svg class="ui-icon" style="width: 11px; height: 11px;" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      </button>`
                    : ""
                }
                <span style="font-size: 10.5px; font-weight: 600; padding: 2px 7px; border-radius: 99px; background: ${badgeBg}; color: ${badgeColor}; white-space: nowrap;">
                  ${statusLabel}
                </span>
              </div>
            </div>

            <div style="font-size: 11.5px; color: var(--text-muted); display: flex; flex-direction: column; gap: 4px; border-top: 1px solid var(--border-color); padding-top: 8px;">
              <div>Parripean: <strong style="color: var(--text-secondary); font-weight: 500;">${spouse}</strong></div>
              <div>Huta: <strong style="color: var(--text-secondary); font-weight: 500;">${origin}</strong></div>
            </div>
          </div>
        `;
      }

      cardsHtml += `
          </div>
        </section>
      `;
    }

    cardsHtml += `</div>`;
    container.innerHTML = cardsHtml;

    const genCards = container.querySelectorAll(".gen-member-card");
    const genSections = container.querySelectorAll(".ot-gen-section");
    const genCountBadge = container.querySelector("#ot-gen-count") as HTMLElement | null;
    const genEmptyCard = container.querySelector("#ot-gen-empty") as HTMLElement | null;

    const applyGenFilter = () => {
      const prevRects = captureLayoutPositions(container, ".gen-member-card");
      const q = ((container.querySelector("#ot-gen-search-input") as HTMLInputElement)?.value || "").trim().toLowerCase();
      const statusVal = (container.querySelector("#ot-gen-status-filter") as HTMLSelectElement)?.value || "all";
      let totalVisible = 0;

      genSections.forEach((sec) => {
        const secEl = sec as HTMLElement;
        const cardsInSec = secEl.querySelectorAll(".gen-member-card");
        let secVisible = 0;
        cardsInSec.forEach((card) => {
          const el = card as HTMLElement;
          const name = el.getAttribute("data-name") || "";
          const alias = el.getAttribute("data-alias") || "";
          const origin = el.getAttribute("data-origin") || "";
          const isAlive = el.getAttribute("data-alive") === "true";
          const matchQ = !q || fuzzyBatakMatch(`${name} ${alias} ${origin}`, q);
          const matchS = statusVal === "all" || (statusVal === "alive" ? isAlive : !isAlive);
          const show = matchQ && matchS;
          el.style.display = show ? "" : "none";
          if (show) {
            secVisible += 1;
            totalVisible += 1;
          }
        });
        secEl.style.display = secVisible > 0 ? "" : "none";
        const secBadge = secEl.querySelector(".ot-status-badge") as HTMLElement | null;
        if (secBadge) secBadge.textContent = `${secVisible} Halak`;
        const jumpBtn = container.querySelector(`.btn-gen-jump[data-gen-target="${secEl.id}"]`) as HTMLButtonElement | null;
        if (jumpBtn) {
          const genNum = secEl.id.replace("ot-gen-sec-", "");
          jumpBtn.textContent = `${genNum} (${secVisible})`;
          jumpBtn.disabled = secVisible === 0;
          jumpBtn.style.opacity = secVisible === 0 ? "0.4" : "1";
        }
      });

      if (genCountBadge) genCountBadge.textContent = `${totalVisible} / ${genCards.length} Tokoh`;
      if (genEmptyCard) genEmptyCard.style.display = totalVisible === 0 ? "flex" : "none";
      playLayoutFlip(prevRects);
    };

    applyGenFilter();
    container.querySelector("#ot-gen-search-input")?.addEventListener("input", applyGenFilter);
    container.querySelector("#ot-gen-status-filter")?.addEventListener("change", (e) => {
      const val = (e.target as HTMLSelectElement).value;
      const masterStatus = document.getElementById("master-status-filter") as HTMLSelectElement | null;
      if (masterStatus && masterStatus.value !== val) {
        masterStatus.value = val;
      }
      applyGenFilter();
    });
    container.querySelector("#btn-gen-reset-filter")?.addEventListener("click", () => {
      const searchEl = container.querySelector("#ot-gen-search-input") as HTMLInputElement | null;
      const statusEl = container.querySelector("#ot-gen-status-filter") as HTMLSelectElement | null;
      const masterStatus = document.getElementById("master-status-filter") as HTMLSelectElement | null;
      if (searchEl) searchEl.value = "";
      if (statusEl) statusEl.value = "all";
      if (masterStatus) masterStatus.value = "all";
      applyGenFilter();
    });

    container.querySelectorAll(".btn-gen-jump").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-gen-target");
        if (!targetId) return;
        const sec = document.getElementById(targetId);
        if (!sec || sec.style.display === "none") return;
        const reducedMotion = prefersReducedMotion();
        sec.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        if (!reducedMotion) {
          gsap.fromTo(sec, { boxShadow: "0 0 0 2px rgba(157, 41, 41, 0.45)" }, { boxShadow: "0 0 0 0px rgba(157, 41, 41, 0)", duration: 1.1, ease: "power2.out", clearProps: "boxShadow" });
        }
      });
    });

    if (!prefersReducedMotion()) {
      const visibleSections = Array.from(container.querySelectorAll(".ot-gen-section")).filter((el) => (el as HTMLElement).style.display !== "none");
      const visibleCards = Array.from(genCards).filter((el) => (el as HTMLElement).style.display !== "none");
      if (visibleSections.length > 0) {
        gsap.from(visibleSections, {
          y: 16,
          opacity: 0,
          duration: 0.42,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity"
        });
      }
      if (visibleCards.length > 0) {
        gsap.from(visibleCards, {
          scale: 0.96,
          opacity: 0,
          duration: 0.34,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity"
        });
      }
    }
    bindSpringButtons(container);

    const openGenCardModal = (el: Element) => {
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
      openModalFromRenderer(item, el);
    };

    container.querySelectorAll(".gen-member-card").forEach((el) => {
      el.addEventListener("click", (e) => {
        const target = e.target as HTMLElement;
        if (target.closest(".btn-gen-add-child, .btn-gen-focus-tree")) return;
        openGenCardModal(el);
      });

      el.addEventListener("keydown", (e) => {
        const keyEvent = e as KeyboardEvent;
        if (keyEvent.key !== "Enter" && keyEvent.key !== " ") return;
        const target = e.target as HTMLElement;
        if (target.closest("button")) return;
        e.preventDefault();
        openGenCardModal(el);
      });
    });

    container.querySelectorAll(".btn-gen-focus-tree").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        const name = btn.getAttribute("data-focus-name") || "";
        if (name) {
          window.dispatchEvent(new CustomEvent("tarombo:focus-member", { detail: name }));
        }
      });
    });

    container.querySelectorAll(".btn-gen-add-child").forEach((btn) => {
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
    console.error("Gagal memuat visualisasi per generasi:", err);
    container.innerHTML = `<div class="ot-card" style="text-align: center; color: var(--accent-red); padding: 40px;">Gagal memuat visualisasi per generasi.</div>`;
  }
}


