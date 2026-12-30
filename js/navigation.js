/**
 * CREOV — Navigation
 * Sticky header, accessible services dropdown (mouse + keyboard), animated
 * hover indicator, mobile drawer with focus trap, announcement dismissal.
 */
import { trapFocus } from "./utils.js";

export function initNavigation() {
  const header = document.getElementById("site-header");
  if (!header) return;

  /* Sticky header appearance + hide on fast scroll down */
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 12);
    const hide = y > 400 && y > lastY + 4 && !document.body.classList.contains("nav-open");
    if (hide) header.classList.add("is-hidden");
    else if (y < lastY - 4 || y < 400) header.classList.remove("is-hidden");
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  header.addEventListener("focusin", () => header.classList.remove("is-hidden"));

  /* Dropdown */
  document.querySelectorAll("[data-dropdown]").forEach((item) => {
    const trigger = item.querySelector(".nav__link");
    const menu = item.querySelector(".dropdown");
    const links = () => [...menu.querySelectorAll("a")];
    let closeTimer;
    const open = (focusFirst = false) => {
      clearTimeout(closeTimer);
      trigger.setAttribute("aria-expanded", "true");
      menu.classList.add("is-open");
      if (focusFirst) requestAnimationFrame(() => links()[0]?.focus());
    };
    const close = (returnFocus = false) => {
      trigger.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      if (returnFocus) trigger.focus();
    };
    const hoverable = window.matchMedia("(hover: hover)").matches;
    if (hoverable) {
      item.addEventListener("mouseenter", () => open());
      item.addEventListener("mouseleave", () => { closeTimer = setTimeout(() => close(), 140); });
    }
    trigger.addEventListener("click", () => (trigger.getAttribute("aria-expanded") === "true" ? close() : open()));
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); open(true); }
      if (e.key === "Escape") close(true);
    });
    menu.addEventListener("keydown", (e) => {
      const list = links();
      const i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      if (e.key === "Home") { e.preventDefault(); list[0].focus(); }
      if (e.key === "End") { e.preventDefault(); list[list.length - 1].focus(); }
      if (e.key === "Escape") { e.preventDefault(); close(true); }
    });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) close(); });
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) close(); });
  });

  /* Animated hover indicator */
  const menuList = header.querySelector(".nav__menu");
  const indicator = header.querySelector(".nav__indicator");
  if (menuList && indicator) {
    const move = (el) => {
      const r = el.getBoundingClientRect();
      const p = menuList.getBoundingClientRect();
      indicator.style.left = `${r.left - p.left}px`;
      indicator.style.width = `${r.width}px`;
      indicator.style.opacity = "1";
    };
    menuList.querySelectorAll(".nav__link").forEach((l) => {
      l.addEventListener("mouseenter", () => move(l));
      l.addEventListener("focus", () => move(l));
    });
    menuList.addEventListener("mouseleave", () => (indicator.style.opacity = "0"));
    menuList.addEventListener("focusout", (e) => { if (!menuList.contains(e.relatedTarget)) indicator.style.opacity = "0"; });
  }

  /* Mobile drawer */
  const toggle = header.querySelector(".nav__toggle");
  const drawer = document.getElementById("mobile-nav");
  let release = null;
  const setDrawer = (openState) => {
    toggle.setAttribute("aria-expanded", String(openState));
    toggle.setAttribute("aria-label", openState ? "Close menu" : "Open menu");
    drawer.classList.toggle("is-open", openState);
    header.classList.toggle("menu-open", openState);
    document.body.classList.toggle("nav-open", openState);
    if (openState) {
      drawer.removeAttribute("inert");
      release = trapFocus([header, drawer], () => setDrawer(false));
      drawer.querySelector("a, button")?.focus();
    } else {
      drawer.setAttribute("inert", "");
      release?.();
      release = null;
    }
  };
  toggle?.addEventListener("click", () => setDrawer(toggle.getAttribute("aria-expanded") !== "true"));
  drawer?.querySelectorAll("[aria-controls]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sub = document.getElementById(btn.getAttribute("aria-controls"));
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      sub.hidden = expanded;
    });
  });
  drawer?.addEventListener("click", (e) => { if (e.target.closest("a")) setDrawer(false); });
  window.matchMedia("(min-width: 1101px)").addEventListener?.("change", (e) => { if (e.matches) setDrawer(false); });

  /* Announcement bar */
  const ann = document.querySelector("[data-announce]");
  ann?.querySelector(".announce__close")?.addEventListener("click", () => {
    try { localStorage.setItem("creov-announce", ann.dataset.announce); } catch (e) { /* ignore */ }
    ann.remove();
  });
}
