/**
 * Captures README/portfolio screenshots into ../screenshots (site must be served at BASE).
 *   npm run screenshots
 */
import { chromium } from "playwright";
import fs from "fs";
const BASE = process.env.BASE || "http://127.0.0.1:8091";
const OUT = new URL("../screenshots/", import.meta.url);
fs.mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const shots = [
  { name: "home-hero-desktop", url: "index.html", vp: [1440, 900] },
  { name: "home-full-desktop", url: "index.html", vp: [1440, 900], full: true },
  { name: "home-full-mobile", url: "index.html", vp: [390, 844], full: true, dpr: 2 },
  { name: "home-hero-light", url: "index.html", vp: [1440, 900], theme: "light" },
  { name: "portfolio-desktop", url: "portfolio.html", vp: [1440, 900], full: true },
  { name: "case-study-desktop", url: "case-study.html?project=lumen-atelier", vp: [1440, 900], full: true },
  { name: "services-dropdown", url: "web-design.html", vp: [1440, 900], action: "dropdown" },
  { name: "search-modal", url: "index.html", vp: [1440, 900], action: "search" },
  { name: "pricing-desktop", url: "pricing.html", vp: [1440, 900], full: true },
  { name: "contact-mobile", url: "contact.html", vp: [390, 844], full: true, dpr: 2 },
].filter((s) => !only.length || only.includes(s.name));
const launchArgs = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
const browser = await chromium.launch({ ...launchArgs, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: s.vp[0], height: s.vp[1] }, deviceScaleFactor: s.dpr || 1 });
  if (s.theme) await ctx.addInitScript((t) => localStorage.setItem("creov-theme", t), s.theme);
  await ctx.addInitScript(() => { localStorage.setItem("creov-announce", "studio-slots-2027"); localStorage.setItem("creov-force-3d", "1"); });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/${s.url}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(3200);
  if (s.full) {
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
    await page.waitForTimeout(1500);
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(800);
  }
  if (s.action === "dropdown") { await page.hover(".nav__item[data-dropdown] .nav__link"); await page.waitForTimeout(600); }
  if (s.action === "search") { await page.click("[data-search-open]"); await page.keyboard.type("brand"); await page.waitForTimeout(600); }
  await page.screenshot({ path: new URL(`${s.name}.jpg`, OUT).pathname, fullPage: !!s.full, quality: 84 });
  console.log("saved", s.name);
  await ctx.close();
}
await browser.close();
