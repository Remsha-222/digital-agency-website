/**
 * CREOV — Packages
 * ILLUSTRATIVE SAMPLE PRICING for portfolio demonstration. Replace with the
 * agency's real packages before launch. `id` is passed to the contact form
 * (contact.html?package=<id>) so the enquiry is prefilled.
 */
export const packages = [
  {
    id: "starter",
    name: "Starter",
    price: { project: 2400, monthly: 450 },
    description: "A polished, high-performing presence for new businesses and personal brands.",
    scope: ["Up to 5 pages", "2–3 weeks"],
    features: [
      "Custom responsive design",
      "Lightweight brand styling",
      "Contact form integration",
      "On-page SEO foundations",
      "Basic analytics setup",
    ],
    revisions: "2 rounds of revisions",
    cta: "Start with Starter",
  },
  {
    id: "professional",
    name: "Professional",
    featured: true,
    price: { project: 6800, monthly: 1150 },
    description: "A complete, conversion-focused website with custom interactions and a content system.",
    scope: ["Up to 15 pages", "5–7 weeks"],
    features: [
      "Everything in Starter",
      "UX research & wireframes",
      "Custom animations & interactions",
      "CMS for pages, blog & portfolio",
      "Performance & accessibility audit",
      "30 days of post-launch support",
    ],
    revisions: "3 rounds of revisions",
    cta: "Choose Professional",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: { project: 14500, monthly: 2400 },
    description: "Bespoke design and engineering for complex sites, platforms and multi-brand systems.",
    scope: ["Unlimited pages", "8–14 weeks"],
    features: [
      "Everything in Professional",
      "Brand identity or design system",
      "E-commerce or web-app features",
      "3D / WebGL interactive experiences",
      "Integrations & custom APIs",
      "Dedicated project lead",
    ],
    revisions: "Unlimited revisions within scope",
    cta: "Talk about Enterprise",
  },
];

export const currency = { symbol: "$", code: "USD" };
