#!/usr/bin/env node
/**
 * 37-product-data-modeling.js
 *
 * Builds the dedicated 4DAlert enterprise data modeling and ER diagram page.
 * It reuses the canonical header/footer from the enterprise service page so
 * navigation, theme handling, and scripts stay identical to the rest of the
 * site, then replaces the metadata and main content.
 *
 * Run from the repository root:
 *   node scripts/37-product-data-modeling.js
 */

'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BASE = path.join(ROOT, 'enterprise-solution-development', 'index.html');
const OUT_DIR = path.join(ROOT, 'products', 'enterprise-data-modeling');
const OUT = path.join(OUT_DIR, 'index.html');
const SITE = 'https://performalytic.com';
const URL = SITE + '/products/enterprise-data-modeling/';
const UPDATED = '2026-12-02';

const base = fs.readFileSync(BASE, 'utf8');

function replaceOnce(html, re, value, label) {
  if (!re.test(html)) throw new Error('Missing: ' + label);
  return html.replace(re, value);
}

// ---------------------------------------------------------------- metadata
const title = 'Enterprise Data Modeling & ER Diagrams | 4DAlert';
const titleEsc = title.replace(/&/g, '&amp;');
const description =
  '4DAlert reverse-engineers live schemas into versioned ER diagrams, maps relationships and cardinality, validates referential integrity, and detects model drift across 100+ databases.';
const keywords =
  'enterprise data modeling, ER diagram tool, automated ER diagrams, entity relationship modeling, logical data model, physical data model, referential integrity, model drift, data modeling software, 4DAlert';

let head = base.slice(0, base.indexOf('</head>'));

head = replaceOnce(head, /<title>[^<]*<\/title>/, `<title>${titleEsc}</title>`, 'title');
head = replaceOnce(
  head,
  /<link rel="canonical" href="[^"]*" \/>/,
  `<link rel="canonical" href="${URL}" />`,
  'canonical'
);
head = replaceOnce(
  head,
  /<meta name="description" content="[^"]*" \/>/,
  `<meta name="description" content="${description}" />`,
  'description'
);
head = replaceOnce(
  head,
  /<meta name="keywords" content="[^"]*" \/>/,
  `<meta name="keywords" content="${keywords}" />`,
  'keywords'
);
head = replaceOnce(
  head,
  /<meta property="og:title" content="[^"]*" \/>/,
  `<meta property="og:title" content="${titleEsc}" />`,
  'og:title'
);
head = replaceOnce(
  head,
  /<meta property="og:description" content="[^"]*" \/>/,
  `<meta property="og:description" content="${description}" />`,
  'og:description'
);
head = replaceOnce(
  head,
  /<meta property="og:url" content="[^"]*" \/>/,
  `<meta property="og:url" content="${URL}" />`,
  'og:url'
);
head = replaceOnce(
  head,
  /<meta property="og:image:alt" content="[^"]*" \/>/,
  '<meta property="og:image:alt" content="4DAlert enterprise data modeling and ER diagrams" />',
  'og:image:alt'
);
head = replaceOnce(
  head,
  /<meta name="twitter:title" content="[^"]*" \/>/,
  `<meta name="twitter:title" content="${titleEsc}" />`,
  'twitter:title'
);
head = replaceOnce(
  head,
  /<meta name="twitter:description" content="[^"]*" \/>/,
  `<meta name="twitter:description" content="${description}" />`,
  'twitter:description'
);
head = head.replace(
  /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
  `<link rel="alternate" hreflang="en" href="${URL}" />`
);
head = head.replace(
  /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
  `<link rel="alternate" hreflang="x-default" href="${URL}" />`
);

// Product pages should not carry article publication timestamps.
head = head
  .replace(/\s*<meta property="article:published_time"[^>]*\/>/g, '')
  .replace(/\s*<meta property="article:modified_time"[^>]*\/>/g, '');

// ---------------------------------------------------------------- JSON-LD
const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: 'Performalytic',
  url: SITE + '/',
  logo: SITE + '/assets/images/performalytic-logo.png',
  description:
    'Enterprise data analytics, AI, and BI consulting firm headquartered in Chicago, IL, with a global delivery center in Bhubaneswar, India. Creator of the 4DAlert data management platform.',
  foundingDate: '2018',
  numberOfEmployees: 800,
  sameAs: [
    'https://www.linkedin.com/company/performalytic-corp/',
    'https://twitter.com/performalytic-corp',
    'https://www.facebook.com/performalytic-corp',
    'https://www.instagram.com/performalytic-corp',
    'https://www.youtube.com/@performalytic-corp'
  ],
  knowsAbout: [
    'enterprise data modeling',
    'entity relationship diagrams',
    'data architecture',
    'data governance',
    'master data management',
    'schema change management',
    'data reconciliation',
    'data quality',
    'Snowflake',
    'Databricks',
    'SAP'
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '111 W. Jackson Blvd, Suite 1700',
    addressLocality: 'Chicago',
    addressRegion: 'IL',
    postalCode: '60604',
    addressCountry: 'US'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@performalytic.com',
    url: SITE + '/contact/'
  }
};

const webpage = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': URL + '#webpage',
  url: URL,
  name: title,
  description,
  dateModified: UPDATED,
  inLanguage: 'en',
  about: { '@id': URL + '#software' },
  isPartOf: { '@id': SITE + '/#website' },
  publisher: { '@id': SITE + '/#organization' },
  breadcrumb: { '@id': URL + '#breadcrumb' },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: SITE + '/assets/images/GettyImages-618762080-1.jpg'
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '.hero-subtitle', '#snapshot h2', '#snapshot p']
  }
};

