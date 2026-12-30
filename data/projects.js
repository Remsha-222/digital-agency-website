/**
 * CREOV — Portfolio projects
 * ---------------------------------------------------------------
 * ALL PROJECTS ARE FICTIONAL DEMONSTRATION WORK. The brands, briefs and
 * outcomes below were invented to show how CREOV presents case studies.
 * No real client is represented and no performance figures are claimed.
 *
 * To add a project: copy one object, give it a unique `slug`, add images to
 * assets/images/projects/<slug>-*.webp, and it will appear automatically on
 * the portfolio page, in search, and at case-study.html?project=<slug>.
 *
 * filters: any of "web-design" | "development" | "ecommerce" | "ui-ux" | "branding"
 */
export const projects = [
  {
    slug: "lumen-atelier",
    title: "Lumen Atelier",
    type: "Fashion E-commerce Store",
    category: "E-commerce",
    filters: ["ecommerce", "web-design", "development"],
    year: "2026",
    duration: "14 weeks",
    services: ["E-commerce strategy", "UI design", "Storefront development"],
    summary:
      "An editorial storefront for a slow-fashion label, pairing magazine-style storytelling with a fast, friction-free checkout.",
    overview:
      "Lumen Atelier is a fictional slow-fashion label that releases small, seasonal capsule collections. The brief imagined a brand that had outgrown a template store and wanted a shopping experience that felt as considered as its garments — without slowing customers down on the way to checkout.",
    objectives: [
      "Present each capsule collection as a story, not just a product grid.",
      "Reduce the number of steps between product discovery and checkout.",
      "Make size and fabric information easy to find on mobile.",
      "Give the in-house team a simple way to publish new collections.",
    ],
    scope: ["Discovery workshop", "Information architecture", "Design system", "Product & collection templates", "Checkout UX", "Storefront build", "CMS training"],
    challenges:
      "Editorial layouts and fast commerce often pull in opposite directions. Large photography and long-form storytelling can bury the add-to-bag action, while a purely utilitarian grid loses the brand's personality. The design also had to stay legible across a muted, low-contrast colour palette.",
    strategy:
      "We separated the experience into two modes: ‘Read’ for collection stories and ‘Shop’ for focused product browsing, with a persistent, quiet bag link bridging the two. Typography carries the editorial tone, so imagery can stay restrained and quick to load.",
    process: [
      { title: "Discover", text: "Mapped the customer journey from social discovery to repeat purchase and identified drop-off points in a typical template store." },
      { title: "Define", text: "Created a lean sitemap with collection stories, product pages, size guide and a two-step checkout." },
      { title: "Design", text: "Built a warm neutral design system with an editorial serif, generous whitespace and accessible contrast ratios." },
      { title: "Develop", text: "Implemented lazy-loaded imagery, a sticky mobile add-to-bag bar and structured product data." },
    ],
    development:
      "The storefront is planned on a headless commerce platform with a lightweight frontend. Product photography is served in modern formats at responsive sizes, and the size guide is a native dialog so it works without extra libraries.",
    tech: ["Headless commerce", "HTML5 / CSS3", "Vanilla JS", "WebP imagery", "Structured data"],
    palette: ["#efe6da", "#2b2420", "#b88a62"],
  },
  {
    slug: "pulseboard",
    title: "Pulseboard",
    type: "SaaS Admin Dashboard",
    category: "UI/UX",
    filters: ["ui-ux", "development"],
    year: "2026",
    duration: "10 weeks",
    services: ["Product research", "Dashboard UX", "Component library"],
    summary:
      "A calm, data-dense analytics dashboard for an operations SaaS, designed around the three questions users ask every morning.",
    overview:
      "Pulseboard is a fictional operations platform that helps logistics teams monitor fulfilment. The concept explored how a dashboard can surface what matters first, rather than showing every metric at the same volume.",
    objectives: [
      "Prioritise the few metrics that drive daily decisions.",
      "Design a component library that scales to new modules.",
      "Support dark and light modes with accessible chart colours.",
      "Make tables usable on tablets used on warehouse floors.",
    ],
    scope: ["User interviews (simulated personas)", "Dashboard IA", "Chart system", "Component library", "Responsive tables", "Front-end prototype"],
    challenges:
      "Operations dashboards tend to accumulate widgets until nothing stands out. The design needed a strong hierarchy, readable charts in both themes and tables that remain usable on a 10-inch screen.",
    strategy:
      "We organised the home screen around three questions — What needs attention? How are we trending? What changed? — and moved everything else into focused module views. A restrained colour system reserves saturated colour for alerts.",
    process: [
      { title: "Research", text: "Defined three personas and their morning routines to decide what belongs above the fold." },
      { title: "Structure", text: "Grouped 40+ candidate metrics into an overview and four focused modules." },
      { title: "System", text: "Designed tokens, chart palettes and 60 reusable components with documented states." },
      { title: "Prototype", text: "Built an interactive prototype to test table density and filtering on tablets." },
    ],
    development:
      "The prototype uses semantic HTML tables enhanced progressively, CSS grid for the dashboard layout and lightweight SVG charts. All components respect reduced-motion preferences and keyboard navigation.",
    tech: ["Design tokens", "SVG charts", "CSS Grid", "Accessible tables", "Vanilla JS"],
    palette: ["#0f1424", "#4f7cff", "#38e1b0"],
  },
  {
    slug: "ironcrest",
    title: "Ironcrest Build Co.",
    type: "Construction Business Website",
    category: "Web Design",
    filters: ["web-design", "development"],
    year: "2025",
    duration: "8 weeks",
    services: ["Web design", "Copy structure", "CMS development"],
    summary:
      "A confident, project-led website for a regional construction firm, built to turn site visits into qualified tender enquiries.",
    overview:
      "Ironcrest Build Co. is a fictional commercial construction company. The concept focused on credibility: showing capability, safety standards and completed projects clearly to procurement teams who skim quickly.",
    objectives: [
      "Lead with project capability rather than generic slogans.",
      "Make sectors and services easy to scan for procurement teams.",
      "Provide a structured enquiry form for tender requests.",
      "Ensure fast loading on site-office connections.",
    ],
    scope: ["Sitemap", "Wireframes", "Visual design", "Project gallery", "Enquiry form", "CMS build"],
    challenges:
      "Construction websites often rely on heavy hero videos and stock imagery that hide what the company actually does. The site needed to feel solid and premium while staying light enough for slow connections.",
    strategy:
      "A bold industrial type system, high-contrast safety-yellow accents and a project-first homepage. Each project page follows the same structure — scope, sector, timeline — so procurement teams can compare at a glance.",
    process: [
      { title: "Audit", text: "Reviewed typical buyer questions and grouped them into sectors, capability and compliance." },
      { title: "Wireframe", text: "Planned a project-first homepage and a consistent project template." },
      { title: "Design", text: "Applied an industrial grid, condensed headings and a restrained accent colour." },
      { title: "Build", text: "Developed a CMS-driven gallery with responsive images and a multi-step enquiry form." },
    ],
    development:
      "Project galleries are generated from CMS entries with responsive image sets. The enquiry form validates on the client and posts to a configurable form backend.",
    tech: ["Static site generator", "Headless CMS", "Responsive images", "Form backend"],
    palette: ["#151515", "#f2b705", "#e9e6df"],
  },
  {
    slug: "brightpath",
    title: "Brightpath Academy",
    type: "Creative Learning Platform",
    category: "UI/UX",
    filters: ["ui-ux", "development", "web-design"],
    year: "2026",
    duration: "16 weeks",
    services: ["Learning UX", "Design system", "Web app front end"],
    summary:
      "A playful yet focused online learning platform for creative skills, with progress tracking that motivates without overwhelming.",
    overview:
      "Brightpath Academy is a fictional platform offering short courses in illustration, motion and photography. The concept explored how course discovery, lessons and progress can feel encouraging for adult learners balancing study with work.",
    objectives: [
      "Help learners find the right course in under a minute.",
      "Design a distraction-free lesson player.",
      "Visualise progress in a motivating, non-competitive way.",
      "Keep the interface accessible for neurodivergent learners.",
    ],
    scope: ["Learner journeys", "Course catalogue", "Lesson player", "Progress dashboard", "Design system", "Front-end build"],
    challenges:
      "Gamified learning can feel childish or stressful. The platform needed warmth and personality while keeping lesson screens calm and readable for long sessions.",
    strategy:
      "We used colour and illustration generously in discovery areas and stripped them back inside lessons. Progress is shown as a personal journey map rather than leaderboards.",
    process: [
      { title: "Journeys", text: "Mapped discovery, enrolment, study and completion journeys for three learner types." },
      { title: "Prototype", text: "Tested catalogue filtering and lesson navigation with clickable prototypes." },
      { title: "Design", text: "Created a friendly visual language with high-legibility type and generous spacing." },
      { title: "Build", text: "Built accessible components including a keyboard-friendly video lesson player." },
    ],
    development:
      "The front end is composed of reusable web components with a shared token system. Lesson content is rendered from structured data so new courses need no code changes.",
    tech: ["Web components", "Design tokens", "Accessible media player", "REST API integration"],
    palette: ["#fff4e8", "#ff6b4a", "#2b2d6e"],
  },
  {
    slug: "northwell",
    title: "Northwell Partners",
    type: "Corporate Business Website",
    category: "Web Design",
    filters: ["web-design"],
    year: "2025",
    duration: "9 weeks",
    services: ["Messaging structure", "Web design", "Content templates"],
    summary:
      "A clear, trust-led corporate site for an advisory firm, replacing jargon with plain language and focused service journeys.",
    overview:
      "Northwell Partners is a fictional business advisory firm. The concept reimagined a typical corporate website — dense, jargon-heavy and hard to navigate — as a calm, confident presence that explains services in plain language.",
    objectives: [
      "Explain each advisory service in plain language.",
      "Guide visitors to the right service within two clicks.",
      "Present team expertise without overstated claims.",
      "Create flexible templates for insights and events.",
    ],
    scope: ["Content audit", "Messaging hierarchy", "Web design", "Template library", "Accessibility review"],
    challenges:
      "Professional services sites tend to sound the same. Northwell needed a distinctive tone and visual identity while remaining conservative enough for its audience.",
    strategy:
      "A deep navy and warm stone palette, editorial typography and a ‘questions we help answer’ structure on each service page. Insights are tagged by business challenge, not internal department.",
    process: [
      { title: "Audit", text: "Reviewed every page and grouped content by visitor intent." },
      { title: "Message", text: "Rewrote service introductions around client questions." },
      { title: "Design", text: "Designed a calm, editorial system with clear calls to action." },
      { title: "Template", text: "Delivered flexible templates for services, insights and events." },
    ],
    development:
      "The site is designed for any modern CMS. Templates use semantic sections and CSS custom properties so the firm can adjust colour and spacing centrally.",
    tech: ["CMS templates", "Semantic HTML", "CSS custom properties", "WCAG 2.2 AA review"],
    palette: ["#0d1b2e", "#c9b79c", "#f4f1ea"],
  },
  {
    slug: "verdant-roast",
    title: "Verdant Roast",
    type: "Branding & Identity Project",
    category: "Branding",
    filters: ["branding"],
    year: "2026",
    duration: "6 weeks",
    services: ["Brand strategy", "Logo & identity", "Packaging system"],
    summary:
      "A complete identity for a specialty coffee roaster — wordmark, colour, type and a modular packaging system for seasonal origins.",
    overview:
      "Verdant Roast is a fictional specialty coffee roaster focused on traceable, seasonal beans. The concept built a brand identity flexible enough to cover café signage, retail packaging and a future online shop.",
    objectives: [
      "Create a memorable wordmark and supporting symbol.",
      "Design a colour system that adapts to each coffee origin.",
      "Build packaging templates the team can update in-house.",
      "Deliver a concise brand guideline document.",
    ],
    scope: ["Brand workshop", "Positioning", "Logo suite", "Colour & typography", "Packaging system", "Brand guidelines"],
    challenges:
      "Specialty coffee branding is crowded with similar minimalist kraft-paper looks. The identity needed to stand out on shelf while still signalling craft and quality.",
    strategy:
      "A rounded, slightly condensed wordmark paired with a leaf-and-bean symbol. Each origin gets a colour drawn from its landscape, applied to a consistent packaging grid.",
    process: [
      { title: "Workshop", text: "Defined personality, audience and competitive space in a brand workshop." },
      { title: "Explore", text: "Developed three distinct creative routes with mood boards and sketches." },
      { title: "Refine", text: "Refined the chosen route into a full logo suite and colour system." },
      { title: "System", text: "Built packaging templates and a 24-page brand guideline." },
    ],
    development:
      "Brand assets are delivered as organised vector files, colour values for print and screen, and editable packaging templates.",
    tech: ["Vector logo suite", "CMYK / RGB / HEX palettes", "Packaging templates", "Brand guidelines PDF"],
    palette: ["#1f3d2b", "#e7dcc4", "#d9773a"],
  },
  {
    slug: "saffron-ember",
    title: "Saffron & Ember",
    type: "Restaurant Website",
    category: "Web Design",
    filters: ["web-design", "branding"],
    year: "2025",
    duration: "5 weeks",
    services: ["Web design", "Menu UX", "Reservation flow"],
    summary:
      "An atmospheric, mobile-first website for a modern grill restaurant, with a readable menu and a two-tap reservation flow.",
    overview:
      "Saffron & Ember is a fictional contemporary grill restaurant. Most visitors arrive on a phone wanting three things: the menu, opening hours and a table. The concept put those first while still capturing the warmth of the dining room.",
    objectives: [
      "Make the menu readable on mobile without PDF downloads.",
      "Reduce reservation to as few steps as possible.",
      "Capture the restaurant's atmosphere through photography and colour.",
      "Show allergen information clearly.",
    ],
    scope: ["Mobile-first design", "HTML menu system", "Reservation integration plan", "Photography art direction", "Local SEO"],
    challenges:
      "Restaurant sites often hide menus inside PDFs and bury booking links. The design needed atmosphere without sacrificing speed or clarity on mobile.",
    strategy:
      "Warm ember tones, a bold serif display face and a sticky ‘Book a table’ action on mobile. Menus are real HTML with allergen icons and filters.",
    process: [
      { title: "Prioritise", text: "Identified menu, hours and booking as top tasks for mobile visitors." },
      { title: "Design", text: "Created an atmospheric visual style with high-contrast, readable menus." },
      { title: "Integrate", text: "Planned integration with a third-party reservation service." },
      { title: "Optimise", text: "Added local business structured data and optimised imagery." },
    ],
    development:
      "Menus are generated from a simple data file so staff can update dishes without touching layout code. Reservation links are configurable per location.",
    tech: ["Mobile-first CSS", "JSON menu data", "Reservation widget", "LocalBusiness schema"],
    palette: ["#1a0f0a", "#e8a33d", "#c2402b"],
  },
  {
    slug: "orbit-notes",
    title: "Orbit Notes",
    type: "Digital Product Website",
    category: "Development",
    filters: ["web-design", "development", "ui-ux"],
    year: "2026",
    duration: "7 weeks",
    services: ["Product marketing site", "Interactive demos", "Front-end development"],
    summary:
      "A launch website for a note-taking app, using interactive product demos to show — not tell — how ideas connect.",
    overview:
      "Orbit Notes is a fictional note-taking app that links ideas into a visual graph. The concept was a launch site that lets visitors try the core interaction before downloading.",
    objectives: [
      "Explain a novel product concept in under ten seconds.",
      "Let visitors interact with a lightweight product demo.",
      "Drive sign-ups for an early-access waitlist.",
      "Keep performance high despite interactive elements.",
    ],
    scope: ["Messaging", "Landing page design", "Interactive demo", "Waitlist flow", "Performance optimisation"],
    challenges:
      "Interactive demos can easily become heavy and distract from the message. The demo needed to load instantly, work on mobile and degrade gracefully.",
    strategy:
      "A dark, spacious design with a single interactive ‘idea graph’ in the hero, built with SVG and minimal JavaScript. Feature sections use short looping animations that pause off-screen.",
    process: [
      { title: "Message", text: "Distilled the product into one line and three supporting benefits." },
      { title: "Design", text: "Designed a cosmic, minimal visual language around the graph metaphor." },
      { title: "Build", text: "Built the interactive graph in SVG with pointer and keyboard support." },
      { title: "Optimise", text: "Deferred non-critical scripts and paused animations off-screen." },
    ],
    development:
      "The interactive demo is a small vanilla JavaScript module rendering SVG nodes. IntersectionObserver pauses animations outside the viewport to save battery.",
    tech: ["SVG", "Vanilla JS modules", "IntersectionObserver", "Waitlist form backend"],
    palette: ["#07071a", "#7a5cff", "#43e6ff"],
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "web-design", label: "Web Design" },
  { id: "development", label: "Development" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "ui-ux", label: "UI/UX" },
  { id: "branding", label: "Branding" },
];

export const projectImage = (slug, variant = "cover") => `assets/images/projects/${slug}-${variant}.webp`;
