import { escapeHtml } from "./config.js";

type ToastType = "success" | "error" | "info" | "warning";

export function showToast(
  message: string,
  type: ToastType = "info",
  duration = 3500,
  action?: { label: string; onClick: () => void }
) {
  let container = document.getElementById("tarombo-toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "tarombo-toast-container";
    container.setAttribute("role", "status");
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "true");
    document.body.appendChild(container);
  }

  while (container.children.length >= 4) {
    container.firstElementChild?.remove();
  }

  const toast = document.createElement("div");
  toast.className = `tarombo-toast ${type}`;
  toast.setAttribute("role", type === "error" || type === "warning" ? "alert" : "status");
  toast.setAttribute("tabindex", "0");
  toast.setAttribute("aria-label", `${message}. Tekan Enter atau klik untuk menutup.`);
  toast.style.cursor = "pointer";
  toast.title = "Klik untuk menutup";

  const dismiss = () => {
    if (!toast.isConnected) return;
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 250);
  };

  if (action) {
    toast.style.display = "inline-flex";
    toast.style.alignItems = "center";
    toast.style.gap = "10px";
    const span = document.createElement("span");
    span.textContent = message;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = action.label;
    btn.style.cssText = "background: var(--bg-subtle); border: 1px solid var(--border-strong); color: var(--text-main); border-radius: 6px; padding: 3px 9px; font-size: 11px; font-weight: 700; cursor: pointer;";
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      action.onClick();
      dismiss();
    });
    toast.appendChild(span);
    toast.appendChild(btn);
  } else {
    toast.innerText = message;
  }

  toast.addEventListener("click", dismiss);
  toast.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      e.preventDefault();
      dismiss();
    }
  });
  container.appendChild(toast);

  setTimeout(dismiss, duration);
}

export function showNotification(
  containerSelector: string,
  message: string,
  type: "info" | "success" | "error" = "info",
  autoDismissMs = 0
) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  // Hapus notifikasi lama jika ada di kontainer tersebut
  const existing = container.querySelector(".tarombo-notification");
  if (existing) existing.remove();

  const notif = document.createElement("div");
  notif.className = `tarombo-notification ${type}`;
  notif.setAttribute("role", type === "error" ? "alert" : "status");

  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";
  notif.innerHTML = `<span aria-hidden="true">${icon}</span> <div>${escapeHtml(message)}</div>`;

  // Sisipkan di paling atas kontainer
  container.prepend(notif);

  // Jika ingin hilang otomatis
  if (autoDismissMs > 0) {
    setTimeout(() => {
      notif.style.transition = "opacity 0.3s ease";
      notif.style.opacity = "0";
      setTimeout(() => notif.remove(), 300);
    }, autoDismissMs);
  }
}