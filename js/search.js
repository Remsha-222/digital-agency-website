/**
 * CREOV — Site search
 * Opens with the header search button or Ctrl/⌘+K or "/". Searches the
 * lightweight index in data/search-index.js and supports full keyboard use.
 */
import { searchIndex } from "../data/search-index.js";
import { icon } from "./icons.js";
import { escapeHTML, trapFocus } from "./utils.js";

const typeIcon = { Page: "file", Service: "layers", Project: "folder", Article: "doc", Legal: "shield", Pricing: "chart" };
const suggestions = ["Branding", "E-commerce", "Dashboard", "Pricing", "Performance", "SEO"];

const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function search(query) {
  const terms = norm(query).split(/[^a-z0-9]+/).filter((t) => t.length > 1 || /\d/.test(t));
  if (!terms.length) return [];
  const results = [];
  for (const entry of searchIndex) {
    const title = norm(entry.title);
    const desc = norm(entry.description);
    const kw = norm(entry.keywords || "");
    let score = 0;
    let matchedAll = true;
    for (const t of terms) {
      let s = 0;
      if (title.startsWith(t)) s += 12;
      else if (new RegExp(`\\b${t}`).test(title)) s += 9;
      else if (title.includes(t)) s += 5;
      if (new RegExp(`\\b${t}`).test(desc)) s += 4;
      else if (desc.includes(t)) s += 2;
      if (new RegExp(`\\b${t}`).test(kw)) s += 3;
      else if (kw.includes(t)) s += 1;
      if (!s) matchedAll = false;
      score += s;
    }
    const boost = { Service: 4, Page: 2, Project: 1 }[entry.type] || 0;
    if (matchedAll && score > 0) results.push({ ...entry, score: score + boost });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, 12);
}

function highlight(text, query) {
  const safe = escapeHTML(text);
  const terms = query.trim().split(/\s+/).filter((t) => t.length > 1).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!terms.length) return safe;
  return safe.replace(new RegExp(`(${terms.join("|")})`, "gi"), "<mark>$1</mark>");
}

export function initSearch() {
  const modal = document.getElementById("search-modal");
  if (!modal) return;
  const input = modal.querySelector("#search-input");
  const list = modal.querySelector("#search-results");
  const status = modal.querySelector("#search-status");
  const clearBtn = modal.querySelector("[data-search-clear]");
  let opener = null;
  let release = null;
  let active = -1;

  const items = () => [...list.querySelectorAll(".search__result")];
  const setActive = (i) => {
    const els = items();
    els.forEach((el, idx) => el.setAttribute("aria-selected", String(idx === i)));
    active = i;
    if (els[i]) {
      input.setAttribute("aria-activedescendant", els[i].id);
      els[i].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  };

  const renderEmptyQuery = () => {
    list.innerHTML = `<div class="search__group-title">Popular searches</div>
      <div class="search__suggest">${suggestions.map((s) => `<button type="button" data-suggest="${s}">${s}</button>`).join("")}</div>
      <div class="search__group-title">Quick links</div>
      ${["services.html", "portfolio.html", "pricing.html", "contact.html"].map((u, i) => {
        const e = searchIndex.find((x) => x.url === u);
        return resultHTML(e, "", i);
      }).join("")}`;
    input.setAttribute("aria-expanded", "true");
    setActive(-1);
  };

  const resultHTML = (r, q, i) => `<a class="search__result" id="sr-${i}" role="option" aria-selected="false" href="${r.url}">
      <span class="search__result-icon">${icon(typeIcon[r.type] || "file")}</span>
      <span><span class="search__result-title">${highlight(r.title, q)}</span><span class="search__result-desc">${highlight(r.description, q)}</span></span>
      <span class="search__result-type">${r.type}</span></a>`;

  const run = () => {
    const q = input.value.trim();
    clearBtn.hidden = !q;
    if (!q) { renderEmptyQuery(); status.textContent = ""; return; }
    const results = search(q);
    if (!results.length) {
      list.innerHTML = `<div class="search__empty"><strong>No results for “${escapeHTML(q)}”</strong>
        Try a broader term, or browse one of these:<div class="search__suggest">${suggestions.map((s) => `<button type="button" data-suggest="${s}">${s}</button>`).join("")}</div></div>`;
      status.textContent = `No results for ${q}`;
      input.setAttribute("aria-expanded", "false");
      setActive(-1);
      return;
    }
    list.innerHTML = `<div class="search__group-title">${results.length} result${results.length > 1 ? "s" : ""}</div>` + results.map((r, i) => resultHTML(r, q, i)).join("");
    status.textContent = `${results.length} result${results.length > 1 ? "s" : ""} found`;
    input.setAttribute("aria-expanded", "true");
    setActive(0);
  };

  const open = () => {
    opener = document.activeElement;
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    run();
    input.focus();
    release = trapFocus(modal, close);
  };
  function close() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    release?.();
    setTimeout(() => { modal.hidden = true; }, 250);
    opener?.focus?.();
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-search-open]")) { e.preventDefault(); open(); }
  });
  modal.querySelector("[data-search-close]").addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
    const s = e.target.closest("[data-suggest]");
    if (s) { input.value = s.dataset.suggest; run(); input.focus(); }
    if (e.target.closest(".search__result")) close();
  });
  clearBtn.addEventListener("click", () => { input.value = ""; run(); input.focus(); });
  input.addEventListener("input", run);
  input.addEventListener("keydown", (e) => {
    const els = items();
    if (e.key === "ArrowDown") { e.preventDefault(); if (els.length) setActive((active + 1) % els.length); }
    if (e.key === "ArrowUp") { e.preventDefault(); if (els.length) setActive((active - 1 + els.length) % els.length); }
    if (e.key === "Enter" && els[active]) { e.preventDefault(); location.href = els[active].getAttribute("href"); close(); }
  });
  document.addEventListener("keydown", (e) => {
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
      e.preventDefault();
      modal.hidden ? open() : close();
    }
  });
}
