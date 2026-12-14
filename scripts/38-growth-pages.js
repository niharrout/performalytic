'use strict';
/**
 * Generate the commercial service, local, product, and tool pages added in the
 * December 2026 growth sprint.
 *
 * The pages copy the existing header, footer, theme, analytics, and CSP setup
 * from a current service or product page, then replace the head metadata and
 * main content. Re-running the script is safe: it overwrites the generated
 * pages from the same configs.
 *
 * Usage: node scripts/38-growth-pages.js
 */
const { buildServicePage, buildLocalPage, buildProductPage, buildToolPage } = require('./growth-lib');
const { services, locals } = require('./growth-content-services');
const { products } = require('./growth-content-products');
const { tools } = require('./growth-content-tools');

const built = [];
for (const cfg of services) built.push(buildServicePage(cfg));
for (const cfg of locals) built.push(buildLocalPage(cfg));
for (const cfg of products) built.push(buildProductPage(cfg));
for (const cfg of tools) built.push(buildToolPage(cfg));

console.log(`Built ${built.length} growth pages:`);
for (const url of built) console.log('  ' + url);
