/**
 * CREOV — Shared components
 * Renders the announcement bar, header, mobile navigation, search dialog,
 * footer, back-to-top control, cursor and toast region from data files, so
 * business details live in one place (data/site-config.js).
 */
import { site, nav, footerLinks } from "../data/site-config.js";
import { services } from "../data/services.js";
import { icon, logoMark } from "./icons.js";

export const currentPage = () => {
  const last = location.pathname.split("/").pop();
  return last && last.includes(".") ? last : "index.html";
};

const isActive = (item, page) => item.href === page || (item.match || []).includes(page) ||
  (item.dropdown === "services" && services.some((s) => s.href === page));

function announcementHTML() {
  const a = site.announcement;
  if (!a?.enabled) return "";
  try { if (localStorage.getItem("creov-announce") === a.id) return ""; } catch (e) { /* storage blocked */ }
  return `<div class="announce" role="region" aria-label="Announcement" data-announce="${a.id}">
    <div class="container"><span class="dot-live" aria-hidden="true"></span><p>${a.text} <a href="${a.link.href}">${a.link.label}</a></p>
    <button class="announce__close" type="button" aria-label="Dismiss announcement">${icon("close")}</button></div></div>`;
}

function headerHTML(page) {
  const links = nav.map((item) => {
    const active = isActive(item, page);
    if (item.dropdown === "services") {
      const items = services.map((s) => `
        <a class="dropdown__link" href="${s.href}" role="menuitem"${s.href === page ? ' aria-current="page"' : ""}>
          <span class="dropdown__icon">${icon(s.icon)}</span>
          <span><span class="dropdown__title">${s.title}</span><span class="dropdown__desc">${s.short}</span></span>
        </a>`).join("");
      return `<li class="nav__item${active ? " is-active" : ""}" data-dropdown>
        <button class="nav__link" type="button" aria-expanded="false" aria-controls="services-menu" aria-haspopup="true">${item.label}${icon("chevron")}</button>
        <div class="dropdown" id="services-menu" role="menu" aria-label="Services">
          ${items}
          <div class="dropdown__footer"><span>Not sure what you need?</span><a class="link-arrow" href="services.html" role="menuitem"${page === "services.html" ? ' aria-current="page"' : ""}>All services ${icon("arrow")}</a></div>
        </div></li>`;
    }
    return `<li class="nav__item"><a class="nav__link" href="${item.href}"${active ? ' aria-current="page"' : ""}>${item.label}</a></li>`;
  }).join("");

  return `
  <header class="site-header" id="site-header">
    <div class="container--wide nav">
      <a class="brand" href="index.html" aria-label="${site.name} — home">${logoMark("lg-h")}<span class="brand__word">${site.name}</span></a>
      <nav aria-label="Primary"><ul class="nav__menu" role="list"><li class="nav__indicator" aria-hidden="true"></li>${links}</ul></nav>
      <div class="nav__actions">
        <button class="icon-btn" type="button" data-search-open aria-label="Search the website" aria-haspopup="dialog" aria-keyshortcuts="Control+K">${icon("search")}</button>
        <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Switch to light theme">${icon("moon", { className: "icon-moon" })}${icon("sun", { className: "icon-sun" })}</button>
        <a class="btn btn--primary btn--sm nav__cta" href="contact.html" data-magnetic>Start a Project ${icon("arrow")}</a>
        <button class="icon-btn nav__toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav"><span class="hamburger" aria-hidden="true"><span></span><span></span><span></span></span></button>
      </div>
    </div>
  </header>`;
}

function mobileNavHTML(page) {
  const list = nav.map((item) => {
    const active = isActive(item, page);
    if (item.dropdown === "services") {
      return `<li><button class="mobile-nav__link" type="button" aria-expanded="${active}" aria-controls="m-services">${item.label}${icon("chevron")}</button>
        <div class="mobile-nav__sub" id="m-services"${active ? "" : " hidden"}>
          <a href="services.html"${page === "services.html" ? ' aria-current="page"' : ""}>All services</a>
          ${services.map((s) => `<a href="${s.href}"${s.href === page ? ' aria-current="page"' : ""}>${s.title}</a>`).join("")}
        </div></li>`;
    }
    return `<li><a class="mobile-nav__link" href="${item.href}"${active ? ' aria-current="page"' : ""}>${item.label}${icon("arrow-ne")}</a></li>`;
  }).join("");
  return `<div class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" role="dialog" aria-modal="true" inert>
    <ul class="mobile-nav__list" role="list">${list}</ul>
    <div class="mobile-nav__foot">
      <a class="btn btn--primary btn--lg btn--block" href="contact.html">Start a Project ${icon("arrow")}</a>
      <a class="muted" href="mailto:${site.contact.email}">${site.contact.email}</a>
      <div class="socials">${socialsHTML()}</div>
    </div></div>`;
}

