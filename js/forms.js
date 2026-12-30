/**
 * CREOV — Forms (project enquiry + newsletter)
 *
 * Provider is set per form in data/site-config.js → site.forms:
 *   "demo"      → validates, then shows an honest demo notice. Nothing is sent.
 *   "formspree" → POST JSON to https://formspree.io/f/<formId>
 *   "netlify"   → POST url-encoded to "/" (requires data-netlify on the form)
 *   "custom"    → POST JSON to `endpoint`
 * No API keys are stored in the front end.
 */
import { site } from "../data/site-config.js";
import { packages } from "../data/pricing.js";
import { icon } from "./icons.js";
import { escapeHTML } from "./utils.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const messages = {
  name: "Please enter your full name.",
  email: "Please enter your email address.",
  emailFormat: "That email doesn’t look right — please check it (e.g. name@company.com).",
  service: "Please choose the service you need.",
  budget: "Please choose an approximate budget.",
  timeline: "Please choose a timeline.",
  details: "Please tell us a little about your project (at least 20 characters).",
  consent: "Please agree to the privacy policy so we can reply to you.",
  phone: "Please enter a valid phone number, or leave it blank.",
};

function setError(field, msg) {
  const wrap = field.closest(".field");
  const err = wrap?.querySelector(".field__error");
  wrap?.classList.toggle("has-error", !!msg);
  field.setAttribute("aria-invalid", msg ? "true" : "false");
  if (err) err.textContent = msg || "";
}

function validateField(field) {
  let v;
  if (field.type === "checkbox") v = field.checked;
  else if (field.type === "radio") v = [...field.form.querySelectorAll(`[name="${field.name}"]`)].some((r) => r.checked);
  else v = field.value.trim();
  const rule = field.dataset.rule || field.name;
  let msg = "";
  if (field.required && !v) msg = messages[rule] || "This field is required.";
  else if (field.type === "email" && v && !EMAIL_RE.test(v)) msg = messages.emailFormat;
  else if (rule === "details" && v && v.length < 20) msg = messages.details;
  else if (rule === "phone" && v && !/^[+()\d\s.-]{7,20}$/.test(v)) msg = messages.phone;
  setError(field, msg);
  return !msg;
}

function statusHTML(kind, title, text) {
  const ic = { success: "check", error: "alert", demo: "info" }[kind];
  return `<div class="form-status form-status--${kind}" role="${kind === "error" ? "alert" : "status"}">${icon(ic)}<p><strong>${title}</strong>${text}</p></div>`;
}

async function send(config, form, data) {
  if (config.provider === "formspree") {
    if (!config.formId) throw new Error("config");
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(config.formId)}`, {
      method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("network");
    return;
  }
  if (config.provider === "netlify") {
    const body = new URLSearchParams({ "form-name": form.getAttribute("name"), ...data }).toString();
    const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
    if (!res.ok) throw new Error("network");
    return;
  }
  if (config.provider === "custom") {
    if (!config.endpoint) throw new Error("config");
    const res = await fetch(config.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error("network");
    return;
  }
  throw new Error("demo");
}

function setLoading(btn, loading, label) {
  if (!btn) return;
  if (loading) {
    btn.dataset.label = btn.innerHTML;
    btn.setAttribute("aria-busy", "true");
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" aria-hidden="true"></span>${label}`;
  } else {
    btn.removeAttribute("aria-busy");
    btn.disabled = false;
    if (btn.dataset.label) btn.innerHTML = btn.dataset.label;
  }
}

