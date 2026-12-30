/**
 * CREOV — Site configuration
 * ---------------------------------------------------------------
 * Single source of truth for business details. The header, footer,
 * contact page, structured data and forms read from this file.
 * To rebrand the site for a real client, start here.
 *
 * NOTE: All details below are FICTIONAL demonstration data.
 */
export const site = {
  name: "CREOV",
  legalName: "CREOV Digital Studio (fictional demonstration brand)",
  tagline: "Digital Experience Studio",
  description:
    "CREOV is a creative digital studio designing and building brands, websites and digital products for ambitious companies.",
  url: "https://creov.example.com", // Replace with the production domain (also update sitemap.xml, robots.txt & canonical tags)
  isDemo: true, // When true, demo badges and disclaimers are shown across the site

  contact: {
    email: "hello@creov.example.com",
    phone: "+1 (555) 014-2026", // 555-01xx numbers are reserved for fiction
    phoneHref: "+15550142026",
    address: "Remote-first studio · Working with clients worldwide",
    hours: [
      { days: "Monday – Friday", time: "09:00 – 18:00 (GMT)" },
      { days: "Saturday", time: "By appointment" },
      { days: "Sunday", time: "Closed" },
    ],
    responseTime: "We reply to new enquiries within one business day.",
  },

  // Replace with real profile URLs. These point to the platforms' home pages
  // so no link is broken while the brand is fictional.
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "Instagram", url: "https://www.instagram.com/", icon: "instagram" },
    { label: "Dribbble", url: "https://dribbble.com/", icon: "dribbble" },
    { label: "Behance", url: "https://www.behance.net/", icon: "behance" },
    { label: "GitHub", url: "https://github.com/", icon: "github" },
  ],

  announcement: {
    enabled: true,
    id: "studio-slots-2027", // change the id to show a new announcement to returning visitors
    text: "Now booking projects for Q1 2027 — limited studio slots available.",
    link: { label: "Plan your project", href: "contact.html" },
  },

  /**
   * Forms
   * ---------------------------------------------------------------
   * provider: "demo"     → no data is sent; users see a clear demo notice.
   *           "formspree"→ POST JSON to https://formspree.io/f/<formId>
   *           "netlify"  → POST url-encoded to the current page (Netlify Forms)
   *           "custom"   → POST JSON to `endpoint` (your own API)
   * See README → "Form integration" for step-by-step activation.
   */
  forms: {
    contact: { provider: "demo", formId: "", endpoint: "" },
    newsletter: { provider: "demo", formId: "", endpoint: "" },
  },
};

export const nav = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  { label: "Services", href: "services.html", dropdown: "services" },
  { label: "Portfolio", href: "portfolio.html", match: ["case-study.html"] },
  { label: "Pricing", href: "pricing.html" },
  { label: "Blog", href: "blog.html", match: ["article.html"] },
  { label: "Contact", href: "contact.html" },
];

export const footerLinks = {
  Studio: [
    { label: "About CREOV", href: "about.html" },
    { label: "Portfolio", href: "portfolio.html" },
    { label: "Case study", href: "case-study.html?project=lumen-atelier" },
    { label: "Pricing", href: "pricing.html" },
    { label: "Insights", href: "blog.html" },
  ],
  Services: [
    { label: "Website Design", href: "web-design.html" },
    { label: "Website Development", href: "web-development.html" },
    { label: "E-commerce", href: "ecommerce.html" },
    { label: "UI/UX Design", href: "ui-ux-design.html" },
    { label: "Branding", href: "branding.html" },
    { label: "Digital Marketing", href: "digital-marketing.html" },
  ],
};
