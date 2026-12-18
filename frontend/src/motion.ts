/**
 * FUNGSI KODE: motion.ts
 * Reusable GSAP Motion Design System (Core, ScrollTrigger, ScrollToPlugin, MotionPathPlugin)
 * Menghormati prefers-reduced-motion dan menjaga lifecycle gsap.context().
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, MotionPathPlugin);

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * 7. Exit & Entrance Animation: Masuk 250ms, Keluar 150ms
 */
export function animateModalEntrance(modalBox: Element | null) {
  if (!modalBox || prefersReducedMotion()) return;
  gsap.fromTo(
    modalBox,
    { opacity: 0, y: 10, scale: 0.98 },
    { opacity: 1, y: 0, scale: 1, duration: 0.25, force3D: true, ease: "power2.out", clearProps: "transform,opacity" }
  );
}

export function animateModalExit(modalBox: Element | null, onComplete: () => void) {
  if (!modalBox || prefersReducedMotion()) {
    onComplete();
    return;
  }
  gsap.to(modalBox, {
    opacity: 0,
    y: 8,
    scale: 0.98,
    duration: 0.15,
    force3D: true,
    ease: "power2.in",
    clearProps: "transform,opacity",
    onComplete
  });
}

/**
 * 1. Shared Element Transition (FLIP dari kartu sumber ke hero target di modal)
 */
export function animateSharedHeroTransition(sourceEl: Element | null, targetEl: Element | null) {
  if (!sourceEl || !targetEl || prefersReducedMotion()) return;
  const from = sourceEl.getBoundingClientRect();
  const to = targetEl.getBoundingClientRect();
  if (!from.width || !to.width) return;

  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const sx = Math.max(0.35, Math.min(1.4, from.width / to.width));
  const sy = Math.max(0.35, Math.min(1.4, from.height / to.height));

  gsap.fromTo(
    targetEl,
    { x: dx, y: dy, scaleX: sx, scaleY: sy, opacity: 0.7 },
    { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, duration: 0.25, ease: "power3.out", clearProps: "transform,opacity" }
  );
}

/**
 * 2. Spring Physics (stiffness: 200, damping: 20) pada elemen interaktif
 */
export function bindSpringButtons(root: ParentNode = document, selector = ".ot-btn-primary, .btn-sub-view, .ot-family-chip") {
  if (prefersReducedMotion()) return;
  const stiffness = 200;
  const damping = 20;

  const runSpring = (el: HTMLElement, fromScale: number, toScale: number) => {
    let pos = fromScale;
    let vel = 0;
    let last = performance.now();
    const prevRaf = Number(el.dataset.springRaf || 0);
    if (prevRaf) cancelAnimationFrame(prevRaf);

    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const force = -stiffness * (pos - toScale) - damping * vel;
      vel += force * dt;
      pos += vel * dt;
      el.style.transform = `scale(${pos.toFixed(4)})`;
      if (Math.abs(pos - toScale) < 0.001 && Math.abs(vel) < 0.001) {
        el.style.transform = "";
        delete el.dataset.springRaf;
        return;
      }
      el.dataset.springRaf = String(requestAnimationFrame(step));
    };
    el.dataset.springRaf = String(requestAnimationFrame(step));
  };

  root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    if (el.dataset.springBound === "1") return;
    el.dataset.springBound = "1";
    el.addEventListener("pointerdown", () => !prefersReducedMotion() && runSpring(el, 1, 0.94), { passive: true });
    el.addEventListener("pointerup", () => !prefersReducedMotion() && runSpring(el, 0.94, 1), { passive: true });
    el.addEventListener("pointerleave", () => {
      if (el.style.transform && !prefersReducedMotion()) runSpring(el, 0.95, 1);
    }, { passive: true });
  });
}

/**
 * 3. Morph Button State (Idle -> Loading -> Success Icon)
 */
