'use strict';
/**
 * Sitewide growth optimisation pass.
 *
 * 1. New global navigation with 4DAlert at the top level and the new services.
 * 2. Footer links to the new service and product pages.
 * 3. Commercial upgrades for the highest-opportunity blog posts.
 * 4. Title/H1 upgrades for the four legacy service pages.
 * 5. Local links on the Chicago hub, tool cards on the tools hub, and product
 *    module links on the 4DAlert overview.
 *
 * The script is idempotent: repeated runs replace the same blocks and skip
 * blocks that are already present.
 *
 * Usage: node scripts/39-growth-optimize.js
 */
const fs = require('fs');
const path = require('path');
const { ROOT, NONCE, walkHtml } = require('./lib');

const read = f => fs.readFileSync(f, 'utf8');
const write = (f, s) => fs.writeFileSync(f, s, 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const chevron = `<svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
const themeToggle = `<button type="button" class="theme-toggle" aria-label="Switch to light theme" aria-pressed="false" title="Switch to light theme"><svg class="ico-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg><svg class="ico-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></button>`;

const NAV = `<ul class="nav-links" role="list">
<li><a href="/">Home</a></li>
<li>
<a href="#" aria-haspopup="true" aria-expanded="false">Solutions ${chevron}</a>
<div class="nav-dropdown" role="menu">
<a href="/enterprise-solution-development/" role="menuitem">Enterprise Solution Development</a>
<a href="/advanced-analytics-ai/" role="menuitem">Advanced Analytics &amp; AI</a>
<a href="/data-engineering-devops/" role="menuitem">Data Engineering &amp; DevOps</a>
<a href="/data-management-mdm/" role="menuitem">Data Management &amp; MDM</a>
<a href="/ai-consulting/" role="menuitem">AI Consulting</a>
<a href="/bi-integration/" role="menuitem">BI Integration</a>
<a href="/application-development-and-system-integration/" role="menuitem">Application Development &amp; Integration</a>
</div>
</li>
<li><a href="/industries/">Industries</a></li>
<li><a href="/technologies/">Technology</a></li>
<li><a href="/products/">4DAlert</a></li>
<li>
<a href="#" aria-haspopup="true" aria-expanded="false">Insights ${chevron}</a>
<div class="nav-dropdown" role="menu">
<a href="/blog/" role="menuitem">Blog</a>
<a href="/knowledge/" role="menuitem">Knowledge Hub</a>
<a href="/compare/" role="menuitem">Compare 4DAlert</a>
<a href="/tools/" role="menuitem">Tools &amp; Calculators</a>
</div>
</li>
<li>
<a href="#" aria-haspopup="true" aria-expanded="false">Company ${chevron}</a>
<div class="nav-dropdown" role="menu">
<a href="/about/" role="menuitem">About</a>
<a href="/chicago/" role="menuitem">Chicago</a>
<a href="/contact/" role="menuitem">Contact</a>
<a href="/careers/" role="menuitem">Careers</a>
<a href="/faq/" role="menuitem">FAQ</a>
</div>
</li>
<li><a href="/contact/" class="nav-cta">Let's Talk</a></li>
<li class="nav-theme-item">${themeToggle}</li>
</ul>`;

const MOBILE_NAV = `<nav class="mobile-menu" id="mobileMenu" aria-label="Mobile navigation">
<a href="/">Home</a>
<div class="mm-group">
<div class="mm-label">Solutions</div>
<a href="/enterprise-solution-development/">Enterprise Solution Development</a>
<a href="/advanced-analytics-ai/">Advanced Analytics &amp; AI</a>
<a href="/data-engineering-devops/">Data Engineering &amp; DevOps</a>
<a href="/data-management-mdm/">Data Management &amp; MDM</a>
<a href="/ai-consulting/">AI Consulting</a>
<a href="/bi-integration/">BI Integration</a>
<a href="/application-development-and-system-integration/">Application Development &amp; Integration</a>
</div>
<a href="/industries/">Industries</a>
<a href="/technologies/">Technology</a>
<a href="/products/">4DAlert</a>
<div class="mm-group">
<div class="mm-label">Insights</div>
<a href="/blog/">Blog</a>
<a href="/knowledge/">Knowledge Hub</a>
<a href="/compare/">Compare 4DAlert</a>
<a href="/tools/">Tools &amp; Calculators</a>
</div>
<div class="mm-group">
<div class="mm-label">Company</div>
<a href="/about/">About</a>
<a href="/chicago/">Chicago</a>
<a href="/contact/">Contact</a>
<a href="/careers/">Careers</a>
<a href="/faq/">FAQ</a>
</div>
<a href="/contact/" class="nav-cta">Let's Talk</a>
</nav>`;

const FOOTER_SOLUTIONS = `<div class="footer-col">
<h5>Solutions</h5>
<a href="/enterprise-solution-development/">Enterprise Solution Development</a>
<a href="/advanced-analytics-ai/">Advanced Analytics &amp; AI</a>
<a href="/data-engineering-devops/">Data Engineering &amp; DevOps</a>
<a href="/data-management-mdm/">Data Management &amp; MDM</a>
<a href="/ai-consulting/">AI Consulting</a>
<a href="/bi-integration/">BI Integration</a>
<a href="/application-development-and-system-integration/">Application Development &amp; Integration</a>
</div>`;

const FOOTER_COMPANY = `<div class="footer-col">
<h5>Company</h5>
<a href="/about/">About Us</a>
<a href="/authors/">Authors</a>
<a href="/editorial-policy/">Editorial Policy</a>
<a href="/chicago/">Chicago</a>
<a href="/careers/">Careers</a>
<a href="/blog/">Blog</a>
<a href="/knowledge/">Knowledge Hub</a>
<a href="/products/">4DAlert</a>
<a href="/compare/">Compare 4DAlert</a>
<a href="/pricing/">Pricing</a>
<a href="/support/">Support</a>
<a href="/tools/">Tools &amp; Calculators</a>
<a href="/contact/">Contact</a>
</div>`;

// ---------------------------------------------------------------------------
// 1. Navigation + footer
// ---------------------------------------------------------------------------
let navPages = 0;
let footerPages = 0;
for (const file of walkHtml(ROOT)) {
  let html = read(file);
  const before = html;

  // A handful of older templates are missing </head> and <body>. Browsers
  // recover, but the missing tags prevented the responsive nav override and
  // are invalid HTML. Repair them before touching the navigation.
  if (!html.includes('</head>') && html.includes('<header>')) {
    html = html.replace('<header>', '</head>\n<body>\n<header>');
  }

  html = html.replace(/<ul class="nav-links" role="list">[\s\S]*?<\/ul>/, NAV);

  // The 4DAlert top-level item makes the desktop bar wider. Pages built from
  // older templates collapse the nav at 768px; move that breakpoint to 1000px
  // so the links do not overflow between 768px and 1000px.
  if (!html.includes('data-nav-breakpoint')) {
    html = html.replace('</head>', `<style nonce="${NONCE}" data-nav-breakpoint>@media(max-width:1000px){nav:not(.mobile-menu) .nav-links,nav:not(.mobile-menu) .nav-cta{display:none}.menu-toggle{display:flex}}</style>\n</head>`);
  }

  if (/<nav class="mobile-menu"/.test(html)) {
    html = html.replace(/<nav class="mobile-menu"[\s\S]*?<\/nav>/, MOBILE_NAV);
  } else {
    html = html.replace('</header>', MOBILE_NAV + '\n</header>');
  }

  html = html.replace(/<div class="footer-col">\s*<h5>Solutions<\/h5>[\s\S]*?<\/div>/, FOOTER_SOLUTIONS);
  html = html.replace(/<div class="footer-col">\s*<h5>Company<\/h5>[\s\S]*?<\/div>/, FOOTER_COMPANY);

  if (html !== before) {
    write(file, html);
    navPages++;
    if (/<h5>Solutions<\/h5>/.test(html)) footerPages++;
  }
}
console.log(`nav/footer updated on ${navPages} pages`);

// ---------------------------------------------------------------------------
// 2. Blog upgrades
// ---------------------------------------------------------------------------
const BLOG_CSS = `<style nonce="${NONCE}">
.growth-blog-cta{padding:10px 0 46px}
.growth-blog-cta-inner{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:24px 28px;border:1px solid rgba(96,165,250,.28);border-radius:18px;background:linear-gradient(135deg,rgba(37,99,235,.10),rgba(124,58,237,.08))}
.growth-blog-cta-kicker{display:block;font-size:.7rem;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:var(--pa-at-blue,#60a5fa)}
.growth-blog-cta h2{font-size:1.2rem;line-height:1.35;font-weight:800;color:var(--pa-t-strong);margin:6px 0 6px}
.growth-blog-cta p{font-size:.9rem;line-height:1.6;color:var(--pa-t-muted);margin:0;max-width:640px}
.growth-blog-cta-actions{display:flex;gap:10px;flex-wrap:wrap;flex:0 0 auto}
.growth-blog-cta .btn-primary,.growth-blog-cta .btn-secondary{padding:11px 20px;font-size:.85rem;white-space:nowrap}
@media(max-width:820px){.growth-blog-cta-inner{flex-direction:column;align-items:flex-start}.growth-blog-cta-actions{width:100%}}
</style>`;

const blogUpgrades = [
  {
    slug: 'data-reconciliation-guide',
    title: 'Data Reconciliation Guide: Types, Tools & Checklist',
    description: 'Types, techniques, tools, and a step-by-step checklist for reconciling data across systems. Includes controls for close, migration, and audit.',
    kicker: 'Related product',
    heading: 'See automated reconciliation on your own data',
    body: '4DAlert compares source and target systems at the record level, applies business rules and tolerances, and keeps an auditable run history.',
    primaryHref: '/products/data-reconciliation/', primaryLabel: 'See 4DAlert reconciliation',
    secondaryHref: '/tools/reconciliation-checklist/', secondaryLabel: 'Get the checklist'
  },
  {
    slug: 'enterprise-rag-architecture',
    title: 'Enterprise RAG Architecture: Production Guide (2026)',
    description: 'A production guide to enterprise RAG architecture: retrieval, chunking, permissions, citations, evaluation, and the failure modes to design around.',
    kicker: 'Related service',
    heading: 'Plan a RAG pilot with a defined evaluation',
    body: 'Performalytic scopes RAG use cases, builds retrieval and citation controls, and tests groundedness before a pilot reaches users.',
    primaryHref: '/ai-consulting/', primaryLabel: 'AI consulting',
    secondaryHref: '/tools/rag-readiness-assessment/', secondaryLabel: 'Assess RAG readiness'
  },
  {
    slug: 'automated-data-reconciliation',
    title: 'Automated Data Reconciliation: How It Works (2026)',
    description: 'How automated reconciliation compares records, applies tolerances, routes exceptions, and creates audit evidence. Includes a readiness checklist.',
    kicker: 'Related product',
    heading: 'Replace manual reconciliation with a repeatable run',
    body: '4DAlert connects your systems, compares records at scale, and routes exceptions to owners with a full audit trail.',
    primaryHref: '/products/data-reconciliation/', primaryLabel: 'Automate reconciliation',
    secondaryHref: '/tools/reconciliation-checklist/', secondaryLabel: 'Reconciliation checklist'
  },
  {
    slug: 'ai-agents-enterprise',
    title: 'AI Agents in the Enterprise: Architecture & Governance',
    description: 'Architecture patterns, permissions, human approval, evaluation, and governance for enterprise AI agents that take real actions.',
    kicker: 'Related service',
    heading: 'Design an agent with bounded tools and approval',
    body: 'We define permissions, tools, human approval points, evaluation, and audit logging before an agent takes action in production.',
    primaryHref: '/ai-consulting/', primaryLabel: 'AI consulting',
    secondaryHref: '/tools/rag-readiness-assessment/', secondaryLabel: 'Check AI readiness'
  },
  {
    slug: 'database-ci-cd-pipeline',
    title: 'Database CI/CD Pipeline: 7 Stages & Tools (2026)',
    description: 'The seven stages of a database CI/CD pipeline, the tools that support them, and how to add schema review, testing, and rollback.',
    kicker: 'Related service',
    heading: 'Put database changes through a reviewed release path',
    body: 'Performalytic builds schema diff, migration review, environment promotion, and rollback into your existing CI/CD toolchain.',
    primaryHref: '/data-engineering-devops/', primaryLabel: 'Data engineering & DevOps',
    secondaryHref: '/products/schema-compare/', secondaryLabel: 'See schema compare'
  },
  {
    slug: 'database-change-management',
    title: 'Database Change Management: Process & Tools (2026)',
    description: 'How to plan, approve, test, and audit database changes. Includes risk tiers, roles, tooling, and a release checklist.',
    kicker: 'Related service',
    heading: 'Modernize database change management',
    body: 'We design the risk tiers, approval gates, schema diff, and rollback controls that make database change auditable.',
    primaryHref: '/data-engineering-devops/', primaryLabel: 'Data engineering & DevOps',
    secondaryHref: '/products/schema-compare/', secondaryLabel: 'See schema compare'
  },
  {
    slug: 'data-driven-decision-making',
    title: 'Data-Driven Decision Making: Framework & Examples',
    description: 'A practical framework for data-driven decisions: metrics, owners, decision rights, analytics, and the operating model that makes it stick.',
    kicker: 'Chicago delivery',
    heading: 'Work with a Chicago analytics team',
    body: 'Performalytic helps Chicago enterprises connect metrics, owners, and decisions to a governed analytics model.',
    primaryHref: '/chicago/data-analytics-consulting/', primaryLabel: 'Chicago analytics consulting',
    secondaryHref: '/tools/data-roi-calculator/', secondaryLabel: 'Calculate data ROI'
  },
  {
    slug: 'schema-drift',
    title: 'Schema Drift: Causes, Detection & Prevention (2026)',
    description: 'What schema drift is, why environments diverge, how to detect it, and how to prevent unplanned changes from breaking releases.',
    kicker: 'Related product',
    heading: 'Detect schema drift before the next release',
    body: '4DAlert compares environments, flags unsafe changes, and generates a reviewable migration script.',
    primaryHref: '/products/schema-compare/', primaryLabel: 'See schema compare',
    secondaryHref: '/data-engineering-devops/', secondaryLabel: 'Data engineering & DevOps'
  },
  {
    slug: 'databricks-vs-snowflake',
    title: 'Databricks vs Snowflake: 2026 Decision Guide',
    description: 'Compare Databricks and Snowflake on architecture, performance, pricing, governance, and use cases, with a decision framework for 2026.',
    kicker: 'Related service',
    heading: 'Make the platform decision with your workload',
    body: 'We assess your workloads, governance, cost, and team skills before recommending a platform or a mixed architecture.',
    primaryHref: '/data-engineering-devops/', primaryLabel: 'Data engineering & DevOps',
    secondaryHref: '/book-meeting/', secondaryLabel: 'Book a working session'
  },
  {
    slug: 'real-cost-of-bad-data',
    title: 'The Real Cost of Bad Data: 2026 Calculator',
    description: 'How much bad data costs, how to estimate rework and lost productivity, and a free calculator to size the problem for your business.',
    kicker: 'Related product',
    heading: 'Put a number on data quality, then fix the root cause',
    body: '4DAlert monitors rules, freshness, and volume, then routes incidents to owners. Use the calculator to size the problem first.',
    primaryHref: '/products/data-quality/', primaryLabel: 'See data quality monitoring',
    secondaryHref: '/tools/data-quality-cost-calculator/', secondaryLabel: 'Calculate your cost'
  }
];

function setContent(html, tag, value) {
  const re = new RegExp(`(<meta (?:name|property)="${tag}" content=")[^"]*(")`);
  return html.replace(re, `$1${value}$2`);
}

function blogCtaBlock(cfg) {
  return `<!-- growth-blog-cta -->
<section class="growth-blog-cta" aria-label="Related service">
  <div class="container">
    <div class="growth-blog-cta-inner">
      <div class="growth-blog-cta-copy">
        <span class="growth-blog-cta-kicker">${esc(cfg.kicker)}</span>
        <h2>${esc(cfg.heading)}</h2>
        <p>${esc(cfg.body)}</p>
      </div>
      <div class="growth-blog-cta-actions">
        <a href="${cfg.primaryHref}" class="btn-primary">${esc(cfg.primaryLabel)} &rarr;</a>
        <a href="${cfg.secondaryHref}" class="btn-secondary">${esc(cfg.secondaryLabel)}</a>
      </div>
    </div>
  </div>
</section>
<!-- /growth-blog-cta -->`;
}

let blogs = 0;
for (const cfg of blogUpgrades) {
  const file = path.join(ROOT, 'blog', cfg.slug, 'index.html');
  if (!fs.existsSync(file)) continue;
  let html = read(file);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(cfg.title)}</title>`);
  html = setContent(html, 'description', esc(cfg.description));
  html = setContent(html, 'og:title', esc(cfg.title));
  html = setContent(html, 'og:description', esc(cfg.description));
  html = setContent(html, 'twitter:title', esc(cfg.title));
  html = setContent(html, 'twitter:description', esc(cfg.description));

  html = html.replace(/<style nonce="undefined">/g, `<style nonce="${NONCE}">`);
  if (!html.includes('.growth-blog-cta{')) {
    html = html.replace('</head>', BLOG_CSS + '\n</head>');
  }

  const block = blogCtaBlock(cfg);
  const start = html.indexOf('<!-- growth-blog-cta -->');
  const end = html.indexOf('<!-- /growth-blog-cta -->');
  if (start !== -1 && end !== -1) {
    html = html.slice(0, start) + block + html.slice(end + '<!-- /growth-blog-cta -->'.length);
  } else {
    let anchor = html.indexOf('<section class="featured-image-section">');
    if (anchor === -1) anchor = html.indexOf('<section class="post-hero">');
    if (anchor !== -1) {
      const pos = html.indexOf('</section>', anchor) + '</section>'.length;
      html = html.slice(0, pos) + '\n' + block + html.slice(pos);
    }
  }

  write(file, html);
  blogs++;
}
console.log(`blog pages upgraded: ${blogs}`);

// ---------------------------------------------------------------------------
// 3. Legacy service page title/H1 upgrades
// ---------------------------------------------------------------------------
const serviceUpgrades = [
  {
    dir: 'enterprise-solution-development',
    oldTitle: 'Enterprise Solution Development - Performalytic',
    newTitle: 'Enterprise Solution Development Consulting | Performalytic',
    oldH1: '<h1>Enterprise Systems &amp; <span>Application Development</span></h1>',
    newH1: '<h1>Enterprise Solution Development &amp; <span>Systems Integration</span></h1>',
    description: 'Enterprise solution development consulting for data platforms, system integration, and application modernization. Performalytic delivers strategy, build, and managed operations.'
  },
  {
    dir: 'advanced-analytics-ai',
    oldTitle: 'Advanced Analytics &amp; AI - Performalytic',
    newTitle: 'Advanced Analytics &amp; AI Consulting | Performalytic',
    oldH1: '<h1>Advanced Analytics &amp; <span>AI-Led Expertise</span></h1>',
    newH1: '<h1>Advanced Analytics &amp; <span>AI Consulting</span></h1>',
    description: 'Advanced analytics and AI consulting for enterprise data teams: strategy, BI, machine learning, generative AI, RAG, and production delivery.'
  },
  {
    dir: 'bi-integration',
    oldTitle: 'BI Integration - Performalytic',
    newTitle: 'BI Integration &amp; Analytics Consulting | Performalytic',
    oldH1: '<h1>Data Integration for <span>Business Intelligence</span></h1>',
    newH1: '<h1>BI Integration &amp; <span>Analytics Consulting</span></h1>',
    description: 'BI integration consulting for Power BI, Tableau, Snowflake, Fabric, and SAP. Connect governed data to trusted dashboards and semantic models.'
  },
  {
    dir: 'application-development-and-system-integration',
    oldTitle: 'Application Development &amp; System Integration | Performalytic',
    newTitle: 'Application Development &amp; System Integration | Performalytic',
    oldH1: '<h1>Connect, build, and scale with <span>seamless integration</span></h1>',
    newH1: '<h1>Application Development &amp; <span>System Integration</span></h1>',
    description: 'Application development and system integration consulting for enterprise data and operations. Build, connect, and modernize critical systems.'
  }
];

let services = 0;
for (const cfg of serviceUpgrades) {
  const file = path.join(ROOT, cfg.dir, 'index.html');
  if (!fs.existsSync(file)) continue;
  let html = read(file);
  html = html.split(cfg.oldTitle).join(cfg.newTitle);
  if (html.includes(cfg.oldH1)) html = html.split(cfg.oldH1).join(cfg.newH1);
  html = setContent(html, 'description', esc(cfg.description));
  html = setContent(html, 'og:description', esc(cfg.description));
  html = setContent(html, 'twitter:description', esc(cfg.description));
  write(file, html);
  services++;
}
console.log(`service pages upgraded: ${services}`);

// ---------------------------------------------------------------------------
// 4. Chicago hub links
// ---------------------------------------------------------------------------
const chicagoFile = path.join(ROOT, 'chicago', 'index.html');
if (fs.existsSync(chicagoFile)) {
  let html = read(chicagoFile);
  if (!html.includes('id="chicago-service-pages"')) {
    const block = `<h2>Chicago service pages</h2>
<div class="lp-links" id="chicago-service-pages">
<a href="/chicago/data-analytics-consulting/">Data analytics consulting</a>
<a href="/chicago/ai-consulting/">AI consulting</a>
<a href="/chicago/power-bi-consulting/">Power BI consulting</a>
<a href="/chicago/data-engineering/">Data engineering</a>
</div>

`;
    html = html.replace('<h2>Industries we serve in Chicago</h2>', block + '<h2>Industries we serve in Chicago</h2>');
    write(chicagoFile, html);
    console.log('Chicago hub linked to local service pages');
  }
}

// ---------------------------------------------------------------------------
// 5. Tools hub cards
// ---------------------------------------------------------------------------
const toolsFile = path.join(ROOT, 'tools', 'index.html');
if (fs.existsSync(toolsFile)) {
  let html = read(toolsFile);
  const cards = [
    {
      href: '/tools/reconciliation-checklist/',
      title: 'Data Reconciliation Checklist',
      desc: 'A 12-point readiness review for finance close, migration, and critical data flows. Tick each item, see progress, and print the result.',
      icon: '&#10003;',
      tags: ['Checklist', '12 checks', 'Free'],
      label: 'Open checklist'
    },
    {
      href: '/tools/rag-readiness-assessment/',
      title: 'RAG Readiness Assessment',
      desc: 'Score readiness for a production RAG system across data, content, retrieval, evaluation, security, and governance.',
      icon: '&#9881;',
      tags: ['Assessment', '10 questions', 'Free'],
      label: 'Start assessment'
    },
    {
      href: '/tools/data-quality-cost-calculator/',
      title: 'Cost of Bad Data Calculator',
      desc: 'Estimate the annual cost of data errors, correction effort, and rework. Adjust records, error rate, and labor inputs.',
      icon: '&#36;',
      tags: ['Calculator', 'Cost model', 'Free'],
      label: 'Open calculator'
    }
  ];
  const missing = cards.filter(c => !html.includes(`href="${c.href}"`));
  if (missing.length) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220" role="img" aria-label="Tool preview"><rect width="300" height="220" rx="12" fill="var(--pa-surface)"/><rect x="24" y="24" width="170" height="12" rx="6" fill="var(--pa-surface-5)"/><rect x="24" y="52" width="252" height="6" rx="3" fill="var(--pa-surface-2)"/><rect x="24" y="76" width="220" height="6" rx="3" fill="var(--pa-surface-2)"/><rect x="24" y="108" width="252" height="52" rx="10" fill="var(--pa-surface-2)"/><rect x="40" y="126" width="120" height="8" rx="4" fill="var(--pa-surface-5)"/><rect x="40" y="142" width="80" height="6" rx="3" fill="var(--pa-surface-5)"/><rect x="24" y="178" width="120" height="24" rx="12" fill="#2563eb"/></svg>`;
    const block = missing.map(c => `      <article class="tool-card" role="article">
        <div class="tool-card-image"><div class="preview-svg">${svg}</div></div>
        <div class="tool-card-body">
          <div class="tool-icon" style="background:rgba(37,99,235,0.1);color:var(--pa-at-blue)">${c.icon}</div>
          <h3>${c.title}</h3>
          <p class="tool-desc">${c.desc}</p>
          <div class="tool-tags">${c.tags.map((t, i) => `<span class="tool-tag ${i === 0 ? 'blue' : i === 1 ? 'purple' : 'green'}">${t}</span>`).join('')}</div>
          <a href="${c.href}" class="btn-primary">${c.label} <span class="btn-arrow">&rarr;</span></a>
        </div>
      </article>`).join('\n');
    const cardStart = html.indexOf('<article class="tool-card"');
    const cardEnd = cardStart === -1 ? -1 : html.indexOf('</article>', cardStart) + '</article>'.length;
    if (cardEnd !== -1) {
      html = html.slice(0, cardEnd) + '\n' + block + html.slice(cardEnd);
      console.log(`tools hub: added ${missing.length} cards`);
    }
  }
  html = html.replace(/<h3>1<\/h3>\s*<p>Active Tools<\/p>/, '<h3>4</h3>\n        <p>Active Tools</p>');
  html = html.replace(/<h3>4\+<\/h3>\s*<p>Coming Soon<\/p>/, '<h3>3</h3>\n        <p>New This Month</p>');
  write(toolsFile, html);
}

// ---------------------------------------------------------------------------
// 6. 4DAlert product page links
// ---------------------------------------------------------------------------
const productsFile = path.join(ROOT, 'products', 'index.html');
if (fs.existsSync(productsFile)) {
  let html = read(productsFile);

  const moduleLinks = [
    ['<a href="/contact/" class="module-cta">See Reconciliation in Action &rarr;</a>', '<a href="/products/data-reconciliation/" class="module-cta">Explore Data Reconciliation &rarr;</a>'],
    ['<a href="/contact/" class="module-cta">See Monitoring in Action &rarr;</a>', '<a href="/products/data-quality/" class="module-cta">Explore Data Quality &rarr;</a>'],
    ['<a href="/contact/" class="module-cta">See CI/CD in Action &rarr;</a>', '<a href="/products/schema-compare/" class="module-cta">Explore Schema Compare &rarr;</a>'],
    ['<a href="/knowledge/master-data-management/" class="module-cta">Explore the MDM Knowledge Hub &rarr;</a>', '<a href="/products/master-data-management/" class="module-cta">Explore Master Data Management &rarr;</a>']
  ];
  for (const [from, to] of moduleLinks) html = html.split(from).join(to);

  const cardLinks = [
    ['<h3>AI-Powered MDM &amp; Entity Resolution</h3>', '<h3><a href="/products/master-data-management/">AI-Powered MDM &amp; Entity Resolution</a></h3>'],
    ['<h3>Automated Data Reconciliation</h3>', '<h3><a href="/products/data-reconciliation/">Automated Data Reconciliation</a></h3>'],
    ['<h3>Data Quality &amp; Observability</h3>', '<h3><a href="/products/data-quality/">Data Quality &amp; Observability</a></h3>'],
    ['<h3>CI/CD Pipeline Automation</h3>', '<h3><a href="/products/schema-compare/">CI/CD Pipeline Automation</a></h3>'],
    ['<h3>Schema Compare &amp; Version Control</h3>', '<h3><a href="/products/schema-compare/">Schema Compare &amp; Version Control</a></h3>']
  ];
  for (const [from, to] of cardLinks) html = html.split(from).join(to);

  write(productsFile, html);
  console.log('4DAlert product page linked to new module pages');
}
