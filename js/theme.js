/**
 * CREOV — Theme system
 * The initial theme is applied by a tiny inline script in each page's <head>
 * (before CSS paints) to prevent a flash. This module handles toggling and
 * persistence, and follows the OS preference until the user chooses.
 */
const KEY = "creov-theme";

export const getTheme = () => document.documentElement.dataset.theme || "dark";

function apply(theme, persist) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  if (persist) { try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode */ } }
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const next = theme === "dark" ? "light" : "dark";
    btn.setAttribute("aria-label", `Switch to ${next} theme`);
    btn.setAttribute("aria-pressed", String(theme === "light"));
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#06060c" : "#f5f5fa");
  window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
}

export function initTheme() {
  apply(getTheme(), false);
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    apply(getTheme() === "dark" ? "light" : "dark", true);
  });
  // Follow OS changes only if the visitor has not picked a theme
  const mq = window.matchMedia("(prefers-color-scheme: light)");
  mq.addEventListener?.("change", (e) => {
    let stored = null;
    try { stored = localStorage.getItem(KEY); } catch (err) { /* ignore */ }
    if (!stored) apply(e.matches ? "light" : "dark", false);
  });
}