function wireForm(form, { config, onSuccessTitle, onSuccessText, loadingLabel }) {
  const statusBox = form.querySelector("[data-form-status]");
  const submit = form.querySelector('[type="submit"]');
  const fields = () => [...form.querySelectorAll("input, select, textarea")].filter((f) => f.name && !f.classList.contains("honeypot") && f.type !== "hidden")
    .filter((f, i, arr) => f.type !== "radio" || arr.findIndex((x) => x.name === f.name) === i);

  fields().forEach((f) => {
    f.addEventListener("blur", () => { if (f.value || f.dataset.touched) validateField(f); f.dataset.touched = "1"; });
    f.addEventListener("input", () => { if (f.getAttribute("aria-invalid") === "true") validateField(f); });
    f.addEventListener("change", () => { if (f.getAttribute("aria-invalid") === "true" || f.type === "checkbox") validateField(f); });
  });
  // Radio groups: re-validate the group when any option changes
  form.querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener("change", () => {
    const first = form.querySelector(`[name="${r.name}"]`);
    if (first.getAttribute("aria-invalid") === "true") validateField(first);
  }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusBox.innerHTML = "";
    const invalid = fields().filter((f) => !validateField(f));
    if (invalid.length) {
      invalid[0].focus();
      statusBox.innerHTML = statusHTML("error", "Please check the form.", ` ${invalid.length} field${invalid.length > 1 ? "s need" : " needs"} attention.`);
      return;
    }
    if (form.querySelector(".honeypot")?.value) return; // bot trap
    const data = Object.fromEntries(new FormData(form).entries());
    delete data.website_url;
    setLoading(submit, true, loadingLabel);
    try {
      await new Promise((r) => setTimeout(r, 700)); // keeps the loading state perceivable
      await send(config, form, data);
      statusBox.innerHTML = statusHTML("success", onSuccessTitle, onSuccessText(data));
      form.reset();
      fields().forEach((f) => { f.removeAttribute("aria-invalid"); delete f.dataset.touched; });
      form.dispatchEvent(new CustomEvent("form:sent"));
    } catch (err) {
      if (err.message === "demo") {
        statusBox.innerHTML = statusHTML("demo", "Demo mode — nothing was sent.",
          ` Your entry passed validation, but this website has no form service connected yet, so the message was not delivered. ` +
          `Please email <a class="text-link" href="mailto:${site.contact.email}">${site.contact.email}</a> instead. (Site owner: see README → Form integration.)`);
      } else if (err.message === "config") {
        statusBox.innerHTML = statusHTML("error", "Form not configured.", " The form provider is selected but its ID/endpoint is missing in data/site-config.js.");
      } else {
        statusBox.innerHTML = statusHTML("error", "Something went wrong.", ` We couldn’t send your message. Please try again, or email <a class="text-link" href="mailto:${site.contact.email}">${site.contact.email}</a>.`);
      }
    } finally {
      setLoading(submit, false);
      statusBox.querySelector(".form-status")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });
}

export function initForms() {
  /* Project enquiry */
  const contact = document.getElementById("enquiry-form");
  if (contact) {
    const cfg = site.forms.contact;
    if (cfg.provider === "netlify") contact.setAttribute("data-netlify", "true");
    // Prefill from URL: ?package=professional&service=branding
    const q = new URLSearchParams(location.search);
    const pkg = packages.find((p) => p.id === q.get("package"));
    const pkgField = contact.querySelector('[name="package"]');
    if (pkg && pkgField) {
      pkgField.value = pkg.id;
      const note = contact.querySelector("[data-package-note]");
      if (note) { note.hidden = false; note.querySelector("strong").textContent = `${pkg.name} package`; }
      const details = contact.querySelector('[name="details"]');
      if (details && !details.value) details.value = `I'm interested in the ${pkg.name} package. `;
    }
    const svc = q.get("service");
    if (svc) {
      const sel = contact.querySelector('[name="service"]');
      if (sel && [...sel.options].some((o) => o.value === svc)) sel.value = svc;
    }
    // Demo banner
    const banner = contact.querySelector("[data-demo-banner]");
    if (banner) banner.hidden = cfg.provider !== "demo";
    wireForm(contact, {
      config: cfg,
      loadingLabel: "Sending…",
      onSuccessTitle: "Thank you — your enquiry has been sent.",
      onSuccessText: (d) => ` We’ll reply to ${escapeHTML(d.email)} within one business day.`,
    });
  }

  /* Newsletter (can appear on any page) */
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    const cfg = site.forms.newsletter;
    const note = form.querySelector("[data-newsletter-mode]");
    if (note) note.textContent = cfg.provider === "demo"
      ? "Demo mode: no newsletter service is connected yet, so no email will be stored."
      : "Unsubscribe at any time with one click.";
    wireForm(form, {
      config: cfg,
      loadingLabel: "Subscribing…",
      onSuccessTitle: "You’re subscribed.",
      onSuccessText: () => " Please check your inbox to confirm your subscription.",
    });
  });
}
