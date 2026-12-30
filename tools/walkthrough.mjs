/** Records a short feature walkthrough video (converted to GIF with ffmpeg). */
import { chromium } from "playwright";
const BASE = process.env.BASE || "http://127.0.0.1:8091";
const launchArgs = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
const browser = await chromium.launch({ ...launchArgs, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 }, recordVideo: { dir: "/tmp/walk", size: { width: 1280, height: 760 } } });
await ctx.addInitScript(() => { localStorage.setItem("creov-announce", "studio-slots-2027"); localStorage.setItem("creov-force-3d", "1"); });
const page = await ctx.newPage();
await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
for (const [x, y] of [[300, 300], [900, 250], [1100, 500], [700, 600]]) { await page.mouse.move(x, y, { steps: 25 }); }
for (let i = 0; i < 10; i++) { await page.mouse.wheel(0, 260); await page.waitForTimeout(220); }
await page.evaluate(() => scrollTo({ top: 0 }));
await page.waitForTimeout(500);
await page.hover(".nav__item[data-dropdown] .nav__link");
await page.waitForTimeout(1200);
await page.mouse.move(640, 600, { steps: 10 });
await page.click("[data-search-open]");
await page.keyboard.type("brand", { delay: 120 });
await page.waitForTimeout(1200);
await page.keyboard.press("Escape");
await page.click("[data-theme-toggle]");
await page.waitForTimeout(1300);
await page.click("[data-theme-toggle]");
await page.goto(`${BASE}/portfolio.html`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);
await page.mouse.wheel(0, 380); await page.waitForTimeout(800);
await page.click("[data-filter='branding']"); await page.waitForTimeout(1200);
await page.click("[data-filter='all']"); await page.waitForTimeout(1200);
await ctx.close(); await browser.close();
