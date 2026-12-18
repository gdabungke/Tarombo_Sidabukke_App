/**
 * FUNGSI KODE: modalHelper.ts
 * Helper global pengendali Modal Detail Tokoh & Modal Tambah Anak.
 * Terintegrasi sinkron dengan semua mode tampilan (Tree, List, Gen, Table).
 */
import { animateModalEntrance, animateModalExit, animateSharedHeroTransition, bindSpringButtons, morphButtonState } from "./motion.js";
import { t } from "./i18n.js";
import { showToast } from "./toast.js";
import { renderGenealogyTree } from "./treeRenderer.js";
import { renderGenealogyList } from "./listRenderer.js";
import { renderByGeneration } from "./generationRenderer.js";
import { renderGenealogyTable } from "./tableRenderer.js";
import { downloadMemberTuturCard } from "./uiEnhancements.js";

import { API_BASE_URL, escapeHtml, fetchGenealogyTreeData, fetchWithTimeout, getAuthHeaders, invalidateTreeCache, readJsonArrayStorage, trapFocusInContainer } from "./config.js";

let lastFocusedBeforeModal: HTMLElement | null = null;
let currentDetailItem: any = null;
let familyLinksSeq = 0;

async function renderDetailFamilyLinks(item: any) {
  const seq = ++familyLinksSeq;
  const box = document.getElementById("detail-family-links");
  if (!box) return;
  box.innerHTML = "";
  try {
    const { rootData } = await fetchGenealogyTreeData();
    if (seq !== familyLinksSeq || !rootData) return;

    let parentNode: any = null;
    let targetNode: any = null;
    const walk = (node: any, parent: any) => {
      if (targetNode) return;
      if ((item.id && node.id === item.id) || (node.fullName && node.fullName === item.fullName)) {
        targetNode = node;
        parentNode = parent;
        return;
      }
      for (const c of node.children || []) walk(c, node);
    };
    walk(rootData, null);
    if (!targetNode) return;

    const siblings = (parentNode?.children || []).filter((c: any) => c !== targetNode);
    const children = targetNode.children || [];
    const chips: Array<{ role: string; node: any }> = [];
    if (parentNode) chips.push({ role: "Amang", node: parentNode });
    siblings.slice(0, 4).forEach((s: any) => chips.push({ role: "Haha/Anggi", node: s }));
    children.slice(0, 6).forEach((c: any) => chips.push({ role: "Ianakhon", node: c }));

    if (chips.length === 0) return;
    box.innerHTML = `
      <span class="ot-label" style="margin-bottom: 0;">Keluarga Inti (Klik laho mamereng)</span>
      <div class="ot-family-chips">
        ${chips.map((ch, idx) => `
          <button type="button" class="ot-family-chip" data-fam-idx="${idx}">
            <span class="ot-family-chip-role">${escapeHtml(ch.role)}</span>
            <span>${escapeHtml(ch.node.fullName || "-")}</span>
          </button>
        `).join("")}
      </div>
    `;
    box.querySelectorAll<HTMLButtonElement>(".ot-family-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-fam-idx"));
        const chosen = chips[idx]?.node;
        if (chosen) openModalFromRenderer(chosen);
      });
    });
    bindSpringButtons(box, ".ot-family-chip");
  } catch {
    // Abaikan jika gagal memuat relasi keluarga
  }
}

function captureLastFocus() {
  const active = document.activeElement as HTMLElement | null;
  if (active && active !== document.body && !active.closest("#modal-member-detail, #modal-add-member")) {
    lastFocusedBeforeModal = active;
  }
}

function restoreLastFocus() {
  if (lastFocusedBeforeModal && lastFocusedBeforeModal.isConnected) {
    lastFocusedBeforeModal.focus();
  }
  lastFocusedBeforeModal = null;
}

/**
 * 1. BUKA MODAL DETAIL TOKOH
 */
