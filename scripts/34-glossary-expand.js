'use strict';
/**
 * Expand the Knowledge Hub glossary from 20 to 30 terms.
 * Keeps the visible <dl> and the DefinedTermSet JSON-LD in sync.
 *
 * Usage: node scripts/34-glossary-expand.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'knowledge', 'index.html');

const terms = [
  {
    name: 'Data catalog',
    description: 'An inventory of data assets that records what each dataset contains, who owns it, where it came from, and who is allowed to use it. A catalog makes data discoverable and is the starting point for lineage and governance.',
    href: '/knowledge/data-architecture-engineering/'
  },
  {
    name: 'Data mesh',
    description: 'A decentralized operating model that treats each business domain as the owner of its data products. Domains publish discoverable, governed data products instead of sending everything to one central team.',
    href: '/knowledge/data-architecture-engineering/'
  },
  {
    name: 'Data fabric',
    description: 'A metadata-driven integration layer that connects distributed data sources and exposes them as one governed virtual layer. It uses active metadata, policy, and automation rather than copying everything into a single store.',
    href: '/knowledge/data-architecture-engineering/'
  },
  {
    name: 'Data lake',
    description: 'A centralized repository that stores raw structured, semi-structured, and unstructured data at low cost. A lake is flexible, but it needs cataloging, quality controls, and a table format to stay usable for analytics and AI.',
    href: '/knowledge/data-architecture-engineering/'
  },
  {
    name: 'Data warehouse',
    description: 'A modeled repository optimized for business intelligence. Data is cleaned, conformed, and organized into facts and dimensions so governed metrics and dashboards can be served consistently.',
    href: '/knowledge/business-intelligence-analytics/'
  },
  {
    name: 'Data mart',
    description: 'A subject-specific subset of a warehouse, usually built for one team or business function. A mart narrows scope and improves performance, but it must inherit the same definitions as the warehouse to avoid new silos.',
    href: '/knowledge/business-intelligence-analytics/'
  },
  {
    name: 'Data silo',
    description: 'A dataset or system controlled by one team and poorly connected to the rest of the organization. Silos create duplicate definitions, inconsistent reporting, and manual reconciliation work.',
    href: '/knowledge/data-governance-quality/'
  },
  {
    name: 'Data profiling',
    description: 'The statistical assessment of a dataset before it is used: value distributions, null rates, uniqueness, ranges, patterns, and relationships. Profiling establishes a baseline for quality rules and anomaly detection.',
    href: '/knowledge/data-governance-quality/'
  },
  {
    name: 'Data cleansing',
    description: 'The process of correcting, standardizing, deduplicating, and enriching data so it meets defined quality rules. Cleansing fixes today\'s records; monitoring and ownership prevent the same defects from returning.',
    href: '/knowledge/data-governance-quality/'
  },
  {
    name: 'Change data capture (CDC)',
    description: 'A technique that captures row-level inserts, updates, and deletes from a source system so downstream pipelines can apply changes incrementally instead of reloading entire tables.',
    href: '/knowledge/data-architecture-engineering/'
  }
];

function main() {
  let html = fs.readFileSync(FILE, 'utf8');

  // Visible glossary: add any missing term before </dl>.
  const visibleAdds = terms
    .filter(t => !html.includes(`<dt>${t.name}</dt>`))
    .map(t => `      <div class="kh-term"><dt>${t.name}</dt><dd>${t.description} <a href="${t.href}">Go deeper &rarr;</a></dd></div>`)
    .join('\n');
  if (visibleAdds) {
    const dlEnd = html.indexOf('</dl>', html.indexOf('kh-glossary-grid'));
    if (dlEnd === -1) throw new Error('glossary list not found');
    html = html.slice(0, dlEnd) + visibleAdds + '\n    ' + html.slice(dlEnd);
    console.log('visible terms added:', terms.filter(t => !html.includes(`<dt>${t.name}</dt>`)).length || 'all present');
  }

  // JSON-LD: append missing DefinedTerm entries.
  html = html.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, open, body, close) => {
    let data;
    try { data = JSON.parse(body); } catch (e) { return m; }
    const nodes = Array.isArray(data) ? data : (data['@graph'] || []);
    const set = nodes.find(n => n['@type'] === 'DefinedTermSet');
    if (!set) return m;
    set.hasDefinedTerm = set.hasDefinedTerm || [];
    const existing = new Set(set.hasDefinedTerm.map(t => t.name));
    for (const t of terms) {
      if (!existing.has(t.name)) {
        set.hasDefinedTerm.push({
          '@type': 'DefinedTerm',
          name: t.name,
          description: t.description
        });
      }
    }
    return open + JSON.stringify(data) + close;
  });

  fs.writeFileSync(FILE, html, 'utf8');
  console.log('glossary terms:', terms.length);
}

main();
