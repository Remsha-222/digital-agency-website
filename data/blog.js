/**
 * CREOV — Insights (blog) content
 * ---------------------------------------------------------------
 * Original demonstration articles written for this portfolio project.
 * Articles render at article.html?post=<slug>. To add one, copy an object,
 * give it a unique slug and an image at assets/images/blog/<slug>.webp.
 * `body` is trusted HTML authored by the site owner (not user input).
 */
export const posts = [
  {
    slug: "design-systems-small-teams",
    title: "Why small teams need a design system more than big ones",
    category: "Design",
    date: "2026-11-18",
    readTime: 6,
    featured: true,
    excerpt:
      "Design systems are often seen as an enterprise luxury. For small teams, a lightweight system is the fastest way to ship consistent work.",
    body: `
<p>When people hear “design system”, they often picture a large company with a dedicated team maintaining hundreds of components. It is easy to conclude that a small business or startup does not need one. In practice, the opposite is often true: <strong>the smaller the team, the more a little structure pays off.</strong></p>
<h2 id="cost">The hidden cost of one-off decisions</h2>
<p>Every time someone picks a new shade of blue, a new button style or a slightly different spacing value, they make a small decision that someone else will later have to remember, match or undo. In a team of three, these decisions are rarely written down. Six months later, the website has four button styles and nobody knows which one is “right”.</p>
<p>A design system replaces repeated micro-decisions with a short list of agreed answers. That frees time for the problems that actually need thinking.</p>
<h2 id="start">Start smaller than you think</h2>
<p>A useful system for a small team can fit on a single page:</p>
<ul>
<li><strong>Colour tokens</strong> — a primary, a neutral scale and semantic colours for success, warning and error.</li>
<li><strong>Type scale</strong> — five or six sizes with clear roles.</li>
<li><strong>Spacing scale</strong> — a consistent rhythm such as 4, 8, 16, 24, 32, 48 and 64 pixels.</li>
<li><strong>Core components</strong> — buttons, form fields, cards and navigation, each with documented states.</li>
</ul>
<p>That is enough to make most new pages feel consistent without a designer reviewing every detail.</p>
<h2 id="code">Put it in code, not just in a design file</h2>
<p>The biggest gain comes when tokens live in code — for example as CSS custom properties. Changing a brand colour then becomes a one-line edit rather than a search-and-replace across dozens of files. This very website uses that approach: every colour, radius and timing value is defined once and reused everywhere.</p>
<blockquote>A design system is not a library you build once. It is a set of decisions you agree to stop re-making.</blockquote>
<h2 id="grow">Let it grow with real needs</h2>
<p>Resist the temptation to design components you might need one day. Add to the system when the same pattern appears for the second or third time. That keeps it lean, relevant and easy for new team members to learn.</p>
<p>For small teams, a design system is less about governance and more about speed. It is the difference between debating button styles and shipping the next feature.</p>`,
  },
  {
    slug: "website-performance-checklist",
    title: "A practical performance checklist for marketing websites",
    category: "Development",
    date: "2026-10-29",
    readTime: 7,
    excerpt:
      "Fast websites feel more trustworthy. Here is the checklist we use to keep visually rich sites quick on ordinary phones and laptops.",
    body: `
<p>Visitors rarely notice when a website is fast, but they always notice when it is slow. For visually rich marketing websites — with large imagery, animation and sometimes 3D — performance needs to be planned from the start rather than fixed at the end.</p>
<h2 id="images">1. Treat images as the main budget</h2>
<p>Images are usually the heaviest part of a page. Serve modern formats such as WebP or AVIF, provide responsive sizes so phones do not download desktop images, and lazy-load anything below the fold. Always set width and height so the layout does not jump while images load.</p>
<h2 id="fonts">2. Be deliberate with fonts</h2>
<p>Self-host fonts, subset them to the characters you need and use <code>font-display: swap</code>. Two families with a handful of weights is plenty for most brands. Variable fonts can replace several static files.</p>
<h2 id="js">3. Load JavaScript only where it is needed</h2>
<p>Split scripts into small modules and load heavy features — like a 3D scene — only on pages that use them. Use <code>type="module"</code> and defer non-critical work until after the page is interactive.</p>
<h2 id="motion">4. Make animation cheap</h2>
<ul>
<li>Animate <strong>transform</strong> and <strong>opacity</strong> rather than layout properties.</li>
<li>Pause loops and 3D rendering when they scroll out of view.</li>
<li>Respect <code>prefers-reduced-motion</code> and reduce effects on low-power devices.</li>
<li>Cap device pixel ratio for WebGL canvases — rendering at 3× rarely looks better than 1.5×.</li>
</ul>
<h2 id="measure">5. Measure on real devices</h2>
<p>Lab tools such as Lighthouse are a good start, but test on a mid-range phone over a throttled connection too. If the experience is good there, it will be excellent everywhere else.</p>
<blockquote>Performance is a design decision. Every effect should earn its place on the page.</blockquote>
<p>Following this checklist does not mean giving up on rich visuals. It means choosing where richness matters most, and making everything else as light as possible.</p>`,
  },
  {
    slug: "brand-identity-beyond-logo",
    title: "Brand identity is more than a logo: the eight parts that matter",
    category: "Branding",
    date: "2026-10-07",
    readTime: 5,
    excerpt:
      "A logo is the signature, not the whole personality. These are the building blocks that make a brand recognisable everywhere.",
    body: `
<p>Many businesses start a branding project asking for “a new logo”. A logo matters, but on its own it rarely makes a brand recognisable. Recognition comes from a consistent system applied everywhere a customer meets the business.</p>
<h2 id="parts">The eight building blocks</h2>
<ol>
<li><strong>Positioning</strong> — what you do, who it is for and why it is different.</li>
<li><strong>Personality and voice</strong> — how the brand sounds in headlines, emails and error messages.</li>
<li><strong>Logo suite</strong> — primary logo, compact version, symbol and clear usage rules.</li>
<li><strong>Colour</strong> — a primary palette plus neutrals and accessible text combinations.</li>
<li><strong>Typography</strong> — display and text typefaces with a defined scale.</li>
<li><strong>Imagery style</strong> — guidance on photography, illustration or 3D renders.</li>
<li><strong>Graphic devices</strong> — shapes, patterns or motion principles that tie layouts together.</li>
<li><strong>Applications</strong> — real examples: website, social templates, documents, signage.</li>
</ol>
<h2 id="consistency">Consistency beats novelty</h2>
<p>A modest identity applied consistently will be remembered more than a brilliant one used inconsistently. That is why guidelines matter: they help everyone — staff, freelancers, printers — apply the brand correctly without asking.</p>
<h2 id="digital">Design for screens first</h2>
<p>Most people will meet your brand on a phone. Check that the logo works at small sizes, that colours pass contrast requirements on screen and that typefaces are available as web fonts with appropriate licences.</p>
<p>When these eight parts work together, the logo becomes a signature on top of a recognisable personality — which is exactly what it should be.</p>`,
  },
  {
    slug: "ecommerce-checkout-friction",
    title: "Seven sources of checkout friction — and how to remove them",
    category: "E-commerce",
    date: "2026-09-16",
    readTime: 6,
    excerpt:
      "Most abandoned carts are not lost to price. They are lost to small moments of doubt and effort. Here is where to look first.",
    body: `
<p>Shoppers who reach the checkout have already decided they want the product. When they leave at that point, the cause is usually friction: something that adds effort, uncertainty or surprise. The good news is that most friction is fixable with design.</p>
<h2 id="list">Where friction hides</h2>
<ol>
<li><strong>Forced account creation.</strong> Offer guest checkout and invite people to save details after purchase.</li>
<li><strong>Surprise costs.</strong> Show shipping and taxes as early as possible, ideally on the product page.</li>
<li><strong>Long forms.</strong> Ask only for what is needed. Use address lookup and correct input types on mobile.</li>
<li><strong>Unclear errors.</strong> Validate inline and explain how to fix the problem in plain language.</li>
<li><strong>Limited payment options.</strong> Offer the wallets and methods your customers actually use.</li>
<li><strong>Missing reassurance.</strong> Make returns policy and delivery times visible near the pay button.</li>
<li><strong>Slow pages.</strong> Every extra second at checkout is a chance to reconsider.</li>
</ol>
<h2 id="mobile">Design the mobile checkout first</h2>
<p>Most e-commerce traffic is mobile. Large tap targets, a sticky order summary and numeric keyboards for card and phone fields make an outsized difference.</p>
<blockquote>The best checkout is the one customers do not remember using.</blockquote>
<h2 id="test">Test with real tasks</h2>
<p>Ask a few people to buy something on their own phones while you watch. You will spot more friction in thirty minutes than in a week of analytics.</p>`,
  },
  {
    slug: "accessible-animation",
    title: "Motion with manners: designing accessible animation",
    category: "Design",
    date: "2026-08-25",
    readTime: 5,
    excerpt:
      "Animation can guide attention and add delight — or cause discomfort. A few principles keep motion helpful for everyone.",
    body: `
<p>Animation is one of the most powerful tools in interface design. It can explain where something came from, confirm that an action worked and give a brand personality. But motion can also distract, slow people down and, for some, trigger dizziness or nausea.</p>
<h2 id="purpose">Give every animation a job</h2>
<p>Before adding motion, ask what it communicates. Good reasons include showing hierarchy, providing feedback and maintaining context during a transition. “It looks cool” is fine occasionally — but not everywhere.</p>
<h2 id="reduced">Respect reduced-motion preferences</h2>
<p>Operating systems let people request reduced motion. Websites can read this with the <code>prefers-reduced-motion</code> media query. When it is set, remove parallax, large movements and auto-playing loops, and show content in its final state.</p>
<h2 id="guidelines">Practical guidelines</h2>
<ul>
<li>Keep most UI transitions between 150 and 400 milliseconds.</li>
<li>Avoid flashing content more than three times per second.</li>
<li>Never hide essential content behind an animation that might not run.</li>
<li>Provide pause controls for anything that moves for more than five seconds.</li>
<li>Keep custom cursors decorative — never replace the system cursor’s function.</li>
</ul>
<p>Accessible animation is not less animation. It is animation that knows when to step aside.</p>`,
  },
  {
    slug: "seo-foundations-new-websites",
    title: "SEO foundations every new website should launch with",
    category: "Marketing",
    date: "2026-08-04",
    readTime: 6,
    excerpt:
      "You do not need to be an SEO specialist to launch on solid ground. These foundations prevent the most common problems.",
    body: `
<p>Search engine optimisation can feel like a moving target, but the foundations have stayed remarkably stable. Getting them right at launch avoids months of clean-up later.</p>
<h2 id="technical">Technical basics</h2>
<ul>
<li><strong>Unique titles and descriptions</strong> for every page, written for humans.</li>
<li><strong>One clear H1</strong> per page and a logical heading hierarchy.</li>
<li><strong>Canonical URLs</strong> so search engines know the preferred version of each page.</li>
<li><strong>XML sitemap and robots.txt</strong> submitted through search console tools.</li>
<li><strong>Fast, mobile-friendly pages</strong> — performance is part of search quality.</li>
</ul>
<h2 id="content">Content that answers real questions</h2>
<p>Each service page should answer the questions a potential customer actually asks: what is included, how long it takes, what it costs and what happens next. FAQs written in plain language help both visitors and search engines.</p>
<h2 id="structured">Structured data, honestly</h2>
<p>Structured data such as Organization or LocalBusiness helps search engines understand who you are. Only mark up information that is true and visible on the page — never invent reviews or ratings.</p>
<h2 id="measure">Measure from day one</h2>
<p>Set up analytics and search console before launch so you have a baseline. SEO is a long game; knowing where you started makes progress visible.</p>`,
  },
];

export const blogCategories = ["All", "Design", "Development", "Branding", "E-commerce", "Marketing"];

export const postImage = (slug) => `assets/images/blog/${slug}.webp`;

export const formatDate = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
