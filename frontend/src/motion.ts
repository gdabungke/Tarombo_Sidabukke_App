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
 * Animasi masuk modal dialog secara konsisten
 */
export function animateModalEntrance(modalBox: Element | null) {
  if (!modalBox || prefersReducedMotion()) return;
  gsap.fromTo(
    modalBox,
    { opacity: 0, y: 8 },
    { opacity: 1, y: 0, duration: 0.14, force3D: true, ease: "power2.out", clearProps: "transform,opacity" }
  );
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