const software = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': URL + '#software',
  name: '4DAlert Enterprise Data Modeling & ER Diagrams',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Data Modeling Software',
  operatingSystem: 'Web-based, Cloud, VPC, On-premises',
  description:
    '4DAlert generates and maintains enterprise entity-relationship models from live database metadata, with logical and physical models, relationship and cardinality mapping, referential integrity checks, model drift detection, and CI/CD integration.',
  url: URL,
  sameAs: ['https://4dalert.com'],
  isPartOf: { '@id': SITE + '/products/#software' },
  publisher: { '@id': SITE + '/#organization' },
  author: { '@id': SITE + '/#organization' },
  dateModified: UPDATED,
  featureList: [
    'Automatic schema discovery and reverse engineering',
    'Interactive entity-relationship diagrams',
    'Logical and physical model linkage',
    'Relationship and cardinality mapping',
    'Primary and foreign key validation',
    'Referential integrity checks',
    'Model drift detection across environments',
    'Naming standards and glossary linkage',
    'Role-based review and version history',
    'SQL DDL, SVG, PNG, and PDF export',
    'CI/CD change gates',
    'Ask4D natural-language model queries'
  ],
  audience: {
    '@type': 'BusinessAudience',
    audienceType:
      'Enterprise data architects, analytics engineers, data governance teams, and platform engineering teams'
  },
  softwareHelp: { '@type': 'CreativeWork', url: 'https://4dalertsupport.com' }
};

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': URL + '#breadcrumb',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
    { '@type': 'ListItem', position: 2, name: '4DAlert', item: SITE + '/products/' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Enterprise Data Modeling & ER Diagrams',
      item: URL
    }
  ]
};

const faqs = [
  [
    'What is enterprise data modeling?',
    "Enterprise data modeling is the practice of defining the entities, attributes, relationships, keys, and business rules that describe an organization's data, then mapping that logical model onto the physical tables in each database. It gives architects, engineers, and business teams a shared reference for how data is structured and how it should change."
  ],
  [
    'What is an ER diagram?',
    'An entity-relationship (ER) diagram is a visual map of entities such as Customer, Order, and Product, their attributes, and the relationships between them. It shows primary and foreign keys and cardinality (one-to-one, one-to-many, many-to-many), making it easier to review structure, spot orphaned records, and plan schema changes.'
  ],
  [
    'How does 4DAlert generate ER diagrams automatically?',
    '4DAlert connects to a database or supported modeling project with read-only metadata access, reverse-engineers tables, views, columns, keys, indexes, and constraints, and lays them out as an interactive ER diagram. Because the model is generated from live metadata, it reflects the actual schema rather than a drawing that was accurate months ago. Teams can then curate the logical layer, add definitions and owners, and save a version.'
  ],
  [
    'Does 4DAlert support logical and physical data models?',
    'Yes. 4DAlert keeps a logical model of business entities and relationships linked to the physical tables and columns that implement them. Changes in either layer are visible, so a renamed column or a new foreign key does not silently break the business definition.'
  ],
  [
    'Which databases does the data modeling module support?',
    '4DAlert supports Snowflake, BigQuery, Redshift, Azure Synapse, Databricks, Oracle, SQL Server, PostgreSQL, MySQL, Athena, Vertica, SAP, and 100+ platforms through pre-built connectors. Metadata can be read from cloud warehouses, on-premises databases, and supported modeling projects.'
  ],
  [
    'Can 4DAlert detect model drift?',
    'Yes. 4DAlert compares the saved model with current metadata on a schedule or on every change, and flags added, removed, or changed tables, columns, keys, and constraints. Drift can be reviewed, approved, or blocked in the same change workflow used for schema CI/CD.'
  ],
  [
    'Does 4DAlert validate referential integrity?',
    '4DAlert checks declared and implied relationships for orphaned foreign keys, missing parent records, duplicate keys, and cardinality violations. Findings are attached to the affected entities so stewards can route them to the owning team instead of discovering them in a failed report.'
  ],
  [
    'Can we export or share the ER diagram?',
    'Models can be exported as SQL DDL and as diagram files (SVG, PNG, or PDF) for architecture reviews and audit evidence. Access is role-based, so business stakeholders can view a curated diagram without seeing sensitive metadata.'
  ],
  [
    'How is this different from Lucidchart, dbdiagram, or ERwin?',
    'Diagram-first tools are excellent for drawing a model by hand or importing a schema snapshot. 4DAlert is different because the model is connected to live metadata: it refreshes automatically, compares environments, checks integrity, and feeds schema CI/CD. Legacy suites offer deep repository features but typically require a long implementation; 4DAlert is designed to deliver a governed model in weeks on the stack you already run.'
  ],
  [
    'Is the data modeling feature a replacement for our data catalog?',
    'No. A data catalog focuses on discovery, search, and stewardship across data assets. 4DAlert modeling focuses on structure: entities, keys, relationships, and change. The two work together. 4DAlert can link model entities to glossary terms and owners, while your catalog remains the broad discovery layer.'
  ],
  [
    'How long does it take to build the first model?',
    'Most teams connect a source and generate a first diagram in a single working session. Curating the logical model, assigning owners, and agreeing the review workflow typically takes one to three weeks depending on the number of domains and the quality of existing documentation.'
  ],
  [
    'Does 4DAlert support VPC and on-premises deployment?',
    'Yes. 4DAlert can run as SaaS, inside your VPC on AWS, Google Cloud, or Azure, or on-premises. Metadata stays inside your security perimeter, and you choose the region where it is stored to meet data residency requirements.'
  ]
];

const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': URL + '#faq',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
};

const howTo = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': URL + '#howto',
  name: 'How to generate an enterprise ER diagram from live database metadata',
  description:
    'Connect a source, reverse-engineer the schema, curate the logical model, and keep it governed with 4DAlert.',
  totalTime: 'PT1H',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Connect the source',
      text: 'Add a database, warehouse, or modeling project with read-only metadata access. 4DAlert supports 100+ platforms, including Snowflake, Databricks, Oracle, SQL Server, PostgreSQL, and SAP.'
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Reverse-engineer the schema',
      text: '4DAlert reads tables, views, columns, primary and foreign keys, indexes, and constraints, then generates an interactive ER diagram from the live metadata.'
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Curate the logical model',
      text: 'Group physical tables into business entities, name relationships, set cardinality, add definitions and owners, and link entities to glossary terms.'
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Govern and monitor',
      text: 'Save a version, compare environments, route changes for review, and use model diff and referential integrity checks as CI/CD gates.'
    }
  ]
};

const graph = [org, webpage, software, breadcrumb, faqPage, howTo];
const jsonLd = `<script type="application/ld+json" nonce="P3rf0rm4lyt1c">${JSON.stringify(
  graph
)}</script>`;

head = head.replace(
  /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/,
  jsonLd
);

