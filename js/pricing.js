/**
 * CREOV — Pricing cards
 * Renders packages from data/pricing.js into [data-pricing]. Each CTA links
 * to the enquiry form with the package prefilled (contact.html?package=id).
 */
import { packages, currency } from "../data/pricing.js";
import { icon } from "./icons.js";

const money = (n) => `${currency.symbol}${n.toLocaleString("en-US")}`;

export function initPricing() {
  document.querySelectorAll("[data-pricing]").forEach((wrap) => {
    const compact = wrap.dataset.pricing === "compact";
    let mode = "project";
    const render = () => {
      wrap.innerHTML = packages.map((p) => `
        <article class="card glow-card plan${p.featured ? " plan--featured" : ""}" id="plan-${p.id}" aria-labelledby="plan-${p.id}-name">
          <div class="plan__head"><h3 class="plan__name" id="plan-${p.id}-name">${p.name}</h3>${p.featured ? '<span class="tag tag--accent">Most popular</span>' : ""}</div>
          <div class="plan__price"><strong>${money(p.price[mode])}</strong><span>${mode === "project" ? "starting, one-off" : "/ month retainer"}</span></div>
          <p class="plan__desc">${p.description}</p>
          <div class="plan__scope">${p.scope.map((s) => `<span class="tag">${s}</span>`).join("")}<span class="tag">${p.revisions}</span></div>
          ${compact ? "" : `<div class="plan__divider"></div><ul class="check-list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>`}
          <a class="btn ${p.featured ? "btn--primary" : "btn--ghost"} btn--block" href="contact.html?package=${p.id}#enquiry" data-package="${p.id}">${p.cta} ${icon("arrow")}</a>
        </article>`).join("");
    };
    render();
    const toggle = document.querySelector(`[data-pricing-toggle="${wrap.id}"]`);
    toggle?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-mode]");
      if (!b) return;
      mode = b.dataset.mode;
      toggle.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render();
    });
  });
}
