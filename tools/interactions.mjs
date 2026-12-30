/**
 * CREOV interaction tests — exercises every interactive feature.
 *   BASE=http://127.0.0.1:8091 node interactions.mjs
 */
import { chromium } from "playwright";
const BASE = process.env.BASE || "http://127.0.0.1:8091";
const launchArgs = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
const browser = await chromium.launch({ ...launchArgs, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
let pass = 0, fail = 0;
const errors = [];
const check = (name, cond, extra = "") => { if (cond) { pass++; console.log("  ✓", name); } else { fail++; console.log("  ✗", name, extra); } };
async function open(url, vp = { width: 1440, height: 900 }, ctx) {
  ctx = ctx || await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${url}: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`${url}: ${m.text()}`); });
  await page.goto(`${BASE}/${url}`, { waitUntil: "networkidle" });
  return { page, ctx };
}

console.log("Theme");
{
  const { page, ctx } = await open("index.html");
  check("defaults to dark", (await page.getAttribute("html", "data-theme")) === "dark");
  await page.click("[data-theme-toggle]");
  check("toggle switches to light", (await page.getAttribute("html", "data-theme")) === "light");
  check("toggle label updates", (await page.getAttribute("[data-theme-toggle]", "aria-label")) === "Switch to dark theme");
  const p2 = await ctx.newPage();
  let early = null;
  await p2.exposeFunction("__report", (v) => (early = v));
  await p2.addInitScript(() => document.addEventListener("DOMContentLoaded", () => window.__report(document.documentElement.dataset.theme)));
  await p2.goto(`${BASE}/about.html`);
  await p2.waitForTimeout(300);
  check("theme persists to next page before render (no flash)", early === "light", early);
  await ctx.close();
}

console.log("Navigation");
{
  const { page, ctx } = await open("index.html");
  await page.focus(".nav__item[data-dropdown] .nav__link");
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(100);
  check("dropdown opens with ArrowDown", await page.isVisible(".dropdown.is-open"));
  check("focus moves to first service", (await page.evaluate(() => document.activeElement.textContent)).includes("Website Design"));
  await page.keyboard.press("ArrowDown");
  check("ArrowDown moves to next item", (await page.evaluate(() => document.activeElement.textContent)).includes("Website Development"));
  await page.keyboard.press("Escape");
  check("Escape closes dropdown and returns focus", !(await page.$(".dropdown.is-open")) && (await page.evaluate(() => document.activeElement.classList.contains("nav__link"))));
  await page.hover(".nav__item[data-dropdown] .nav__link");
  await page.waitForTimeout(300);
  check("dropdown opens on hover", !!(await page.$(".dropdown.is-open")));
  await page.click(".dropdown a[href='branding.html']");
  await page.waitForURL(/branding\.html/);
  check("dropdown link navigates", page.url().endsWith("branding.html"));
  check("Services shows active state on service page", !!(await page.$(".nav__item.is-active")));
  check("active dropdown item marked aria-current", !!(await page.$(".dropdown a[href='branding.html'][aria-current='page']")));
  await ctx.close();
  const m = await open("index.html", { width: 375, height: 812 });
  await m.page.click(".nav__toggle");
  check("mobile menu opens", await m.page.isVisible("#mobile-nav.is-open"));
  check("mobile toggle aria-expanded", (await m.page.getAttribute(".nav__toggle", "aria-expanded")) === "true");
  await m.page.click("#mobile-nav [aria-controls='m-services']");
  check("mobile services submenu expands", await m.page.isVisible("#m-services"));
  await m.page.keyboard.press("Escape");
  check("Escape closes mobile menu", !(await m.page.$("#mobile-nav.is-open")));
  await m.page.click(".nav__toggle");
  await m.page.click("#mobile-nav a[href='pricing.html']");
  await m.page.waitForURL(/pricing/);
  check("mobile link navigates", m.page.url().includes("pricing.html"));
  await m.ctx.close();
}