// ---------------------------------------------------------------- styles
const styles = `
<style nonce="P3rf0rm4lyt1c">
/* 4DAlert data modeling page */
.breadcrumb{position:static;top:auto;left:auto;right:auto;display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:0 0 16px;padding:0;font-size:.8rem;color:var(--pa-t-dim);background:none;border:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;z-index:auto}
.breadcrumb a{color:var(--pa-t-muted);text-decoration:none;border-bottom:1px solid transparent}
.breadcrumb a:hover{color:var(--pa-at-blue);border-bottom-color:rgba(96,165,250,.4)}
.breadcrumb span[aria-hidden]{color:var(--pa-t-dim-2)}
.edm-hero-visual{position:relative;width:100%;max-width:560px;margin:0 auto}
.edm-frame{position:relative;border:1px solid var(--pa-wd-008);border-radius:22px;background:
  radial-gradient(circle at 18% 8%,rgba(37,99,235,.16),transparent 46%),
  radial-gradient(circle at 88% 92%,rgba(124,58,237,.14),transparent 48%),
  var(--pa-wb-003);
  box-shadow:0 24px 70px rgba(2,6,23,.24);padding:14px;overflow:hidden}
.edm-frame svg{display:block;width:100%;height:auto}
.edm-live{position:absolute;top:18px;right:18px;display:inline-flex;align-items:center;gap:6px;
  padding:5px 10px;border-radius:999px;border:1px solid rgba(52,211,153,.32);
  background:rgba(16,185,129,.12);color:var(--pa-at-green-3);font-size:.62rem;font-weight:800;
  letter-spacing:.08em;text-transform:uppercase}
.edm-live::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--pa-at-green-3);
  box-shadow:0 0 0 3px rgba(52,211,153,.18)}
.edm-caption{display:flex;justify-content:space-between;gap:12px;align-items:center;
  margin:10px 2px 0;font-size:.72rem;color:var(--pa-t-dim)}
.edm-caption strong{color:var(--pa-t-muted);font-weight:700}

.edm-section{padding:72px 0;border-top:1px solid var(--pa-wd-004)}
.edm-section .container{max-width:1100px}
.edm-section h2{font-size:clamp(1.6rem,3vw,2.15rem);line-height:1.18;font-weight:800;
  letter-spacing:-.03em;color:var(--pa-t-strong);margin:0 0 12px}
.edm-section .section-subtitle{max-width:720px}
.key-facts{margin:18px 0 0;padding:18px 20px;border:1px solid var(--pa-wd-006);
  border-radius:14px;background:var(--pa-wb-002)}
.key-facts ul{margin:0;padding-left:20px;display:grid;gap:6px}
.key-facts li{font-size:.9rem;line-height:1.65;color:var(--pa-t-muted)}
.key-facts strong{color:var(--pa-t-strong)}
.edm-lede{font-size:1.02rem;line-height:1.75;color:var(--pa-t-muted);max-width:820px;margin:0 auto 30px}
.edm-problem-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin:30px 0 0}
.edm-problem{padding:24px;border:1px solid var(--pa-wd-006);border-radius:16px;background:var(--pa-wb-002)}
.edm-problem .n{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;
  border-radius:9px;background:rgba(248,113,113,.12);color:var(--pa-at-red);font-size:.78rem;font-weight:800;margin-bottom:12px}
.edm-problem h3{font-size:1rem;line-height:1.4;color:var(--pa-t-strong);margin:0 0 8px}
.edm-problem p{font-size:.9rem;line-height:1.65;color:var(--pa-t-muted);margin:0}

.edm-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:30px;counter-reset:edm}
.edm-step{position:relative;padding:24px 20px 22px;border:1px solid var(--pa-wd-006);border-radius:16px;
  background:var(--pa-wb-002);counter-increment:edm}
.edm-step::before{content:counter(edm,decimal-leading-zero);display:inline-flex;align-items:center;justify-content:center;
  width:32px;height:32px;border-radius:10px;background:rgba(37,99,235,.14);color:var(--pa-at-blue);
  font-size:.72rem;font-weight:800;letter-spacing:.04em;margin-bottom:12px}
.edm-step h3{font-size:.98rem;line-height:1.35;color:var(--pa-t-strong);margin:0 0 7px}
.edm-step p{font-size:.86rem;line-height:1.62;color:var(--pa-t-muted);margin:0}

.edm-split{display:grid;grid-template-columns:1.05fr .95fr;gap:36px;align-items:start}
.edm-split h2{margin-top:0}
.edm-split p{font-size:.98rem;line-height:1.75;color:var(--pa-t-muted);margin:0 0 14px}
.edm-split a{color:var(--pa-at-blue);text-decoration:none;border-bottom:1px solid rgba(96,165,250,.35)}
.edm-checklist{list-style:none;margin:0;padding:0;display:grid;gap:11px}
.edm-checklist li{position:relative;padding:14px 16px 14px 42px;border:1px solid var(--pa-wd-006);
  border-radius:12px;background:var(--pa-wb-002);font-size:.9rem;line-height:1.6;color:var(--pa-t-muted)}
.edm-checklist li::before{content:"";position:absolute;left:16px;top:18px;width:14px;height:14px;
  border-radius:4px;background:rgba(52,211,153,.14);border:1px solid rgba(52,211,153,.32)}
.edm-checklist li::after{content:"";position:absolute;left:20px;top:21px;width:5px;height:8px;
  border-right:2px solid var(--pa-at-green-3);border-bottom:2px solid var(--pa-at-green-3);
  transform:rotate(45deg)}

.edm-platforms{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}
.edm-platform{padding:7px 12px;border:1px solid var(--pa-wd-008);border-radius:999px;
  background:var(--pa-wb-003);font-size:.78rem;font-weight:600;color:var(--pa-t-muted)}

.edm-note{padding:18px 20px;border-left:3px solid var(--pa-at-amber);border-radius:0 12px 12px 0;
  background:rgba(251,191,36,.07);color:var(--pa-t-muted);font-size:.9rem;line-height:1.7;margin:26px 0 0}
.edm-note strong{color:var(--pa-t-strong)}

.edm-cta{padding:80px 0;border-top:1px solid var(--pa-wd-004);
  background:radial-gradient(circle at 20% 0%,rgba(37,99,235,.14),transparent 52%),
  radial-gradient(circle at 90% 100%,rgba(124,58,237,.12),transparent 48%)}
.edm-cta h2{font-size:clamp(1.8rem,3.4vw,2.5rem);line-height:1.14;font-weight:800;
  letter-spacing:-.03em;color:var(--pa-t-strong);margin:0 0 14px}
.edm-cta p{max-width:640px;margin:0 auto 28px;color:var(--pa-t-muted);font-size:1rem;line-height:1.7}
.edm-cta-actions{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.edm-cta-meta{margin-top:22px;font-size:.8rem;color:var(--pa-t-dim)}

@media(max-width:980px){
  .edm-steps{grid-template-columns:repeat(2,minmax(0,1fr))}
  .edm-problem-grid{grid-template-columns:1fr}
  .edm-split{grid-template-columns:1fr;gap:24px}
}
@media(max-width:600px){
  .edm-section{padding:52px 0}
  .edm-steps{grid-template-columns:1fr}
  .edm-frame{padding:8px;border-radius:16px}
  .edm-live{top:10px;right:10px;font-size:.54rem;padding:4px 8px}
  .edm-caption{flex-direction:column;align-items:flex-start;gap:4px}
  .edm-cta{padding:56px 0}
}
/* Stack the model-layer and comparison tables on phones so no
   column is hidden behind a horizontal scroll. */
@media(max-width:640px){
  #snapshot .comparison-table-wrap,
  #compare .comparison-table-wrap{overflow:visible;border:0;box-shadow:none;margin:18px 0 0}
  #snapshot .comparison-table,
  #compare .comparison-table{display:block;min-width:0;font-size:.9rem}
  #snapshot .comparison-table thead,
  #compare .comparison-table thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  #snapshot .comparison-table tbody,
  #snapshot .comparison-table tr,
  #snapshot .comparison-table th,
  #snapshot .comparison-table td,
  #compare .comparison-table tbody,
  #compare .comparison-table tr,
  #compare .comparison-table th,
  #compare .comparison-table td{display:block;width:100%}
  #snapshot .comparison-table tr,
  #compare .comparison-table tr{padding:16px 18px;border:1px solid var(--pa-wd-006);
    border-radius:14px;background:var(--pa-wb-002);margin-bottom:12px}
  #snapshot .comparison-table th[scope="row"],
  #compare .comparison-table th[scope="row"]{border:0;padding:0 0 8px;font-size:1rem;
    color:var(--pa-t-strong);width:auto}
  #snapshot .comparison-table td,
  #compare .comparison-table td{border:0;padding:7px 0;line-height:1.6;font-size:.88rem}
  #snapshot .comparison-table td+td,
  #compare .comparison-table td+td{border-top:1px solid var(--pa-wd-004);margin-top:4px;padding-top:10px}
  #snapshot .comparison-table td::before,
  #compare .comparison-table td::before{content:attr(data-label);display:block;font-size:.64rem;
    font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--pa-t-dim);margin-bottom:3px}
}
@media(prefers-reduced-motion:reduce){.edm-frame *{animation:none!important;transition:none!important}}
</style>
`;

