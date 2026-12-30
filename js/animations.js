/**
 * CREOV — Scroll & entrance animations (GSAP + ScrollTrigger)
 *
 * Markup hooks:
 *   data-reveal="up|fade|scale|clip"  – element reveal on enter
 *   data-stagger                      – children enter one after another
 *   data-parallax="0.15"              – vertical parallax (fraction of height)
 *   data-split                        – words light up while scrolling
 *   data-count="120" data-suffix="+"  – animated counter
 *   .hero__title .line > span         – hero headline intro
 *   .process__line span               – progress line drawn on scroll
 *
 * The <html> element receives .js-anim from the inline head script when
 * motion is allowed; if GSAP is unavailable we remove it so content shows.
 */
import { prefersReducedMotion, isSmallScreen } from "./utils.js";
import { setCountersFinal } from "./ui.js";

export function initAnimations() {
  const { gsap, ScrollTrigger } = window;
  const root = document.documentElement;
  if (!gsap || !ScrollTrigger || prefersReducedMotion()) {
    root.classList.remove("js-anim");
    setCountersFinal();
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  window.__creovAnim = true;
  gsap.defaults({ ease: "power3.out", duration: 1 });
  const small = isSmallScreen();

  /* Hero headline */
  const heroLines = document.querySelectorAll(".hero__title .line > span");
  if (heroLines.length) {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.to(heroLines, { y: 0, duration: 1.2, stagger: 0.09, ease: "expo.out" })
      .from(".hero [data-hero-fade]", { opacity: 0, y: 24, duration: 0.9, stagger: 0.08 }, "-=0.8");
  }

  /* Reveals */
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    const type = el.dataset.reveal;
    const to = { opacity: 1, y: 0, scale: 1, duration: 1.1, scrollTrigger: { trigger: el, start: "top 88%", once: true } };
    if (type === "clip") Object.assign(to, { clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "expo.out" });
    gsap.to(el, to);
  });

  /* Staggered groups */
  gsap.utils.toArray("[data-stagger]").forEach((group) => {
    gsap.to(group.children, {
      opacity: 1, y: 0, duration: 0.9, stagger: 0.08,
      scrollTrigger: { trigger: group, start: "top 88%", once: true },
    });
  });

  /* Parallax */
  if (!small) {
    gsap.utils.toArray("[data-parallax]").forEach((el) => {
      const amt = parseFloat(el.dataset.parallax) || 0.15;
      gsap.fromTo(el, { yPercent: -amt * 50 }, {
        yPercent: amt * 50, ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }

  /* Word-by-word text illumination */
  gsap.utils.toArray("[data-split]").forEach((el) => {
    const text = el.textContent.trim();
    const words = text.split(/\s+/);
    el.innerHTML = `<span class="sr-only">${text}</span>` + words.map((w) => `<span class="word" aria-hidden="true">${w}</span>`).join(" ");
    gsap.to(el.querySelectorAll(".word"), {
      opacity: 1, stagger: 0.05, ease: "none",
      scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
    });
  });

  /* Counters */
  gsap.utils.toArray("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const obj = { v: 0 };
    const fmt = () => `${el.dataset.prefix || ""}${Math.round(obj.v)}${el.dataset.suffix || ""}`;
    el.textContent = fmt();
    gsap.to(obj, {
      v: end, duration: 2, ease: "power2.out", onUpdate: () => (el.textContent = fmt()),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  /* Process line */
  gsap.utils.toArray(".process__line span").forEach((line) => {
    gsap.to(line, { scaleX: 1, scaleY: 1, ease: "none", scrollTrigger: { trigger: line.closest(".process"), start: "top 75%", end: "bottom 60%", scrub: true } });
  });
  if (small) gsap.set(".process__line span", { scaleX: 1, scaleY: 0 });

  /* Horizontal marquee speeds up with scroll velocity */
  const track = document.querySelector(".marquee__track");
  if (track) {
    ScrollTrigger.create({
      trigger: track, start: "top bottom", end: "bottom top",
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 1000, 4);
        track.style.animationDuration = `${40 / (1 + v)}s`;
      },
    });
  }

  /* Project cards image reveal */
  gsap.utils.toArray("[data-img-reveal]").forEach((el) => {
    const img = el.querySelector("img");
    gsap.fromTo(el, { clipPath: "inset(12% 8% 12% 8% round 24px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1.4, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
    if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
  });

  // Recalculate after fonts and images settle
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/** Re-run stagger/reveal for dynamically inserted content (portfolio, blog). */
export function animateIn(elements) {
  const { gsap } = window;
  const els = [...elements];
  if (!gsap || prefersReducedMotion() || !document.documentElement.classList.contains("js-anim")) {
    els.forEach((el) => { el.style.opacity = 1; el.style.transform = "none"; });
    return;
  }
  gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out", overwrite: true });
}