export function openModalFromRenderer(item: any, sourceEl?: Element | null) {
  currentDetailItem = item;
  captureLastFocus();
  // Sembunyikan modal tambah anak jika sebelumnya aktif
  const modalAdd = document.getElementById("modal-add-member");
  if (modalAdd) {
    modalAdd.classList.remove("show");
    modalAdd.style.display = "none";
    modalAdd.setAttribute("aria-hidden", "true");
  }

  const modal = document.getElementById("modal-member-detail");
  if (!modal) return;

  const viewMode = document.getElementById("detail-view-mode");
  const formEdit = document.getElementById("form-edit-member");
  const elName = document.getElementById("detail-name");
  const elAlias = document.getElementById("detail-alias");
  const elStatus = document.getElementById("detail-status");
  const elGen = document.getElementById("detail-gen");
  const elSpouse = document.getElementById("detail-spouse");
  const elOrigin = document.getElementById("detail-origin");
  const elNotes = document.getElementById("detail-notes");
  const elEditId = document.getElementById("edit-member-id") as HTMLInputElement;

  // Nama Lengkap & Gelar/Goar + Avatar Inisial
  const rawName = (item.fullName || "Tokoh").trim();
  if (elName) elName.innerText = rawName;
  if (elAlias) {
    elAlias.innerText = item.taromboName && item.taromboName !== item.fullName ? `(${item.taromboName})` : "";
  }
  const elAvatar = document.getElementById("detail-avatar");
  if (elAvatar) {
    const words = rawName.replace(/\b(op\.|ompu|raja)\b/gi, "").trim().split(/\s+/).filter(Boolean);
    const initials = words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : rawName.slice(0, 2).toUpperCase();
    elAvatar.textContent = initials || "RS";
    const lower = rawName.toLowerCase();
    elAvatar.style.background = lower.includes("marsait") || lower.includes("lipan")
      ? "#C69B52"
      : lower.includes("unggul")
        ? "#3B5B75"
        : "#9D2929";
  }

  // Label Status (Mangolu / Nunga Marujung Ngolu)
  if (elStatus) {
    const isAlive = Boolean(item.isAlive);
    if (isAlive) {
      elStatus.innerText = t("Mangolu (Dihahipason)", "Hidup (Sehat)");
      elStatus.style.background = "rgba(45, 106, 79, 0.14)";
      elStatus.style.color = "var(--accent-emerald)";
    } else {
      elStatus.innerText = t("Nunga Marujung Ngolu", "Wafat");
      elStatus.style.background = "rgba(107, 114, 128, 0.14)";
      elStatus.style.color = "var(--text-muted)";
    }
  }

  // Sundut / Generasi
  if (elGen) elGen.innerText = t(`Sundut Pa-${item.generationLevel || 1}`, `Generasi Ke-${item.generationLevel || 1}`);

  // Parripean (Istri)
  if (elSpouse) {
    elSpouse.innerText = item.spouseInfo && item.spouseInfo.trim() !== "" ? item.spouseInfo : t("(Ndang diisi dope)", "(Belum diisi)");
    elSpouse.style.fontStyle = item.spouseInfo ? "normal" : "italic";
  }

  // Huta / Bona Pasogit
  if (elOrigin) {
    elOrigin.innerText = item.originVillage && item.originVillage.trim() !== "" ? item.originVillage : t("(Ndang diisi dope)", "(Belum diisi)");
    elOrigin.style.fontStyle = item.originVillage ? "normal" : "italic";
  }

  // Turi-turian & Barita (Catatan Riwayat)
  if (elNotes) {
    elNotes.innerText = item.notes && item.notes.trim() !== "" ? item.notes : t("(Ndang diisi dope — Klik tombol di toru laho manambai)", "(Belum diisi — Klik tombol di bawah untuk melengkapi)");
    elNotes.style.fontStyle = item.notes ? "normal" : "italic";
  }

  if (elEditId) elEditId.value = item.id || "";

  const elEditProposer = document.getElementById("edit-proposer") as HTMLInputElement | null;
  const elEditSpouse = document.getElementById("edit-spouse") as HTMLInputElement | null;
  const elEditOrigin = document.getElementById("edit-origin") as HTMLInputElement | null;
  const elEditNotes = document.getElementById("edit-notes") as HTMLTextAreaElement | null;
  if (elEditProposer) elEditProposer.value = localStorage.getItem("username") || "";
  if (elEditSpouse) elEditSpouse.value = item.spouseInfo || "";
  if (elEditOrigin) elEditOrigin.value = item.originVillage || "";
  if (elEditNotes) elEditNotes.value = item.notes || "";

  // Pastikan mode baca aktif & form koreksi tersembunyi
  if (viewMode) viewMode.style.display = "block";
  if (formEdit) formEdit.style.display = "none";

  renderDetailFamilyLinks(item);

  modal.classList.add("show");
  modal.style.display = "flex";
  modal.style.pointerEvents = "auto";
  modal.setAttribute("aria-hidden", "false");
  const modalBox = modal.querySelector(".modal-box-animated");
  animateModalEntrance(modalBox);
  if (sourceEl) {
    animateSharedHeroTransition(sourceEl, document.getElementById("detail-avatar") || modalBox);
  }
  setTimeout(() => {
    (document.getElementById("btn-close-detail") || document.getElementById("btn-close-detail-x"))?.focus();
  }, 40);
}

