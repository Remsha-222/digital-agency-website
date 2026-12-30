/**
 * CREOV — General UI behaviours
 * Accordion, testimonial slider, back-to-top, smooth anchors, counters
 * (non-GSAP fallback), reading progress and table-of-contents highlighting.
 */
import { prefersReducedMotion } from "./utils.js";

/* ---------- Accessible accordion ---------- */
export function initAccordions(root = document) {
  root.querySelectorAll(".accordion").forEach((acc, ai) => {
    if (acc.dataset.ready) return;
    acc.dataset.ready = "1";
    const single = acc.dataset.accordion === "single";
    const triggers = [...acc.querySelectorAll(".accordion__trigger")];
    triggers.forEach((btn, i) => {
      const item = btn.closest(".accordion__item");
      const panel = item.querySelector(".accordion__panel");
      const id = panel.id || `acc-${ai}-${i}`;
      panel.id = id;
      btn.id = btn.id || `${id}-btn`;
      btn.setAttribute("aria-controls", id);
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-labelledby", btn.id);
      const set = (open) => {
        btn.setAttribute("aria-expanded", String(open));
        item.classList.toggle("is-open", open);
        panel.toggleAttribute("inert", !open);
      };
      set(item.classList.contains("is-open"));
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") !== "true";
        if (single && open) triggers.forEach((t) => t !== btn && t.getAttribute("aria-expanded") === "true" && t.click());
        set(open);
      });
      btn.addEventListener("keydown", (e) => {
        const idx = triggers.indexOf(btn);
        const go = (n) => { e.preventDefault(); triggers[(n + triggers.length) % triggers.length].focus(); };
        if (e.key === "ArrowDown") go(idx + 1);
        if (e.key === "ArrowUp") go(idx - 1);
        if (e.key === "Home") go(0);
        if (e.key === "End") go(triggers.length - 1);
      });
    });
  });
}

/* ---------- Testimonial slider ---------- */
export function initSliders() {
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = [...slider.querySelectorAll(".quote")];
    const dots = slider.querySelector(".slider-dots");
    const prev = slider.querySelector("[data-prev]");
    const next = slider.querySelector("[data-next]");
    const pauseBtn = slider.querySelector("[data-pause]");
    if (slides.length < 2) return;
    let i = 0, timer = null, paused = prefersReducedMotion();
    dots.innerHTML = slides.map((_, n) => `<button class="slider-dot" type="button" aria-label="Show testimonial ${n + 1} of ${slides.length}"></button>`).join("");
    const dotEls = [...dots.children];
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle("is-active", k === i); s.setAttribute("aria-hidden", String(k !== i)); s.toggleAttribute("inert", k !== i); });
      dotEls.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
    };
    const start = () => { stop(); if (!paused) timer = setInterval(() => show(i + 1), 7000); };
    function stop() { clearInterval(timer); }
    prev?.addEventListener("click", () => { show(i - 1); start(); });
    next?.addEventListener("click", () => { show(i + 1); start(); });
    dotEls.forEach((d, k) => d.addEventListener("click", () => { show(k); start(); }));
    pauseBtn?.addEventListener("click", () => {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.setAttribute("aria-label", paused ? "Play testimonials" : "Pause testimonials");
      pauseBtn.querySelector(".icon-pause").style.display = paused ? "none" : "";
      pauseBtn.querySelector(".icon-play").style.display = paused ? "" : "none";
      start();
    });
    if (pauseBtn && paused) { pauseBtn.querySelector(".icon-pause").style.display = "none"; pauseBtn.setAttribute("aria-pressed", "true"); pauseBtn.setAttribute("aria-label", "Play testimonials"); }
    else if (pauseBtn) pauseBtn.querySelector(".icon-play").style.display = "none";
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", start);
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    show(0); start();
  });
}

/* ---------- Back to top + scroll progress ---------- */
export function initBackToTop() {
  const btn = document.querySelector(".to-top");
  if (!btn) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    btn.style.setProperty("--progress", p.toFixed(3));
    btn.classList.toggle("is-visible", scrollY > innerHeight * 0.8);
    const rp = document.querySelector(".reading-progress");
    if (rp) rp.style.setProperty("--read", p.toFixed(3));
  };
  addEventListener("scroll", update, { passive: true });
  update();
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    document.querySelector(".skip-link")?.focus({ preventScroll: true });
  });
}

/* ---------- Smooth in-page anchors ---------- */
export function initSmoothAnchors() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    history.replaceState(null, "", a.getAttribute("href"));
  });
}

/* ---------- Counters (used when GSAP is unavailable) ---------- */
export function setCountersFinal() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    el.textContent = `${el.dataset.prefix || ""}${el.dataset.count}${el.dataset.suffix || ""}`;
  });
}

/* ---------- Table of contents highlight ---------- */
export function initToc() {
  const links = [...document.querySelectorAll(".toc a[href^='#']")];
  if (!links.length) return;
  const map = new Map(links.map((l) => [document.querySelector(l.getAttribute("href")), l]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { links.forEach((l) => l.classList.remove("is-active")); map.get(en.target)?.classList.add("is-active"); }
    });
  }, { rootMargin: "-20% 0px -70% 0px" });
  map.forEach((_, sec) => sec && io.observe(sec));
}