export function socialsHTML() {
  return site.socials.map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${site.name} on ${s.label} (opens in a new tab)">${icon(s.icon)}</a>`).join("");
}

function searchHTML() {
  return `<div class="modal" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-title" hidden>
    <div class="modal__panel">
      <h2 class="sr-only" id="search-title">Search CREOV</h2>
      <div class="search__bar" role="search">
        ${icon("search")}
        <label for="search-input" class="sr-only">Search pages, services, projects and articles</label>
        <input class="search__input" id="search-input" type="search" placeholder="Search services, projects, articles…" autocomplete="off" spellcheck="false"
          role="combobox" aria-expanded="false" aria-controls="search-results" aria-autocomplete="list">
        <button class="search__clear" type="button" data-search-clear hidden>Clear</button>
        <button class="icon-btn" type="button" data-search-close aria-label="Close search">${icon("close")}</button>
      </div>
      <div class="search__body"><div id="search-results" role="listbox" aria-label="Search results"></div>
        <p class="sr-only" id="search-status" aria-live="polite"></p></div>
      <div class="search__foot"><span><span class="kbd">↑</span><span class="kbd">↓</span> to navigate</span><span><span class="kbd">Enter</span> to open</span><span><span class="kbd">Esc</span> to close</span></div>
    </div></div>`;
}

function footerHTML() {
  const cols = Object.entries(footerLinks).map(([title, links]) => `
    <div><h2 class="footer__title">${title}</h2><ul class="footer__links" role="list">
    ${links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul></div>`).join("");
  const c = site.contact;
  return `<footer class="site-footer" id="site-footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <a class="brand" href="index.html" aria-label="${site.name} — home">${logoMark("lg-f")}<span class="brand__word">${site.name}</span></a>
          <p>${site.description}</p>
          <div class="socials">${socialsHTML()}</div>
        </div>
        ${cols}
        <div><h2 class="footer__title">Contact</h2>
          <div class="footer__contact">
            <a href="mailto:${c.email}">${c.email}</a>
            <a href="tel:${c.phoneHref}">${c.phone}</a>
            <span>${c.address}</span>
            <a class="link-arrow mt-2" href="contact.html">Start a project ${icon("arrow")}</a>
          </div>
        </div>
      </div>
      <div class="footer__wordmark" aria-hidden="true">${site.name}</div>
      <div class="footer__bottom">
        <span>© <span data-year></span> ${site.name}. ${site.isDemo ? "Fictional brand created as a portfolio demonstration." : "All rights reserved."}</span>
        <nav aria-label="Legal"><a href="privacy-policy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="sitemap.xml">Sitemap</a></nav>
      </div>
    </div></footer>`;
}

function chromeHTML() {
  return `<button class="to-top" type="button" aria-label="Back to top">
      <svg class="to-top__ring" viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="24"/></svg>${icon("arrow-up")}</button>
    <div class="cursor" aria-hidden="true"></div><div class="cursor-dot" aria-hidden="true"></div>
    <div class="toast-region" role="status" aria-live="polite"></div>`;
}

export function renderComponents() {
  const page = currentPage();
  const header = document.querySelector('[data-component="header"]');
  const footer = document.querySelector('[data-component="footer"]');
  if (header) header.outerHTML = announcementHTML() + headerHTML(page) + mobileNavHTML(page) + searchHTML();
  if (footer) footer.outerHTML = footerHTML();
  document.body.insertAdjacentHTML("beforeend", chromeHTML());
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  // Fill business details wherever pages ask for them: <span data-site="contact.email"></span>
  document.querySelectorAll("[data-site]").forEach((el) => {
    const val = el.dataset.site.split(".").reduce((o, k) => o?.[k], site);
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll("[data-site-href]").forEach((el) => {
    const [kind, key] = el.dataset.siteHref.split(":");
    const val = key.split(".").reduce((o, k) => o?.[k], site);
    if (val) el.setAttribute("href", `${kind}:${val}`);
  });
  document.querySelectorAll("[data-socials]").forEach((el) => (el.innerHTML = socialsHTML()));
}

export function toast(message, ms = 4200) {
  const region = document.querySelector(".toast-region");
  if (!region) return;
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = message;
  region.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
