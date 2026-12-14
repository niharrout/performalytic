'use strict';
/**
 * Growth-sprint QA. Checks the 14 new commercial pages, redirect stubs,
 * sitemap coverage, LLM indexes, and host configs.
 *
 * Usage: node scripts/41-growth-qa.js
 */
const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');
const { ROOT, SITE } = require('./lib');

const NEW_PAGES = [
  '/data-engineering-devops/',
  '/data-management-mdm/',
  '/ai-consulting/',
  '/chicago/data-analytics-consulting/',
  '/chicago/ai-consulting/',
  '/chicago/power-bi-consulting/',
  '/chicago/data-engineering/',
  '/products/data-reconciliation/',
  '/products/data-quality/',
  '/products/master-data-management/',
  '/products/schema-compare/',
  '/tools/reconciliation-checklist/',
  '/tools/rag-readiness-assessment/',
  '/tools/data-quality-cost-calculator/'
];

const REDIRECTS = {
  '/industries/fintech/': '/industries/',
  '/industries/consulting-providers/': '/industries/',
  '/industries/dating-apps/': '/industries/',
  '/industries/banks-insurance/': '/industries/',
  '/why-us/': '/about/',
  '/solutions/custom-software-development/': '/application-development-and-system-integration/',
  '/solutions/managed-services/': '/enterprise-solution-development/',
  '/partnerships/': '/contact/',
  '/blog/data-conciliation/': '/blog/data-reconciliation-guide/',
  '/team/javier-morales/': '/authors/'
};

const errors = [];
const warnings = [];
const fileFor = url => path.join(ROOT, url.replace(/^\/|\/$/g, ''), 'index.html');

for (const url of NEW_PAGES) {
  const file = fileFor(url);
  if (!fs.existsSync(file)) { errors.push(`missing page: ${url}`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const $ = cheerio.load(html);

  const title = $('title').text().trim();
  if (title.length < 10 || title.length > 70) errors.push(`${url}: title length ${title.length}`);
  if ((title.match(/Performalytic/g) || []).length > 1) errors.push(`${url}: duplicate brand in title`);

  const desc = $('meta[name="description"]').attr('content') || '';
  if (desc.length < 50) errors.push(`${url}: description too short (${desc.length})`);
  if (desc.length > 200) warnings.push(`${url}: description ${desc.length} chars`);

  if ($('h1').length !== 1) errors.push(`${url}: ${$('h1').length} h1 elements`);
  if ($('main#main-content').length !== 1) errors.push(`${url}: main missing`);
  if ($('footer').length !== 1) errors.push(`${url}: footer missing`);
  if (!html.includes('/assets/js/analytics.js')) errors.push(`${url}: analytics loader missing`);

  const canonical = $('link[rel="canonical"]').attr('href') || '';
  if (canonical !== SITE + url) errors.push(`${url}: canonical ${canonical}`);

  const ids = {};
  $('[id]').each((_, el) => {
    const id = $(el).attr('id');
    ids[id] = (ids[id] || 0) + 1;
  });
  for (const [id, n] of Object.entries(ids)) if (n > 1) errors.push(`${url}: duplicate id ${id}`);

  const body = $.html();
  for (const bad of ['undefined', 'NaN', '[object Object]']) {
    if (body.includes(bad)) errors.push(`${url}: contains ${bad}`);
  }

  const blocks = $('script[type="application/ld+json"]').toArray();
  if (!blocks.length) errors.push(`${url}: no JSON-LD`);
  const types = new Set();
  for (const el of blocks) {
    try {
      const parsed = JSON.parse($(el).text());
      const list = Array.isArray(parsed) ? parsed : [parsed];
      for (const node of list) if (node && node['@type']) types.add(node['@type']);
    } catch (e) {
      errors.push(`${url}: JSON-LD parse error: ${e.message}`);
    }
  }
  for (const t of ['Organization', 'WebPage', 'BreadcrumbList', 'FAQPage']) {
    if (!types.has(t)) errors.push(`${url}: schema missing ${t}`);
  }
  if (url.startsWith('/products/') && !types.has('SoftwareApplication')) errors.push(`${url}: schema missing SoftwareApplication`);
  if (url.startsWith('/tools/') && !types.has('WebApplication')) errors.push(`${url}: schema missing WebApplication`);
  if (url.startsWith('/chicago/') && !types.has('ProfessionalService')) errors.push(`${url}: schema missing ProfessionalService`);

  // Inline tool scripts must at least compile.
  $('script:not([src])').each((_, el) => {
    const code = $(el).text();
    if (!code.trim() || code.includes('application/ld+json')) return;
    if (el.attribs.type && el.attribs.type !== 'text/javascript') return;
    try { new Function(code); } catch (e) { errors.push(`${url}: inline script syntax error: ${e.message}`); }
  });
}

for (const [from, to] of Object.entries(REDIRECTS)) {
  const file = fileFor(from);
  if (!fs.existsSync(file)) { errors.push(`missing redirect: ${from}`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('<!-- redirect-page -->')) errors.push(`${from}: missing redirect marker`);
  if (!html.includes(`url=${to}`)) errors.push(`${from}: meta refresh target`);
  if (!html.includes(`href="${SITE}${to}"`)) errors.push(`${from}: canonical target`);
  if (!html.includes('noindex,follow')) errors.push(`${from}: noindex missing`);
}

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
for (const url of NEW_PAGES) if (!sitemap.includes(SITE + url)) errors.push(`sitemap missing ${url}`);
for (const from of Object.keys(REDIRECTS)) if (sitemap.includes(SITE + from)) errors.push(`sitemap includes redirect ${from}`);

const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
for (const url of NEW_PAGES) if (!llms.includes(SITE + url)) errors.push(`llms.txt missing ${url}`);

const full = fs.readFileSync(path.join(ROOT, 'llms-full.txt'), 'utf8');
for (const url of NEW_PAGES.filter(u => !u.startsWith('/chicago/'))) if (!full.includes(SITE + url)) errors.push(`llms-full.txt missing ${url}`);

// Host configs
const webConfig = fs.readFileSync(path.join(ROOT, 'web.config'), 'utf8');
if (!webConfig.includes('growth-redirects:start')) errors.push('web.config missing redirect block');
if (!webConfig.includes('statusCode="410"')) errors.push('web.config missing 410 rule');
const redirectsFile = fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8');
if (!redirectsFile.includes('/why-us/ /about/ 301')) errors.push('_redirects missing why-us rule');

const analytics = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'analytics.js'), 'utf8');
for (const eventName of ['cta_click', 'generate_lead', 'outbound_click']) {
  if (!analytics.includes(eventName)) errors.push(`analytics missing ${eventName}`);
}

// Each redirect target must exist as a page.
for (const to of new Set(Object.values(REDIRECTS))) {
  if (!fs.existsSync(fileFor(to))) errors.push(`redirect target missing: ${to}`);
}

console.log(`Checked ${NEW_PAGES.length} pages, ${Object.keys(REDIRECTS).length} redirects, sitemap, llms files, and host configs.`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log('  - ' + w);
}
if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  for (const e of errors) console.log('  - ' + e);
  process.exit(1);
}
console.log('\nOK: growth QA passed');
