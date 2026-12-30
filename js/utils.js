/** CREOV — Small shared helpers */

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isTouch = () => window.matchMedia("(hover: none), (pointer: coarse)").matches;
export const isSmallScreen = () => window.matchMedia("(max-width: 860px)").matches;

export const escapeHTML = (str = "") =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/**
 * Keep keyboard focus inside `containers` until released. Escape calls onEscape.
 * Returns a release function.
 */
export function trapFocus(containers, onEscape) {
  const list = Array.isArray(containers) ? containers : [containers];
  const selector = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';
  const focusables = () => list.flatMap((c) => [...c.querySelectorAll(selector)]).filter((el) => el.offsetParent !== null || el === document.activeElement);
  const handler = (e) => {
    if (e.key === "Escape") { e.preventDefault(); onEscape?.(); return; }
    if (e.key !== "Tab") return;
    const els = focusables();
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}

export const qs = (sel, root = document) => root.querySelector(sel);
export const qsa = (sel, root = document) => [...root.querySelectorAll(sel)];

export const params = () => new URLSearchParams(location.search);
