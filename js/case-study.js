/**
 * CREOV — Case study renderer
 * case-study.html?project=<slug> renders any project from data/projects.js.
 * Without a slug it shows the first project, so the page always has content.
 */
import { projects, projectImage } from "../data/projects.js";
import { icon } from "./icons.js";

const list = (items) => `<ul class="check-list">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

export function initCaseStudy() {
  const root = document.querySelector("[data-case-study]");
  if (!root) return;
  const slug = new URLSearchParams(location.search).get("project");
  const p = projects.find((x) => x.slug === slug) || (!slug ? projects[0] : null);
  if (!p) {
    root.innerHTML = `<section class="section"><div class="container--narrow center stack"><h1>Project not found</h1>
      <p class="lead" style="margin-inline:auto">That case study doesn’t exist or has moved.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn--primary" href="portfolio.html">View all projects ${icon("arrow")}</a></div></div></section>`;
    document.title = "Project not found — CREOV";
    return;
  }
  const i = projects.indexOf(p);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  document.title = `${p.title} — ${p.type} case study | CREOV`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", `${p.title}: ${p.summary} (Fictional demonstration project.)`);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${p.title} — CREOV case study`);
  document.querySelector('meta[property="og:image"]')?.setAttribute("content", projectImage(p.slug, "cover"));
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", `case-study.html?project=${p.slug}`);

  const set = (key, html) => { const el = root.querySelector(`[data-cs="${key}"]`); if (el) el.innerHTML = html; };
  set("crumb", p.title);
  set("eyebrow", `${p.type} · Case study`);
  set("title", p.title);
  set("summary", p.summary);
  set("hero", `<img src="${projectImage(p.slug, "cover")}" width="1600" height="1100" fetchpriority="high" decoding="async" alt="${p.title} presented on laptop and smartphone mockups (fictional demonstration project)">`);
  set("facts", `<div><dt>Client</dt><dd>${p.title} (fictional)</dd></div><div><dt>Sector</dt><dd>${p.type}</dd></div><div><dt>Timeline</dt><dd>${p.duration} · ${p.year}</dd></div><div><dt>Services</dt><dd>${p.services.join(", ")}</dd></div>`);
  set("overview", `<p class="lead">${p.overview}</p>`);
  set("objectives", list(p.objectives));
  set("scope", `<div class="tag-list">${p.scope.map((s) => `<span class="tag">${s}</span>`).join("")}</div>`);
  set("challenges", `<p>${p.challenges}</p>`);
  set("strategy", `<p>${p.strategy}</p>`);
  set("process", `<div class="timeline">${p.process.map((s, n) => `<div class="timeline__item"><span class="timeline__meta">Phase 0${n + 1}</span><h3>${s.title}</h3><p>${s.text}</p></div>`).join("")}</div>`);
  set("development", `<p>${p.development}</p>`);
  set("tech", `<div class="tool-grid">${p.tech.map((t) => `<span class="tool"><i aria-hidden="true"></i>${t}</span>`).join("")}</div>`);
  set("desktop", `<div class="device-desktop"><div class="device-desktop__bar" aria-hidden="true"><i></i><i></i><i></i></div>
    <img src="${projectImage(p.slug, "desktop")}" width="1600" height="1000" loading="lazy" decoding="async" alt="Desktop homepage design for ${p.title} (fictional demonstration)"></div>`);
  set("mobile", `<div class="device-mobile"><img src="${projectImage(p.slug, "mobile")}" width="600" height="1240" loading="lazy" decoding="async" alt="Mobile layout for ${p.title} (fictional demonstration)"></div>`);
  set("palette", p.palette.map((c) => `<div style="display:grid;gap:.5rem"><span style="display:block;aspect-ratio:1;border-radius:18px;border:1px solid var(--border);background:${c}"></span><span class="mono muted" style="font-size:.8rem">${c.toUpperCase()}</span></div>`).join(""));
  set("detail", `<img src="${projectImage(p.slug, "detail")}" width="1600" height="1000" loading="lazy" decoding="async" alt="Close-up of interface components and visual details for ${p.title} (fictional demonstration)">`);
  set("pager", `<a href="case-study.html?project=${prev.slug}"><span>${icon("arrow-left", { size: 14 })} Previous project</span><strong>${prev.title}</strong></a>
    <a href="case-study.html?project=${next.slug}"><span>Next project</span><strong>${next.title}</strong></a>`);
  const related = root.querySelector("[data-portfolio-grid]");
  if (related) {
    related.dataset.exclude = p.slug;
    const sameCat = projects.filter((x) => x.slug !== p.slug && x.filters.some((f) => p.filters.includes(f))).slice(0, 2);
    related.dataset.only = sameCat.map((x) => x.slug).join(",");
  }
}
