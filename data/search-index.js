/**
 * CREOV — Search index
 * Combines hand-written page entries with entries generated from the
 * services, projects and blog data files, so new content is searchable
 * automatically. Each entry: { title, url, type, description, keywords }.
 */
import { services } from "./services.js";
import { projects } from "./projects.js";
import { posts } from "./blog.js";
import { packages } from "./pricing.js";

const pages = [
  { title: "Home", url: "index.html", type: "Page", description: "CREOV digital experience studio — websites, brands and digital products.", keywords: "home studio agency creov digital experience" },
  { title: "About CREOV", url: "about.html", type: "Page", description: "Our story, mission, vision, values, philosophy and team.", keywords: "about story mission vision values team philosophy methodology who we are" },
  { title: "Services overview", url: "services.html", type: "Page", description: "Every CREOV service in one place — design, development, branding and growth.", keywords: "services offering capabilities what we do" },
  { title: "Portfolio", url: "portfolio.html", type: "Page", description: "Selected demonstration projects across web, e-commerce, UI/UX and branding.", keywords: "portfolio work projects showcase gallery" },
  { title: "Pricing & packages", url: "pricing.html", type: "Page", description: "Illustrative Starter, Professional and Enterprise packages with comparison.", keywords: "pricing packages cost price budget plans quote starter professional enterprise" },
  { title: "Blog & insights", url: "blog.html", type: "Page", description: "Articles on design, development, branding and digital business.", keywords: "blog insights articles news ideas" },
  { title: "Contact", url: "contact.html", type: "Page", description: "Start a project, ask a question or book a discovery call.", keywords: "contact enquiry email phone hire quote start project form hours" },
  { title: "Privacy Policy", url: "privacy-policy.html", type: "Legal", description: "How this website handles personal data and cookies.", keywords: "privacy policy data gdpr cookies personal information" },
  { title: "Terms & Conditions", url: "terms.html", type: "Legal", description: "Terms for using this website and engaging CREOV.", keywords: "terms conditions legal agreement" },
  { title: "Frequently asked questions", url: "index.html#faq", type: "Page", description: "How long projects take, what they cost, and how we work together.", keywords: "faq questions timeline cost process support maintenance" },
  { title: "Our process", url: "about.html#methodology", type: "Page", description: "Discover, define, design, develop and launch — how CREOV works.", keywords: "process methodology workflow steps discovery launch" },
];

export const searchIndex = [
  ...pages,
  ...services.map((s) => ({ title: s.title, url: s.href, type: "Service", description: s.short, keywords: s.keywords })),
  ...projects.map((p) => ({
    title: p.title, url: `case-study.html?project=${p.slug}`, type: "Project",
    description: `${p.type} — ${p.summary}`,
    keywords: `${p.type} ${p.category} ${p.filters.join(" ")} ${p.services.join(" ")} ${p.tech.join(" ")} case study`,
  })),
  ...posts.map((p) => ({
    title: p.title, url: `article.html?post=${p.slug}`, type: "Article",
    description: p.excerpt, keywords: `${p.category} ${p.body.replace(/<[^>]+>/g, " ").slice(0, 1200)}`,
  })),
  ...packages.map((p) => ({ title: `${p.name} package`, url: `pricing.html#plan-${p.id}`, type: "Pricing", description: p.description, keywords: `pricing package ${p.features.join(" ")}` })),
];
