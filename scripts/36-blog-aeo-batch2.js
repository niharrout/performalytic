'use strict';
/**
 * Second AEO pass: close the remaining citation-readiness gaps across the blog.
 * Adds key facts, reference tables, visible Q&A, and named standards where the
 * audit still reports missing checks. Idempotent via the aeo:reference markers.
 *
 * Usage: node scripts/36-blog-aeo-batch2.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const sources = {
  data: 'Assessed against <a href="https://dama.org/learning-resources/dama-data-management-body-of-knowledge-dmbok/" target="_blank" rel="noopener noreferrer">DAMA-DMBOK</a> and <a href="https://www.iso.org/standard/35751.html" target="_blank" rel="noopener noreferrer">ISO/IEC 25012</a> data quality guidance.',
  devops: 'Practices are aligned with the <a href="https://csrc.nist.gov/Projects/ssdf" target="_blank" rel="noopener noreferrer">NIST Secure Software Development Framework</a> and <a href="https://owasp.org/www-project-application-security-verification-standard/" target="_blank" rel="noopener noreferrer">OWASP ASVS</a>.'
};

const posts = [
  {
    slug: 'cross-cloud-data-reconciliation',
    facts: [
      'Cross-cloud reconciliation compares row counts, control totals, and keys across AWS, Azure, GCP, and on-prem systems.',
      'Schema drift and different refresh cadences are the most common causes of mismatch.',
      'A shared reconciliation layer avoids one-off checks for every cloud pair.',
      'Exception queues and named owners make reconciliation actionable, not just diagnostic.'
    ],
    table: {
      title: 'Cross-cloud reconciliation challenges and controls',
      headers: ['Challenge', 'Why it happens', 'Control'],
      rows: [
        ['Schema drift', 'Each platform evolves independently', 'Schema comparison in CI and contract tests'],
        ['Different refresh cadence', 'Batch, streaming, and ERP cycles differ', 'Timestamp-aware checks and watermarks'],
        ['Identity mismatch', 'Different keys and formats', 'Canonical keys and MDM matching'],
        ['Volume and cost', 'Egress and duplicate storage', 'Incremental checks and pushdown queries'],
        ['Ownership gaps', 'No single owner across clouds', 'Named data owners and exception routing']
      ]
    },
    sources: sources.data
  },
  {
    slug: 'devops-best-practices',
    facts: [
      'Version-control SQL, transformation code, and schema migrations alongside application code.',
      'Run CI tests against a production-shaped database, not only a mock.',
      'Use expand-and-contract migrations so old and new versions can run together.',
      'Add reconciliation and observability checks after deployment, not just before.'
    ],
    table: {
      title: 'DevOps practices for data teams',
      headers: ['Practice', 'Data-specific implementation', 'Failure it prevents'],
      rows: [
        ['Version control', 'Git for SQL, dbt models, and migrations', 'Untracked production changes'],
        ['CI/CD', 'Automated tests on a real database copy', 'Breaking schema changes'],
        ['Infrastructure as code', 'Terraform or equivalent for infrastructure and permissions', 'Configuration drift'],
        ['Data quality tests', 'Freshness, volume, and referential checks', 'Silent bad data'],
        ['Observability', 'Pipeline, schema, and reconciliation alerts', 'Late incident detection']
      ]
    },
    sources: sources.devops
  },
  {
    slug: 'schema-compare-guide',
    facts: [
      'Schema comparison detects added, removed, and changed columns, indexes, constraints, and data types.',
      'Comparing development to production catches manual hotfixes that never reached source control.',
      'Automated comparison belongs in CI before merge, not only at release time.',
      'A diff is only useful if it produces a reviewable, reversible migration plan.'
    ],
    table: {
      title: 'What to compare and why it matters',
      headers: ['Object', 'What to compare', 'Example risk'],
      rows: [
        ['Tables and columns', 'Names, presence, and order', 'A dropped column breaks a dashboard'],
        ['Data types', 'Length, precision, and scale', 'Decimal-to-integer conversion loses cents'],
        ['Indexes and keys', 'Uniqueness and performance', 'A missing unique index allows duplicates'],
        ['Constraints', 'Referential integrity and business rules', 'Orphaned child records'],
        ['Permissions', 'Grants and role access', 'A new table exposed to the wrong role']
      ]
    },
    sources: sources.data
  },
  {
    slug: 'data-driven-decision-making',
    answer: 'Data-driven decision making is a repeatable process for framing a decision, gathering trusted evidence, comparing options, and reviewing the outcome. It combines clear decision rights with governed metrics, analysis, and a feedback loop. The goal is not more dashboards; it is faster, more consistent decisions that can be explained and improved.',
    facts: [
      'Start with the decision and the evidence needed, not with the available dashboard.',
      'Decision rights and a named owner prevent analysis from stalling.',
      'Governed metrics keep every option comparison on the same definitions.',
      'Review outcomes to improve both the decision process and the data.'
    ],
    table: {
      title: 'A five-step decision process',
      headers: ['Step', 'Question to answer', 'Output'],
      rows: [
        ['Frame', 'What decision are we making and by when?', 'Decision statement and owner'],
        ['Evidence', 'Which metrics and data are trusted?', 'Certified metrics and data sources'],
        ['Options', 'What alternatives are realistic?', 'Scored options and trade-offs'],
        ['Decide', 'Who decides and what is the threshold?', 'Documented decision and rationale'],
        ['Review', 'Did the outcome match expectations?', 'Feedback and next action']
      ]
    }
  },
  {
    slug: 'signs-data-infrastructure-holding-back',
    answer: 'Data infrastructure is holding a team back when answers arrive too late, every new report needs engineering, the data team spends most of its time firefighting, teams disagree on the same metric, and cloud costs grow faster than insight. These are symptoms of architecture and ownership problems, not a dashboard problem. Diagnose the pipeline, semantic layer, and operating model before buying another tool.',
    facts: [
      'Slow answers and ticket queues usually point to missing self-service and a weak semantic layer.',
      'Conflicting metrics indicate definition and ownership gaps, not a visualization problem.',
      'Constant firefighting is a sign of manual releases and missing data tests.',
      'Rising cloud cost without rising usage points to ungoverned compute and storage.'
    ],
    table: {
      title: 'Warning signs and likely root causes',
      headers: ['Warning sign', 'Likely root cause', 'First fix'],
      rows: [
        ['Dashboards hours behind', 'Batch-only pipelines and no freshness SLA', 'Define freshness targets and incremental loads'],
        ['Every report needs a ticket', 'No governed self-service layer', 'Build a semantic layer and certified datasets'],
        ['Team always firefighting', 'Manual changes and no tests', 'Add CI, schema comparison, and reconciliation'],
        ['Teams disagree on metrics', 'No shared definitions or ownership', 'Assign metric owners and publish definitions'],
        ['Cloud bill outruns insight', 'Idle compute and duplicate storage', 'Add cost guardrails and lifecycle policies']
      ]
    }
  },
  {
    slug: 'ai-changing-data-quality',
    facts: [
      'Traditional tests catch nulls and duplicates but not whether data means what the business thinks it means.',
      'Context-aware quality uses relationships, definitions, and usage to judge fitness for purpose.',
      'Knowledge graphs and metadata give AI the context to detect semantic inconsistencies.',
      'AI should prioritize exceptions for humans, not silently rewrite production data.'
    ],
    table: {
      title: 'Layers of data quality',
      headers: ['Layer', 'What it checks', 'Example'],
      rows: [
        ['Column tests', 'Nulls, ranges, uniqueness', 'A customer ID is never null'],
        ['Cross-column rules', 'Valid combinations', 'Ship date is after order date'],
        ['Semantic checks', 'Meaning and definitions', 'Revenue excludes tax in every system'],
        ['Graph checks', 'Relationships across entities', 'A product belongs to one active category'],
        ['Usage checks', 'Whether the data fits the decision', 'A forecast uses the current price list']
      ]
    }
  },
  {
    slug: 'data-modeling-crisis',
    facts: [
      'The crisis is semantic: clean pipelines can still produce different answers to the same question.',
      'A semantic layer defines metrics and dimensions once and serves them consistently.',
      'Move-fast modeling works until multiple teams need the same entity.',
      'AI amplifies bad definitions because it scales whatever semantics it is given.'
    ],
    table: {
      title: 'Symptoms of a modeling problem',
      headers: ['Symptom', 'Modeling cause', 'Remedy'],
      rows: [
        ['Three revenue numbers', 'Conflicting metric definitions', 'Central semantic layer with owners'],
        ['Slow onboarding', 'Undocumented entities and relationships', 'Canonical model and data dictionary'],
        ['Duplicate pipelines', 'Teams modeling the same entity separately', 'Shared conformed dimensions'],
        ['AI answers vary', 'Unclear context and definitions', 'Governed metadata and retrieval context'],
        ['Rework after change', 'Tight coupling and no contracts', 'Data contracts and expand-contract migrations']
      ]
    }
  },
  {
    slug: 'mdm-ai-era',
    facts: [
      'MDM creates trusted, deduplicated master records for customers, products, suppliers, and other entities.',
      'AI improves matching and survivorship but does not replace stewardship and governance.',
      'Registry, consolidation, and coexistence patterns trade control against integration effort.',
      'Customer 360 and Product 360 depend on stable entity IDs, not just more data.'
    ],
    table: {
      title: 'MDM architecture patterns',
      headers: ['Pattern', 'How it works', 'Best fit'],
      rows: [
        ['Registry', 'Links source records without creating a golden copy', 'Fast visibility across domains'],
        ['Consolidation', 'Creates a golden record in a central hub', 'Reporting and analytics'],
        ['Coexistence', 'Central hub plus bidirectional updates', 'Operational systems must stay current'],
        ['AI-assisted matching', 'Probabilistic matching and clustering', 'High-volume, messy customer data'],
        ['Stewardship workflow', 'Humans review exceptions and approvals', 'Regulated or high-value entities']
      ]
    }
  },
  {
    slug: 'automated-data-reconciliation',
    table: {
      title: 'Core reconciliation checks',
      headers: ['Check', 'What it validates', 'Example'],
      rows: [
        ['Row counts', 'Completeness between source and target', 'Orders loaded equals orders extracted'],
        ['Control totals', 'Financial and volume agreement', 'Revenue total matches the ledger'],
        ['Key matching', 'Missing or extra records', 'Every customer ID exists in both systems'],
        ['Value comparison', 'Field-level accuracy', 'Prices and quantities match'],
        ['Exception routing', 'Actionable ownership', 'Mismatches assigned to a data steward']
      ]
    }
  },
  {
    slug: 'ai-agents-enterprise',
    renderFaq: true
  },
  {
    slug: 'responsible-ai-framework',
    renderFaq: true
  },
  {
    slug: 'future-of-automated-data-reconciliation',
    questions: [
      ['What will automated reconciliation look like in five years?', 'Reconciliation will be continuous and event-driven, embedded in pipelines rather than run as a periodic project. AI will triage exceptions, but control totals and key matching will remain the audit trail.'],
      ['Will AI replace reconciliation analysts?', 'No. It shifts their work toward rule design, exception review, and ownership. The analyst decides what counts as a match and which differences matter.'],
      ['What should teams automate first?', 'Start with row counts and control totals, then key matching. Add anomaly triage only after the basic checks are trusted and owned.']
    ]
  },
  {
    slug: 'agentic-ai-database-devops',
    sources: sources.devops
  },
  {
    slug: 'database-change-management',
    sources: sources.data
  },
  {
    slug: 'database-ci-cd-pipeline',
    sources: sources.devops
  },
  {
    slug: 'schema-compare-tools',
    sources: sources.data
  },
  {
    slug: 'schema-drift',
    sources: sources.data
  },
  {
    slug: 'schema-migration-best-practices',
    sources: sources.devops
  }
];

function fileFor(slug) {
  return path.join(ROOT, 'blog', slug, 'index.html');
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function factsList(facts) {
  return `<ul class="quick-answer-facts">\n        ${facts.map(f => `<li>${escapeHtml(f)}</li>`).join('\n        ')}\n      </ul>`;
}

function ensureFacts(html, facts) {
  const ul = factsList(facts);
  const quickRe = /<div class="quick-answer">([\s\S]*?)<\/div>/;
  const m = html.match(quickRe);
  if (m) {
    let inner = m[1];
    if (/<ul class="quick-answer-facts">[\s\S]*?<\/ul>/.test(inner)) {
      inner = inner.replace(/<ul class="quick-answer-facts">[\s\S]*?<\/ul>/, ul);
    } else {
      inner = inner.replace('</p>', `</p>\n      ${ul}`);
    }
    return html.replace(m[0], `<div class="quick-answer">${inner}</div>`);
  }
  // No answer box: add a compact key-facts block after the article hero.
  const mainIdx = html.indexOf('<main');
  const heroEnd = html.indexOf('</section>', mainIdx);
  const insertAt = heroEnd === -1 ? mainIdx : heroEnd + '</section>'.length;
  const block = `\n\n<section class="aeo-quick" aria-label="Key facts">\n  <div class="container">\n    <div class="quick-answer">\n      <h2>Key facts</h2>\n      ${ul}\n    </div>\n  </div>\n</section>`;
  return html.slice(0, insertAt) + block + html.slice(insertAt);
}

function ensureAnswer(html, answer, facts) {
  const p = `<p>${escapeHtml(answer)}</p>`;
  const quickRe = /<div class="quick-answer">([\s\S]*?)<\/div>/;
  const m = html.match(quickRe);
  if (m) {
    let inner = m[1];
    if (/<p[^>]*>[\s\S]*?<\/p>/.test(inner)) {
      inner = inner.replace(/<p[^>]*>[\s\S]*?<\/p>/, p);
    } else {
      inner = inner.replace(/(<h2[^>]*>[\s\S]*?<\/h2>)/, `$1\n      ${p}`);
    }
    return html.replace(m[0], `<div class="quick-answer">${inner}</div>`);
  }
  const mainIdx = html.indexOf('<main');
  const heroEnd = html.indexOf('</section>', mainIdx);
  const insertAt = heroEnd === -1 ? mainIdx : heroEnd + '</section>'.length;
  const factsHtml = facts ? `\n      ${factsList(facts)}` : '';
  const block = `\n\n<section class="aeo-quick" aria-label="Quick answer">\n  <div class="container">\n    <div class="quick-answer">\n      <h2>Quick answer</h2>\n      ${p}${factsHtml}\n    </div>\n  </div>\n</section>`;
  return html.slice(0, insertAt) + block + html.slice(insertAt);
}

function jsonLdNodes(html) {
  const out = [];
  const add = node => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node['@graph'])) node['@graph'].forEach(add);
    else out.push(node);
  };
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { [].concat(JSON.parse(m[1])).forEach(add); } catch (e) { /* ignore */ }
  }
  return out;
}

