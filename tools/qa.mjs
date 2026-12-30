/**
 * CREOV QA crawler — run with the site served at BASE (default http://127.0.0.1:8091)
 *   cd tools && npm install && npx playwright install chromium && npm run qa
 * Checks every page at desktop, tablet and mobile widths for console errors,
 * failed requests, horizontal overflow, empty/placeholder links, missing alt
 * text, unlabeled buttons, duplicate IDs and heading structure.
 */
import { chromium } from "playwright";
import fs from "fs";

const BASE = process.env.BASE || "http://127.0.0.1:8091";
const pages = ["index.html", "about.html", "services.html", "web-design.html", "web-development.html", "ecommerce.html", "ui-ux-design.html",
  "branding.html", "digital-marketing.html", "portfolio.html", "case-study.html", "case-study.html?project=pulseboard", "case-study.html?project=nope",
  "pricing.html", "blog.html", "article.html?post=accessible-animation", "article.html?post=missing", "contact.html", "contact.html?package=professional",
  "privacy-policy.html", "terms.html", "404.html"];
const viewports = { desktop: { width: 1440, height: 900 }, tablet: { width: 820, height: 1180 }, mobile: { width: 375, height: 812 } };
const launchArgs = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
const browser = await chromium.launch({ ...launchArgs, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const problems = [];
const linkSet = new Set();

for (const [vpName, vp] of Object.entries(viewports)) {
  for (const p of pages) {
    const ctx = await browser.newContext({ viewport: vp });
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("pageerror", (e) => errs.push("pageerror: " + e.message));
    page.on("requestfailed", (r) => errs.push("requestfailed: " + r.url()));
    page.on("response", (r) => { if (r.status() >= 400 && !r.url().endsWith("favicon.ico")) errs.push(`HTTP ${r.status()} ${r.url()}`); });
    await page.goto(`${BASE}/${p}`, { waitUntil: "networkidle" });
    // scroll through to trigger lazy content & animations
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); });
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => {
      const out = {};
      out.overflow = document.documentElement.scrollWidth - innerWidth;
      out.wide = [...document.querySelectorAll("body *")].filter((el) => { const b = el.getBoundingClientRect(); return b.width && b.right > innerWidth + 2 && getComputedStyle(el).position !== "fixed" && !el.closest(".marquee, .compare-wrap, .svc-row__preview"); }).slice(0, 5).map((el) => el.tagName + "." + el.className);
      out.badLinks = [...document.querySelectorAll("a")].filter((a) => { const h = a.getAttribute("href"); return !h || h === "#" || h.startsWith("javascript"); }).map((a) => a.outerHTML.slice(0, 120));
      out.links = [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
      out.noAlt = [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).map((i) => i.src);
      out.brokenImg = [...document.querySelectorAll("img")].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute("src")).map((i) => i.src);
      out.unnamedButtons = [...document.querySelectorAll("button")].filter((b) => !(b.textContent.trim() || b.getAttribute("aria-label") || b.getAttribute("aria-labelledby"))).map((b) => b.outerHTML.slice(0, 100));
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id); out.dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
      out.h1 = document.querySelectorAll("h1").length;
      out.hidden = [...document.querySelectorAll("[data-reveal], [data-stagger] > *")].filter((el) => getComputedStyle(el).opacity === "0" && el.getBoundingClientRect().top < innerHeight * 3).length;
      out.title = document.title;
      return out;
    });
    r.links.forEach((l) => linkSet.add(l));
    const issues = [];
    if (errs.length) issues.push("errors: " + [...new Set(errs)].join(" | "));
    if (r.overflow > 1) issues.push(`horizontal overflow ${r.overflow}px ${r.wide.join(", ")}`);
    if (r.badLinks.length) issues.push("placeholder links: " + r.badLinks.join(" "));
    if (r.noAlt.length) issues.push("img without alt: " + r.noAlt.join(" "));
    if (r.brokenImg.length) issues.push("broken images: " + r.brokenImg.join(" "));
    if (r.unnamedButtons.length) issues.push("unnamed buttons: " + r.unnamedButtons.join(" "));
    if (r.dupIds.length) issues.push("duplicate ids: " + r.dupIds.join(","));
    if (r.h1 !== 1) issues.push(`h1 count ${r.h1}`);
    if (issues.length) problems.push(`[${vpName}] ${p}\n   - ${issues.join("\n   - ")}`);
    await ctx.close();
  }
  console.log(`checked ${pages.length} pages at ${vpName}`);
}

// Internal link targets
const internal = [...linkSet].filter((l) => !/^(https?:|mailto:|tel:|#)/.test(l));
for (const l of internal) {
  const file = l.split(/[?#]/)[0] || "index.html";
  if (!fs.existsSync(new URL(`../${file}`, import.meta.url))) problems.push(`broken internal link: ${l}`);
}
console.log(`${internal.length} unique internal links checked`);
await browser.close();
console.log(problems.length ? `\n${problems.length} problem(s):\n` + problems.join("\n") : "\nNo problems found.");
process.exit(problems.length ? 1 : 0);
