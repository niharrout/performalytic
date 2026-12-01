'use strict';
/**
 * AEO pass for the highest-value blog posts still below the 9/9 template.
 * Adds a standalone answer, key facts, a reference table, visible Q&A, and
 * named standards. Idempotent via the aeo reference markers.
 *
 * Usage: node scripts/35-blog-aeo.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TODAY = '2026-12-01';

const sourceLines = {
  data: 'Assessed against <a href="https://dama.org/learning-resources/dama-data-management-body-of-knowledge-dmbok/" target="_blank" rel="noopener noreferrer">DAMA-DMBOK</a> and <a href="https://www.iso.org/standard/35751.html" target="_blank" rel="noopener noreferrer">ISO/IEC 25012</a> data quality guidance.',
  ai: 'Assessed against the <a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer">NIST AI Risk Management Framework</a> and <a href="https://www.iso.org/standard/81230.html" target="_blank" rel="noopener noreferrer">ISO/IEC 42001</a>.',
  devops: 'Practices are aligned with the <a href="https://csrc.nist.gov/Projects/ssdf" target="_blank" rel="noopener noreferrer">NIST Secure Software Development Framework</a> and <a href="https://owasp.org/www-project-application-security-verification-standard/" target="_blank" rel="noopener noreferrer">OWASP ASVS</a>.',
  people: 'Measurement guidance follows <a href="https://dama.org/learning-resources/dama-data-management-body-of-knowledge-dmbok/" target="_blank" rel="noopener noreferrer">DAMA-DMBOK</a> and <a href="https://www.iso.org/standard/69338.html" target="_blank" rel="noopener noreferrer">ISO 30414</a> human capital reporting.'
};

const posts = [
  {
    slug: 'ai-business-intelligence',
    answer: 'Artificial intelligence is changing business intelligence from a reporting function into an assistant that explains, predicts, and recommends. Natural-language querying, automated data preparation, anomaly detection, and embedded AI reduce the time between a question and a trusted answer. The constraint is no longer the model; it is governed, well-defined data and a semantic layer the model can trust.',
    facts: [
      'AI in BI works best on top of a governed semantic layer, not directly on raw tables.',
      'Natural-language querying, automated preparation, and anomaly detection are the fastest wins.',
      'Predictive and prescriptive analytics extend BI from what happened to what to do next.',
      'Every AI-generated answer needs lineage, permissions, and a human review path.'
    ],
    table: {
      title: 'Where AI changes business intelligence',
      headers: ['AI capability', 'What it does', 'Practical example'],
      rows: [
        ['Natural-language querying', 'Translates a business question into a governed query', 'A sales leader asks for revenue by region without writing SQL'],
        ['Automated data preparation', 'Profiles, joins, and flags quality issues before modeling', 'Detecting duplicate customer records before a dashboard refresh'],
        ['Anomaly detection', 'Finds changes that rules miss', 'Flagging an unusual drop in orders before month-end reporting'],
        ['Predictive analytics', 'Forecasts outcomes from historical patterns', 'Demand forecasting and churn-risk scoring'],
        ['Embedded AI', 'Puts explanations and recommendations inside the workflow', 'A dashboard that explains why a metric moved']
      ]
    },
    sources: sourceLines.ai
  },
  {
    slug: 'databricks-vs-snowflake',
    answer: 'Databricks and Snowflake are both strong cloud data platforms with different centers of gravity. Databricks is a lakehouse built around Spark, Delta Lake, and machine learning; Snowflake is a SQL-first data warehouse built around separation of storage and compute. Choose Databricks when engineering and AI workloads dominate, Snowflake when governed SQL analytics and ease of use dominate, and both when the organization needs each for a different job.',
    facts: [
      'Databricks: lakehouse architecture, Spark, Delta Lake, and ML/AI workloads.',
      'Snowflake: SQL-first warehouse with separated storage and compute.',
      'Many enterprises run both: Databricks for engineering and ML, Snowflake for BI and SQL analytics.',
      'The decision should follow workload mix, team skills, governance, and total cost — not a vendor demo.'
    ],
    questions: [
      ['Is Databricks better than Snowflake?', 'Neither is universally better. Databricks excels at data engineering, ML/AI, and lakehouse workloads; Snowflake excels at SQL analytics, warehousing, and ease of use. The right choice depends on workload mix, team skills, and governance.'],
      ['Can you use Databricks and Snowflake together?', 'Yes. A common architecture uses Databricks for engineering and ML and Snowflake for BI and SQL analytics, with Delta Lake and Snowflake sharing data through supported integrations.'],
      ['Which is cheaper, Databricks or Snowflake?', 'Cost depends on workload shape, concurrency, storage, and how well compute is governed. Model both against a production-shaped pilot rather than comparing list prices.']
    ],
    sources: sourceLines.data
  },
  {
    slug: 'what-is-business-intelligence',
    answer: 'Business intelligence (BI) is the set of tools, processes, and practices that turn raw data into governed metrics, dashboards, and analysis people use to make decisions. A modern BI stack includes data sources, a warehouse or lakehouse, a semantic layer, visualization, and governance. BI answers what happened and why; analytics and AI extend that into prediction and recommendations.',
    facts: [
      'BI turns raw data into governed metrics, dashboards, and decisions.',
      'Core layers: sources, warehouse or lakehouse, semantic layer, visualization, and governance.',
      'A semantic layer is what keeps every team reporting the same number.',
      'BI describes what happened; analytics and AI add why, what next, and prescriptive action.'
    ],
    table: {
      title: 'The business intelligence stack',
      headers: ['Layer', 'Purpose', 'Example'],
      rows: [
        ['Data sources', 'Capture operational and external data', 'ERP, CRM, billing, and clickstream systems'],
        ['Warehouse or lakehouse', 'Store and model data for analysis', 'Snowflake, Databricks, BigQuery, Microsoft Fabric'],
        ['Semantic layer', 'Define metrics and dimensions once', 'Revenue, active customer, gross margin'],
        ['Visualization', 'Serve dashboards and self-service analysis', 'Power BI, Tableau, Looker'],
        ['Governance', 'Control access, quality, and definitions', 'Owners, lineage, certification, and quality rules']
      ]
    },
    questions: [
      ['What is the difference between BI and data analytics?', 'BI usually refers to the platforms, semantic models, and dashboards that describe what happened. Data analytics is the broader practice of exploring data to explain why it happened and predict what comes next.'],
      ['Do we need a semantic layer for BI?', 'Yes if more than one team reports the same metric. A semantic layer defines each metric once and serves it consistently to every dashboard and tool.'],
      ['How do you measure BI success?', 'Track adoption, time to answer, certified-dashboard usage, and the number of conflicting metric definitions — not the number of dashboards built.']
    ],
    sources: sourceLines.data
  },
  {
    slug: 'build-data-driven-culture',
    answer: 'A data-driven culture is a set of habits, incentives, and decision rights that make evidence the default. It is built by giving people trusted data, teaching them to use it, and rewarding decisions that cite it. Tools matter less than leadership behavior, clear ownership, and a feedback loop that fixes the data people complain about.',
    facts: [
      'Culture changes when leaders ask for evidence in decisions, not when a dashboard is launched.',
      'Access, literacy, and trust are the three prerequisites for adoption.',
      'Measure adoption and decision quality, not dashboard count.',
      'Fix data issues people report; visible responsiveness builds trust faster than campaigns.'
    ],
    table: {
      title: 'Culture levers and how to measure them',
      headers: ['Lever', 'What good looks like', 'How to measure'],
      rows: [
        ['Leadership behavior', 'Decisions cite data and owners are named', 'Share of decision reviews with evidence attached'],
        ['Access', 'Governed self-service without tickets', 'Time to first answer; ticket volume per report'],
        ['Literacy', 'Teams can read and challenge a metric', 'Training completion; metric-definition quiz scores'],
        ['Incentives', 'Teams are rewarded for data quality and use', 'Quality SLAs in performance goals'],
        ['Feedback loop', 'Reported issues are fixed visibly', 'Median time to resolve a data issue']
      ]
    },
    sources: sourceLines.people
  },
  {
    slug: 'real-cost-of-bad-data',
    answer: 'Bad data costs money in five places: direct losses from errors, rework and manual reconciliation, poor decisions, eroded trust in analytics, and failed AI initiatives. The cost is usually spread across teams, so it stays invisible. Measure it with time spent reconciling, error rates, rework hours, decision delays, and the number of reports people no longer trust.',
    facts: [
      'The cost of bad data is distributed across teams, which is why it is underestimated.',
      'Manual reconciliation and rework are the most measurable direct costs.',
      'Trust erodes quietly: people stop using dashboards and build spreadsheets instead.',
      'AI projects fail when the underlying data is incomplete, duplicated, or ungoverned.'
    ],
    table: {
      title: 'Where bad data costs show up',
      headers: ['Cost category', 'How it shows up', 'How to measure'],
      rows: [
        ['Direct loss', 'Billing errors, missed orders, compliance penalties', 'Error value and recovery cost per incident'],
        ['Rework', 'Manual reconciliation and spreadsheet fixes', 'Hours per month and fully loaded labor cost'],
        ['Bad decisions', 'Wrong pricing, inventory, or risk calls', 'Decision delay and post-decision variance'],
        ['Eroded trust', 'Teams stop using dashboards', 'Dashboard adoption and shadow-report count'],
        ['AI failure', 'Models trained on duplicated or incomplete data', 'Rework rate and model retraining cost']
      ]
    },
    sources: sourceLines.data
  }
];

function fileFor(slug) {
  return path.join(ROOT, 'blog', slug, 'index.html');
}

function quickBlock(answer, facts) {
  return `<div class="quick-answer">
      <h2>Quick answer</h2>
      <p>${answer}</p>
      <ul class="quick-answer-facts">
        ${facts.map(f => `<li>${f}</li>`).join('\n        ')}
      </ul>
    </div>`;
}

function reviewLine() {
  return `<p class="page-updated">Last updated: <time datetime="${TODAY}">December 1, 2026</time> · <a href="/editorial-policy/">Editorial policy</a></p>`;
}

function referenceBlock(cfg) {
  let html = '<!-- aeo:reference:start -->\n<section class="aeo-reference" aria-label="Reference and sources">\n  <div class="container">\n';
  if (cfg.table) {
    const head = cfg.table.headers.map(h => `<th scope="col">${h}</th>`).join('');
    const rows = cfg.table.rows.map(row => `<tr>${row.map(c => `<td>${c}</td>`).join('')}</tr>`).join('\n        ');
    html += `    <h2>${cfg.table.title}</h2>\n    <div class="aeo-table-wrap"><table class="aeo-table">\n      <thead><tr>${head}</tr></thead>\n      <tbody>\n        ${rows}\n      </tbody>\n    </table></div>\n`;
  }
  if (cfg.questions) {
    html += '    <h2>Common questions</h2>\n';
    html += '    <div class="faq-section">\n';
    for (const [q, a] of cfg.questions) {
      html += `      <div class="faq-item"><h3>${q}</h3><p>${a}</p></div>\n`;
    }
    html += '    </div>\n';
  }
  if (cfg.sources) html += `    <p class="aeo-sources">${cfg.sources}</p>\n`;
  html += '  </div>\n</section>\n<!-- aeo:reference:end -->';
  return html;
}

for (const cfg of posts) {
  const file = fileFor(cfg.slug);
  if (!fs.existsSync(file)) { console.log('skip:', cfg.slug); continue; }
  let html = fs.readFileSync(file, 'utf8');

  // Replace or insert the quick answer.
  const block = quickBlock(cfg.answer, cfg.facts);
  if (/<div class="quick-answer">[\s\S]*?<\/div>/.test(html)) {
    html = html.replace(/<div class="quick-answer">[\s\S]*?<\/div>/, block);
  } else {
    const mainIdx = html.indexOf('<main');
    const heroEnd = html.indexOf('</section>', mainIdx);
    const insertAt = heroEnd === -1 ? mainIdx : heroEnd + '</section>'.length;
    html = html.slice(0, insertAt) + `\n\n<section class="aeo-quick" aria-label="Quick answer">\n  <div class="container">\n    ${block}\n    ${reviewLine()}\n  </div>\n</section>` + html.slice(insertAt);
  }

  // Ensure a review line.
  const line = reviewLine();
  if (/<p class="page-updated">[\s\S]*?<\/p>/.test(html)) html = html.replace(/<p class="page-updated">[\s\S]*?<\/p>/, line);
  else {
    const q = html.indexOf('class="quick-answer"');
    const end = q === -1 ? -1 : html.indexOf('</section>', q);
    if (end !== -1) html = html.slice(0, end) + `  ${line}\n` + html.slice(end);
  }

  // Reference block.
  const ref = referenceBlock(cfg);
  const start = html.indexOf('<!-- aeo:reference:start -->');
  const end = html.indexOf('<!-- aeo:reference:end -->');
  if (start !== -1 && end !== -1) html = html.slice(0, start) + ref + html.slice(end + '<!-- aeo:reference:end -->'.length);
  else {
    const mainEnd = html.lastIndexOf('</main>');
    if (mainEnd !== -1) html = html.slice(0, mainEnd) + ref + '\n' + html.slice(mainEnd);
  }

  fs.writeFileSync(file, html, 'utf8');
  console.log('updated:', cfg.slug);
}
console.log('done');