head = head + styles;

// ---------------------------------------------------------------- hero art
const heroSvg = `
<svg viewBox="0 0 560 440" role="img" aria-labelledby="edm-svg-title edm-svg-desc">
  <title id="edm-svg-title">Entity relationship diagram generated from live database metadata</title>
  <desc id="edm-svg-desc">Customer, Orders, Product, and Order Item entities linked by primary and foreign keys with one-to-many cardinality.</desc>
  <defs>
    <linearGradient id="edm-head-blue" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1d4ed8"/><stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <linearGradient id="edm-head-purple" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6d28d9"/><stop offset="100%" stop-color="#a78bfa"/>
    </linearGradient>
    <linearGradient id="edm-head-green" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#047857"/><stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <linearGradient id="edm-head-amber" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#b45309"/><stop offset="100%" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>

  <!-- grid -->
  <g opacity=".28">
    <path d="M0 55H560M0 110H560M0 165H560M0 220H560M0 275H560M0 330H560M0 385H560" stroke="var(--pa-wb-006)" stroke-width="1"/>
    <path d="M55 0V440M110 0V440M165 0V440M220 0V440M275 0V440M330 0V440M385 0V440M440 0V440M495 0V440" stroke="var(--pa-wb-006)" stroke-width="1"/>
  </g>

  <!-- relationships -->
  <g fill="none" stroke="var(--pa-at-blue)" stroke-width="1.8" stroke-linecap="round">
    <path d="M236 92H322"/>
    <path d="M352 186V244"/>
    <path d="M236 330H322"/>
  </g>
  <!-- crow's feet -->
  <g fill="none" stroke="var(--pa-at-blue)" stroke-width="1.8" stroke-linecap="round">
    <path d="M322 86l10 6-10 6M322 86l10 6M322 98l10-6"/>
    <path d="M346 244l6 10 6-10M346 244l6 10M358 244l-6 10"/>
    <path d="M322 324l10 6-10 6M322 324l10 6M322 336l10-6"/>
  </g>
  <g fill="var(--pa-t-dim)" font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="9" font-weight="700" letter-spacing=".06em">
    <text x="262" y="82" text-anchor="middle">1 : N</text>
    <text x="365" y="220">1 : N</text>
    <text x="262" y="320" text-anchor="middle">1 : N</text>
  </g>

  <!-- CUSTOMER -->
  <g>
    <rect x="16" y="30" width="220" height="128" rx="12" style="fill:var(--pa-surface);stroke:var(--pa-wd-008)"/>
    <path d="M16 42a12 12 0 0 1 12-12h196a12 12 0 0 1 12 12v18H16z" fill="url(#edm-head-blue)"/>
    <text x="30" y="53" fill="#fff" font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="11" font-weight="800" letter-spacing=".04em">CUSTOMER</text>
    <circle cx="214" cy="47" r="6" fill="rgba(255,255,255,.22)"/>
    <text x="214" y="50" text-anchor="middle" fill="#fff" font-family="Inter" font-size="7" font-weight="800">C</text>
    <g font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="9.5" fill="var(--pa-t-muted)">
      <text x="30" y="72"><tspan fill="var(--pa-at-amber)" font-weight="800">PK</tspan>  customer_id</text>
      <text x="30" y="90">name</text>
      <text x="30" y="108">email</text>
      <text x="30" y="126">segment</text>
      <text x="30" y="144">created_at</text>
    </g>
  </g>

  <!-- ORDERS -->
  <g>
    <rect x="324" y="30" width="220" height="156" rx="12" style="fill:var(--pa-surface);stroke:var(--pa-wd-008)"/>
    <path d="M324 42a12 12 0 0 1 12-12h196a12 12 0 0 1 12 12v18H324z" fill="url(#edm-head-purple)"/>
    <text x="338" y="53" fill="#fff" font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="11" font-weight="800" letter-spacing=".04em">ORDERS</text>
    <circle cx="522" cy="47" r="6" fill="rgba(255,255,255,.22)"/>
    <text x="522" y="50" text-anchor="middle" fill="#fff" font-family="Inter" font-size="7" font-weight="800">O</text>
    <g font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="9.5" fill="var(--pa-t-muted)">
      <text x="338" y="72"><tspan fill="var(--pa-at-amber)" font-weight="800">PK</tspan>  order_id</text>
      <text x="338" y="90"><tspan fill="var(--pa-at-blue)" font-weight="800">FK</tspan>  customer_id</text>
      <text x="338" y="108">order_date</text>
      <text x="338" y="126">status</text>
      <text x="338" y="144">total_amount</text>
      <text x="338" y="162">currency</text>
    </g>
  </g>

  <!-- PRODUCT -->
  <g>
    <rect x="16" y="266" width="220" height="128" rx="12" style="fill:var(--pa-surface);stroke:var(--pa-wd-008)"/>
    <path d="M16 278a12 12 0 0 1 12-12h196a12 12 0 0 1 12 12v18H16z" fill="url(#edm-head-green)"/>
    <text x="30" y="289" fill="#fff" font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="11" font-weight="800" letter-spacing=".04em">PRODUCT</text>
    <circle cx="214" cy="283" r="6" fill="rgba(255,255,255,.22)"/>
    <text x="214" y="286" text-anchor="middle" fill="#fff" font-family="Inter" font-size="7" font-weight="800">P</text>
    <g font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="9.5" fill="var(--pa-t-muted)">
      <text x="30" y="308"><tspan fill="var(--pa-at-amber)" font-weight="800">PK</tspan>  product_id</text>
      <text x="30" y="326">sku</text>
      <text x="30" y="344">name</text>
      <text x="30" y="362">category</text>
      <text x="30" y="380">list_price</text>
    </g>
  </g>

  <!-- ORDER_ITEM -->
  <g>
    <rect x="324" y="266" width="220" height="156" rx="12" style="fill:var(--pa-surface);stroke:var(--pa-wd-008)"/>
    <path d="M324 278a12 12 0 0 1 12-12h196a12 12 0 0 1 12 12v18H324z" fill="url(#edm-head-amber)"/>
    <text x="338" y="289" fill="#fff" font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="11" font-weight="800" letter-spacing=".04em">ORDER_ITEM</text>
    <circle cx="522" cy="283" r="6" fill="rgba(255,255,255,.22)"/>
    <text x="522" y="286" text-anchor="middle" fill="#fff" font-family="Inter" font-size="7" font-weight="800">I</text>
    <g font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif" font-size="9.5" fill="var(--pa-t-muted)">
      <text x="338" y="308"><tspan fill="var(--pa-at-amber)" font-weight="800">PK</tspan>  order_item_id</text>
      <text x="338" y="326"><tspan fill="var(--pa-at-blue)" font-weight="800">FK</tspan>  order_id</text>
      <text x="338" y="344"><tspan fill="var(--pa-at-blue)" font-weight="800">FK</tspan>  product_id</text>
      <text x="338" y="362">quantity</text>
      <text x="338" y="380">unit_price</text>
      <text x="338" y="398">discount</text>
    </g>
  </g>

  <!-- footer badges -->
  <g font-family="Inter,-apple-system,BlinkMacSystemFont,sans-serif">
    <rect x="16" y="410" width="150" height="20" rx="10" style="fill:var(--pa-wb-004);stroke:var(--pa-wd-006)"/>
    <circle cx="30" cy="420" r="3.5" fill="var(--pa-at-green-3)"/>
    <text x="40" y="423" font-size="8.5" font-weight="700" fill="var(--pa-t-muted)">Model synced · 4 sources</text>
    <rect x="176" y="410" width="150" height="20" rx="10" style="fill:var(--pa-wb-004);stroke:var(--pa-wd-006)"/>
    <circle cx="190" cy="420" r="3.5" fill="var(--pa-at-blue)"/>
    <text x="200" y="423" font-size="8.5" font-weight="700" fill="var(--pa-t-muted)">FK integrity · 0 orphans</text>
    <rect x="336" y="410" width="208" height="20" rx="10" style="fill:var(--pa-wb-004);stroke:var(--pa-wd-006)"/>
    <circle cx="350" cy="420" r="3.5" fill="var(--pa-at-purple)"/>
    <text x="360" y="423" font-size="8.5" font-weight="700" fill="var(--pa-t-muted)">Drift check · no breaking change</text>
  </g>
</svg>`;

