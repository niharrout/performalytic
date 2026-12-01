'use strict';
/**
 * Citation-readiness audit.
 *
 * Scores every content page against the 9-point "extractable answer" template
 * from SEARCH_VISIBILITY_PLAN.md (W1), and reports inbound contextual links
 * for the pages we are trying to make citable.
 *
 * Usage: node scripts/audit-citation-readiness.js [--json]
 */
const fs = require('fs');
const path = require('path');
const { ROOT, walkHtml, pageUrl } = require('./lib');

const TARGETS = [
  { url: '/blog/data-reconciliation-guide/', label: 'What is data reconciliation?' },
  { url: '/blog/data-quality-framework/', label: 'What is a data quality framework?' },
  { url: '/blog/choose-right-analytics-platform/', label: 'How do you choose a BI platform?' },
  { url: '/blog/what-is-master-data-management/', label: 'What is master data management?' },
  { url: '/blog/enterprise-rag-architecture/', label: 'What is enterprise RAG architecture?' },
  { url: '/products/', label: 'How long does MDM take? / build vs buy' },
  { url: '/compare/', label: '4DAlert alternatives / comparisons' }
];

const SKIP = /^\/(_|__|assets|404|maintenance|thank-you)/;
const UTILITY = /^\/(authors|careers|cookie-policy|privacy-policy|terms-conditions|editorial-policy|security|tools|book-meeting|contact|faq|sitemap|testimonials)/;

const strip = s => s
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&[a-z]+;/g, ' ')
  .replace(/\s+/g, ' ').trim();

const words = s => (s ? s.split(/\s+/).filter(Boolean).length : 0);

function mainHtml(h) {
  const end = h.lastIndexOf('<footer');
  const body = h.indexOf('<body');
  const start = h.indexOf('</header>');
  const s = start > -1 ? start : body;
  return h.slice(s, end > s ? end : h.length);
}

const noNav = html => html.replace(/<nav[\s\S]*?<\/nav>/gi, ' ');

// Extract the <div> that contains the given marker, respecting nesting.
function balancedDiv(html, markerIndex) {
  const start = html.lastIndexOf('<div', markerIndex);
  if (start === -1 || markerIndex - start > 300) return null;
  let depth = 0;
  const re = /<(\/?)div\b/gi;
  re.lastIndex = start;
  let m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) {
      const block = html.slice(start, re.lastIndex);
      return block.length <= 8000 ? block : null;
    }
  }
  return null;
}

function internalLinks(html) {
  const out = [];
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    let u = m[1];
    if (u.startsWith('//') || u.startsWith('/assets') || u.startsWith('/llms') || u === '/') continue;
    if (!u.endsWith('/')) u = u.replace(/\.html$/, '').replace(/\/?$/, '/');
    out.push(u);
  }
  return out;
}

function jsonLd(h) {
  const out = [];
  const add = node => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node['@graph'])) node['@graph'].forEach(add);
    else out.push(node);
  };
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { [].concat(JSON.parse(m[1])).forEach(add); } catch (e) { /* reported by seo:audit */ }
  }
  return out;
}

const normalise = s => strip(s).toLowerCase().replace(/[^a-z0-9? ]+/g, ' ').replace(/\s+/g, ' ').trim();

