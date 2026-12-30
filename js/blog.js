/**
 * CREOV — Blog listing, filtering, search and article rendering
 */
import { posts, blogCategories, postImage, formatDate } from "../data/blog.js";
import { icon } from "./icons.js";
import { animateIn } from "./animations.js";
import { escapeHTML } from "./utils.js";

const meta = (p) => `<div class="post-card__meta"><span class="tag">${p.category}</span><time datetime="${p.date}">${formatDate(p.date)}</time><span>${p.readTime} min read</span></div>`;

const img = (p, eager = false) => `<img src="${postImage(p.slug)}" width="1600" height="1000" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="Abstract 3D illustration for the article “${escapeHTML(p.title)}”">`;

export const postCardHTML = (p) => `<article class="post-card">
  <div class="post-card__media">${img(p)}</div>
  ${meta(p)}
  <h3 class="post-card__title"><a href="article.html?post=${p.slug}">${p.title}</a></h3>
  <p>${p.excerpt}</p></article>`;

export function initBlogList() {
  const featuredBox = document.querySelector("[data-blog-featured]");
  const grid = document.querySelector("[data-blog-grid]");
  if (!grid) return;
  const limit = parseInt(grid.dataset.limit || "0", 10);

  if (!featuredBox) { // simple list (e.g. homepage or related)
    let list = posts;
    if (grid.dataset.exclude) list = list.filter((p) => p.slug !== grid.dataset.exclude);
    grid.innerHTML = list.slice(0, limit || list.length).map(postCardHTML).join("");
    return;
  }

  const featured = posts.find((p) => p.featured) || posts[0];
  featuredBox.innerHTML = `<article class="post-featured">
    <div class="post-card__media">${img(featured, true)}</div>
    <div class="stack"><span class="eyebrow">Featured article</span>${meta(featured)}
      <h2 class="post-card__title"><a href="article.html?post=${featured.slug}">${featured.title}</a></h2>
      <p class="lead">${featured.excerpt}</p>
      <span class="link-arrow" aria-hidden="true">Read article ${icon("arrow")}</span></div></article>`;

  const filterBar = document.querySelector("[data-blog-filters]");
  const input = document.getElementById("blog-search");
  const status = document.querySelector("[data-blog-status]");
  let cat = "All";
  filterBar.innerHTML = blogCategories.map((c) => `<button class="filter-btn" type="button" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");

  const render = () => {
    const q = (input.value || "").trim().toLowerCase();
    const list = posts.filter((p) => (cat === "All" || p.category === cat) &&
      (!q || `${p.title} ${p.excerpt} ${p.category} ${p.body.replace(/<[^>]+>/g, " ")}`.toLowerCase().includes(q)));
    grid.innerHTML = list.length ? list.map(postCardHTML).join("")
      : `<div class="empty-state" style="grid-column:1/-1"><strong>No articles found.</strong><p>Try another search term or category.</p>
         <button class="btn btn--ghost btn--sm mt-4" type="button" data-blog-reset>Reset filters</button></div>`;
    status.textContent = `${list.length} article${list.length === 1 ? "" : "s"}${cat !== "All" ? ` in ${cat}` : ""}${q ? ` matching “${q}”` : ""}`;
    animateIn(grid.children);
  };
  filterBar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    cat = b.dataset.cat;
    filterBar.querySelectorAll("[data-cat]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
  });
  input.addEventListener("input", render);
  grid.addEventListener("click", (e) => {
    if (!e.target.closest("[data-blog-reset]")) return;
    input.value = ""; cat = "All";
    filterBar.querySelectorAll("[data-cat]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === "All")));
    render();
  });
  render();
}

export function initArticle() {
  const root = document.querySelector("[data-article]");
  if (!root) return;
  const slug = new URLSearchParams(location.search).get("post");
  const post = posts.find((p) => p.slug === slug) || (!slug ? posts[0] : null);
  if (!post) {
    root.innerHTML = `<section class="section"><div class="container--narrow center stack"><h1>Article not found</h1>
      <p class="lead" style="margin-inline:auto">We couldn’t find that article. It may have moved.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn btn--primary" href="blog.html">Browse all articles ${icon("arrow")}</a></div></div></section>`;
    document.title = "Article not found — CREOV";
    return;
  }
  document.title = `${post.title} — CREOV Insights`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", post.excerpt);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", post.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", post.excerpt);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", `article.html?post=${post.slug}`);

  const heads = [...post.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
  root.querySelector("[data-crumb]").textContent = post.title;
  root.querySelector("[data-article-head]").innerHTML = `${meta(post)}<h1>${post.title}</h1><p class="lead lead--lg">${post.excerpt}</p>
    <div class="author"><span class="avatar" aria-hidden="true">CE</span><span><strong>CREOV Editorial</strong><br><span class="muted">Demonstration article</span></span></div>`;
  root.querySelector("[data-article-media]").innerHTML = img(post, true);
  root.querySelector("[data-article-body]").innerHTML = post.body;
  root.querySelector("[data-toc]").innerHTML = `<span class="footer__title">On this page</span>` + heads.map((h) => `<a href="#${h[1]}">${h[2]}</a>`).join("");
  const related = posts.filter((p) => p.slug !== post.slug).sort((a, b) => (b.category === post.category) - (a.category === post.category)).slice(0, 3);
  root.querySelector("[data-related]").innerHTML = related.map(postCardHTML).join("");
  const i = posts.indexOf(post);
  const prev = posts[(i - 1 + posts.length) % posts.length];
  const next = posts[(i + 1) % posts.length];
  root.querySelector("[data-article-pager]").innerHTML = `<a href="article.html?post=${prev.slug}"><span>Previous</span><strong>${prev.title}</strong></a><a href="article.html?post=${next.slug}"><span>Next</span><strong>${next.title}</strong></a>`;
  const ld = document.getElementById("ld-article");
  if (ld) ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, datePublished: post.date, description: post.excerpt, author: { "@type": "Organization", name: "CREOV (fictional demo brand)" } });
}