// ---------------------------------------------------------------- main
const main = `
<section class="hero hero--service" id="hero">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-content">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/products/">4DAlert</a><span aria-hidden="true">/</span>
          <span>Enterprise Data Modeling</span>
        </nav>
        <div class="hero-badge" role="text" aria-label="4DAlert module">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--pa-at-blue)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
          4DAlert module &middot; Data modeling
        </div>
        <h1>Enterprise Data Modeling &amp; <span>ER Diagrams</span></h1>
        <p class="hero-subtitle"><strong>4DAlert</strong> turns live database metadata into accurate, versioned entity-relationship diagrams. Connect Snowflake, Databricks, SQL Server, Oracle, PostgreSQL, SAP, and 100+ sources; reverse-engineer schemas; map keys and cardinality; and catch model drift before a change reaches production. No manual drawing and no stale diagram files.</p>
        <div class="hero-btns">
          <a href="/book-meeting/" class="btn-primary">Book a 4DAlert demo &rarr;</a>
          <a href="#how-it-works" class="btn-secondary">See how it works</a>
        </div>
        <div class="hero-stats" role="list" aria-label="Data modeling capabilities">
          <div class="hero-stat" role="listitem"><h3>100<span>+</span></h3><p>Source platforms</p></div>
          <div class="hero-stat" role="listitem"><h3>Auto</h3><p>ER diagram generation</p></div>
          <div class="hero-stat" role="listitem"><h3>1:N</h3><p>Cardinality mapping</p></div>
          <div class="hero-stat" role="listitem"><h3>CI/CD</h3><p>Model drift gates</p></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="edm-hero-visual">
          <div class="edm-frame">
            <span class="edm-live">Live metadata</span>
            ${heroSvg}
          </div>
          <div class="edm-caption">
            <span><strong>Generated from production metadata</strong> &middot; logical and physical layers linked</span>
            <span>Interactive ER diagram</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="snapshot" aria-label="Product overview">
  <div class="container">
    <div class="aeo-quick">
      <div class="quick-answer">
        <h2 id="snapshot-title">What is 4DAlert's enterprise data modeling and ER diagram feature?</h2>
        <p>4DAlert's data modeling module reads metadata from your live databases, warehouses, and modeling projects and turns it into a governed entity model with interactive entity-relationship (ER) diagrams. It captures entities, attributes, primary and foreign keys, cardinality, constraints, and naming standards; compares logical and physical models across environments; and flags drift, orphaned keys, and undocumented changes. Models can be reviewed, versioned, and exported as SQL DDL or diagram files, and the same metadata feeds schema CI/CD and the Ask4D assistant.</p>
      </div>
    </div>
    <div class="key-facts">
      <ul>
        <li><strong>Automatic:</strong> reverse-engineers existing schemas, so the diagram matches production.</li>
        <li><strong>Two layers:</strong> logical business entities and physical tables stay linked.</li>
        <li><strong>Governed:</strong> naming standards, owners, glossary terms, and review history.</li>
        <li><strong>Continuous:</strong> model drift is detected on every metadata refresh, not once a year.</li>
      </ul>
    </div>
    <div class="comparison-table-wrap">
      <table class="comparison-table">
        <thead><tr><th scope="col">Model layer</th><th scope="col">What it captures</th><th scope="col">What 4DAlert produces</th></tr></thead>
        <tbody>
          <tr><th scope="row" class="feature-col">Conceptual</th><td data-label="What it captures">Business entities and relationships</td><td data-label="What 4DAlert produces">Entity map for stewards and architects</td></tr>
          <tr><th scope="row" class="feature-col">Logical</th><td data-label="What it captures">Attributes, keys, cardinality, business rules</td><td data-label="What 4DAlert produces">Normalized model with definitions and owners</td></tr>
          <tr><th scope="row" class="feature-col">Physical</th><td data-label="What it captures">Tables, columns, types, indexes, constraints</td><td data-label="What 4DAlert produces">Live schema model synced from each environment</td></tr>
          <tr><th scope="row" class="feature-col">Change</th><td data-label="What it captures">Version history and environment differences</td><td data-label="What 4DAlert produces">Model diff, drift alerts, and review record</td></tr>
        </tbody>
      </table>
    </div>
    <p class="page-updated">Last updated: <time datetime="${UPDATED}">December 2, 2026</time> &middot; <a href="/editorial-policy/">How we research and review</a></p>
  </div>
</section>

<section class="edm-section bg-light" id="why" aria-label="Why data models go stale">
  <div class="container">
    <div class="text-center">
      <span class="section-label">The problem</span>
      <h2>Why do enterprise data models go stale?</h2>
      <p class="section-subtitle mx-auto">Most organizations have a data model. Few have one that still matches production. The gap is rarely a modeling skill problem &mdash; it is a maintenance and ownership problem.</p>
    </div>
    <div class="edm-problem-grid">
      <article class="edm-problem">
        <span class="n">01</span>
        <h3>The diagram lives in a different tool</h3>
        <p>Architecture is drawn in Visio, Lucidchart, or a legacy repository, while engineers change tables in the warehouse. The two are updated by different people on different schedules, so the picture drifts from the schema.</p>
      </article>
      <article class="edm-problem">
        <span class="n">02</span>
        <h3>Nobody sees the breaking change</h3>
        <p>A column is renamed, a foreign key is dropped, or a type changes. The ER diagram still shows the old structure, so impact analysis starts from a document that is already wrong.</p>
      </article>
      <article class="edm-problem">
        <span class="n">03</span>
        <h3>Ownership is implicit</h3>
        <p>Entities have no named owner and no glossary link, so questions about a table route to whoever remembers it. Governance becomes a review meeting instead of a property of the model.</p>
      </article>
    </div>
    <p class="edm-lede" style="margin:28px auto 0;text-align:center">The result is the <a href="/blog/data-modeling-crisis/" style="color:var(--pa-at-blue);text-decoration:underline">data modeling crisis</a>: teams have more models, more dashboards, and less agreement about what the data means. 4DAlert closes the gap by making the model a live artifact of the metadata layer.</p>
  </div>
</section>

<section class="edm-section" id="capabilities" aria-label="Data modeling capabilities">
  <div class="container">
    <div class="text-center">
      <span class="section-label">Capabilities</span>
      <h2>What can you do with 4DAlert data modeling?</h2>
      <p class="section-subtitle mx-auto">Everything needed to keep an enterprise ER model accurate, reviewable, and useful to both engineers and business stakeholders.</p>
    </div>
    <div class="services-grid" role="list">

      <article class="service-card" role="listitem">
        <div class="service-icon icon-blue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg></div>
        <h3>Live schema discovery</h3>
        <p>Connect a database, warehouse, or modeling project with read-only metadata access. 4DAlert reads tables, views, columns, keys, indexes, and constraints, then keeps the model current as the schema changes.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-purple" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><path d="M10 6.5h4M6.5 10v4M17.5 10v4M10 17.5h4"/></svg></div>
        <h3>Automated ER diagrams</h3>
        <p>Generate interactive entity-relationship diagrams from live metadata, then arrange entities into business domains. The diagram is generated once and refreshed continuously instead of redrawn for every review.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-green" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></div>
        <h3>Logical and physical models</h3>
        <p>Keep a logical model of business entities linked to the physical tables and columns that implement it. Renames, new keys, and type changes stay visible in both directions.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-cyan" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v6"/><circle cx="6" cy="3" r="2"/><circle cx="18" cy="21" r="2"/><circle cx="12" cy="12" r="2"/></svg></div>
        <h3>Relationship and cardinality mapping</h3>
        <p>Model one-to-one, one-to-many, and many-to-many relationships with explicit primary and foreign keys. Cardinality is part of the model, not a label added to a drawing after the fact.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-red" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></div>
        <h3>Referential integrity checks</h3>
        <p>Find orphaned foreign keys, missing parent records, duplicate keys, and cardinality violations. Findings attach to the affected entity so the owning team can fix the data or the constraint.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-amber" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg></div>
        <h3>Model drift detection</h3>
        <p>Compare the saved model with current metadata on a schedule or on every change. Added, removed, and changed objects are classified, reviewed, and blocked from promotion when they break the model.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-blue" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8M8 11h6"/></svg></div>
        <h3>Naming standards and glossary</h3>
        <p>Apply naming conventions, assign entity owners, and link entities and attributes to business glossary terms. Governance becomes a property of the model rather than a separate spreadsheet.</p>
      </article>

      <article class="service-card" role="listitem">
        <div class="service-icon icon-purple" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg></div>
        <h3>Review, versioning, and export</h3>
        <p>Save model versions, route changes through role-based review, and export SQL DDL, SVG, PNG, or PDF for architecture boards and audit evidence. The same diff can gate a deployment.</p>
      </article>

    </div>
  </div>
</section>

<section class="edm-section bg-white" id="how-it-works" aria-label="How 4DAlert data modeling works">
  <div class="container">
    <div class="text-center">
      <span class="section-label">How it works</span>
      <h2>From live metadata to a governed ER model in four steps</h2>
      <p class="section-subtitle mx-auto">Most teams generate a first diagram in a single working session, then spend the next one to three weeks curating the logical model and review workflow.</p>
    </div>
    <div class="edm-steps">
      <article class="edm-step">
        <h3>Connect the source</h3>
        <p>Add a database, warehouse, or modeling project with read-only metadata access. 4DAlert supports 100+ platforms, including Snowflake, Databricks, Oracle, SQL Server, PostgreSQL, and SAP.</p>
      </article>
      <article class="edm-step">
        <h3>Reverse-engineer the schema</h3>
        <p>4DAlert reads tables, views, columns, primary and foreign keys, indexes, and constraints, then generates an interactive ER diagram from the live metadata.</p>
      </article>
      <article class="edm-step">
        <h3>Curate the logical model</h3>
        <p>Group physical tables into business entities, name relationships, set cardinality, add definitions and owners, and link entities to glossary terms.</p>
      </article>
      <article class="edm-step">
        <h3>Govern and monitor</h3>
        <p>Save a version, compare environments, route changes for review, and use model diff and referential integrity checks as CI/CD gates.</p>
      </article>
    </div>
  </div>
</section>

<section class="edm-section" id="outcomes" aria-label="Business outcomes">
  <div class="container">
    <div class="edm-split">
      <div>
        <span class="section-label">Why it matters</span>
        <h2>One model that engineers, stewards, and AI can trust</h2>
        <p>An ER diagram is only useful if it is the same model everyone else uses. 4DAlert makes the model part of the metadata and change workflow, so the structure you review is the structure that runs.</p>
        <p>That shared model feeds reconciliation rules, MDM match logic, schema CI/CD, and the Ask4D assistant. When a business user asks how Customer relates to Orders, the answer comes from the governed model rather than a stale document or a guess.</p>
        <p>Read how semantic inconsistency compounds in our <a href="/blog/data-modeling-crisis/">data modeling crisis analysis</a>, or see how model comparison fits into <a href="/blog/schema-compare-guide/">schema compare and change control</a>.</p>
        <p>Modeling conventions follow <a href="https://www.dama.org/cpages/body-of-knowledge">DAMA-DMBOK</a> guidance for data modeling and metadata management, <a href="https://www.iso.org/committee/45352.html">ISO/IEC 11179</a> metadata registry and naming principles, and AICPA SOC 2 controls for access and change evidence. See <a href="/editorial-policy/">how we research and review</a>.</p>
      </div>
      <ul class="edm-checklist">
        <li><strong>Architects</strong> get a live map of entities, keys, and relationships across environments.</li>
        <li><strong>Analytics engineers</strong> see how warehouse tables implement business entities before changing a dbt model.</li>
        <li><strong>Data stewards</strong> assign owners and glossary terms, and keep an approved model as audit evidence.</li>
        <li><strong>Platform teams</strong> gate schema changes on model diff and referential integrity checks.</li>
        <li><strong>AI and BI teams</strong> resolve entity and relationship questions against the same governed definitions.</li>
      </ul>
    </div>
  </div>
</section>

<section class="edm-section bg-light" id="compare" aria-label="How 4DAlert compares">
  <div class="container">
    <div class="text-center">
      <span class="section-label">Comparison</span>
      <h2>How does 4DAlert compare to diagram and modeling tools?</h2>
      <p class="section-subtitle mx-auto">Diagram-first tools are good at drawing. Legacy suites are deep repositories. 4DAlert is built for teams that need the model to stay true as schemas change.</p>
    </div>
    <div class="comparison-table-wrap">
      <table class="comparison-table">
        <thead>
          <tr><th scope="col">Capability</th><th scope="col">4DAlert</th><th scope="col">Diagram-only tools</th><th scope="col">Legacy modeling suites</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row" class="feature-col">Reads live metadata</th><td data-label="4DAlert">Yes, 100+ sources</td><td data-label="Diagram-only tools">Manual import or drawing</td><td data-label="Legacy modeling suites">Yes, with connector setup</td></tr>
          <tr><th scope="row" class="feature-col">Generates ER diagrams</th><td data-label="4DAlert">Automatic and refreshable</td><td data-label="Diagram-only tools">Manual layout</td><td data-label="Legacy modeling suites">Yes</td></tr>
          <tr><th scope="row" class="feature-col">Logical + physical linkage</th><td data-label="4DAlert">Built in</td><td data-label="Diagram-only tools">Limited</td><td data-label="Legacy modeling suites">Yes, repository-based</td></tr>
          <tr><th scope="row" class="feature-col">Cross-environment diff</th><td data-label="4DAlert">Model and schema diff</td><td data-label="Diagram-only tools">Not native</td><td data-label="Legacy modeling suites">Yes</td></tr>
          <tr><th scope="row" class="feature-col">Referential integrity checks</th><td data-label="4DAlert">Continuous</td><td data-label="Diagram-only tools">Not native</td><td data-label="Legacy modeling suites">Rule-based</td></tr>
          <tr><th scope="row" class="feature-col">Glossary and ownership</th><td data-label="4DAlert">Linked to entities</td><td data-label="Diagram-only tools">Free text</td><td data-label="Legacy modeling suites">Yes</td></tr>
          <tr><th scope="row" class="feature-col">CI/CD change gates</th><td data-label="4DAlert">Native</td><td data-label="Diagram-only tools">No</td><td data-label="Legacy modeling suites">Add-on or custom</td></tr>
          <tr><th scope="row" class="feature-col">Time to first model</th><td data-label="4DAlert">Hours to days</td><td data-label="Diagram-only tools">Hours, but manual</td><td data-label="Legacy modeling suites">Weeks to months</td></tr>
        </tbody>
      </table>
    </div>
    <div class="edm-note"><strong>When 4DAlert is not the right fit:</strong> if you need a single diagram for a design document and nothing else, a free diagramming tool is enough. 4DAlert is for organizations that need the model to stay accurate across multiple databases, environments, and release cycles.</div>
  </div>
</section>

<section class="edm-section" id="platforms" aria-label="Supported platforms">
  <div class="container">
    <div class="text-center">
      <span class="section-label">Coverage</span>
      <h2>Which platforms can 4DAlert model?</h2>
      <p class="section-subtitle mx-auto">Connect cloud warehouses, on-premises databases, and supported modeling projects without moving your data.</p>
    </div>
    <div class="edm-platforms" role="list" aria-label="Supported data platforms">
      <span class="edm-platform" role="listitem">Snowflake</span>
      <span class="edm-platform" role="listitem">Databricks</span>
      <span class="edm-platform" role="listitem">BigQuery</span>
      <span class="edm-platform" role="listitem">Redshift</span>
      <span class="edm-platform" role="listitem">Azure Synapse</span>
      <span class="edm-platform" role="listitem">Microsoft Fabric</span>
      <span class="edm-platform" role="listitem">Oracle</span>
      <span class="edm-platform" role="listitem">SQL Server</span>
      <span class="edm-platform" role="listitem">PostgreSQL</span>
      <span class="edm-platform" role="listitem">MySQL</span>
      <span class="edm-platform" role="listitem">SAP</span>
      <span class="edm-platform" role="listitem">Athena</span>
      <span class="edm-platform" role="listitem">Vertica</span>
      <span class="edm-platform" role="listitem">100+ connectors</span>
    </div>
    <p class="edm-lede" style="margin:24px auto 0;text-align:center">Deployment options include SaaS, customer VPC on AWS, Google Cloud, or Azure, and on-premises. Metadata stays inside your security perimeter, and you choose the region where it is stored.</p>
  </div>
</section>

<section class="edm-section bg-white" id="faq" aria-label="Frequently asked questions">
  <div class="container">
    <div class="text-center">
      <span class="section-label">Answers</span>
      <h2>Frequently asked questions about data modeling and ER&nbsp;diagrams</h2>
    </div>
    <div class="pa-faq-list">
      ${faqs
        .map(
          ([q, a], i) => `<details class="pa-faq-item"${i === 0 ? ' open' : ''}>
        <summary><span class="pa-faq-q">${q}</span><span class="pa-faq-icon" aria-hidden="true"></span></summary>
        <div class="pa-faq-a"><p>${a}</p></div>
      </details>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="res" aria-label="Guides and resources">
  <div class="container">
    <div class="text-center">
      <span class="section-label">Go deeper</span>
      <h2>Data modeling and schema change resources</h2>
      <p class="res-sub">Practical guides from the Performalytic data engineering team.</p>
    </div>
    <div class="res-grid">
      <a class="res-card" href="/blog/data-modeling-crisis/"><span class="res-kicker">Guide</span><h3>The Data Modeling Crisis: Why 89% of Teams Struggle with Semantics</h3><p>Why semantic inconsistency breaks analytics, and how conformed models and a semantic layer fix it.</p></a>
      <a class="res-card" href="/blog/schema-compare-guide/"><span class="res-kicker">Guide</span><h3>Schema Compare Guide: Catch Breaking Changes</h3><p>How to compare schemas across environments, classify breaking changes, and add comparison to CI/CD.</p></a>
      <a class="res-card" href="/blog/schema-drift/"><span class="res-kicker">Guide</span><h3>What Is Schema Drift? Causes, Detection, and Prevention</h3><p>Why production schemas drift from source control, and how to detect and prevent it.</p></a>
      <a class="res-card" href="/knowledge/data-architecture-engineering/"><span class="res-kicker">Knowledge hub</span><h3>Data Architecture &amp; Engineering</h3><p>Design scalable data platforms, pipelines, and models that resist drift.</p></a>
      <a class="res-card" href="/knowledge/master-data-management/"><span class="res-kicker">Knowledge hub</span><h3>Master Data Management</h3><p>Entities, golden records, survivorship, and the governance model behind trusted master data.</p></a>
      <a class="res-card" href="/products/"><span class="res-kicker">Product</span><h3>4DAlert Product Overview</h3><p>See how data modeling fits with reconciliation, quality, MDM, schema CI/CD, and Ask4D.</p></a>
    </div>
  </div>
