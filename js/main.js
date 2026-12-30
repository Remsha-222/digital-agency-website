/**
 * CREOV — Entry point
 * Loaded on every page as <script type="module" src="js/main.js">.
 * Shared features initialise everywhere; page-specific modules initialise
 * only when their markup is present. Three.js is imported on demand.
 */
import { renderComponents } from "./components.js";
import { initTheme } from "./theme.js";
import { initNavigation } from "./navigation.js";
import { initSearch } from "./search.js";
import { initCursor } from "./cursor.js";
import { initAccordions, initSliders, initBackToTop, initSmoothAnchors, initToc } from "./ui.js";
import { initPortfolio } from "./portfolio.js";
import { initForms } from "./forms.js";
import { initPricing } from "./pricing.js";
import { initBlogList, initArticle } from "./blog.js";
import { initCaseStudy } from "./case-study.js";
import { initAnimations } from "./animations.js";

const safe = (name, fn) => {
  try { fn(); } catch (err) { console.error(`[CREOV] ${name} failed to initialise`, err); }
};

renderComponents();
safe("theme", initTheme);
safe("navigation", initNavigation);
safe("search", initSearch);
// Content renderers first so animations and cursor effects see the final DOM
safe("case study", initCaseStudy);
safe("article", initArticle);
safe("portfolio", initPortfolio);
safe("blog", initBlogList);
safe("pricing", initPricing);
safe("forms", initForms);
safe("accordions", initAccordions);
safe("sliders", initSliders);
safe("back to top", initBackToTop);
safe("anchors", initSmoothAnchors);
safe("toc", initToc);
safe("cursor", initCursor);
safe("animations", initAnimations);

/* 3D scene — loaded only where needed, after first paint */
const stage = document.querySelector("[data-three]");
if (stage) {
  const showFallback = () => {
    const img = stage.parentElement.querySelector(".hero__fallback img[data-src]");
    if (img) { img.src = img.dataset.src; img.removeAttribute("data-src"); }
  };
  const load = () => import("./three-scene.js")
    .then(({ initHeroScene }) => { if (!initHeroScene(stage)) showFallback(); })
    .catch((err) => { console.warn("[CREOV] 3D scene unavailable, using static artwork.", err); showFallback(); });
  ("requestIdleCallback" in window) ? requestIdleCallback(load, { timeout: 800 }) : setTimeout(load, 200);
}
