'use strict';
/**
 * Shared builders for the growth pages added in the December 2026 sprint.
 *
 * The site is static: every page carries its own header, footer, theme CSS and
 * CSP nonce. These helpers copy an existing page as the structural base, then
 * replace only the head metadata and <main> so navigation, theme handling and
 * analytics stay identical to the rest of the site.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://performalytic.com';
const NONCE = 'P3rf0rm4lyt1c';
const SERVICE_BASE = path.join(ROOT, 'enterprise-solution-development', 'index.html');
const PRODUCT_BASE = path.join(ROOT, 'products', 'enterprise-data-modeling', 'index.html');
const UPDATED = '2026-12-10';
const UPDATED_LABEL = 'December 10, 2026';

const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: 'Performalytic',
  url: SITE + '/',
  description: 'Digital Strategy, Data Analytics & DevOps solutions for modern enterprises.',
  logo: SITE + '/assets/images/performalytic-logo.png',
  image: SITE + '/assets/images/GettyImages-618762080-1.jpg',
  foundingDate: '2018',
  numberOfEmployees: 800,
  sameAs: [
    'https://www.linkedin.com/company/performalytic-corp/',
    'https://twitter.com/performalytic-corp',
    'https://www.facebook.com/performalytic-corp',
    'https://www.instagram.com/performalytic-corp',
    'https://www.youtube.com/@performalytic-corp'
  ],
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: '111 W. Jackson Blvd, Suite 1700',
      addressLocality: 'Chicago',
      addressRegion: 'IL',
      postalCode: '60604',
      addressCountry: 'US'
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Patia',
      addressLocality: 'Bhubaneswar',
      addressRegion: 'Odisha',
      postalCode: '751024',
      addressCountry: 'IN'
    }
  ],
  knowsAbout: [
    'data analytics', 'business intelligence', 'artificial intelligence', 'machine learning',
    'generative AI', 'RAG', 'AI agents', 'data quality', 'data governance', 'master data management',
    'data reconciliation', 'schema CI/CD', 'DevOps', 'Power BI', 'SAP', 'Snowflake', 'Databricks',
    'Microsoft Fabric', 'data strategy', 'enterprise application development'
  ],
  areaServed: ['United States', 'India', 'Worldwide'],
  knowsLanguage: ['en'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@performalytic.com',
    url: SITE + '/contact/'
  }
};

const GROWTH_CSS = `<style nonce="${NONCE}">
.growth-visual{position:relative;width:100%;max-width:560px;margin:0 auto}
.growth-card{border:1px solid var(--pa-wd-008);border-radius:22px;background:linear-gradient(180deg,var(--pa-wb-003),var(--pa-wb-002));padding:22px;box-shadow:0 20px 60px var(--pa-sh-k-02)}
.growth-card-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;font-size:.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--pa-t-dim)}
.growth-live{display:inline-flex;align-items:center;gap:7px}
.growth-dot{width:8px;height:8px;border-radius:50%;background:var(--pa-at-green);box-shadow:0 0 0 4px rgba(52,211,153,.12)}
.growth-metrics{display:grid;gap:10px}
.growth-metric{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border:1px solid var(--pa-wd-006);border-radius:12px;background:var(--pa-wb-002)}
.growth-metric span{font-size:.78rem;color:var(--pa-t-muted)}
.growth-metric strong{font-size:.9rem;color:var(--pa-t-strong)}
.growth-meter{margin-top:14px}
.growth-meter-head{display:flex;justify-content:space-between;font-size:.72rem;color:var(--pa-t-muted);margin-bottom:6px}
.growth-meter-track{height:8px;border-radius:999px;background:var(--pa-wb-006);overflow:hidden}
.growth-meter-track span{display:block;height:100%;width:82%;background:linear-gradient(90deg,#2563eb,#7c3aed)}
.growth-section{padding:72px 0;border-top:1px solid var(--pa-wd-004)}
.growth-section .container{max-width:1100px}
.growth-section h2{font-size:clamp(1.6rem,3vw,2.15rem);line-height:1.18;font-weight:800;letter-spacing:-.02em;color:var(--pa-t-strong);margin:0 0 14px}
.growth-section .section-subtitle{max-width:760px}
.growth-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:30px}
.growth-card-item{padding:24px;border:1px solid var(--pa-wd-006);border-radius:16px;background:var(--pa-wb-002)}
.growth-card-item h3{font-size:1rem;line-height:1.4;color:var(--pa-t-strong);margin:0 0 8px}
.growth-card-item p{font-size:.9rem;line-height:1.65;color:var(--pa-t-muted);margin:0}
.growth-card-item a{color:var(--pa-at-blue);font-weight:600}
.growth-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:30px}
.growth-step{padding:24px 20px;border:1px solid var(--pa-wd-006);border-radius:16px;background:var(--pa-wb-002)}
.growth-step .n{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:10px;background:rgba(37,99,235,.12);color:var(--pa-at-blue);font-size:.78rem;font-weight:800;margin-bottom:12px}
.growth-step h3{font-size:.98rem;line-height:1.35;color:var(--pa-t-strong);margin:0 0 7px}
.growth-step p{font-size:.86rem;line-height:1.62;color:var(--pa-t-muted);margin:0}
.growth-split{display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:start}
.growth-split p{font-size:.98rem;line-height:1.75;color:var(--pa-t-muted);margin:0 0 14px}
.growth-pills{display:flex;flex-wrap:wrap;gap:9px;margin-top:18px}
.growth-pill{padding:7px 12px;border:1px solid var(--pa-wd-006);border-radius:999px;background:var(--pa-wb-003);font-size:.78rem;font-weight:600;color:var(--pa-t-muted)}
.growth-note{padding:18px 20px;border-left:3px solid var(--pa-at-amber);border-radius:0 12px 12px 0;background:rgba(251,191,36,.07);color:var(--pa-t-muted);font-size:.9rem;line-height:1.7;margin:26px 0 0}
.growth-note strong{color:var(--pa-t-strong)}
.growth-cta{padding:80px 0;border-top:1px solid var(--pa-wd-004);background:radial-gradient(circle at 20% 0%,rgba(37,99,235,.14),transparent 52%),radial-gradient(circle at 90% 100%,rgba(124,58,237,.12),transparent 48%)}
.growth-cta h2{font-size:clamp(1.8rem,3.4vw,2.5rem);line-height:1.14;font-weight:800;letter-spacing:-.03em;color:var(--pa-t-strong);margin:0 0 14px}
.growth-cta p{max-width:640px;margin:0 auto 28px;color:var(--pa-t-muted);font-size:1rem;line-height:1.7}
.growth-cta-actions{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.growth-cta-meta{margin-top:22px;font-size:.8rem;color:var(--pa-t-dim)}
.growth-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(37,99,235,.12);border:1px solid rgba(96,165,250,.28);color:var(--pa-at-blue);font-size:.7rem;font-weight:800;letter-spacing:.09em;text-transform:uppercase}
.growth-local{display:grid;grid-template-columns:1.05fr .95fr;gap:34px;align-items:start}
.growth-local-card{padding:26px;border:1px solid var(--pa-wd-006);border-radius:18px;background:var(--pa-wb-002)}
.growth-local-card h3{font-size:1.05rem;font-weight:800;color:var(--pa-t-strong);margin:0 0 10px}
.growth-local-card p{font-size:.92rem;line-height:1.7;color:var(--pa-t-muted);margin:0 0 10px}
.growth-local-card address{font-style:normal;font-size:.92rem;line-height:1.75;color:var(--pa-t-muted)}
.growth-local-card a{color:var(--pa-at-blue);font-weight:600}
.growth-form{display:grid;gap:16px;max-width:720px;margin:28px auto 0;padding:28px;border:1px solid var(--pa-wd-006);border-radius:18px;background:var(--pa-wb-002)}
.growth-field{display:grid;gap:7px}
.growth-field label{font-size:.86rem;font-weight:700;color:var(--pa-t-strong)}
.growth-field .hint{font-size:.78rem;color:var(--pa-t-dim)}
.growth-field input,.growth-field select{width:100%;padding:12px 14px;border:1px solid var(--pa-wd-008);border-radius:10px;background:var(--pa-bg);color:var(--pa-t-strong);font:inherit}
.growth-field input[type="range"]{padding:0;accent-color:#2563eb}
.growth-result{margin:26px auto 0;max-width:720px;padding:24px;border:1px solid rgba(96,165,250,.28);border-radius:18px;background:rgba(37,99,235,.08)}
.growth-result h3{font-size:1.1rem;font-weight:800;color:var(--pa-t-strong);margin:0 0 10px}
.growth-result .big{font-size:clamp(2rem,5vw,3rem);font-weight:800;letter-spacing:-.04em;color:var(--pa-at-blue);line-height:1}
.growth-result p{font-size:.92rem;line-height:1.7;color:var(--pa-t-muted);margin:8px 0 0}
.growth-checklist{display:grid;gap:10px;max-width:760px;margin:28px auto 0}
.growth-check{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border:1px solid var(--pa-wd-006);border-radius:12px;background:var(--pa-wb-002)}
.growth-check input{margin-top:3px;width:18px;height:18px;accent-color:#2563eb;flex:none}
.growth-check label{font-size:.92rem;line-height:1.6;color:var(--pa-t-muted)}
.growth-check strong{color:var(--pa-t-strong)}
.growth-progress{max-width:760px;margin:18px auto 0}
.growth-progress-head{display:flex;justify-content:space-between;font-size:.8rem;color:var(--pa-t-muted);margin-bottom:7px}
.growth-progress-track{height:10px;border-radius:999px;background:var(--pa-wb-006);overflow:hidden}
.growth-progress-track span{display:block;height:100%;width:0;background:linear-gradient(90deg,#2563eb,#7c3aed);transition:width .25s ease}
.growth-actions{display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:22px}
.growth-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 22px;border-radius:999px;border:1px solid var(--pa-wd-008);background:var(--pa-wb-004);color:var(--pa-t-strong);font-weight:700;font-size:.88rem;cursor:pointer;text-decoration:none}
.growth-btn:hover{background:var(--pa-wb-008)}
.growth-btn-primary{background:linear-gradient(135deg,#2563eb,#7c3aed);border:0;color:#fff}
.growth-btn-primary:hover{filter:brightness(1.08)}
@media(max-width:980px){.growth-grid,.growth-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.growth-split,.growth-local{grid-template-columns:1fr;gap:24px}}
@media(max-width:640px){.growth-grid,.growth-steps{grid-template-columns:1fr}.growth-section{padding:52px 0}.growth-cta{padding:56px 0}.growth-form{padding:20px}}
@media(prefers-reduced-motion:reduce){.growth-progress-track span{transition:none}}
</style>`;

function read(file) { return fs.readFileSync(file, 'utf8'); }
function write(file, s) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, s, 'utf8'); }

function replaceOnce(html, re, value, label) {
  const before = html;
  const next = html.replace(re, value);
  if (next === before) throw new Error('No match: ' + label);
  return next;
}

function stripJsonLd(html) {
  return html.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, '');
}

function insertJsonLd(html, data) {
  return html.replace('</head>', `<script type="application/ld+json" nonce="${NONCE}">${JSON.stringify(data)}</script>\n</head>`);
}

function replaceMain(html, main) {
  const start = html.indexOf('<main id="main-content">');
  if (start === -1) throw new Error('Main not found');
  let end = html.indexOf('</main>', start);
  let endLen = '</main>'.length;
  if (end === -1) {
    end = html.indexOf('<footer', start);
    endLen = 0;
  }
  if (end === -1) throw new Error('Main end not found');
  return html.slice(0, start) + main + html.slice(end + endLen);
}

function replaceHead(html, cfg) {
  const url = SITE + cfg.url;
  const titleEsc = cfg.title.replace(/&/g, '&amp;');
  const descEsc = cfg.description.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const image = cfg.image || (SITE + '/assets/images/process-development.jpg');
  let next = html;
  next = replaceOnce(next, /<title>[^<]*<\/title>/, `<title>${titleEsc}</title>`, 'title');
  next = replaceOnce(next, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${descEsc}" />`, 'description');
  if (cfg.keywords) {
    next = next.replace(/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${cfg.keywords.replace(/"/g, '&quot;')}" />`);
  }
  next = replaceOnce(next, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  next = next.replace(/<link rel="alternate" hreflang="en" href="[^"]*" \/>/, `<link rel="alternate" hreflang="en" href="${url}" />`);
  next = next.replace(/<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${url}" />`);
  next = replaceOnce(next, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${titleEsc}" />`, 'og:title');
  next = replaceOnce(next, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${descEsc}" />`, 'og:description');
  next = replaceOnce(next, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, 'og:url');
  next = next.replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${image}" />`);
  next = next.replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${cfg.imageAlt || titleEsc}" />`);
  next = next.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${titleEsc}" />`);
  next = next.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${descEsc}" />`);
  next = next.replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${image}" />`);
  next = next.replace(/\s*<meta property="article:published_time"[^>]*\/>/g, '');
  next = next.replace(/\s*<meta property="article:modified_time"[^>]*\/>/g, '');
  next = next.replace(/\s*<meta property="article:author"[^>]*\/>/g, '');
  next = next.replace(/\s*<meta property="article:section"[^>]*\/>/g, '');
  return next;
}

function breadcrumb(name, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: SITE + '/advanced-analytics-ai/' },
      { '@type': 'ListItem', position: 3, name, item: SITE + url }
    ]
  };
}

function productBreadcrumb(name, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: '4DAlert', item: SITE + '/products/' },
      { '@type': 'ListItem', position: 3, name, item: SITE + url }
    ]
  };
}

function localBreadcrumb(name, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Chicago', item: SITE + '/chicago/' },
      { '@type': 'ListItem', position: 3, name, item: SITE + url }
    ]
  };
}

function stripTags(s) {
  return String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function faqSchema(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({
      '@type': 'Question',
      name: stripTags(f.q),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) }
    }))
  };
}

function webPage(name, url, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': SITE + url + '#webpage',
    url: SITE + url,
    name,
    description,
    about: { '@id': SITE + '/#organization' },
    inLanguage: 'en-US',
    dateModified: UPDATED,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] }
  };
}

function serviceSchema(cfg) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': SITE + cfg.url + '#service',
    name: cfg.serviceName,
    serviceType: cfg.serviceType,
    description: cfg.description,
    provider: { '@id': SITE + '/#organization' },
    areaServed: cfg.areaServed || ['United States', 'India', 'Worldwide'],
    url: SITE + cfg.url,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'USD',
        description: 'Custom engagement; scoped after a discovery call.'
      }
    }
  };
}

function localBusinessSchema(cfg) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': SITE + cfg.url + '#localbusiness',
    name: 'Performalytic - ' + cfg.city + ' ' + cfg.serviceName,
    url: SITE + cfg.url,
    description: cfg.description,
    parentOrganization: { '@id': SITE + '/#organization' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '111 W. Jackson Blvd, Suite 1700',
      addressLocality: 'Chicago',
      addressRegion: 'IL',
      postalCode: '60604',
      addressCountry: 'US'
    },
    areaServed: { '@type': 'City', name: 'Chicago' },
    serviceType: cfg.serviceName,
    priceRange: '$$$',
    sameAs: ['https://www.linkedin.com/company/performalytic-corp/']
  };
}

function productSchema(cfg) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': SITE + cfg.url + '#software',
    name: cfg.productName,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Data Management',
    operatingSystem: 'Cloud, Web',
    description: cfg.description,
    url: SITE + cfg.url,
    publisher: { '@id': SITE + '/#organization' },
    featureList: cfg.features,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      description: 'Demo and custom pricing available.'
    }
  };
}

function safe(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Escape a plain-text value without double-encoding existing entities.
function text(s) {
  return String(s).replace(/&(?!(?:[a-zA-Z][a-zA-Z0-9]+|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');
}

function hero(cfg, kind) {
  const breadcrumbLabel = kind === 'product' ? '4DAlert' : 'Services';
  const breadcrumbHref = kind === 'product' ? '/products/' : '/advanced-analytics-ai/';
  return `<section class="hero hero--service" id="hero">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-content">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="${breadcrumbHref}">${breadcrumbLabel}</a><span aria-hidden="true">/</span>
          <span>${safe(cfg.crumb)}</span>
        </nav>
        <div class="growth-badge">${safe(cfg.badge)}</div>
        <h1>${text(cfg.h1)}</h1>
        <p class="hero-subtitle">${text(cfg.hero)}</p>
        <div class="hero-btns">
          <a href="${cfg.primaryHref || '/book-meeting/'}" class="btn-primary">${safe(cfg.primaryCta || 'Book a discovery call')} &rarr;</a>
          <a href="#how-it-works" class="btn-secondary">${safe(cfg.secondaryCta || 'See how it works')}</a>
        </div>
        <div class="hero-stats" role="list" aria-label="Key metrics">
          ${cfg.stats.map(s => `<div class="hero-stat" role="listitem"><h3>${s.value}</h3><p>${safe(s.label)}</p></div>`).join('\n          ')}
        </div>
      </div>
      <div class="hero-visual">
        <div class="growth-visual">
          <div class="growth-card">
            <div class="growth-card-head"><span class="growth-live"><span class="growth-dot"></span>${safe(cfg.visualLabel || 'Live workspace')}</span><span>${safe(cfg.visualTag || '2026')}</span></div>
            <div class="growth-metrics">
              ${cfg.visualMetrics.map(m => `<div class="growth-metric"><span>${safe(m.label)}</span><strong>${m.value}</strong></div>`).join('\n              ')}
            </div>
            <div class="growth-meter"><div class="growth-meter-head"><span>${safe(cfg.meterLabel || 'Coverage')}</span><strong>${safe(cfg.meterValue || '82%')}</strong></div><div class="growth-meter-track"><span style="width:${cfg.meterWidth || '82%'}"></span></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function snapshot(cfg) {
  return `<section class="growth-section" id="snapshot" aria-label="Service overview">
  <div class="container">
    <div class="quick-answer">
      <h2>${safe(cfg.quickTitle || 'Quick answer')}</h2>
      <p>${text(cfg.quickAnswer)}</p>
    </div>
    <div class="key-facts">
      <ul>${cfg.keyFacts.map(f => `<li>${text(f)}</li>`).join('')}</ul>
    </div>
    <div class="comparison-table-wrap">
      <table class="comparison-table">
        <thead><tr><th scope="col">Engagement</th><th scope="col">Typical scope</th><th scope="col">Primary output</th></tr></thead>
        <tbody>${cfg.table.map(r => `<tr><th scope="row" class="feature-col">${safe(r[0])}</th><td>${safe(r[1])}</td><td>${safe(r[2])}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="page-updated">Last updated: <time datetime="${UPDATED}">${UPDATED_LABEL}</time> &middot; <a href="/editorial-policy/">How we research and review</a></p>
  </div>
</section>`;
}

function capabilities(cfg) {
  return `<section class="growth-section bg-light" id="capabilities" aria-label="Capabilities">
  <div class="container">
    <div class="text-center">
      <span class="section-label">${safe(cfg.capLabel || 'Capabilities')}</span>
      <h2>${safe(cfg.capTitle)}</h2>
      <p class="section-subtitle mx-auto">${safe(cfg.capSubtitle)}</p>
    </div>
    <div class="growth-grid">
      ${cfg.capabilities.map(c => `<article class="growth-card-item"><h3>${safe(c.title)}</h3><p>${text(c.body)}</p>${c.link ? `<p style="margin-top:10px"><a href="${c.link}">${safe(c.linkLabel || 'Learn more')} &rarr;</a></p>` : ''}</article>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function process(cfg) {
  return `<section class="growth-section" id="how-it-works" aria-label="How it works">
  <div class="container">
    <div class="text-center">
      <span class="section-label">${safe(cfg.processLabel || 'How it works')}</span>
      <h2>${safe(cfg.processTitle)}</h2>
      <p class="section-subtitle mx-auto">${safe(cfg.processSubtitle)}</p>
    </div>
    <div class="growth-steps">
      ${cfg.steps.map((s, i) => `<div class="growth-step"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${safe(s.title)}</h3><p>${safe(s.body)}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function outcomes(cfg) {
  return `<section class="growth-section bg-light" id="outcomes" aria-label="Outcomes">
  <div class="container">
    <div class="growth-split">
      <div>
        <span class="section-label">${safe(cfg.outcomeLabel || 'Outcomes')}</span>
        <h2>${safe(cfg.outcomeTitle)}</h2>
        ${cfg.outcomeBody.map(p => `<p>${p}</p>`).join('\n        ')}
        <div class="growth-pills">${(cfg.platforms || []).map(p => `<span class="growth-pill">${safe(p)}</span>`).join('')}</div>
      </div>
      <div class="growth-local-card">
        <h3>${safe(cfg.proofTitle || 'Proof points')}</h3>
        ${cfg.proof.map(p => `<p><strong>${safe(p[0])}</strong> ${safe(p[1])}</p>`).join('\n        ')}
        <p style="margin-top:14px"><a href="${cfg.proofHref || '/case-studies/'}">${safe(cfg.proofLink || 'See customer results')} &rarr;</a></p>
      </div>
    </div>
  </div>
</section>`;
}

function faq(cfg) {
  return `<section class="growth-section" id="faq" aria-label="Frequently asked questions">
  <div class="container">
    <div class="text-center">
      <span class="section-label">Answers</span>
      <h2>${safe(cfg.faqTitle)}</h2>
    </div>
    <div class="pa-faq-list">
      ${cfg.faq.map((f, i) => `<details class="pa-faq-item"${i === 0 ? ' open' : ''}><summary><span class="pa-faq-q">${safe(f.q)}</span><span class="pa-faq-icon" aria-hidden="true"></span></summary><div class="pa-faq-a"><p>${text(f.a)}</p></div></details>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function related(cfg) {
  return `<section class="res" aria-label="Guides and resources">
  <div class="container">
    <div class="text-center">
      <h2>Go deeper</h2>
      <p class="res-sub">Practical guides, product detail, and measured customer outcomes related to this page.</p>
    </div>
    <div class="res-grid">
      ${cfg.related.map(r => `<a class="res-card" href="${r.href}"><span class="res-kicker">${safe(r.kind)}</span><h3>${safe(r.title)}</h3><p>${safe(r.desc)}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>`;
}

function cta(cfg) {
  return `<section class="growth-cta" id="contact" aria-label="Contact us">
  <div class="container">
    <div class="text-center">
      <span class="section-label cta-label">${safe(cfg.ctaLabel || "Let's build together")}</span>
      <h2>${safe(cfg.ctaTitle)}</h2>
      <p>${safe(cfg.ctaBody)}</p>
    </div>
    <div class="growth-cta-actions">
      <a href="${cfg.ctaHref || '/book-meeting/'}" class="btn-primary">${safe(cfg.ctaButton || 'Book a discovery call')} &rarr;</a>
      <a href="/contact/" class="btn-secondary">Send a message</a>
    </div>
    <p class="growth-cta-meta">${safe(cfg.ctaMeta || 'Chicago HQ · Global delivery · Response within one business day')}</p>
  </div>
</section>`;
}

function serviceMain(cfg) {
  return `<main id="main-content">
${hero(cfg, 'service')}
${snapshot(cfg)}
${capabilities(cfg)}
${process(cfg)}
${outcomes(cfg)}
${faq(cfg)}
${related(cfg)}
${cta(cfg)}
</main>`;
}

function productMain(cfg) {
  return `<main id="main-content">
${hero(cfg, 'product')}
${snapshot(cfg)}
${capabilities(cfg)}
${process(cfg)}
${outcomes(cfg)}
${faq(cfg)}
${related(cfg)}
${cta(cfg)}
</main>`;
}

function buildServicePage(cfg) {
  let html = read(SERVICE_BASE);
  html = replaceHead(html, cfg);
  html = stripJsonLd(html);
  html = replaceMain(html, serviceMain(cfg));
  const schema = [
    ORG,
    webPage(cfg.title, cfg.url, cfg.description),
    serviceSchema(cfg),
    breadcrumb(cfg.crumb, cfg.url),
    faqSchema(cfg.faq)
  ];
  html = insertJsonLd(html, schema);
  html = html.replace('</head>', GROWTH_CSS + '\n</head>');
  write(path.join(ROOT, cfg.url.replace(/^\//, ''), 'index.html'), html);
  return cfg.url;
}

function buildLocalPage(cfg) {
  let html = read(SERVICE_BASE);
  html = replaceHead(html, cfg);
  html = stripJsonLd(html);
  const localBlock = `<section class="growth-section" id="local" aria-label="Chicago delivery">
  <div class="container">
    <div class="growth-local">
      <div>
        <span class="section-label">Chicago delivery</span>
        <h2>${safe(cfg.localTitle)}</h2>
        ${cfg.localBody.map(p => `<p style="font-size:.98rem;line-height:1.75;color:var(--pa-t-muted);margin:0 0 14px">${text(p)}</p>`).join('\n        ')}
        <div class="growth-pills">${(cfg.localProof || []).map(p => `<span class="growth-pill">${safe(p)}</span>`).join('')}</div>
      </div>
      <div class="growth-local-card">
        <h3>Performalytic Chicago</h3>
        <address>111 W. Jackson Blvd, Suite 1700<br/>Chicago, IL 60604<br/>United States</address>
        <p style="margin-top:12px"><a href="https://maps.app.goo.gl/ggkNfK7nmKQZngAB9" target="_blank" rel="noopener noreferrer">Get directions &rarr;</a></p>
        <p><a href="/chicago/">Chicago data consulting hub &rarr;</a></p>
        <p style="font-size:.82rem;color:var(--pa-t-dim)">Onshore, nearshore, and offshore delivery. Local workshops and hybrid teams available.</p>
      </div>
    </div>
  </div>
</section>`;
  const main = serviceMain(cfg).replace(`${process(cfg)}`, `${process(cfg)}\n${localBlock}`);
  html = replaceMain(html, main);
  const schema = [
    ORG,
    webPage(cfg.title, cfg.url, cfg.description),
    localBusinessSchema(cfg),
    serviceSchema(cfg),
    localBreadcrumb(cfg.crumb, cfg.url),
    faqSchema(cfg.faq)
  ];
  html = insertJsonLd(html, schema);
  html = html.replace('</head>', GROWTH_CSS + '\n</head>');
  write(path.join(ROOT, cfg.url.replace(/^\//, ''), 'index.html'), html);
  return cfg.url;
}

function buildProductPage(cfg) {
  let html = read(PRODUCT_BASE);
  html = replaceHead(html, cfg);
  html = stripJsonLd(html);
  html = replaceMain(html, productMain(cfg));
  const schema = [
    ORG,
    webPage(cfg.title, cfg.url, cfg.description),
    productSchema(cfg),
    productBreadcrumb(cfg.crumb, cfg.url),
    faqSchema(cfg.faq)
  ];
  html = insertJsonLd(html, schema);
  html = html.replace('</head>', GROWTH_CSS + '\n</head>');
  write(path.join(ROOT, cfg.url.replace(/^\//, ''), 'index.html'), html);
  return cfg.url;
}

function toolSnapshot(cfg) {
  return `<section class="growth-section" id="snapshot" aria-label="Tool overview">
  <div class="container">
    <div class="quick-answer">
      <h2>Quick answer</h2>
      <p>${text(cfg.quickAnswer)}</p>
    </div>
    <div class="key-facts">
      <ul>${cfg.keyFacts.map(f => `<li>${text(f)}</li>`).join('')}</ul>
    </div>
    <p class="page-updated">Last updated: <time datetime="${UPDATED}">${UPDATED_LABEL}</time> &middot; <a href="/editorial-policy/">How we research and review</a></p>
  </div>
</section>`;
}

function toolMain(cfg) {
  return `<main id="main-content">
${hero(cfg, 'service')}
${toolSnapshot(cfg)}
<section class="growth-section bg-light" id="tool" aria-label="${cfg.toolLabel || 'Interactive tool'}">
  <div class="container">
${cfg.toolHtml}
  </div>
</section>
${faq(cfg)}
${related(cfg)}
${cta(cfg)}
<script nonce="${NONCE}">
${cfg.script}
</script>
</main>`;
}

function buildToolPage(cfg) {
  let html = read(SERVICE_BASE);
  html = replaceHead(html, cfg);
  html = stripJsonLd(html);
  html = replaceMain(html, toolMain(cfg));
  // The shared page script attaches the contact-form handler to the first form
  // on the page. Tool pages have their own form, so exclude it explicitly.
  html = html.replace("var fm=document.querySelector('form');", "var fm=document.querySelector('form:not([data-tool-form])');");
  const schema = [
    ORG,
    webPage(cfg.title, cfg.url, cfg.description),
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': SITE + cfg.url + '#app',
      name: cfg.toolName,
      url: SITE + cfg.url,
      description: cfg.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': SITE + '/#organization' }
    },
    breadcrumb(cfg.crumb, cfg.url),
    faqSchema(cfg.faq)
  ];
  html = insertJsonLd(html, schema);
  html = html.replace('</head>', GROWTH_CSS + '\n</head>');
  write(path.join(ROOT, cfg.url.replace(/^\//, ''), 'index.html'), html);
  return cfg.url;
}

module.exports = {
  ROOT, SITE, NONCE, UPDATED, UPDATED_LABEL, GROWTH_CSS,
  read, write, replaceOnce, stripJsonLd, insertJsonLd, replaceMain,
  replaceHead, breadcrumb, productBreadcrumb, localBreadcrumb, faqSchema, webPage,
  serviceSchema, localBusinessSchema, productSchema, safe,
  buildServicePage, buildLocalPage, buildProductPage, buildToolPage
};