</section>

<section class="edm-cta" id="contact" aria-label="Book a demo">
  <div class="container text-center">
    <span class="section-label">See your own schema</span>
    <h2>Bring one database. Leave with an ER diagram.</h2>
    <p>In a 30-minute working session, we connect a source, generate the model, and show you the drift and integrity checks on your own metadata.</p>
    <div class="edm-cta-actions">
      <a href="/book-meeting/" class="btn-primary">Book a 4DAlert demo &rarr;</a>
      <a href="/products/" class="btn-secondary">Explore all 4DAlert modules</a>
    </div>
    <p class="edm-cta-meta">No data migration. Read-only metadata access. VPC and on-premises available.</p>
  </div>
</section>`;

// ---------------------------------------------------------------- assemble
const bodyStart = base.indexOf('<body>');
const mainStart = base.indexOf('<main id="main-content">');
const mainEnd = base.indexOf('</main>') + '</main>'.length;

if (bodyStart === -1 || mainStart === -1 || mainEnd === -1) {
  throw new Error('Could not find body/main boundaries in the base template.');
}

const header = base.slice(bodyStart, mainStart);
const tail = base.slice(mainEnd);

const html =
  head +
  '</head>' +
  header +
  '<main id="main-content">' +
  main +
  tail;

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT, html);
console.log('wrote', path.relative(ROOT, OUT), `(${html.length} bytes)`);