export function morphButtonState(btn: HTMLButtonElement | null, state: "idle" | "loading" | "success", idleLabel?: string) {
  if (!btn) return;
  if (!btn.dataset.idleHtml) btn.dataset.idleHtml = btn.innerHTML;

  if (state === "loading") {
    btn.disabled = true;
    btn.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="9" opacity="0.25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg>Menyimpan...</span>`;
    if (!prefersReducedMotion()) {
      gsap.fromTo(btn, { scale: 0.97 }, { scale: 1, duration: 0.2, ease: "power2.out", clearProps: "transform" });
    }
    return;
  }

  if (state === "success") {
    btn.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><polyline points="20 6 9 17 4 12"/></svg>Tersimpan</span>`;
    if (!prefersReducedMotion()) {
      gsap.fromTo(btn, { scale: 0.92 }, { scale: 1, duration: 0.24, ease: "back.out(2)", clearProps: "transform" });
    }
    return;
  }

  btn.disabled = false;
  btn.innerHTML = idleLabel ?? btn.dataset.idleHtml ?? "Simpan";
}

/**
 * 5. Layout Animation (FLIP saat child ditambah/dihapus/difilter)
 */
export function captureLayoutPositions(container: Element | null, selector: string): Map<Element, DOMRect> {
  const map = new Map<Element, DOMRect>();
  if (!container || prefersReducedMotion()) return map;
  container.querySelectorAll(selector).forEach((el) => {
    if ((el as HTMLElement).style.display !== "none") {
      map.set(el, el.getBoundingClientRect());
    }
  });
  return map;
}

export function playLayoutFlip(prevRects: Map<Element, DOMRect>) {
  if (prefersReducedMotion() || prevRects.size === 0) return;
  prevRects.forEach((prev, el) => {
    if ((el as HTMLElement).style.display === "none") return;
    const next = el.getBoundingClientRect();
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    gsap.fromTo(el, { x: dx, y: dy }, { x: 0, y: 0, duration: 0.25, ease: "power2.out", clearProps: "transform" });
  });
}

/**
 * 6. Rolling Numbers (digit berguling saat angka KPI berubah)
 */
export function animateRollingNumber(el: HTMLElement | null, target: number) {
  if (!el) return;
  el.classList.remove("ot-skeleton");
  el.removeAttribute("aria-busy");
  const formatted = String(Math.max(0, Math.round(target)));
  if (prefersReducedMotion()) {
    el.textContent = formatted;
    return;
  }
  el.innerHTML = formatted
    .split("")
    .map((d) => `<span style="display:inline-block;overflow:hidden;height:1.15em;line-height:1.15em;vertical-align:bottom;"><span class="ot-roll-col" data-digit="${d}" style="display:flex;flex-direction:column;">0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</span></span>`)
    .join("");
  el.querySelectorAll<HTMLElement>(".ot-roll-col").forEach((col, i) => {
    const digit = Number(col.dataset.digit || 0);
    gsap.fromTo(col, { yPercent: 0 }, { yPercent: -digit * 10, duration: 0.45 + i * 0.06, ease: "power3.out" });
  });
}

/**
 * Animasi 3D Perspective Tilt halus pada kartu interaktif (throttled dengan quickTo + rAF)
 */
export function bindPerspectiveTilt(container: HTMLElement, selector = ".ot-card-tilt") {
  if (prefersReducedMotion()) return;
  const cards = container.querySelectorAll<HTMLElement>(selector);
  cards.forEach((card) => {
    const rotY = gsap.quickTo(card, "rotationY", { duration: 0.25, ease: "power2.out" });
    const rotX = gsap.quickTo(card, "rotationX", { duration: 0.25, ease: "power2.out" });
    gsap.set(card, { transformPerspective: 850 });

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener("mousemove", (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = (lastX - rect.left) / rect.width - 0.5;
        const y = (lastY - rect.top) / rect.height - 0.5;
        rotY(x * 5);
        rotX(-y * 5);
      });
    }, { passive: true });

    card.addEventListener("mouseleave", () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      rotY(0);
      rotX(0);
    });
  });
}

/**
 * Animasi gambar garis ornamen Gorga SVG
 */
export function animateGorgaPaths(container: HTMLElement) {
  if (prefersReducedMotion()) return;
  const paths = container.querySelectorAll<SVGGeometryElement>(".gorga-stroke-anim path, .gorga-stroke-anim polygon");
  paths.forEach((path) => {
    if (!path.getTotalLength) return;
    const len = path.getTotalLength();
    gsap.fromTo(
      path,
      { strokeDasharray: len, strokeDashoffset: len },
      { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }
    );
  });
}

export { gsap, ScrollTrigger, ScrollToPlugin, MotionPathPlugin };