/**
 * 2. BUKA MODAL FORM TAMBAH ANAK / GENERASI BARU
 */
export function openAddChildModalFromRenderer(item: any, currentGen: number) {
  captureLastFocus();
  // Sembunyikan & matikan interaksi modal detail
  const modalDetail = document.getElementById("modal-member-detail");
  if (modalDetail) {
    modalDetail.classList.remove("show");
    modalDetail.style.display = "none";
    modalDetail.style.pointerEvents = "none";
    modalDetail.setAttribute("aria-hidden", "true");
  }

  // Ambil elemen modal tambah
  const modalAdd = document.getElementById("modal-add-member");
  if (!modalAdd) {
    console.error("Elemen #modal-add-member tidak ditemukan!");
    return;
  }

  // Ambil input form
  const elParentId = document.getElementById("add-parent-id") as HTMLInputElement;
  const elParentName = document.getElementById("add-parent-name");
  const elGen = document.getElementById("add-generation") as HTMLInputElement;
  const elFullName = document.getElementById("add-fullname") as HTMLInputElement;
  const elTaromboName = document.getElementById("add-tarombo-name") as HTMLInputElement;
  const elSpouse = document.getElementById("add-spouse") as HTMLInputElement;
  const elOrigin = document.getElementById("add-origin") as HTMLInputElement;
  const elGender = document.getElementById("add-gender") as HTMLSelectElement | null;
  const elIsAlive = document.getElementById("add-is-alive") as HTMLSelectElement | null;

  // Masukkan data pangkal
  if (elParentId) elParentId.value = item.id || "";
  if (elParentName) elParentName.innerText = item.fullName || "Tokoh Ini";
  if (elGen) elGen.value = `${(Number(currentGen) || 1) + 1}`;

  // Kosongkan isian lama
  if (elFullName) elFullName.value = "";
  if (elTaromboName) elTaromboName.value = "";
  if (elSpouse) elSpouse.value = "";
  if (elOrigin) elOrigin.value = "";
  if (elGender) elGender.value = "MALE";
  if (elIsAlive) elIsAlive.value = "true";

  // Pastikan semua input aktif
  [elFullName, elTaromboName, elSpouse, elOrigin].forEach((input) => {
    if (input) {
      input.removeAttribute("disabled");
      input.removeAttribute("readonly");
      input.style.pointerEvents = "auto";
      input.style.userSelect = "text";
    }
  });

  // Buka modal di layer tertinggi
  modalAdd.classList.add("show");
  modalAdd.style.display = "flex";
  modalAdd.style.pointerEvents = "auto";
  modalAdd.style.zIndex = "999999";
  modalAdd.setAttribute("aria-hidden", "false");

  // Isolasi event bubbling
  const modalBox = modalAdd.querySelector(".modal-box-animated") as HTMLElement;
  if (modalBox) {
    modalBox.style.pointerEvents = "auto";
    modalBox.onmousedown = (e) => e.stopPropagation();
    modalBox.onpointerdown = (e) => e.stopPropagation();
    modalBox.onclick = (e) => e.stopPropagation();
    modalBox.onkeydown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        closeActiveMemberModals();
        return;
      }
      if (e.key === "Tab") {
        trapFocusInContainer(modalAdd, e);
      }
      e.stopPropagation();
    };
    animateModalEntrance(modalBox);
  }

  setTimeout(() => {
    if (elFullName) {
      elFullName.focus();
    }
  }, 100);
}

/**
 * 3. INISIALISASI EVENT LISTENER TUTUP & FORM UNTUK KEDUA MODAL
 */