function faqFromSchema(html) {
  const faq = jsonLdNodes(html).find(n => n['@type'] === 'FAQPage');
  if (!faq || !Array.isArray(faq.mainEntity)) return [];
  return faq.mainEntity
    .map(q => [q.name, q.acceptedAnswer && q.acceptedAnswer.text])
    .filter(([q, a]) => q && a);
}

function referenceBlock(cfg, html) {
  const parts = [];
  if (cfg.table) {
    const head = cfg.table.headers.map(h => `<th scope="col">${h}</th>`).join('');
    const rows = cfg.table.rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n        ');
    parts.push(`    <h2>${cfg.table.title}</h2>\n    <div class="aeo-table-wrap"><table class="aeo-table">\n      <thead><tr>${head}</tr></thead>\n      <tbody>\n        ${rows}\n      </tbody>\n    </table></div>`);
  }
  let questions = cfg.questions || [];
  if (cfg.renderFaq && questions.length === 0) questions = faqFromSchema(html);
  if (questions.length) {
    parts.push('    <h2>Common questions</h2>');
    const qa = questions.map(([q, a]) => `      <div class="faq-item"><h3>${q}</h3><p>${a}</p></div>`).join('\n');
    parts.push(`    <div class="faq-section">\n${qa}\n    </div>`);
  }
  if (cfg.sources) parts.push(`    <p class="aeo-sources">${cfg.sources}</p>`);
  if (!parts.length) return null;
  return `<!-- aeo:reference:start -->\n<section class="aeo-reference" aria-label="Reference and sources">\n  <div class="container">\n${parts.join('\n')}\n  </div>\n</section>\n<!-- aeo:reference:end -->`;
}

for (const cfg of posts) {
  const file = fileFor(cfg.slug);
  if (!fs.existsSync(file)) { console.log('skip:', cfg.slug); continue; }
  let html = fs.readFileSync(file, 'utf8');

  if (cfg.answer) html = ensureAnswer(html, cfg.answer, cfg.facts);
  if (cfg.facts) html = ensureFacts(html, cfg.facts);

  const ref = referenceBlock(cfg, html);
  if (ref) {
    const start = html.indexOf('<!-- aeo:reference:start -->');
    const end = html.indexOf('<!-- aeo:reference:end -->');
    if (start !== -1 && end !== -1) {
      html = html.slice(0, start) + ref + html.slice(end + '<!-- aeo:reference:end -->'.length);
    } else {
      const mainEnd = html.lastIndexOf('</main>');
      if (mainEnd !== -1) html = html.slice(0, mainEnd) + ref + '\n' + html.slice(mainEnd);
    }
  }

  fs.writeFileSync(file, html, 'utf8');
  console.log('updated:', cfg.slug);
}
console.log('done');