function audit(file) {
  const h = fs.readFileSync(file, 'utf8');
  const main = mainHtml(h);
  const text = strip(main);
  const ld = jsonLd(h);
  const idMap = new Map(ld.filter(n => n && n['@id']).map(n => [n['@id'], n]));
  const article = ld.find(n => /^(Article|BlogPosting|TechArticle|NewsArticle)$/.test(n['@type']));

  const resolve = a => {
    if (!a) return null;
    if (typeof a === 'string') return idMap.get(a) || null;
    if (a['@id'] && !a.name) return idMap.get(a['@id']) || a;
    return a;
  };

  const checks = {};

  // 1. Standalone answer in the first 40-110 words.
  const hero = (main.match(/<p class="hero-description"[^>]*>([\s\S]*?)<\/p>/) || [, ''])[1];
  const quick = (main.match(/<(?:div|section) class="(?:quick-answer|tldr-box|aeo-quick)"[^>]*>([\s\S]*?<\/(?:div|section)>)/) || [, ''])[1];
  const quickParagraph = (quick.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [, quick])[1];
  const heroText = strip(hero);
  const quickText = strip(quickParagraph);
  const answerText = (words(quickText) >= 35 && words(quickText) <= 110) ? quickText : heroText;
  checks.answer = words(answerText) >= 35 && words(answerText) <= 110;

  // 2. Key-facts list: 3-6 bullets inside the answer box (or a dedicated block).
  const blocks = [];
  for (const cls of ['quick-answer', 'tldr-box', 'aeo-quick', 'key-facts', 'key-points', 'takeaways']) {
    const i = main.indexOf(`class="${cls}"`);
    if (i === -1) continue;
    const block = balancedDiv(main, i);
    if (block) blocks.push(block);
  }
  checks.facts = blocks.some(b => {
    const n = (b.match(/<li\b/g) || []).length;
    return n >= 3 && n <= 6;
  });

  // 3. Question-shaped headings (h2-h4 or a visible disclosure summary).
  const h2s = [...main.matchAll(/<(h[2-4]|summary)[^>]*>([\s\S]*?)<\/\1>/g)].map(m => strip(m[2]));
  checks.questions = h2s.filter(t => t.trim().endsWith('?')).length >= 3;

  // 4. At least one table.
  checks.table = /<table\b/.test(main);

  // 5. Named standards plus outbound sources.
  const standards = (text.match(/\b(ISO\s?\d{3,5}|ISO\/IEC\s?\d{4,5}|DAMA|DMBOK|NIST|COBIT|OWASP|W3C|RFC\s?\d+|SOC\s?2|AICPA|GDPR|HIPAA|PCI\s?DSS|SOX)\b/g) || []).length;
  const outbound = (main.match(/href="https?:\/\//g) || []).length;
  checks.standards = standards >= 2 && outbound >= 2;

  // 6. Named Person author + a modified date.
  const author = resolve(article && article.author);
  const authorOk = !!author && (
    (author['@type'] === 'Person' && !!author.name) ||
    /\/authors\/[a-z-]+\/#person/.test(author['@id'] || '')
  );
  // Product/service pages legitimately attribute to the organization.
  const orgAuthor = !article && ld.some(n => n['@type'] === 'Organization' && n['@id']);
  checks.author = (authorOk && !!(article && (article.dateModified || article.datePublished))) || orgAuthor;

  // 7. Contextual internal links, including one commercial link.
  const links = internalLinks(noNav(main));
  checks.links = links.length >= 3 && links.some(u => /^\/(products|contact|book-meeting)\//.test(u));

  // 8. FAQPage schema whose questions are actually visible on the page.
  const faq = ld.find(n => n['@type'] === 'FAQPage');
  let faqOk = false;
  if (faq && Array.isArray(faq.mainEntity)) {
    const qs = faq.mainEntity.map(q => q.name).filter(Boolean);
    const pageText = normalise(text);
    faqOk = qs.length > 0 && qs.filter(q => pageText.includes(normalise(q))).length >= Math.ceil(qs.length / 2);
  }
  checks.faq = faqOk;

  // 9. Visible review/updated line + editorial policy.
  const reviewed = /class="(?:post-meta-updated|page-updated)"[^>]*>[^<]{0,40}<time/i.test(h) ||
    /(Last (updated|reviewed)|Reviewed on)\b[^<]{0,30}<time/i.test(h);
  checks.review = reviewed && h.includes('/editorial-policy/');

  const score = Object.values(checks).filter(Boolean).length;
  return { file, url: pageUrl(file), score, checks, links };
}

const results = walkHtml(ROOT).map(audit);
const content = results.filter(r => !SKIP.test(r.url) && !UTILITY.test(r.url));
const order = ['answer', 'facts', 'questions', 'table', 'standards', 'author', 'links', 'faq', 'review'];

const ranked = content.slice().sort((a, b) => a.score - b.score || a.url.localeCompare(b.url));

console.log(`\nCitation readiness — ${content.length} content pages, 9 checks each\n`);
console.log('score  missing                                      page');
console.log('-----  -------------------------------------------  ----');
for (const r of ranked) {
  const missing = order.filter(k => !r.checks[k]).join(', ') || '—';
  console.log(`${String(r.score).padStart(5)}  ${missing.padEnd(43)}  ${r.url}`);
}

console.log('\n\nCitation targets\n');
for (const t of TARGETS) {
  const r = content.find(x => x.url === t.url);
  if (!r) { console.log(`${t.url}  NOT FOUND`); continue; }
  const missing = order.filter(k => !r.checks[k]);
  console.log(`${r.score}/9  ${t.url}  ${missing.length ? '— missing: ' + missing.join(', ') : '— complete'}`);
}

const inbound = new Map();
for (const r of results) {
  for (const u of new Set(r.links)) {
    if (!inbound.has(u)) inbound.set(u, []);
    inbound.get(u).push(r.url);
  }
}

console.log('\nInbound contextual links per target (nav/footer excluded)\n');
for (const t of TARGETS) {
  const from = (inbound.get(t.url) || []).filter(u => u !== t.url);
  console.log(`${from.length >= 5 ? 'ok  ' : 'LOW '} ${String(from.length).padStart(2)}  ${t.url}`);
  if (from.length < 5) console.log(`        from: ${from.join(', ') || 'none'}`);
}

console.log(`\nPages below 5/9: ${content.filter(r => r.score < 5).length}. Pages at 9/9: ${content.filter(r => r.score === 9).length}.`);

if (process.argv.includes('--json')) {
  fs.writeFileSync(path.join(ROOT, 'citation-readiness.json'), JSON.stringify({
    generated: new Date().toISOString().slice(0, 10),
    targets: TARGETS,
    pages: content.map(r => ({ url: r.url, score: r.score, checks: r.checks })),
    inbound: Object.fromEntries([...inbound].map(([k, v]) => [k, v.filter(u => u !== k)]))
  }, null, 2));
  console.log('Wrote citation-readiness.json');
}
