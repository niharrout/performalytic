'use strict';
/**
 * AEO expansion pass.
 *
 * 1. Gives priority pages a standalone answer, 3-5 liftable key facts, a
 *    reference table, and named standards with outbound sources.
 * 2. Adds Service schema to the four service pages.
 * 3. Enriches the 4DAlert SoftwareApplication and the Organization offer
 *    catalog so product and service capabilities are machine-readable.
 *
 * Idempotent: the reference block is wrapped in markers and replaced.
 *
 * Usage: node scripts/33-aeo-expansion.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TODAY = '2026-12-01';
const TODAY_LABEL = 'December 1, 2026';

const sources = {
  data: 'Assessed against <a href="https://dama.org/learning-resources/dama-data-management-body-of-knowledge-dmbok/" target="_blank" rel="noopener noreferrer">DAMA-DMBOK</a> and <a href="https://www.iso.org/standard/35751.html" target="_blank" rel="noopener noreferrer">ISO/IEC 25012</a> data quality guidance.',
  ai: 'Assessed against the <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer">NIST AI Risk Management Framework</a> and <a href="https://www.iso.org/standard/81230.html" target="_blank" rel="noopener noreferrer">ISO/IEC 42001</a>.',
  security: 'Controls are described against <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">the NIST Cybersecurity Framework</a> and <a href="https://owasp.org/www-project-application-security-verification-standard/" target="_blank" rel="noopener noreferrer">OWASP ASVS</a>.',
  healthcare: 'Regulatory context follows <a href="https://www.hhs.gov/hipaa/index.html" target="_blank" rel="noopener noreferrer">HIPAA</a> and <a href="https://www.sec.gov/spotlight/sarbanes-oxley.htm" target="_blank" rel="noopener noreferrer">SOX</a> reporting expectations.',
  cloud: 'Platform guidance is checked against <a href="https://www.nist.gov/cyberframework" target="_blank" rel="noopener noreferrer">the NIST Cybersecurity Framework</a> and <a href="https://www.iso.org/standard/43757.html" target="_blank" rel="noopener noreferrer">ISO/IEC 27017</a> cloud controls.',
  devops: 'Practices are aligned with the <a href="https://csrc.nist.gov/Projects/ssdf" target="_blank" rel="noopener noreferrer">NIST Secure Software Development Framework</a> and <a href="https://owasp.org/www-project-application-security-verification-standard/" target="_blank" rel="noopener noreferrer">OWASP ASVS</a>.'
};

const pages = [
  {
    url: '/',
    answer: 'Performalytic is an enterprise data analytics, AI, and DevOps consulting firm headquartered in Chicago, with a global delivery center in Bhubaneswar, India. It helps organizations turn data into a competitive advantage through data strategy, business intelligence, production AI, master data management, and application development, and it builds 4DAlert, an AI-powered data management platform for reconciliation, data quality, MDM, schema compare, and CI/CD for data.',
    facts: [
      'Headquartered at 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, with a delivery center in Bhubaneswar, India.',
      'Founded in 2018; 800+ data professionals serving 500+ enterprise clients.',
      'Four service lines: Enterprise Solution Development, Advanced Analytics & AI, BI Integration, and Application Development & System Integration.',
      'Builds 4DAlert, a platform for automated reconciliation, data quality, MDM, schema compare, and CI/CD for data.',
      'Delivery models include onshore, nearshore, and offshore teams across the United States, India, and worldwide.'
    ],
    table: {
      title: 'What Performalytic offers',
      headers: ['Business need', 'Service or product', 'What you get'],
      rows: [
        ['Data strategy and architecture', 'Enterprise Solution Development', 'A governed platform roadmap, target architecture, and MDM operating model.'],
        ['Trusted reporting and analytics', 'BI Integration', 'Semantic models, governed metrics, and dashboards people actually use.'],
        ['AI in production', 'Advanced Analytics & AI', 'RAG systems, AI agents, MLOps, and responsible AI guardrails.'],
        ['Custom applications and integration', 'Application Development & System Integration', 'Custom software, APIs, CI/CD automation, and system integration.'],
        ['Cross-system data trust', '4DAlert', 'Continuous reconciliation, data quality, MDM, schema compare, and CI/CD for data.']
      ]
    },
    questions: [
      ['What does Performalytic do?', 'Performalytic combines consulting and software: it designs data platforms, implements BI and AI, governs master data, and delivers 4DAlert for continuous data reconciliation, quality, and schema change management.'],
      ['Is Performalytic a consulting firm or a software company?', 'Both. The consulting practice delivers strategy, engineering, and managed delivery, while 4DAlert is the productized platform for reconciliation, quality, MDM, and CI/CD for data.'],
      ['How does an engagement start?', 'A discovery call establishes goals and constraints, a strategy session maps the approach, and a written proposal covers scope, timeline, and investment before delivery begins.']
    ],
    sources: sources.data
  },
  {
    url: '/about/',
    answer: 'Performalytic is an enterprise data analytics, AI, and DevOps consulting firm founded in 2018 and headquartered in Chicago, Illinois, with a global delivery center in Bhubaneswar, India. Its 800+ practitioners help enterprises design data platforms, implement business intelligence and AI, govern master data, and operate 4DAlert, the firm\'s AI-powered data management platform.',
    facts: [
      'Founded in 2018 and headquartered in Chicago\'s Loop at 111 W. Jackson Blvd, Suite 1700.',
      'Global delivery center in Patia, Bhubaneswar, Odisha, India.',
      '800+ data professionals and 500+ enterprise clients.',
      'Leadership includes Nihar Rout, Managing Partner & Advisor, and Abani Pattanayak, Partner & Advisor.',
      'Builds 4DAlert, an AI-powered data management platform.'
    ],
    table: {
      title: 'Performalytic at a glance',
      headers: ['Company fact', 'Detail'],
      rows: [
        ['Legal name', 'Performalytic'],
        ['Founded', '2018'],
        ['Headquarters', '111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, USA'],
        ['Global delivery center', 'Patia, Bhubaneswar, Odisha 751024, India'],
        ['Team', '800+ data professionals'],
        ['Core services', 'Enterprise solution development, analytics and AI, BI integration, application development and system integration'],
        ['Product', '4DAlert — data reconciliation, data quality, MDM, schema compare, and CI/CD for data'],
        ['Compliance posture', 'SOC 2 Type II, GDPR, and HIPAA as described on the security page']
      ]
    },
    sources: sources.data
  },
  {
    url: '/industries/',
    answer: 'Performalytic delivers industry-specific data analytics, AI, and data engineering for manufacturing, retail and e-commerce, financial services, healthcare and life sciences, insurance, technology and SaaS, energy and utilities, media, and government. Teams combine sector workflows with the 4DAlert platform to reconcile data across systems, improve quality, and put AI on governed data.',
    facts: [
      'Serves nine industries, from manufacturing and financial services to healthcare, retail, energy, and government.',
      'Combines industry data models and accelerators with the 4DAlert platform.',
      'Published results include 98% reconciliation accuracy, 60% less audit preparation time, and zero schema deployment errors.',
      'Vendor-agnostic: integrates with existing ERP, cloud, BI, and data platforms rather than replacing them.'
    ],
    table: {
      title: 'Industry data problems and where Performalytic focuses',
      headers: ['Industry', 'Common data challenge', 'Performalytic focus'],
      rows: [
        ['Financial services', 'Fragmented risk, regulatory, and reporting data across systems', 'Reconciliation, controls, regulatory reporting, and audit readiness'],
        ['Manufacturing', 'SAP and analytics platforms disagree on the same numbers', 'Source-to-report reconciliation, quality monitoring, and DataOps'],
        ['Healthcare and life sciences', 'Inconsistent patient, provider, and claims data', 'MDM, entity resolution, quality controls, and HIPAA-aware pipelines'],
        ['Retail and e-commerce', 'Duplicate customers, products, and suppliers', 'Entity resolution, demand analytics, and omnichannel reporting'],
        ['Insurance', 'Claims and underwriting data trapped in silos', 'Claims analytics, fraud detection, and customer 360'],
        ['Technology and SaaS', 'Product and revenue metrics are not trusted', 'Semantic layers, churn analytics, and product data quality'],
        ['Energy and utilities', 'Asset, grid, and outage data are hard to reconcile', 'Predictive maintenance, load forecasting, and asset data quality'],
        ['Media and entertainment', 'Audience and attribution data are fragmented', 'Audience insights, recommendations, and revenue attribution'],
        ['Government and public sector', 'Legacy silos and inconsistent citizen data', 'Data integration, governance, and master data management']
      ]
    },
    sources: sources.healthcare
  },
  {
    url: '/technologies/',
    answer: 'Performalytic is technology-agnostic. Its teams design and deliver data platforms on Snowflake, Databricks, Microsoft Fabric, BigQuery, AWS, Azure, and SAP; BI on Power BI, Tableau, Looker, and SAP Analytics Cloud; AI with Python, vector databases, and LLM frameworks; and DevOps with CI/CD, infrastructure as code, and observability. The 4DAlert platform connects to 100+ data sources.',
    facts: [
      'Works across 50+ platforms and tools, with no single-vendor commitment.',
      'Cloud platforms: AWS, Microsoft Azure, and Google Cloud.',
      'Data platforms: Snowflake, Databricks, Microsoft Fabric, BigQuery, and SAP.',
      'BI and analytics: Power BI, Tableau, Looker, and SAP Analytics Cloud.',
      '4DAlert provides 100+ pre-built connectors to databases, warehouses, and analytics platforms.'
    ],
    table: {
      title: 'Technology layers and what Performalytic delivers',
      headers: ['Layer', 'Platforms and tools', 'What we deliver'],
      rows: [
        ['Cloud', 'AWS, Azure, Google Cloud, Oracle Cloud', 'Landing zones, security, cost control, and migration'],
        ['Data platforms', 'Snowflake, Databricks, Microsoft Fabric, BigQuery, SAP BW/4HANA', 'Lakehouse and warehouse architecture, modeling, and performance'],
        ['Business intelligence', 'Power BI, Tableau, Looker, SAP Analytics Cloud', 'Semantic layers, governed metrics, and adoption'],
        ['AI and machine learning', 'Python, Spark, vector databases, LLM frameworks', 'RAG, AI agents, MLOps, and responsible AI'],
        ['Data engineering', 'dbt, Apache Spark, Delta Lake, ETL/ELT', 'Pipelines, contracts, quality checks, and lineage'],
        ['DevOps', 'Git, CI/CD, Terraform, Kubernetes, observability', 'Schema change automation, IaC, and release safety']
      ]
    },
    sources: sources.cloud
  },
  {
    url: '/case-studies/',
    answer: 'Performalytic case studies document production deployments rather than proofs of concept. Published engagements include 60% less audit preparation time and 40% faster reporting in financial services, 98% reconciliation accuracy across SAP, Snowflake, and 12 analytics platforms in manufacturing, and zero schema deployment errors in healthcare DataOps. Client names are withheld under NDA.',
    facts: [
      'Three published case studies across financial services, manufacturing, and healthcare.',
      'Metrics come from production deployments, not pilot environments.',
      'Manufacturing: 98% reconciliation accuracy across SAP, Snowflake, and 12 analytics platforms.',
      'Financial services: 60% less audit preparation time and 40% faster reporting cycles.',
      'Healthcare: zero schema deployment errors after automating the DataOps pipeline.'
    ],
    table: {
      title: 'Published results',
      headers: ['Case study', 'Industry', 'Measured result'],
      rows: [
        ['Financial services regulatory reporting', 'Financial services', '60% less audit preparation time; 40% faster reporting cycles'],
        ['Enterprise data reconciliation', 'Manufacturing', '98% reconciliation accuracy across SAP, Snowflake, and 12 analytics platforms'],
        ['Healthcare DataOps automation', 'Healthcare', 'Zero schema deployment errors with automated CI/CD']
      ]
    },
    sources: sources.healthcare
  },
  {
    url: '/case-studies/manufacturing-data-reconciliation/',
    answer: 'A global manufacturer was making decisions on numbers that did not agree between SAP, Snowflake, and a dozen analytics platforms. Performalytic defined critical data elements with the business, then used 4DAlert to reconcile records at the source-to-report boundary, route exceptions by domain, and replace month-end checks with continuous validation. Reconciliation accuracy reached 98% across 14 systems.',
    facts: [
      'Scope: SAP, Snowflake, and 12 analytics platforms — 14 systems in total.',
      'Checks moved from month-end batches to continuous validation.',
      'Business and finance teams defined critical data elements before configuration.',
      'Result: 98% reconciliation accuracy and a short list of owned exceptions.'
    ],
    table: {
      title: 'Before and after',
      headers: ['Area', 'Before', 'After'],
      rows: [
        ['Reconciliation cadence', 'Month-end batch checks', 'Continuous validation'],
        ['Data agreement', 'SAP, Snowflake, and analytics platforms disagreed', '98% reconciliation accuracy across 14 systems'],
        ['Exception handling', 'Breaks debated after numbers reached reporting', 'Exceptions routed by business domain with named owners'],
        ['Decision quality', 'Teams debated which report was right', 'Meetings start with one shared number']
      ]
    },
    sources: sources.healthcare
  },
  {
    url: '/case-studies/financial-services-regulatory-reporting/',
    answer: 'A financial services firm was spending weeks assembling regulatory reports from more than 25 systems. Performalytic implemented automated controls, reconciliation, and lineage across the reporting supply chain with 4DAlert, giving the controls team evidence it could trace to source. Audit preparation time fell by 60% and reporting cycles accelerated by 40%.',
    facts: [
      'Scope: 25+ source and reporting systems.',
      'Automated controls, reconciliation, and lineage across the reporting supply chain.',
      'Result: 60% less audit preparation time.',
      'Result: 40% faster reporting cycles.'
    ],
    table: {
      title: 'Results',
      headers: ['Measure', 'Outcome'],
      rows: [
        ['Audit preparation time', 'Reduced by 60%'],
        ['Reporting cycle time', 'Improved by 40%'],
        ['Evidence trail', 'Traceable from report to source system'],
        ['Controls coverage', 'Automated across 25+ systems']
      ]
    },
    sources: sources.healthcare
  },
  {
    url: '/case-studies/healthcare-dataops-automation/',
    answer: 'A healthcare organization was deploying database changes manually across environments, creating schema drift and release risk. Performalytic built a DataOps pipeline with automated schema comparison, review gates, and rollback, using 4DAlert to verify every change. The result was zero schema deployment errors and a repeatable release process the engineering team could audit.',
    facts: [
      'Problem: manual database changes and environment drift.',
      'Solution: automated schema comparison, review gates, and rollback.',
      'Result: zero schema deployment errors.',
      'Outcome: a repeatable, auditable release process.'
    ],
    table: {
      title: 'Results',
      headers: ['Measure', 'Outcome'],
      rows: [
        ['Schema deployment errors', 'Zero after automation'],
        ['Release process', 'Repeatable and auditable'],
        ['Environment consistency', 'Verified by automated schema comparison'],
        ['Rollback readiness', 'Every change ships with a tested rollback']
      ]
    },
    sources: sources.healthcare
  },
  {
    url: '/chicago/',
    answer: 'Performalytic is headquartered at 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, in the Chicago Loop. The Chicago team delivers data analytics, AI, master data management, and data reconciliation consulting on-site or hybrid across Illinois, backed by engineering capacity from a global delivery center in Bhubaneswar, India.',
    facts: [
      'Headquarters: 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604.',
      'On-site and hybrid workshops for Chicago-area clients.',
      'Focus industries: financial services, manufacturing, healthcare, and logistics.',
      'Global delivery center in Bhubaneswar provides follow-the-sun engineering capacity.'
    ],
    table: {
      title: 'Working with the Chicago team',
      headers: ['Engagement', 'Format', 'Typical timeline'],
      rows: [
        ['Discovery and data assessment', 'On-site or hybrid workshop', '1–2 weeks'],
        ['Architecture and roadmap', 'Hybrid working sessions', '2–4 weeks'],
        ['First production release', 'Embedded or remote delivery', 'Weeks, depending on system access'],
        ['Managed support', 'Remote with named leads', 'Ongoing']
      ]
    },
    sources: sources.data
  },
  {
    url: '/blog/',
    answer: 'The Performalytic blog publishes practical guides on data engineering, business intelligence, AI and machine learning, data governance, master data management, and DevOps. Articles are written by named practitioners, reviewed against the editorial policy, and focused on decisions teams can apply: comparing platforms, designing pipelines, choosing between build and buy, and keeping data trustworthy in production.',
    facts: [
      '30+ in-depth articles written by named practitioners.',
      'Topics include reconciliation, MDM, BI, RAG, AI agents, schema change, and DataOps.',
      'Every article links to a deeper knowledge-hub topic and the relevant product or service.',
      'Guides are reviewed and updated against the editorial policy.'
    ],
    table: {
      title: 'Start with the topic closest to your problem',
      headers: ['If you are working on', 'Start here', 'Why it helps'],
      rows: [
        ['Data reconciliation', '<a href="/blog/data-reconciliation-guide/">Data reconciliation guide</a>', 'Definitions, controls, and a practical implementation path.'],
        ['Data quality', '<a href="/blog/data-quality-framework/">Data quality framework</a>', 'A step-by-step model with ISO and DAMA references.'],
        ['Master data management', '<a href="/blog/what-is-master-data-management/">What is MDM?</a>', 'Golden records, matching, and implementation patterns.'],
        ['AI architecture', '<a href="/blog/enterprise-rag-architecture/">Enterprise RAG architecture</a>', 'Reference architecture and production failure modes.'],
        ['Schema change and DataOps', '<a href="/blog/database-ci-cd-pipeline/">Database CI/CD</a>', 'How to make schema changes reviewable and reversible.']
      ]
    },
    questions: [
      ['Who writes the Performalytic blog?', 'Articles are written by named Performalytic practitioners, including data engineers, data quality leads, AI architects, and governance consultants, and reviewed against the editorial policy.'],
      ['Are the guides free?', 'Yes. Every article and knowledge-hub guide is free to read without a sign-up.'],
      ['How often are articles updated?', 'Guides are reviewed at least monthly and updated when platforms, practices, or client experience change.']
    ],
    sources: sources.data
  },
  {
    url: '/knowledge/',
    answer: 'The Performalytic Knowledge Hub is a free library of practical guides on data architecture, business intelligence, AI and machine learning, data governance and quality, cloud data platforms, DataOps, and master data management. It includes 30+ in-depth guides, 30 plain-language glossary definitions, and answers to common questions, written and reviewed by named practitioners.',
    facts: [
      'Seven topic hubs covering architecture, BI, AI, governance, cloud, DataOps, and MDM.',
      '30+ in-depth guides, free and without sign-up.',
      '30 glossary definitions written in plain language.',
      'Every guide is attributed to a named practitioner and reviewed against the editorial policy.'
    ],
    table: {
      title: 'Where to start',
      headers: ['Topic', 'What you will learn', 'Start here'],
      rows: [
        ['Data Architecture & Engineering', 'Platform design, pipelines, lakehouses, and modeling', 'Data architecture guides'],
        ['Business Intelligence & Analytics', 'Semantic layers, metrics, and platform selection', 'BI guides'],
        ['AI & Machine Learning', 'RAG, AI agents, MLOps, and responsible AI', 'AI guides'],
        ['Data Governance & Quality', 'Quality frameworks, ownership, and MDM', 'Governance guides'],
        ['Cloud Data Platforms', 'Snowflake, Databricks, Fabric, and migration', 'Cloud guides'],
        ['DataOps & DevOps', 'CI/CD for data, schema compare, and reconciliation', 'DataOps guides'],
        ['Master Data Management', 'Entity resolution, golden records, and survivorship', 'MDM guides']
      ]
    },
    sources: sources.data
  },
  {
    url: '/knowledge/data-architecture-engineering/',
    answer: 'Data architecture and engineering define how data is ingested, stored, modeled, governed, and served. This hub covers the design decisions behind reliable platforms: batch and streaming pipelines, lakehouse and warehouse patterns, dimensional and semantic modeling, data contracts, and the reconciliation controls that keep source systems and reports in agreement.',
    facts: [
      'Covers ingestion, storage, modeling, governance, and serving layers.',
      'Includes lakehouse, warehouse, and data mesh patterns.',
      'Explains data contracts, lineage, and schema change management.',
      'Connects architecture choices to reconciliation and data quality outcomes.'
    ],
    sources: sources.data
  },
  {
    url: '/knowledge/data-governance-quality/',
    answer: 'Data governance and quality define who owns data, how it is protected, and how fit it is for a purpose. This hub covers quality frameworks, critical data elements, stewardship, master data management, golden records, and AI-native quality monitoring, with practical steps for building trust without slowing delivery.',
    facts: [
      'Covers ownership, policy, quality dimensions, and stewardship.',
      'Explains critical data elements, thresholds, and remediation workflows.',
      'Connects governance to MDM, entity resolution, and golden records.',
      'Includes AI-native approaches such as adaptive thresholds and anomaly detection.'
    ],
    sources: sources.data
  }
];

const standardsBySlug = {
  'knowledge/ai-machine-learning': sources.ai,
  'knowledge/business-intelligence-analytics': sources.data,
  'knowledge/cloud-data-platforms': sources.cloud,
  'knowledge/dataops-devops': sources.devops,
  'knowledge/master-data-management': sources.data
};

// Every knowledge topic gets facts and a sources line even when it already has an answer.
const knowledgeTopics = {
  'knowledge/ai-machine-learning': {
    facts: [
      'Covers RAG, AI agents, evaluation, MLOps, and responsible AI.',
      'Focuses on the data foundations that make production AI reliable.',
      'Explains retrieval, permissions, evaluation, and logging as one pipeline.',
      'Connects AI architecture to governance and measurable business outcomes.'
    ]
  },
  'knowledge/business-intelligence-analytics': {
    facts: [
      'Covers BI strategy, semantic layers, dashboards, and platform selection.',
      'Explains how to make metric definitions consistent across teams.',
      'Includes AI in BI, self-service analytics, and adoption practices.',
      'Links platform choices to governance and data quality.'
    ]
  },
  'knowledge/cloud-data-platforms': {
    facts: [
      'Compares Snowflake, Databricks, BigQuery, and Microsoft Fabric.',
      'Covers migration, cost control, and multi-cloud consistency.',
      'Explains how to evaluate workloads, concurrency, and governance.',
      'Connects platform design to reconciliation and data quality.'
    ]
  },
  'knowledge/dataops-devops': {
    facts: [
      'Covers CI/CD for data, schema compare, and database change management.',
      'Explains automated reconciliation and observability in production.',
      'Includes review gates, rollback, and drift detection.',
      'Aligns data delivery with secure software development practices.'
    ]
  },
  'knowledge/master-data-management': {
    facts: [
      'Covers entity resolution, matching, survivorship, and golden records.',
      'Explains registry, consolidation, and coexistence implementation patterns.',
      'Focuses on keeping master data clean after go-live.',
      'Connects MDM to customer 360, product 360, and AI readiness.'
    ]
  }
};

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fileFor(url) {
  if (url === '/') return path.join(ROOT, 'index.html');
  return path.join(ROOT, url.replace(/^\//, '').replace(/\/$/, ''), 'index.html');
}

function quickAnswerBlock(answer, facts) {
  const items = facts.map(f => `<li>${f}</li>`).join('\n        ');
  return `<div class="quick-answer">
      <h2>Quick answer</h2>
      <p>${answer}</p>
      <ul class="quick-answer-facts">
        ${items}
      </ul>
    </div>`;
}

function reviewLine() {
  return `<p class="page-updated">Last updated: <time datetime="${TODAY}">${TODAY_LABEL}</time> · <a href="/editorial-policy/">Editorial policy</a></p>`;
}

function referenceBlock(cfg) {
  let html = '<!-- aeo:reference:start -->\n<section class="aeo-reference" aria-label="Reference and sources">\n  <div class="container">\n';
  if (cfg.table) {
    const head = cfg.table.headers.map(h => `<th scope="col">${h}</th>`).join('');
    const rows = cfg.table.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('\n        ');
    html += `    <h2>${cfg.table.title}</h2>\n    <div class="aeo-table-wrap"><table class="aeo-table">\n      <thead><tr>${head}</tr></thead>\n      <tbody>\n        ${rows}\n      </tbody>\n    </table></div>\n`;
  }
  if (cfg.questions) {
    for (const [q, a] of cfg.questions) {
      html += `    <h2>${q}</h2>\n    <p>${a}</p>\n`;
    }
  }
  if (cfg.sources) html += `    <p class="aeo-sources">${cfg.sources}</p>\n`;
  html += '  </div>\n</section>\n<!-- aeo:reference:end -->';
  return html;
}

function replaceQuickAnswer(html, answer, facts) {
  const block = quickAnswerBlock(answer, facts);
  const re = /<div class="quick-answer">[\s\S]*?<\/div>/;
  if (re.test(html)) return html.replace(re, block);
  // Insert after the first hero section inside <main>.
  const mainIdx = html.indexOf('<main');
  if (mainIdx === -1) return html;
  const heroEnd = html.indexOf('</section>', mainIdx);
  if (heroEnd === -1) return html.replace(/<main[^>]*>/, m => `${m}\n${block}`);
  const insertAt = heroEnd + '</section>'.length;
  return html.slice(0, insertAt) + `\n\n<section class="aeo-quick" aria-label="Quick answer">\n  <div class="container">\n    ${block}\n    ${reviewLine()}\n  </div>\n</section>` + html.slice(insertAt);
}

function ensureReviewLine(html) {
  const line = reviewLine();
  const re = /<p class="page-updated">[\s\S]*?<\/p>/;
  if (re.test(html)) return html.replace(re, line);
  // Add it right after the quick-answer section when present.
  const marker = '</div>\n  </div>\n</section>';
  const idx = html.indexOf('class="quick-answer"');
  if (idx !== -1) {
    const end = html.indexOf('</section>', idx);
    if (end !== -1) {
      return html.slice(0, end) + `  ${line}\n` + html.slice(end);
    }
  }
  return html;
}

function addReference(html, cfg) {
  const block = referenceBlock(cfg);
  const start = html.indexOf('<!-- aeo:reference:start -->');
  const end = html.indexOf('<!-- aeo:reference:end -->');
  if (start !== -1 && end !== -1) {
    return html.slice(0, start) + block + html.slice(end + '<!-- aeo:reference:end -->'.length);
  }
  const mainEnd = html.lastIndexOf('</main>');
  if (mainEnd === -1) return html;
  return html.slice(0, mainEnd) + block + '\n' + html.slice(mainEnd);
}

function hasTable(html) {
  const mainIdx = html.indexOf('<main');
  const footerIdx = html.indexOf('<footer', mainIdx);
  const main = html.slice(mainIdx, footerIdx === -1 ? html.length : footerIdx);
  return /<table\b/.test(main);
}

function processPage(cfg) {
  const file = fileFor(cfg.url);
  if (!fs.existsSync(file)) { console.log('skip (missing):', cfg.url); return; }
  let html = fs.readFileSync(file, 'utf8');
  if (cfg.answer) html = replaceQuickAnswer(html, cfg.answer, cfg.facts || []);
  else if (cfg.facts) {
    // Add facts to an existing quick-answer block.
    if (/<div class="quick-answer">[\s\S]*?<\/div>/.test(html) && !/quick-answer-facts/.test(html)) {
      html = html.replace(/<\/ul>\s*<\/div>\s*(?=<p class="page-updated")/, '</ul></div>');
      html = html.replace(/<p>([\s\S]*?)<\/p>\s*<\/div>(\s*<p class="page-updated")/, (m, p, tail) => {
        const items = cfg.facts.map(f => `<li>${f}</li>`).join('\n        ');
        return `<p>${p}</p>\n      <ul class="quick-answer-facts">\n        ${items}\n      </ul>\n    </div>${tail}`;
      });
    }
  }
  html = ensureReviewLine(html);
  if (cfg.table || cfg.sources) html = addReference(html, cfg);
  fs.writeFileSync(file, html, 'utf8');
  console.log('updated:', cfg.url);
}

// ---------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------

function eachJsonLd(html, fn) {
  return html.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, open, body, close) => {
    try {
      let data = JSON.parse(body);
      const result = fn(data);
      if (!result) return m;
      return open + JSON.stringify(result) + close;
    } catch (e) {
      console.warn('  JSON-LD parse skipped:', e.message);
      return m;
    }
  });
}

const services = [
  {
    slug: 'enterprise-solution-development',
    name: 'Enterprise Solution Development',
    serviceType: 'Data strategy, data architecture, and enterprise solution development',
    description: 'Data strategy, architecture, master data management, governance, and platform modernization for enterprise data programs.'
  },
  {
    slug: 'advanced-analytics-ai',
    name: 'Advanced Analytics & AI',
    serviceType: 'Advanced analytics and artificial intelligence consulting',
    description: 'Machine learning, generative AI, RAG systems, AI agents, predictive analytics, and responsible AI delivery.'
  },
  {
    slug: 'bi-integration',
    name: 'BI Integration',
    serviceType: 'Business intelligence and analytics integration',
    description: 'Business intelligence implementation, semantic layers, governed metrics, and analytics adoption on Power BI, SAP, Snowflake, Databricks, and Microsoft Fabric.'
  },
  {
    slug: 'application-development-and-system-integration',
    name: 'Application Development & System Integration',
    serviceType: 'Application development and system integration',
    description: 'Custom application development, API integration, CI/CD automation, and system integration for enterprise data and analytics platforms.'
  }
];

function addServiceSchema() {
  for (const svc of services) {
    const file = path.join(ROOT, svc.slug, 'index.html');
    if (!fs.existsSync(file)) continue;
    let html = fs.readFileSync(file, 'utf8');
    html = eachJsonLd(html, data => {
      const nodes = Array.isArray(data) ? data : (data['@graph'] || null);
      if (!nodes) return data;
      for (const node of nodes) {
        if (node['@type'] === 'Organization' && !node['@id']) {
          node['@id'] = 'https://performalytic.com/#organization';
        }
      }
      const serviceId = `https://performalytic.com/${svc.slug}/#service`;
      const serviceNode = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': serviceId,
        name: svc.name,
        serviceType: svc.serviceType,
        description: svc.description,
        url: `https://performalytic.com/${svc.slug}/`,
        provider: { '@id': 'https://performalytic.com/#organization' },
        areaServed: ['United States', 'India', 'Worldwide'],
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: 'https://performalytic.com/contact/'
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${svc.name} capabilities`,
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: svc.serviceType } }
          ]
        }
      };
      const existing = nodes.findIndex(n => n['@type'] === 'Service');
      if (existing >= 0) {
        nodes[existing] = { ...nodes[existing], ...serviceNode };
      } else {
        nodes.push(serviceNode);
      }
      // Remove any duplicate Service nodes left by earlier passes.
      for (let i = nodes.length - 1; i >= 0; i--) {
        if (nodes[i]['@type'] === 'Service' && i !== (existing >= 0 ? existing : nodes.length - 1)) {
          if (nodes[i]['@id'] === serviceId || !nodes[i]['@id']) nodes.splice(i, 1);
        }
      }
      return data;
    });
    fs.writeFileSync(file, html, 'utf8');
    console.log('service schema:', svc.slug);
  }
}

function enrichProduct() {
  const file = path.join(ROOT, 'products', 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  const modules = [
    'Automated Data Reconciliation',
    'Data Quality & Observability',
    'Master Data Management & Entity Resolution',
    'Schema Compare & Version Control',
    'CI/CD for Data',
    'Entity Relationship Modeling',
    'Ask4D GenAI Assistant'
  ];
  html = eachJsonLd(html, data => {
    const nodes = Array.isArray(data) ? data : (data['@graph'] || null);
    if (!nodes) return data;
    for (const node of nodes) {
      if (node['@type'] !== 'SoftwareApplication') continue;
      node.applicationSubCategory = 'Data Management Platform';
      node.inLanguage = 'en';
      node.softwareRequirements = 'Web browser; cloud, on-premises, or VPC deployment';
      node.audience = {
        '@type': 'BusinessAudience',
        audienceType: 'Enterprise data, analytics, governance, and platform engineering teams'
      };
      node.hasOfferCatalog = {
        '@type': 'OfferCatalog',
        name: '4DAlert modules',
        itemListElement: modules.map(name => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name }
        }))
      };
    }
    return data;
  });
  fs.writeFileSync(file, html, 'utf8');
  console.log('product schema enriched');
}

function ensureFaqSchema(cfg) {
  if (!cfg.questions || !cfg.questions.length) return;
  const file = fileFor(cfg.url);
  let html = fs.readFileSync(file, 'utf8');
  html = eachJsonLd(html, data => {
    const nodes = Array.isArray(data) ? data : (data['@graph'] || null);
    if (!nodes) return data;
    if (nodes.some(n => n['@type'] === 'FAQPage')) return data;
    nodes.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `https://performalytic.com${cfg.url}#faq`,
      url: `https://performalytic.com${cfg.url}#faq`,
      mainEntity: cfg.questions.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    });
    return data;
  });
  fs.writeFileSync(file, html, 'utf8');
  console.log('faq schema:', cfg.url);
}

function ensureChicagoOrganization() {
  const file = path.join(ROOT, 'chicago', 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  html = eachJsonLd(html, data => {
    const nodes = Array.isArray(data) ? data : (data['@graph'] || null);
    if (!nodes) return data;
    if (!nodes.some(n => n['@type'] === 'Organization' && n['@id'])) {
      nodes.unshift({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://performalytic.com/#organization',
        name: 'Performalytic',
        url: 'https://performalytic.com/',
        logo: 'https://performalytic.com/assets/images/performalytic-logo.png',
        foundingDate: '2018',
        numberOfEmployees: 800,
        description: 'Enterprise data analytics, AI, and DevOps consulting firm headquartered in Chicago, Illinois, with a global delivery center in Bhubaneswar, India.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '111 W. Jackson Blvd, Suite 1700',
          addressLocality: 'Chicago',
          addressRegion: 'IL',
          postalCode: '60604',
          addressCountry: 'US'
        },
        sameAs: [
          'https://www.linkedin.com/company/performalytic-corp/',
          'https://twitter.com/performalytic-corp',
          'https://www.facebook.com/performalytic-corp',
          'https://www.instagram.com/performalytic-corp',
          'https://www.youtube.com/@performalytic-corp'
        ]
      });
    }
    return data;
  });
  fs.writeFileSync(file, html, 'utf8');
  console.log('chicago organization schema ensured');
}

function enrichHomeOrganization() {
  const file = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  html = eachJsonLd(html, data => {
    const nodes = Array.isArray(data) ? data : (data['@graph'] || null);
    if (!nodes) return data;
    for (const node of nodes) {
      if (node['@type'] !== 'Organization') continue;
      node.hasOfferCatalog = {
        '@type': 'OfferCatalog',
        name: 'Performalytic services',
        itemListElement: services.map(svc => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: svc.name,
            serviceType: svc.serviceType,
            url: `https://performalytic.com/${svc.slug}/`
          }
        }))
      };
    }
    return data;
  });
  fs.writeFileSync(file, html, 'utf8');
  console.log('home organization offer catalog enriched');
}

for (const cfg of pages) {
  processPage(cfg);
  ensureFaqSchema(cfg);
}
for (const [slug, cfg] of Object.entries(knowledgeTopics)) {
  processPage({ url: `/${slug}/`, facts: cfg.facts, sources: standardsBySlug[slug] });
}
addServiceSchema();
enrichProduct();
ensureChicagoOrganization();
enrichHomeOrganization();
console.log('done');