export function closeActiveMemberModals(): boolean {
  let closed = false;
  const modalDetail = document.getElementById("modal-member-detail");
  const modalAdd = document.getElementById("modal-add-member");
  if (modalDetail?.classList.contains("show")) {
    animateModalExit(modalDetail.querySelector(".modal-box-animated"), () => {
      modalDetail.classList.remove("show");
      modalDetail.style.display = "none";
      modalDetail.setAttribute("aria-hidden", "true");
    });
    closed = true;
  }
  if (modalAdd?.classList.contains("show")) {
    animateModalExit(modalAdd.querySelector(".modal-box-animated"), () => {
      modalAdd.classList.remove("show");
      modalAdd.style.display = "none";
      modalAdd.setAttribute("aria-hidden", "true");
    });
    closed = true;
  }
  if (closed) restoreLastFocus();
  return closed;
}

export function initModals() {
  // Handler Modal Detail
  const modalDetail = document.getElementById("modal-member-detail");
  const btnCloseDetail = document.getElementById("btn-close-detail");
  const btnCloseDetailX = document.getElementById("btn-close-detail-x");
  const btnOpenEdit = document.getElementById("btn-open-edit-member");
  const btnCancelEdit = document.getElementById("btn-cancel-edit");
  const viewMode = document.getElementById("detail-view-mode");
  const formEdit = document.getElementById("form-edit-member");

  const closeDetail = () => {
    if (modalDetail) {
      animateModalExit(modalDetail.querySelector(".modal-box-animated"), () => {
        modalDetail.classList.remove("show");
        modalDetail.style.display = "none";
        modalDetail.setAttribute("aria-hidden", "true");
        if (formEdit) formEdit.style.display = "none";
        if (viewMode) viewMode.style.display = "block";
        restoreLastFocus();
      });
    }
  };

  btnCloseDetail?.addEventListener("click", closeDetail);
  btnCloseDetailX?.addEventListener("click", closeDetail);
  modalDetail?.addEventListener("click", (e) => {
    if (e.target === modalDetail) closeDetail();
  });

  const btnCopyTutur = document.getElementById("btn-detail-copy-tutur");
  btnCopyTutur?.addEventListener("click", async () => {
    const name = document.getElementById("detail-name")?.textContent?.trim() || "-";
    const alias = document.getElementById("detail-alias")?.textContent?.trim() || "";
    const gen = document.getElementById("detail-gen")?.textContent?.trim() || "-";
    const spouse = document.getElementById("detail-spouse")?.textContent?.trim() || "-";
    const origin = document.getElementById("detail-origin")?.textContent?.trim() || "-";
    const notes = document.getElementById("detail-notes")?.textContent?.trim() || "-";
    const text = [
      `Nama: ${name}${alias ? ` ${alias}` : ""}`,
      `Sundut: ${gen}`,
      `Parripean: ${spouse}`,
      `Huta: ${origin}`,
      `Catatan: ${notes}`
    ].join("\n");
    try {
      await navigator.clipboard?.writeText(text);
      const orig = btnCopyTutur.textContent || "Salin Tutur";
      btnCopyTutur.textContent = "Tersalin ✓";
      setTimeout(() => { btnCopyTutur.textContent = orig; }, 2000);
      showToast("Data tutur tokoh berhasil disalin ke clipboard!", "success");
    } catch {
      showToast("Gagal menyalin data tutur.", "error");
    }
  });

  document.getElementById("btn-detail-focus-tree")?.addEventListener("click", () => {
    const name = document.getElementById("detail-name")?.textContent?.trim() || "";
    closeDetail();
    if (name && name !== "-") {
      window.dispatchEvent(new CustomEvent("tarombo:focus-member", { detail: name }));
    }
  });

  document.getElementById("btn-detail-download-card")?.addEventListener("click", () => {
    if (currentDetailItem) {
      downloadMemberTuturCard(currentDetailItem);
      showToast("Kartu tutur PNG nunga diunduh!", "success");
    }
  });

  document.getElementById("btn-detail-partuturon")?.addEventListener("click", () => {
    const name = document.getElementById("detail-name")?.textContent?.trim() || "";
    closeDetail();
    window.dispatchEvent(new CustomEvent("tarombo:open-partuturon", { detail: name !== "-" ? name : "" }));
  });

  btnOpenEdit?.addEventListener("click", () => {
    if (viewMode) viewMode.style.display = "none";
    if (formEdit) formEdit.style.display = "flex";
    setTimeout(() => {
      (document.getElementById("edit-spouse") as HTMLInputElement | null)?.focus();
    }, 40);
  });

  btnCancelEdit?.addEventListener("click", () => {
    if (formEdit) formEdit.style.display = "none";
    if (viewMode) viewMode.style.display = "block";
  });

  // Handler Modal Tambah Anak
  const modalAdd = document.getElementById("modal-add-member");
  const btnCloseAdd = document.getElementById("btn-close-add-modal");
  const btnCancelAdd = document.getElementById("btn-cancel-add");
  const formAdd = document.getElementById("form-add-member") as HTMLFormElement;

  const closeAddModal = () => {
    if (modalAdd) {
      animateModalExit(modalAdd.querySelector(".modal-box-animated"), () => {
        modalAdd.classList.remove("show");
        modalAdd.style.display = "none";
        modalAdd.setAttribute("aria-hidden", "true");
        restoreLastFocus();
      });
    }
  };

  btnCloseAdd?.addEventListener("click", closeAddModal);
  btnCancelAdd?.addEventListener("click", closeAddModal);
  modalAdd?.addEventListener("click", (e) => {
    if (e.target === modalAdd) closeAddModal();
  });

  // Eksekusi Submit Form Tambah Anak (Admin langsung tambah; User biasa masuk antrean verifikasi Admin)
  formAdd?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = formAdd.querySelector('button[type="submit"]') as HTMLButtonElement | null;
    const parentId = (document.getElementById("add-parent-id") as HTMLInputElement).value.trim();
    const fullName = (document.getElementById("add-fullname") as HTMLInputElement).value.trim();
    if (fullName.length < 2) {
      showToast("Goar lengkap tokoh minimal 2 karakter.", "error");
      return;
    }
    if (!parentId) {
      showToast("Pilih tokoh induk terlebih dahulu sebelum menambah keturunan.", "error");
      return;
    }

    const taromboName = (document.getElementById("add-tarombo-name") as HTMLInputElement).value.trim();
    const generationLevel = parseInt((document.getElementById("add-generation") as HTMLInputElement).value, 10);
    if (Number.isNaN(generationLevel) || generationLevel < 1 || generationLevel > 30) {
      showToast("Sundut / generasi harus di antara 1 sampai 30.", "error");
      return;
    }
    const genderRaw = (document.getElementById("add-gender") as HTMLSelectElement | null)?.value || "MALE";
    const gender = genderRaw === "FEMALE" ? "FEMALE" : "MALE";
    const isAliveRaw = (document.getElementById("add-is-alive") as HTMLSelectElement | null)?.value || "true";
    const isAlive = isAliveRaw !== "false";
    const spouseInfo = (document.getElementById("add-spouse") as HTMLInputElement).value.trim();
    const originVillage = (document.getElementById("add-origin") as HTMLInputElement).value.trim();

    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Silakan login terlebih dahulu untuk mengusulkan atau menambah keturunan.", "error");
      return;
    }

    const authHeaders = getAuthHeaders();
    const role = (localStorage.getItem("role") || "").toUpperCase();
    const username = localStorage.getItem("username") || "Ruas Pomparan";
    const isAdmin = role.includes("ADMIN");
    morphButtonState(submitBtn, "loading");

    const saveLocalProposal = (toastMsg: string, toastType: "success" | "info" = "info") => {
      const existing = readJsonArrayStorage("tarombo_pending_proposals");
      existing.unshift({
        id: `prop-${Date.now()}`,
        time: new Date().toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }),
        name: fullName,
        desc: `Usulan pomparan baru (Sundut G${generationLevel})${originVillage ? ` · ${originVillage}` : ""}`,
        type: "add",
        parentId,
        fullName,
        taromboName: taromboName || fullName,
        generationLevel,
        gender,
        isAlive,
        spouseInfo,
        originVillage,
        proposer: username,
        status: "pending"
      });
      localStorage.setItem("tarombo_pending_proposals", JSON.stringify(existing));
      window.dispatchEvent(new CustomEvent("tarombo:proposals-updated"));
      showToast(toastMsg, toastType);
      formAdd.reset();
      closeAddModal();
    };

    if (!isAdmin) {
      const structuredNotes = JSON.stringify({
        type: "add",
        parentId,
        fullName,
        taromboName: taromboName || fullName,
        generationLevel,
        gender,
        isAlive,
        spouseInfo,
        originVillage,
        proposer: username
      });

      if (!authHeaders.Authorization) {
        saveLocalProposal("Disimpan di antrean lokal Admin (Mode Offline).", "info");
        morphButtonState(submitBtn, "idle");
        return;
      }

      try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/api/claims`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...authHeaders
          },
          body: JSON.stringify({
            personId: parentId,
            proposedName: fullName,
            proposedTarombo: taromboName || fullName,
            proposedNotes: structuredNotes,
            reason: `[USULAN TAMBAH ANAK] [Parent: ${parentId}] [Sundut: G${generationLevel}] [Gender: ${gender}] [Status: ${isAlive ? "Hidup" : "Wafat"}] [Parripean: ${spouseInfo || "-"}] [Huta: ${originVillage || "-"}] [Pengusul: ${username}]`
          })
        }, 2000);
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          showToast(data.message || "Gagal mengirim usulan keturunan baru.", "error");
          morphButtonState(submitBtn, "idle");
          return;
        }
        window.dispatchEvent(new CustomEvent("tarombo:proposals-updated"));
        showToast("Pangidoan nunga ditongos! Paimahon verifikasi sian Admin.", "success");
        morphButtonState(submitBtn, "success");
        formAdd.reset();
        setTimeout(() => {
          morphButtonState(submitBtn, "idle");
          closeAddModal();
        }, 380);
      } catch {
        saveLocalProposal("Server tidak terjangkau. Usulan disimpan di antrean lokal Admin.", "info");
        morphButtonState(submitBtn, "idle");
      }
      return;
    }

    if (!authHeaders.Authorization) {
      saveLocalProposal("Mode Offline: penambahan tokoh disimpan di antrean lokal.", "info");
      morphButtonState(submitBtn, "idle");
      return;
    }

    try {
      showToast("Menyimpan pomparan dan memperbarui silsilah...", "info");
      const res = await fetchWithTimeout(`${API_BASE_URL}/api/genealogy/add-and-seed`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify({
          parentId,
          fullName,
          taromboName: taromboName || fullName,
          generationLevel,
          gender,
          isAlive,
          spouseInfo,
          originVillage
        })
      }, 2000);

      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        invalidateTreeCache();
        window.dispatchEvent(new CustomEvent("tarombo:tree-updated"));
        showToast("Horas! Anggota berhasil ditambahkan & data tersinkronisasi.", "success");
        morphButtonState(submitBtn, "success");
        formAdd.reset();
        setTimeout(() => {
          morphButtonState(submitBtn, "idle");
          closeAddModal();
        }, 380);

        const branchVal = (document.getElementById("master-branch-filter") as HTMLSelectElement)?.value || "";
        const maxGenRaw = parseInt((document.getElementById("master-gen-filter") as HTMLSelectElement)?.value || "0", 10);
        const maxGenVal = maxGenRaw > 0 ? maxGenRaw : undefined;
        const statusRaw = (document.getElementById("master-status-filter") as HTMLSelectElement)?.value;
        const statusVal: "all" | "alive" | "deceased" = statusRaw === "alive" || statusRaw === "deceased" ? statusRaw : "all";
        const activeSubBtn = document.querySelector(".btn-sub-view.active")?.getAttribute("data-view");
        if (activeSubBtn === "list") {
          renderGenealogyList("#container-tree-list", branchVal, maxGenVal, statusVal);
        } else if (activeSubBtn === "generation") {
          renderByGeneration("#container-tree-gen", branchVal, maxGenVal, statusVal);
        } else if (activeSubBtn === "table") {
          renderGenealogyTable("#container-tree-table", branchVal, maxGenVal, "", statusVal);
        } else {
          renderGenealogyTree("#genealogy-svg", branchVal, maxGenVal, statusVal);
        }
      } else {
        showToast(data.message || "Gagal menambahkan pomparan baru.", "error");
        morphButtonState(submitBtn, "idle");
      }
    } catch {
      saveLocalProposal("Disimpan di antrean lokal Admin (Mode Offline).", "info");
      morphButtonState(submitBtn, "idle");
    }
  });
}