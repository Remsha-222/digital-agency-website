/**
 * CREOV — Pointer interactions
 *  • Cursor-following lighting: every `.spotlight` section receives --mx/--my
 *    (eased) so its radial gradients follow the pointer. The fixed page
 *    background receives --gx/--gy for a subtle global glow.
 *  • Card glow (.glow-card) and 3D tilt ([data-tilt]).
 *  • Magnetic buttons ([data-magnetic]) and a custom cursor ring.
 *  • Service-row image previews ([data-preview]).
 * All of it is disabled on touch devices and for reduced-motion users
 * (lighting still positions itself statically).
 */
import { prefersReducedMotion, isTouch } from "./utils.js";

const lerp = (a, b, t) => a + (b - a) * t;

export function initCursor() {
  const touch = isTouch();
  const reduced = prefersReducedMotion();
  const pageBg = document.querySelector(".page-bg");

  /* ---------- Spotlight lighting ---------- */
  const spots = [...document.querySelectorAll(".spotlight")].map((el) => ({ el, x: 50, y: 30, tx: 50, ty: 30, visible: false }));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { const s = spots.find((p) => p.el === en.target); if (s) s.visible = en.isIntersecting; });
  });
  spots.forEach((s) => io.observe(s.el));

  let gx = 70, gy = 0, tgx = 70, tgy = 0;
  let pointerX = -100, pointerY = -100;
  let running = false;

  const onMove = (e) => {
    pointerX = e.clientX; pointerY = e.clientY;
    tgx = (e.clientX / window.innerWidth) * 100;
    tgy = (e.clientY / window.innerHeight) * 60;
    for (const s of spots) {
      if (!s.visible) continue;
      const r = s.el.getBoundingClientRect();
      s.tx = ((e.clientX - r.left) / r.width) * 100;
      s.ty = ((e.clientY - r.top) / r.height) * 100;
    }
    if (!running) { running = true; requestAnimationFrame(tick); }
  };

  /* ---------- Custom cursor ---------- */
  const ring = document.querySelector(".cursor");
  const dot = document.querySelector(".cursor-dot");
  let rx = -100, ry = -100;
  const useCursor = !touch && !reduced && ring && dot;

  function tick() {
    const ease = reduced ? 1 : 0.12;
    let moving = false;
    for (const s of spots) {
      if (!s.visible) continue;
      s.x = lerp(s.x, s.tx, ease); s.y = lerp(s.y, s.ty, ease);
      s.el.style.setProperty("--mx", `${s.x.toFixed(2)}%`);
      s.el.style.setProperty("--my", `${s.y.toFixed(2)}%`);
      if (Math.abs(s.x - s.tx) > 0.1 || Math.abs(s.y - s.ty) > 0.1) moving = true;
    }
    gx = lerp(gx, tgx, 0.06); gy = lerp(gy, tgy, 0.06);
    if (pageBg) { pageBg.style.setProperty("--gx", `${gx.toFixed(2)}%`); pageBg.style.setProperty("--gy", `${gy.toFixed(2)}%`); }
    if (Math.abs(gx - tgx) > 0.1 || Math.abs(gy - tgy) > 0.1) moving = true;
    if (useCursor) {
      rx = lerp(rx, pointerX, 0.2); ry = lerp(ry, pointerY, 0.2);
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      if (Math.abs(rx - pointerX) > 0.2 || Math.abs(ry - pointerY) > 0.2) moving = true;
    }
    if (moving) requestAnimationFrame(tick); else running = false;
  }

  if (!touch) window.addEventListener("pointermove", onMove, { passive: true });

  if (useCursor) {
    window.addEventListener("pointermove", () => document.body.classList.add("has-cursor"), { once: true });
    const hoverSel = "a, button, [data-cursor], input, select, textarea, label";
    document.addEventListener("pointerover", (e) => { if (e.target.closest(hoverSel)) ring.classList.add("is-hover"); });
    document.addEventListener("pointerout", (e) => { if (e.target.closest(hoverSel)) ring.classList.remove("is-hover"); });
    document.addEventListener("pointerleave", () => { ring.classList.add("is-hidden"); dot.classList.add("is-hidden"); });
    document.addEventListener("pointerenter", () => { ring.classList.remove("is-hidden"); dot.classList.remove("is-hidden"); });
    // hide over text fields so the I-beam stays clear
    document.addEventListener("focusin", (e) => { if (e.target.matches("input, textarea")) dot.classList.add("is-hidden"); });
    document.addEventListener("focusout", () => dot.classList.remove("is-hidden"));
  }

  if (touch) return;

  /* ---------- Card glow (CSS vars) ---------- */
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".glow-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--cx", `${e.clientX - r.left}px`);
    card.style.setProperty("--cy", `${e.clientY - r.top}px`);
  }, { passive: true });

  /* Primary button inner light */
  document.addEventListener("pointermove", (e) => {
    const b = e.target.closest?.(".btn--primary");
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty("--bx", `${e.clientX - r.left}px`);
    b.style.setProperty("--by", `${e.clientY - r.top}px`);
  }, { passive: true });

  if (reduced) return;

  /* ---------- 3D tilt ---------- */
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const max = parseFloat(el.dataset.tilt) || 6;
    el.classList.add("tilt");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "transform 600ms cubic-bezier(.16,1,.3,1)";
      el.style.transform = "";
      setTimeout(() => (el.style.transition = ""), 600);
    });
  });

  /* ---------- Magnetic buttons ---------- */
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic) || 0.3;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * strength;
      const y = (e.clientY - r.top - r.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });

  /* ---------- Service row floating previews ---------- */
  const rows = document.querySelectorAll("[data-preview]");
  if (rows.length) {
    const preview = document.createElement("div");
    preview.className = "svc-row__preview";
    preview.setAttribute("aria-hidden", "true");
    preview.innerHTML = '<img alt="" decoding="async">';
    document.body.appendChild(preview);
    const img = preview.querySelector("img");
    let px = 0, py = 0, cx = 0, cy = 0, raf = null;
    const follow = () => {
      cx = lerp(cx, px, 0.18); cy = lerp(cy, py, 0.18);
      preview.style.left = `${cx}px`; preview.style.top = `${cy}px`;
      raf = preview.classList.contains("is-visible") ? requestAnimationFrame(follow) : null;
    };
    rows.forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        img.src = row.dataset.preview;
        px = cx = e.clientX + 170; py = cy = e.clientY;
        preview.classList.add("is-visible");
        if (!raf) raf = requestAnimationFrame(follow);
      });
      row.addEventListener("pointermove", (e) => { px = e.clientX + 170; py = e.clientY; });
      row.addEventListener("pointerleave", () => preview.classList.remove("is-visible"));
    });
  }
}
