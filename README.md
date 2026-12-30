# CREOV — Digital Experience Studio

A premium, multi-page agency website for **CREOV**, a fictional creative digital studio. It is built with vanilla HTML, CSS and JavaScript, uses GSAP and Three.js for motion and real-time 3D, and has no build step.

> **Fictional sample content.** CREOV is not a real company. All portfolio projects, client names, testimonials, team profiles, prices and statistics are **illustrative demonstration content**. No real clients, endorsements, awards or results are claimed. Replace them with genuine details before using the site for a real business.

![CREOV homepage hero](screenshots/home-hero-desktop.jpg)

**Live demo:** _not deployed yet. Add the URL here after deployment (see [Deployment](#deployment))._

---

## Contents

- [Agency concept](#agency-concept)
- [Design inspiration and direction](#design-inspiration-and-direction)
- [Technology stack](#technology-stack)
- [Pages](#pages)
- [Features](#features)
- [3D and animation](#3d-and-animation)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Testing and QA](#testing-and-qa)
- [Form integration](#form-integration)
- [Customisation guide](#customisation-guide)
- [Deployment](#deployment)
- [Known configuration requirements](#known-configuration-requirements)
- [Screenshots](#screenshots)
- [Asset credits and licences](#asset-credits-and-licences)

---

## Agency concept

CREOV ("create" + "ovation") is positioned as a compact, senior **digital experience studio**. It offers six connected services to startups, small businesses and established companies:

website design · website development · e-commerce · UI/UX design · branding & visual identity · SEO & digital marketing. Website redesign, web applications and creative design are presented as specialist services.

The brand personality is modern, technology-driven and trustworthy. The site builds trust through stated **commitments** (accessibility, performance budgets, fixed milestones and ownership) instead of fake logos or inflated numbers.

## Design inspiration and direction

Two agency websites, worknsolution.com and digitalminds.pk, were reviewed **for structure only**: navigation depth, service organisation, section hierarchy, and how they handle trust, pricing and contact. No layout, copy, graphics or branding was reused. CREOV deliberately avoids patterns common to those sites, such as client logo walls, unverified rating badges and large inflated counters.

**CREOV design language**

| Token | Value |
| --- | --- |
| Primary colours | Electric blue `#3b6cff` → violet `#8a5cff` → magenta `#c75cff` (brand gradient) |
| Accents | Cyan `#3ee0ff` (focus and light), volt `#d4ff3f` (live indicators, used sparingly) |
| Dark theme | Ink `#06060c` backgrounds with translucent surfaces |
| Light theme | Mist `#f5f5fa` backgrounds with white surfaces and stronger accent ink |
| Display type | **Syne** 600/700/800: wide, editorial and distinctive |
| Body type | **Inter** (variable), plus **JetBrains Mono** for eyebrows and labels |
| Scale | Fluid `clamp()` sizes from `--fs-xs` to `--fs-hero` |
| Spacing | 8-pt rhythm (`--sp-1` … `--sp-10`), fluid section padding |
| Radii | 6 / 10 / 16 / 24 / 32 px plus pill |
| Motion | `--ease-out: cubic-bezier(.16,1,.3,1)`, 160 / 280 / 600 ms |

All tokens live in [`css/themes.css`](css/themes.css).

Layouts mix editorial lists (service rows with floating image previews), bento grids, sticky split sections, a horizontal process timeline, big numbered lists and full-bleed CTA bands. This keeps the site from becoming a wall of identical cards.

## Technology stack

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5, 18 static pages |
| Styles | Custom CSS design system (no Bootstrap; it was not needed) |
| Scripts | Vanilla JavaScript **ES modules** |
| Animation | [GSAP 3.15](https://gsap.com) + ScrollTrigger (self-hosted in `assets/vendor/`) |
| 3D | [Three.js r170](https://threejs.org) (self-hosted, loaded on demand) |
| Fonts | Self-hosted WOFF2 (Syne, Inter, JetBrains Mono) |
| Tooling (optional) | Playwright QA and screenshot scripts in `tools/` |

No React, Next.js or bundler is used. Every library is stored locally, so the site works offline and has no external runtime dependencies.

## Pages

| # | File | Purpose |
| --- | --- | --- |
| 1 | `index.html` | Homepage: all 25 required sections |
| 2 | `services.html` | Services overview, specialist services, engagement models |
| 3 | `web-design.html` | Website Design |
| 4 | `web-development.html` | Website Development |
| 5 | `ecommerce.html` | E-commerce Development |
| 6 | `ui-ux-design.html` | UI/UX Design |
| 7 | `branding.html` | Branding & Visual Identity |
| 8 | `digital-marketing.html` | SEO & Digital Marketing |
| 9 | `portfolio.html` | Filterable portfolio (8 demo projects) |
| 10 | `case-study.html` | Case-study template: `case-study.html?project=<slug>` |
| 11 | `about.html` | Story, mission, vision, values, philosophy, methodology, team |
| 12 | `pricing.html` | Packages, billing toggle, comparison table, pricing FAQ |
| 13 | `blog.html` | Featured article, filters, search |
| 14 | `contact.html` | Enquiry form, details, hours, socials, FAQ |
| 15 | `privacy-policy.html` | Privacy policy (template) |
| 16 | `terms.html` | Terms & conditions (template) |
| 17 | `404.html` | Custom not-found page with a 3D scene |
| + | `article.html` | Reusable article template: `article.html?post=<slug>` |

Each service page has its own hero layout (split left, split right, full-width banner, or centred) and its own features layout (cards, list or bento). Each also has its own accent glow, content, deliverables, benefits, process, tools, related projects and FAQ.

## Features

- **Navigation:** sticky header that hides on fast scroll, an animated hover indicator, and active-page states. The Services dropdown supports hover, click and keyboard (↓ ↑ Home End Esc). The mobile drawer has a focus trap and an expandable submenu.
- **Site search:** opens with the search icon, <kbd>Ctrl/⌘ K</kbd> or <kbd>/</kbd>. It searches pages, services, projects, articles and packages from a generated index, and includes:
  - match highlighting and ranked results
  - keyboard navigation and a no-results state with suggestions
  - a clear button and focus return on close
- **Themes:** dark (default) and light. The choice is saved in `localStorage` and applied by an inline head script before CSS paints, so there is no flash.
- **Portfolio:** category filters (All, Web Design, Development, E-commerce, UI/UX, Branding) with live counts. The filter state is kept in `?filter=` so links can be shared.
- **Case studies:** one data-driven template covering:
  - hero, facts, overview, objectives, scope, challenges, strategy, process, development, technologies
  - desktop and mobile presentation, palette, details, related projects, and previous/next navigation
- **Pricing:** three packages with a one-off or monthly retainer toggle and a comparison table. Every CTA opens `contact.html?package=<id>`, which pre-fills the enquiry.
- **Contact form:** fields for name, email, phone, company, service, budget, timeline, details and consent. It has:
  - inline and on-submit validation, meaningful messages, `aria-invalid` and focus on the first error
  - loading, success, error and **honest demo** states, plus a honeypot field
- **Newsletter:** email and consent validation with live or demo mode. It **never shows a false success**.
- **FAQ accordions:** ARIA-compliant, with arrow-key navigation, smooth height transitions and FAQPage structured data.
- **Blog:** featured article, category filters, search, empty state, reading time and dates. The article template includes a table of contents, reading progress, related articles and previous/next links.
- **Also included:**
  - back-to-top button with a scroll-progress ring
  - testimonial carousel with pause control
  - dismissible announcement bar
  - breadcrumbs and smooth anchor scrolling
  - a custom 404 page
- **SEO:**
  - unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, favicon set and web manifest
  - `sitemap.xml`, `robots.txt`
  - JSON-LD for Organization (labelled fictional), BreadcrumbList, FAQPage, Service and BlogPosting
- **Accessibility:**
  - skip link, landmarks, one H1 per page, visible focus rings, labelled controls, alt text on every image
  - colour contrast tuned for both themes and reduced-motion support

## 3D and animation

| Effect | Where | Implementation |
| --- | --- | --- |
| Cursor-following lighting | Hero, CTA bands, many sections (`.spotlight`) and the page background | CSS radial gradients driven by eased `--mx/--my` custom properties (`js/cursor.js`) |
| Real-time 3D hero | Homepage, 404 | Three.js scene with an iridescent torus-knot core, glass and chrome satellites, orbit ring, particles, and two coloured lights that follow the pointer (`js/three-scene.js`) |
| Card glow and 3D tilt | `.glow-card`, `[data-tilt]` | Pointer-tracked border glow and perspective tilt |
| Magnetic buttons | `[data-magnetic]` | Pointer offset transform |
| Custom cursor | Desktop pointer devices | Eased ring and dot that grow over interactive elements |
| Scroll reveals, staggers, image clip reveals, parallax | Site-wide `data-*` hooks | GSAP + ScrollTrigger (`js/animations.js`) |
| Word-by-word text illumination | `[data-split]` | Scrubbed ScrollTrigger |
| Animated counters, process line, scroll-reactive marquee | Homepage, service pages | GSAP |
| Floating service image previews | Homepage service list | Pointer-following preview card |

**Performance safeguards**

- Three.js is only loaded (dynamic `import()`) on pages with `[data-three]`, after first paint, during idle time.
- Device-pixel ratio is capped at 1.5 on desktop and 1.25 on mobile. Mobile also gets reduced geometry, fewer particles and no glass transmission.
- Rendering pauses when the canvas is off-screen (IntersectionObserver) or the tab is hidden.
- `prefers-reduced-motion` renders a single static 3D frame, disables GSAP, tilt, magnetic effects and the custom cursor, and shows all content immediately.
- When WebGL is unavailable, runs in software (SwiftShader or llvmpipe), or Data Saver is on, a pre-rendered transparent WebP of the same scene is shown instead.
- On touch devices there is no custom cursor, tilt or pointer lighting.
- Images are WebP with `srcset` (800 / 1600 px), explicit dimensions and lazy loading below the fold. All images together total about 2.9 MB.

## Project structure

```
digital-agency-website/
├── index.html … 404.html, article.html   # 18 static pages
├── css/
│   ├── themes.css        # design tokens, dark + light themes, @font-face
│   ├── style.css         # base, layout and all components
│   ├── animations.css    # keyframes, animation start states, reduced motion
│   └── responsive.css    # breakpoints 1280 / 1100 / 860 / 640 / 400
├── js/
│   ├── main.js           # entry point; initialises modules per page
│   ├── components.js     # header, footer, mobile nav, search dialog, etc. from config
│   ├── navigation.js     # sticky header, dropdown, mobile drawer
│   ├── search.js         # site search UI and ranking
│   ├── theme.js          # theme toggle and persistence
│   ├── cursor.js         # cursor lighting, custom cursor, tilt, magnetic, previews
│   ├── animations.js     # GSAP / ScrollTrigger
│   ├── three-scene.js    # Three.js hero scene
│   ├── portfolio.js      # project cards and filters
│   ├── case-study.js     # case-study renderer
│   ├── blog.js           # blog list, filters, article renderer
│   ├── pricing.js        # pricing cards and billing toggle
│   ├── forms.js          # enquiry and newsletter forms (demo / live)
│   ├── ui.js             # accordion, slider, back-to-top, anchors, TOC
│   ├── icons.js          # original SVG icon set and logo mark
│   └── utils.js
├── data/
│   ├── site-config.js    # ← business details, socials, nav, form providers
│   ├── services.js
│   ├── projects.js       # portfolio and case-study content
│   ├── blog.js           # articles
│   ├── pricing.js        # packages
│   ├── testimonials.js
│   └── search-index.js   # built automatically from the files above
├── assets/
│   ├── images/{abstract,services,projects,blog,team,og}/
│   ├── icons/  logos/  fonts/  vendor/ (gsap, ScrollTrigger, three, RoomEnvironment)
├── screenshots/          # README and portfolio screenshots
├── tools/                # optional QA, interaction tests and screenshot scripts
├── sitemap.xml  robots.txt  site.webmanifest  .gitignore
```

The header, footer, search dialog and mobile navigation are rendered from `data/site-config.js`, so the business name, contact details and socials are defined **once**. Every page also includes a `<noscript>` navigation fallback.

## Running locally

ES modules and import maps need an HTTP server; opening the files directly with `file://` will not work.

```bash
# any static server works, for example:
npx http-server . -p 8091 -c-1
# or
python3 -m http.server 8091
```

Then open <http://localhost:8091>.

There is no build step. Edit a file and refresh the browser.

## Testing and QA

`tools/` contains Playwright scripts that were used to verify the site:

```bash
cd tools
npm install && npx playwright install chromium
npx http-server .. -p 8091 -c-1 &        # serve the site
node qa.mjs            # crawl 22 URLs × desktop/tablet/mobile
node interactions.mjs  # 70 interaction tests
node screenshots.mjs   # regenerate ./screenshots
```

**`qa.mjs`** checks every page for:

- console errors, failed requests and broken images
- horizontal overflow
- `href="#"` placeholders and broken internal links
- missing alt text, unlabelled buttons, duplicate IDs and the H1 count

**`interactions.mjs`** covers:

- theme toggle and persistence (with no flash)
- dropdown keyboard and hover behaviour, the mobile menu
- search: results, no-results, clear, Enter, <kbd>Ctrl K</kbd>, Esc
- portfolio filters and their URL state, case-study routing
- FAQ keyboard support, the pricing toggle and package pre-fill
- contact validation and demo state, newsletter validation
- blog filters, search and articles
- back-to-top, the carousel, announcement persistence and the 404 search

Last run: **all checks pass, with 0 console errors.**

**Lighthouse 12** (homepage, local server, on 9 December 2026):

| Profile | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile (simulated 4G, gzip on) | 91 | 100 | 100 | 100 |
| Desktop (no compression) | 94 | 100 | 100 | 100 |

Serve the site with gzip or Brotli compression, as Netlify, Vercel, Cloudflare and GitHub Pages do by default. Without compression, mobile performance drops by about 15 points.

Headless test browsers render WebGL in software. In that case the site deliberately shows the pre-rendered hero artwork instead of running the scene on the CPU. To force the live scene during testing, set `localStorage.setItem("creov-force-3d", "1")`.

## Form integration

Both forms read their provider from `data/site-config.js`:

```js
forms: {
  contact:    { provider: "demo", formId: "", endpoint: "" },
  newsletter: { provider: "demo", formId: "", endpoint: "" },
},
```

| Provider | What happens |
| --- | --- |
| `"demo"` (default) | Validates input, then shows an amber **"Demo mode — nothing was sent"** notice with the email address to use instead. No data leaves the browser. |
| `"formspree"` | `POST` JSON to `https://formspree.io/f/<formId>` |
| `"netlify"` | `POST` URL-encoded to `/` with `form-name` (Netlify Forms) |
| `"custom"` | `POST` JSON to your own `endpoint` |

### Activate with Formspree (any static host)

1. Create a free account at formspree.io and create a form. Copy its ID; for example, `https://formspree.io/f/xyzabcd` has the ID `xyzabcd`.
2. In `data/site-config.js`, set `contact: { provider: "formspree", formId: "xyzabcd" }`.
3. Optionally, create a second form for the newsletter, or connect a mailing-list service through Formspree.
4. Deploy, then submit a test enquiry. The first submission asks you to confirm the form by email.

### Activate with Netlify Forms (Netlify hosting only)

1. Set `provider: "netlify"` for the contact and/or newsletter form.
2. Netlify detects forms when it builds the site. The forms are named `project-enquiry` and `newsletter`, and `contact.html` already includes a hidden `form-name` field. Enable **Form detection** in the Netlify dashboard → Forms.
3. Redeploy, submit a test, and set up email notifications in Netlify → Forms → Notifications.

### Custom endpoint

Set `provider: "custom", endpoint: "https://api.your-domain.com/enquiries"`. The endpoint must accept JSON, return a 2xx status, and send CORS headers that allow your domain.

**Security:** no API keys or secrets are stored in the front end. Formspree form IDs are public by design. Keep any private keys on your server.

## Customisation guide

### Change the branding
1. **Name, contact details, socials, announcement:** edit `data/site-config.js`.
2. **Colours:** edit `--brand-*` and the theme variables in `css/themes.css`. Every component uses them.
3. **Fonts:** replace the WOFF2 files in `assets/fonts/` and update `@font-face` and `--font-*` in `themes.css`.
4. **Logo:** edit `logoMark()` in `js/icons.js` (used in the header and footer), and replace `assets/icons/favicon.svg`, the PNG icons and `assets/logos/`.
5. Search-and-replace `CREOV` in page `<title>`/meta tags and `https://creov.example.com` in canonical tags, `sitemap.xml` and `robots.txt`.

### Replace imagery
Images live in `assets/images/<section>/`. Keep the same filenames, or update the references. Provide a 1600 px WebP plus an `-800.webp` version. Use `cwebp -q 82` or any image tool that exports WebP. Write descriptive `alt` text for every image.

### Add a new service
1. Add an entry to `data/services.js`. It then appears in the dropdown, footer, mobile menu and search.
2. Duplicate a service page (for example `branding.html`), then update its content, meta tags and JSON-LD.
3. Add the page to `sitemap.xml` and, optionally, to the homepage service list in `index.html`.

### Add a portfolio project
1. Add an object to `data/projects.js` with a unique `slug`.
2. Add these images to `assets/images/projects/`: `<slug>-cover.webp` (1600×1100), `<slug>-cover-800.webp`, `<slug>-desktop.webp` (1600×1000), `<slug>-mobile.webp` (600×1240) and `<slug>-detail.webp`.
3. The project then appears automatically in the portfolio, filters and search, and at `case-study.html?project=<slug>`. Add that URL to `sitemap.xml`.

### Update pricing
Edit `data/pricing.js`, which holds the names, prices, scope, features, revisions and CTA labels. The comparison table is in `pricing.html`.

### Add a blog article
Add an object to `data/blog.js` and add an image at `assets/images/blog/<slug>.webp`. It appears on the blog, in search and at `article.html?post=<slug>`.

### Testimonials, team and legal pages
Testimonials are in `index.html` (source copy in `data/testimonials.js`), team roles are in `about.html`, and the legal text is in `privacy-policy.html` and `terms.html`. **Replace these with real, permissioned content and professionally reviewed policies.**

## Deployment

The site is plain static files, so any static host works.

- **Netlify:** drag the folder into app.netlify.com, or connect the GitHub repository. Use no build command and publish directory `/`. Optionally switch the forms to `netlify`.
- **Vercel:** import the repository with framework "Other", no build command and output directory `/`.
- **GitHub Pages:** go to Settings → Pages → Deploy from branch → `main` / root. For a project site (`username.github.io/digital-agency-website/`), every link already works because all paths are relative. To make the custom 404 page work for nested URLs, add `<base href="/digital-agency-website/">` to `404.html`.
- **Cloudflare Pages:** set no build command and output directory `/`.

After deploying, update the domain in `data/site-config.js`, the canonical tags, `sitemap.xml` and `robots.txt`, then submit the sitemap in Google Search Console.

## Known configuration requirements

Before the site is used for a real business:

- [ ] **Form backend:** set a provider in `data/site-config.js` (the site stays in honest demo mode until then).
- [ ] **Newsletter service:** connect it via Formspree or a custom endpoint.
- [ ] **Domain:** replace `creov.example.com` in canonical tags, Open Graph URLs, `sitemap.xml`, `robots.txt` and the JSON-LD.
- [ ] **Business details:** the email, phone (currently a fictional 555 number), hours and service area.
- [ ] **Social profiles:** the links currently point to each platform's home page.
- [ ] **Real content:** replace demo projects, testimonials, team profiles, pricing and statistics.
- [ ] **Legal:** have the privacy policy and terms reviewed for your jurisdiction, and list the real data processors.
- [ ] **Analytics and consent:** if analytics are added, add a cookie-consent mechanism where required.
- [ ] **Live deployment link:** add it to the top of this README.

## Screenshots

| | |
| --- | --- |
| ![Homepage, desktop](screenshots/home-hero-desktop.jpg) | ![Homepage, light theme](screenshots/home-hero-light.jpg) |
| ![Services dropdown](screenshots/services-dropdown.jpg) | ![Search dialog](screenshots/search-modal.jpg) |

Full-page captures:

- [Homepage, full desktop](screenshots/home-full-desktop.jpg)
- [Homepage, full mobile](screenshots/home-full-mobile.jpg)
- [Portfolio](screenshots/portfolio-desktop.jpg)
- [Case study](screenshots/case-study-desktop.jpg)
- [Pricing](screenshots/pricing-desktop.jpg)
- [Contact (mobile)](screenshots/contact-mobile.jpg)
- [Feature walkthrough (GIF)](screenshots/walkthrough.gif) · [MP4 version](screenshots/walkthrough.mp4)

## Asset credits and licences

| Asset | Source | Licence |
| --- | --- | --- |
| 3D renders (hero, services, blog, about, team avatars, CTA backgrounds) | **Original**, rendered for this project with Three.js | Owned by the project author |
| Project screens and device mockups | **Original** HTML/CSS designs of fictional brands, rendered to WebP | Owned by the project author |
| Logo, icon set, favicon | **Original** SVG | Owned by the project author |
| GSAP 3 + ScrollTrigger | GreenSock | Free "no-charge" GSAP standard licence (free for commercial use since GSAP 3.13) |
| Three.js r170 + RoomEnvironment | three.js authors | MIT |
| Syne | Bonjour Monde / Lucas Descroix | SIL Open Font Licence 1.1 |
| Inter | Rasmus Andersson | SIL Open Font Licence 1.1 |
| JetBrains Mono | JetBrains | SIL Open Font Licence 1.1 |
| Mockup-only fonts (Fraunces, Oswald, DM Serif Display, Space Grotesk, Nunito), baked into project images only | Google Fonts via Fontsource | SIL Open Font Licence 1.1 |

No stock photography, third-party logos or watermarked images are used. Tool names on service pages (such as Figma or Shopify) are listed as plain text for reference only and do not imply endorsement.

---

Built as a portfolio project to show brand thinking, UI/UX, front-end engineering, motion, 3D, accessibility and performance in one deliverable.
