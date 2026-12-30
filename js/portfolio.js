/**
 * CREOV — Portfolio grid & filters
 *   <div data-portfolio-filters></div>         filter buttons (optional)
 *   <div data-portfolio-grid data-limit="4"     project cards
 *        data-exclude="slug" data-only="a,b"></div>
 * Filter state syncs to ?filter= so filtered views can be shared.
 */
import { projects, projectFilters, projectImage } from "../data/projects.js";
import { icon } from "./icons.js";
import { animateIn } from "./animations.js";

export function projectCardHTML(p, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  const img = projectImage(p.slug, "cover");
  const img800 = projectImage(p.slug, "cover-800");
  return `<article class="project-card" data-filters="${p.filters.join(" ")}">
    <div class="project-card__media" data-cursor>
      <div class="project-card__labels"><span class="tag">${p.category}</span><span class="tag tag--demo">Demo project</span></div>
      <img src="${img800}" srcset="${img800} 800w, ${img} 1600w" sizes="(max-width: 860px) 100vw, 50vw"
        width="1600" height="1100" loading="lazy" decoding="async"
        alt="${p.title} — ${p.type.toLowerCase()} shown on laptop and phone mockups (fictional demonstration project)">
      <span class="project-card__view" aria-hidden="true">View<br>Project</span>
    </div>
    <div class="project-card__meta">
      <${h} class="project-card__title"><a href="case-study.html?project=${p.slug}">${p.title}</a></${h}>
      <span class="project-card__cat">${p.type}</span>
    </div>
    <p>${p.summary}</p>
    <span class="link-arrow" aria-hidden="true">View Project ${icon("arrow")}</span>
  </article>`;
}

export function initPortfolio() {
  document.querySelectorAll("[data-portfolio-grid]").forEach((grid) => {
    let list = projects;
    if (grid.dataset.only) {
      const only = grid.dataset.only.split(",");
      list = only.map((s) => projects.find((p) => p.slug === s)).filter(Boolean);
    }
    if (grid.dataset.exclude) list = list.filter((p) => p.slug !== grid.dataset.exclude);
    if (grid.dataset.filter) list = list.filter((p) => p.filters.includes(grid.dataset.filter));
    if (grid.dataset.limit) list = list.slice(0, parseInt(grid.dataset.limit, 10));
    grid.innerHTML = list.map((p) => projectCardHTML(p, { headingLevel: grid.dataset.heading || 3 })).join("");
    animateIn(grid.children);
  });

  const filterBar = document.querySelector("[data-portfolio-filters]");
  const grid = document.querySelector("[data-portfolio-grid]");
  if (!filterBar || !grid) return;
  const status = document.querySelector("[data-portfolio-status]");

  filterBar.innerHTML = projectFilters.map((f) => {
    const count = f.id === "all" ? projects.length : projects.filter((p) => p.filters.includes(f.id)).length;
    return `<button class="filter-btn" type="button" data-filter="${f.id}" aria-pressed="false">${f.label}<span class="count">${count}</span></button>`;
  }).join("");

  const apply = (id, push = true) => {
    if (!projectFilters.some((f) => f.id === id)) id = "all";
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
    const cards = [...grid.querySelectorAll(".project-card")];
    const shown = [];
    cards.forEach((c) => {
      const match = id === "all" || c.dataset.filters.split(" ").includes(id);
      c.classList.toggle("is-hidden", !match);
      if (match) shown.push(c);
    });
    animateIn(shown);
    const label = projectFilters.find((f) => f.id === id).label;
    if (status) status.textContent = `Showing ${shown.length} ${id === "all" ? "" : label + " "}project${shown.length === 1 ? "" : "s"}`;
    if (push) {
      const url = new URL(location.href);
      id === "all" ? url.searchParams.delete("filter") : url.searchParams.set("filter", id);
      history.replaceState(null, "", url);
    }
  };
  filterBar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (b) apply(b.dataset.filter);
  });
  apply(new URLSearchParams(location.search).get("filter") || "all", false);
}