console.log("Search");
{
  const { page, ctx } = await open("index.html");
  await page.click("[data-search-open]");
  await page.waitForSelector("#search-modal.is-open");
  check("search opens and focuses input", await page.evaluate(() => document.activeElement.id === "search-input"));
  await page.keyboard.type("checkout");
  const titles = await page.$$eval(".search__result-title", (els) => els.map((e) => e.textContent));
  check("finds e-commerce content for 'checkout'", titles.some((t) => /E-commerce|checkout/i.test(t)), titles.join(" | "));
  await page.fill("#search-input", "pulseboard");
  check("finds project by name", (await page.textContent("#search-results")).includes("Pulseboard"));
  await page.fill("#search-input", "zzqxv");
  check("no-results state", (await page.textContent("#search-results")).includes("No results"));
  await page.click("[data-search-clear]");
  check("clear empties input", (await page.inputValue("#search-input")) === "");
  await page.fill("#search-input", "branding");
  await page.keyboard.press("Enter");
  await page.waitForURL(/branding\.html/);
  check("Enter opens top result", page.url().includes("branding.html"));
  await page.keyboard.press("Control+k");
  await page.waitForSelector("#search-modal.is-open");
  check("Ctrl+K opens search", true);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  check("Escape closes search", await page.$eval("#search-modal", (m) => m.hidden));
  await ctx.close();
}

console.log("Portfolio");
{
  const { page, ctx } = await open("portfolio.html");
  check("renders 8 projects", (await page.$$(".project-card")).length === 8);
  await page.click("[data-filter='branding']");
  const visible = await page.$$eval(".project-card:not(.is-hidden)", (els) => els.length);
  check("Branding filter shows 2", visible === 2, visible);
  check("filter state in URL", page.url().includes("filter=branding"));
  check("aria-pressed updated", (await page.getAttribute("[data-filter='branding']", "aria-pressed")) === "true");
  await page.goto(`${BASE}/portfolio.html?filter=ecommerce`, { waitUntil: "networkidle" });
  check("filter restored from URL", (await page.$$eval(".project-card:not(.is-hidden)", (e) => e.length)) === 1);
  await page.click(".project-card:not(.is-hidden) .project-card__title a");
  await page.waitForURL(/case-study/);
  check("card links to case study", (await page.textContent("h1")).includes("Lumen Atelier"));
  await ctx.close();
}

console.log("Case study");
{
  const { page, ctx } = await open("case-study.html?project=pulseboard");
  check("renders requested project", (await page.textContent("h1")) === "Pulseboard");
  check("title updated", (await page.title()).startsWith("Pulseboard"));
  check("related projects rendered", (await page.$$("[data-case-study] .project-card")).length >= 1);
  await page.click("[data-cs='pager'] a:last-child");
  await page.waitForURL(/ironcrest/);
  check("next project navigation", (await page.textContent("h1")).includes("Ironcrest"));
  await page.goto(`${BASE}/case-study.html?project=unknown`, { waitUntil: "networkidle" });
  check("unknown project shows not-found state", (await page.textContent("h1")).includes("not found"));
  await ctx.close();
}

console.log("FAQ accordion");
{
  const { page, ctx } = await open("index.html");
  const t = ".accordion__trigger >> nth=0";
  check("starts collapsed", (await page.getAttribute(t, "aria-expanded")) === "false");
  await page.click(t);
  check("opens on click", (await page.getAttribute(t, "aria-expanded")) === "true");
  await page.focus(t);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  check("keyboard: ArrowDown + Enter opens next", (await page.getAttribute(".accordion__trigger >> nth=1", "aria-expanded")) === "true");
  check("single mode closes previous", (await page.getAttribute(t, "aria-expanded")) === "false");
  check("panel has region role & labelledby", !!(await page.$(".accordion__panel[role='region'][aria-labelledby]")));
  await ctx.close();
}

console.log("Pricing");
{
  const { page, ctx } = await open("pricing.html");
  check("3 packages rendered", (await page.$$(".plan")).length === 3);
  const before = await page.textContent("#plan-starter .plan__price strong");
  await page.click("[data-mode='monthly']");
  const after = await page.textContent("#plan-starter .plan__price strong");
  check("billing toggle changes price", before !== after, `${before} → ${after}`);
  await page.click("#plan-professional a.btn");
  await page.waitForURL(/contact\.html\?package=professional/);
  await page.waitForTimeout(300);
  check("CTA prefills package", (await page.inputValue("[name='package']")) === "professional");
  check("package note visible", await page.isVisible("[data-package-note]"));
  check("details prefilled", (await page.inputValue("#f-details")).includes("Professional"));
  await ctx.close();
}

console.log("Contact form");
{
  const { page, ctx } = await open("contact.html?service=branding");
  check("service prefilled from URL", (await page.inputValue("#f-service")) === "branding");
  check("demo banner shown", await page.isVisible("[data-demo-banner]"));
  await page.click("#enquiry-form [type=submit]");
  const errs = await page.$$eval("#enquiry-form .field__error", (els) => els.filter((e) => e.textContent.trim()).length);
  check("empty submit shows field errors", errs >= 5, errs);
  check("focus moves to first invalid field", await page.evaluate(() => document.activeElement.id === "f-name"));
  check("aria-invalid set", (await page.getAttribute("#f-name", "aria-invalid")) === "true");
  await page.fill("#f-name", "Test Person");
  await page.fill("#f-email", "not-an-email");
  await page.locator("#f-email").blur();
  check("email format message", (await page.textContent("#f-email-error")).includes("doesn’t look right"));
  await page.fill("#f-email", "test@example.com");
  await page.check("input[name=budget] >> nth=1", { force: true });
  await page.check("input[name=timeline] >> nth=2", { force: true });
  await page.fill("#f-details", "We need a new website for our studio launch.");
  await page.check("#enquiry-form [name=consent]", { force: true });
  await page.click("#enquiry-form [type=submit]");
  check("loading state shown", (await page.getAttribute("#enquiry-form [type=submit]", "aria-busy")) === "true");
  await page.waitForSelector("#enquiry-form .form-status--demo", { timeout: 5000 });
  check("honest demo-mode result (no fake success)", !(await page.$("#enquiry-form .form-status--success")));
  await ctx.close();
}

console.log("Newsletter");
{
  const { page, ctx } = await open("blog.html");
  await page.fill("#nl-email", "bad@");
  await page.click("[data-newsletter] [type=submit]");
  check("invalid email rejected", (await page.textContent("#nl-email-error")).length > 0);
  check("consent required", (await page.textContent("#nl-consent-error")).length > 0);
  await page.fill("#nl-email", "reader@example.com");
  await page.check("[data-newsletter] [name=consent]", { force: true });
  await page.click("[data-newsletter] [type=submit]");
  await page.waitForSelector("[data-newsletter] .form-status--demo", { timeout: 5000 });
  check("newsletter demo mode notice, no false success", !(await page.$("[data-newsletter] .form-status--success")));
  await ctx.close();
}

console.log("Blog");
{
  const { page, ctx } = await open("blog.html");
  const all = (await page.$$("[data-blog-grid] .post-card")).length;
  check("articles listed", all === 6, all);
  await page.click("[data-cat='Design']");
  check("category filter", (await page.$$("[data-blog-grid] .post-card")).length === 2);
  await page.click("[data-cat='All']");
  await page.fill("#blog-search", "checkout");
  check("blog search", (await page.$$("[data-blog-grid] .post-card")).length >= 1);
  await page.fill("#blog-search", "qqqzzz");
  check("blog empty state", (await page.textContent("[data-blog-grid]")).includes("No articles"));
  await page.click("[data-blog-reset]");
  check("reset filters", (await page.$$("[data-blog-grid] .post-card")).length === 6);
  await page.click("[data-blog-featured] a");
  await page.waitForURL(/article\.html/);
  check("article renders", (await page.textContent("h1")).length > 10 && (await page.$$("[data-article-body] h2")).length >= 3);
  check("article TOC + related", (await page.$$(".toc a")).length >= 3 && (await page.$$("[data-related] .post-card")).length === 3);
  await ctx.close();
}

console.log("Misc");
{
  const { page, ctx } = await open("index.html");
  await page.evaluate(() => scrollTo(0, 3000));
  await page.waitForTimeout(400);
  check("back-to-top appears", await page.$eval(".to-top", (b) => b.classList.contains("is-visible")));
  await page.click(".to-top");
  await page.waitForTimeout(1200);
  check("back-to-top scrolls up", (await page.evaluate(() => scrollY)) < 50);
  const q1 = await page.textContent(".quote.is-active blockquote");
  await page.click("[data-next]");
  check("testimonial next", q1 !== (await page.textContent(".quote.is-active blockquote")));
  check("3D scene or static fallback shown", !!(await page.$("[data-three] canvas")) || !!(await page.$(".hero__fallback img[src]")));
  await page.click(".announce__close").catch(() => {});
  await page.reload({ waitUntil: "networkidle" });
  check("announcement dismissal persists", !(await page.$(".announce")));
  const nf = await open("404.html");
  await nf.page.click("main [data-search-open]");
  check("404 search button opens search", !!(await nf.page.waitForSelector("#search-modal.is-open", { timeout: 2000 }).catch(() => null)));
  await nf.ctx.close();
  await ctx.close();
}

await browser.close();
if (errors.length) { console.log("\nConsole errors:\n" + [...new Set(errors)].join("\n")); fail++; }
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
