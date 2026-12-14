'use strict';

const { STATS, STANDARDS, CTA } = require('./growth-content-shared');

const tools = [
  {
    url: '/tools/reconciliation-checklist/',
    title: `Data Reconciliation Checklist | Performalytic`,
    description: `A free 12-point data reconciliation checklist covering scope, keys, rules, tolerances, exception ownership, evidence, and run cadence.`,
    keywords: `data reconciliation checklist, reconciliation readiness, source to target reconciliation, data migration validation checklist`,
    crumb: `Reconciliation Checklist`,
    badge: `Free checklist`,
    h1: `Data Reconciliation Checklist`,
    hero: `Run a reconciliation readiness review before the next close, migration, or critical data flow. Work through the 12 checks, see your progress, and print the result for the team.`,
    stats: STATS,
    visualLabel: `Readiness review`,
    visualTag: `12 checks`,
    visualMetrics: [
      { label: 'Scope', value: 'Defined' },
      { label: 'Keys', value: 'Agreed' },
      { label: 'Tolerances', value: 'Documented' },
      { label: 'Evidence', value: 'Retained' }
    ],
    meterLabel: 'Checklist coverage',
    meterValue: 'Start',
    meterWidth: '8%',
    toolName: `Data Reconciliation Checklist`,
    quickAnswer: `A data reconciliation checklist confirms that two systems are being compared on the right records, with the right keys, rules, tolerances, and ownership. It should cover scope, source and target access, keys, field mapping, business rules, tolerated differences, exception routing, run cadence, evidence retention, and sign-off. This checklist gives a team a shared starting point before a financial close, a migration, or a critical data flow goes live.`,
    keyFacts: [
      `12 checks across scope, rules, execution, and evidence.`,
      `Designed for finance close, migration, and cross-system reconciliation.`,
      `Printable so the team can review it together.`,
      `Pairs with the data reconciliation guide and 4DAlert product page.`
    ],
    toolLabel: `Reconciliation readiness checklist`,
    toolHtml: `<div class="text-center">
  <span class="section-label">Interactive checklist</span>
  <h2>Reconciliation readiness checklist</h2>
  <p class="section-subtitle mx-auto">Tick each item your team can answer with evidence. A checked box means the answer is documented, not just known.</p>
</div>
<div class="growth-progress">
  <div class="growth-progress-head"><span>Checklist progress</span><strong id="rc-progress-label">0 of 12 complete</strong></div>
  <div class="growth-progress-track"><span id="rc-progress-bar"></span></div>
</div>
<div class="growth-checklist" id="rc-checklist">
  <div class="growth-check"><input type="checkbox" id="rc1" /><label for="rc1"><strong>Scope is explicit.</strong> The systems, entities, date range, and business process are written down.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc2" /><label for="rc2"><strong>Source and target access is approved.</strong> Read-only credentials, data scope, and security review are complete.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc3" /><label for="rc3"><strong>Comparison keys are agreed.</strong> Primary keys, composite keys, and null handling are documented.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc4" /><label for="rc4"><strong>Field mapping is current.</strong> Source fields, target fields, transformations, and data types are mapped.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc5" /><label for="rc5"><strong>Business rules are defined.</strong> Rounding, currency, timing, status, and exclusion rules are agreed with the owner.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc6" /><label for="rc6"><strong>Tolerances are approved.</strong> Acceptable differences are quantified and signed off, not assumed.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc7" /><label for="rc7"><strong>Aggregates and record-level checks are both covered.</strong> Counts, sums, and individual records are compared where needed.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc8" /><label for="rc8"><strong>Exception ownership is assigned.</strong> Every mismatch type has a named owner and resolution path.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc9" /><label for="rc9"><strong>Run cadence is set.</strong> The reconciliation runs on a schedule or at defined milestones.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc10" /><label for="rc10"><strong>Failures alert the right people.</strong> Run failures and threshold breaches have an escalation path.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc11" /><label for="rc11"><strong>Evidence is retained.</strong> Runs, rules, findings, and resolutions are stored for audit.</label></div>
  <div class="growth-check"><input type="checkbox" id="rc12" /><label for="rc12"><strong>Sign-off is defined.</strong> The business owner and technical owner know what "reconciled" means and who approves it.</label></div>
</div>
<div class="growth-actions">
  <button type="button" class="growth-btn growth-btn-primary" id="rc-print">Print checklist</button>
  <button type="button" class="growth-btn" id="rc-reset">Reset</button>
</div>
<div class="comparison-table-wrap" style="margin-top:36px">
  <table class="comparison-table">
    <thead><tr><th scope="col">Phase</th><th scope="col">What to prove</th><th scope="col">Evidence</th></tr></thead>
    <tbody>
      <tr><th scope="row" class="feature-col">Scope</th><td>Systems, entities, and date range are agreed.</td><td>Scope note and owner sign-off</td></tr>
      <tr><th scope="row" class="feature-col">Rules</th><td>Keys, mapping, tolerances, and exclusions reflect the business.</td><td>Rule catalog and approval</td></tr>
      <tr><th scope="row" class="feature-col">Execution</th><td>Runs are scheduled, monitored, and owned.</td><td>Run history and alert routing</td></tr>
      <tr><th scope="row" class="feature-col">Evidence</th><td>Findings and resolutions are retained.</td><td>Audit pack and sign-off</td></tr>
    </tbody>
  </table>
</div>
<p class="growth-note">${STANDARDS}</p>`,
    script: `(function(){
  var boxes = Array.prototype.slice.call(document.querySelectorAll('#rc-checklist input[type="checkbox"]'));
  var label = document.getElementById('rc-progress-label');
  var bar = document.getElementById('rc-progress-bar');
  var fired = false;
  function update(){
    var done = boxes.filter(function(b){ return b.checked; }).length;
    if(label) label.textContent = done + ' of ' + boxes.length + ' complete';
    if(bar) bar.style.width = (boxes.length ? Math.round(done / boxes.length * 100) : 0) + '%';
    if(!fired && boxes.length && done === boxes.length){
      fired = true;
      if(typeof gtag === 'function') gtag('event', 'tool_complete', { tool: 'reconciliation_checklist', page_location: window.location.href });
    }
  }
  boxes.forEach(function(b){ b.addEventListener('change', update); });
  var print = document.getElementById('rc-print');
  if(print) print.addEventListener('click', function(){
    if(typeof gtag === 'function') gtag('event', 'tool_action', { tool: 'reconciliation_checklist', action: 'print', page_location: window.location.href });
    window.print();
  });
  var reset = document.getElementById('rc-reset');
  if(reset) reset.addEventListener('click', function(){ boxes.forEach(function(b){ b.checked = false; }); update(); });
  update();
})();`,
    faqTitle: `Reconciliation checklist questions`,
    faq: [
      { q: `Who should complete this checklist?`, a: `The business owner, the data owner, and the engineer who runs the reconciliation should complete it together. The business owner signs off on scope, rules, and tolerances. The technical owner signs off on access, execution, alerting, and evidence retention.` },
      { q: `When should we run a reconciliation?`, a: `At minimum, before a financial close, a platform migration, or a change to a critical data flow. Many teams also run continuous reconciliation on revenue, inventory, and customer data to catch drift between scheduled checks.` },
      { q: `What is the difference between a tolerance and an error?`, a: `A tolerance is an approved range of expected difference, such as rounding or timing between systems. An error is a difference outside that range. Tolerances should be quantified and signed off, not left to the judgment of whoever runs the report.` },
      { q: `Can we use this checklist for a migration?`, a: `Yes. Add a parallel-run step, a cutover comparison, and a post-cutover verification. The checklist covers the controls; the migration plan adds the specific dates, environments, and rollback criteria.` }
    ],
    related: [
      { kind: `Guide`, title: `What is data reconciliation?`, desc: `Definitions, methods, controls, and the cost of manual reconciliation.`, href: `/blog/data-reconciliation-guide/` },
      { kind: `Product`, title: `4DAlert Data Reconciliation`, desc: `Compare systems at scale with rules, exceptions, and audit history.`, href: `/products/data-reconciliation/` },
      { kind: `Guide`, title: `Automated data reconciliation`, desc: `How automation changes speed, coverage, and evidence.`, href: `/blog/automated-data-reconciliation/` },
      { kind: `Service`, title: `Data engineering and DevOps`, desc: `Build reliable pipelines and reconciliation controls.`, href: `/data-engineering-devops/` }
    ],
    ...CTA
  },
  {
    url: '/tools/rag-readiness-assessment/',
    title: `RAG Readiness Assessment | Performalytic`,
    description: `Score your readiness for a production retrieval-augmented generation system across data, content, retrieval, evaluation, security, and governance.`,
    keywords: `RAG readiness assessment, RAG maturity, retrieval augmented generation assessment, enterprise RAG checklist`,
    crumb: `RAG Readiness Assessment`,
    badge: `Free assessment`,
    h1: `RAG Readiness Assessment`,
    hero: `Find out whether your data, content, retrieval, evaluation, and governance are ready for a production RAG system. Answer ten questions and get a readiness score with the gaps to fix first.`,
    stats: STATS,
    visualLabel: `Readiness model`,
    visualTag: `10 questions`,
    visualMetrics: [
      { label: 'Data', value: 'Scored' },
      { label: 'Retrieval', value: 'Scored' },
      { label: 'Evaluation', value: 'Scored' },
      { label: 'Governance', value: 'Scored' }
    ],
    meterLabel: 'Readiness scale',
    meterValue: '0-30',
    meterWidth: '60%',
    toolName: `RAG Readiness Assessment`,
    quickAnswer: `A RAG readiness assessment measures whether an organization can build and operate a retrieval-augmented generation system in production. It covers source data quality, content structure, access control, retrieval design, evaluation, monitoring, security, and ownership. The score is less important than the pattern of gaps: weak content and evaluation usually predict a pilot that cannot scale, even when the model and vector database are working.`,
    keyFacts: [
      `Ten questions across data, content, retrieval, evaluation, and governance.`,
      `Scores from 0 to 30 with a readiness band and next steps.`,
      `Designed for enterprise knowledge assistants and internal search.`,
      `Pairs with the enterprise RAG architecture guide.`
    ],
    toolLabel: `RAG readiness assessment`,
    toolHtml: `<div class="text-center">
  <span class="section-label">Interactive assessment</span>
  <h2>Score your RAG readiness</h2>
  <p class="section-subtitle mx-auto">Choose the answer that best reflects your current state. The result is a planning aid, not a substitute for a technical review.</p>
</div>
<form class="growth-form" id="rag-form" data-tool-form>
  <div class="growth-field"><label for="rag1">1. Source data quality and freshness</label><select id="rag1"><option value="0">No reliable quality checks</option><option value="1">Some checks, mostly manual</option><option value="2">Automated checks on key datasets</option><option value="3">Monitored quality with owners and SLAs</option></select></div>
  <div class="growth-field"><label for="rag2">2. Content inventory and ownership</label><select id="rag2"><option value="0">No inventory</option><option value="1">Partial list, unclear owners</option><option value="2">Inventory with named owners</option><option value="3">Governed inventory with review cadence</option></select></div>
  <div class="growth-field"><label for="rag3">3. Document structure and chunking</label><select id="rag3"><option value="0">Unstructured files, no metadata</option><option value="1">Some headings and tags</option><option value="2">Consistent structure and metadata</option><option value="3">Designed for retrieval with section-level metadata</option></select></div>
  <div class="growth-field"><label for="rag4">4. Access control and permissions</label><select id="rag4"><option value="0">No document-level permissions</option><option value="1">Coarse access by system</option><option value="2">Role-based access enforced</option><option value="3">Document-level permissions enforced in retrieval</option></select></div>
  <div class="growth-field"><label for="rag5">5. Retrieval design</label><select id="rag5"><option value="0">No retrieval design yet</option><option value="1">Basic keyword search</option><option value="2">Hybrid or vector retrieval tested</option><option value="3">Hybrid retrieval with reranking and evaluation</option></select></div>
  <div class="growth-field"><label for="rag6">6. Evaluation set and metrics</label><select id="rag6"><option value="0">No evaluation set</option><option value="1">A few ad hoc examples</option><option value="2">Golden set with task metrics</option><option value="3">Regression-tested evaluation in the release process</option></select></div>
  <div class="growth-field"><label for="rag7">7. Citation and groundedness</label><select id="rag7"><option value="0">Answers are not cited</option><option value="1">Sources sometimes shown</option><option value="2">Citations required for answers</option><option value="3">Citations tested for groundedness</option></select></div>
  <div class="growth-field"><label for="rag8">8. Monitoring and feedback</label><select id="rag8"><option value="0">No monitoring</option><option value="1">Basic logs and errors</option><option value="2">Usage and failure monitoring</option><option value="3">Feedback loop tied to evaluation and release</option></select></div>
  <div class="growth-field"><label for="rag9">9. Security and data handling</label><select id="rag9"><option value="0">Not reviewed</option><option value="1">Informal review</option><option value="2">Security review completed</option><option value="3">Ongoing review with audit evidence</option></select></div>
  <div class="growth-field"><label for="rag10">10. Ownership and operating model</label><select id="rag10"><option value="0">No owner</option><option value="1">Part-time owner</option><option value="2">Named product and data owners</option><option value="3">Operating model with SLAs and review cadence</option></select></div>
  <div class="growth-actions" style="justify-content:flex-start">
    <button type="submit" class="growth-btn growth-btn-primary">Calculate readiness</button>
    <button type="button" class="growth-btn" id="rag-reset">Reset</button>
  </div>
</form>
<div class="growth-result" id="rag-result" hidden>
  <h3>Your readiness score</h3>
  <div class="big" id="rag-score">0 / 30</div>
  <p id="rag-band"></p>
  <p id="rag-advice"></p>
</div>
<div class="comparison-table-wrap" style="margin-top:36px">
  <table class="comparison-table">
    <thead><tr><th scope="col">Score band</th><th scope="col">Interpretation</th><th scope="col">Next step</th></tr></thead>
    <tbody>
      <tr><th scope="row" class="feature-col">0-10</th><td>Foundations are missing.</td><td>Fix data quality, content ownership, and access control before a pilot.</td></tr>
      <tr><th scope="row" class="feature-col">11-20</th><td>Pilot-ready with gaps.</td><td>Build a narrow pilot with an evaluation set and named owners.</td></tr>
      <tr><th scope="row" class="feature-col">21-26</th><td>Production-capable with controls to harden.</td><td>Add monitoring, groundedness tests, and a release process.</td></tr>
      <tr><th scope="row" class="feature-col">27-30</th><td>Strong readiness.</td><td>Scale use cases and keep evaluation and governance current.</td></tr>
    </tbody>
  </table>
</div>
<p class="growth-note">${STANDARDS}</p>`,
    script: `(function(){
  var form = document.getElementById('rag-form');
  if(!form) return;
  var result = document.getElementById('rag-result');
  var scoreEl = document.getElementById('rag-score');
  var bandEl = document.getElementById('rag-band');
  var adviceEl = document.getElementById('rag-advice');
  function value(id){ var el = document.getElementById(id); return el ? parseInt(el.value, 10) || 0 : 0; }
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var score = 0;
    for(var i = 1; i <= 10; i++){ score += value('rag' + i); }
    var band = '';
    var advice = '';
    if(score <= 10){ band = 'Foundations first'; advice = 'Strengthen data quality, content ownership, and access control before investing in a pilot. A RAG system built on unmanaged content will not earn trust.'; }
    else if(score <= 20){ band = 'Pilot-ready with gaps'; advice = 'Choose a narrow use case, define a golden evaluation set, and assign product and data owners. Keep the first release scoped to content you can govern.'; }
    else if(score <= 26){ band = 'Production-capable'; advice = 'Harden monitoring, groundedness testing, and the release process. Add document-level permissions and a feedback loop before expanding content.'; }
    else { band = 'Strong readiness'; advice = 'Scale the next use case and keep evaluation, permissions, and governance current. Reassess after each major content or model change.'; }
    scoreEl.textContent = score + ' / 30';
    bandEl.textContent = band;
    adviceEl.textContent = advice;
    result.hidden = false;
    if(typeof gtag === 'function') gtag('event', 'tool_complete', { tool: 'rag_readiness', score: score, band: band, page_location: window.location.href });
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  var reset = document.getElementById('rag-reset');
  if(reset) reset.addEventListener('click', function(){
    form.reset();
    result.hidden = true;
  });
})();`,
    faqTitle: `RAG readiness questions`,
    faq: [
      { q: `What score do we need before starting a RAG pilot?`, a: `A score above 20 is a reasonable signal that a narrow pilot can proceed, but the pattern matters more than the total. A low content-ownership or access-control score should be fixed before a pilot, even if the model and vector database are ready.` },
      { q: `Does a high score guarantee a successful RAG system?`, a: `No. The assessment covers readiness, not use-case quality. A strong score with a weak use case still produces a system nobody uses. The pilot should also have a clear user, a measurable baseline, and an owner who will act on the answers.` },
      { q: `How often should we reassess?`, a: `Reassess after a major content change, a model or retrieval change, an access-control change, or a new use case. Many teams reassess quarterly as part of their AI governance review.` },
      { q: `Can you help interpret the result?`, a: `Yes. A discovery call can review the score, identify the highest-risk gaps, and define a pilot scope with an evaluation plan.` }
    ],
    related: [
      { kind: `Guide`, title: `Enterprise RAG architecture`, desc: `Retrieval, chunking, access control, citations, and evaluation.`, href: `/blog/enterprise-rag-architecture/` },
      { kind: `Service`, title: `AI consulting`, desc: `Strategy, RAG, agents, evaluation, and governance.`, href: `/ai-consulting/` },
      { kind: `Guide`, title: `AI agents in the enterprise`, desc: `Architecture, permissions, and human approval for agentic systems.`, href: `/blog/ai-agents-enterprise/` },
      { kind: `Service`, title: `Data engineering and DevOps`, desc: `Fix the data foundations that make AI reliable.`, href: `/data-engineering-devops/` }
    ],
    ...CTA
  },
  {
    url: '/tools/data-quality-cost-calculator/',
    title: `Cost of Bad Data Calculator | Performalytic`,
    description: `Estimate the annual cost of data errors, rework, and lost productivity. Adjust records, error rate, cost per error, and rework hours.`,
    keywords: `cost of bad data calculator, data quality cost, data error cost, data quality ROI, cost of poor data quality`,
    crumb: `Data Quality Cost Calculator`,
    badge: `Free calculator`,
    h1: `Cost of Bad Data Calculator`,
    hero: `Put a number on the rework, corrections, and lost productivity caused by poor data. Adjust the inputs to match your environment and see an illustrative annual cost.`,
    stats: STATS,
    visualLabel: `Cost model`,
    visualTag: `Illustrative`,
    visualMetrics: [
      { label: 'Direct correction', value: 'Per error' },
      { label: 'Rework', value: 'Hours' },
      { label: 'Annualized', value: '12 months' },
      { label: 'Output', value: 'Planning estimate' }
    ],
    meterLabel: 'Cost visibility',
    meterValue: 'Estimate',
    meterWidth: '64%',
    toolName: `Cost of Bad Data Calculator`,
    quickAnswer: `The cost of bad data combines direct correction effort with the productivity lost while people find, verify, and rework information. A simple estimate multiplies monthly error volume by the cost to correct each error, then adds rework hours at a loaded labor rate. The result is a planning estimate, not an accounting figure. It is most useful for comparing the scale of a quality problem with the cost of fixing it.`,
    keyFacts: [
      `Estimates direct correction cost and rework cost.`,
      `Uses monthly records, error rate, cost per error, rework hours, and hourly rate.`,
      `Annualizes the monthly estimate over 12 months.`,
      `Designed for planning conversations, not financial reporting.`
    ],
    toolLabel: `Data quality cost calculator`,
    toolHtml: `<div class="text-center">
  <span class="section-label">Interactive calculator</span>
  <h2>Estimate the annual cost of data errors</h2>
  <p class="section-subtitle mx-auto">Use a representative month. The output is an illustrative planning estimate based on the inputs you provide.</p>
</div>
<form class="growth-form" id="dq-form" data-tool-form>
  <div class="growth-field"><label for="dq-records">Records processed per month</label><span class="hint">Orders, customer records, transactions, or claims.</span><input type="number" id="dq-records" min="0" step="1000" value="100000" /></div>
  <div class="growth-field"><label for="dq-rate">Error rate (%)</label><span class="hint">The share of records that require correction or rework.</span><input type="number" id="dq-rate" min="0" max="100" step="0.1" value="2.5" /></div>
  <div class="growth-field"><label for="dq-cost">Average cost to correct one error (USD)</label><span class="hint">Labor, credits, customer service, or write-off.</span><input type="number" id="dq-cost" min="0" step="1" value="35" /></div>
  <div class="growth-field"><label for="dq-hours">Rework hours per error</label><span class="hint">Time spent finding, validating, and re-entering data.</span><input type="number" id="dq-hours" min="0" step="0.1" value="0.5" /></div>
  <div class="growth-field"><label for="dq-rate-hour">Loaded hourly rate (USD)</label><span class="hint">Fully loaded cost of the people doing the rework.</span><input type="number" id="dq-rate-hour" min="0" step="1" value="65" /></div>
  <div class="growth-actions" style="justify-content:flex-start">
    <button type="submit" class="growth-btn growth-btn-primary">Calculate cost</button>
    <button type="button" class="growth-btn" id="dq-reset">Reset</button>
  </div>
</form>
<div class="growth-result" id="dq-result" hidden>
  <h3>Estimated annual cost</h3>
  <div class="big" id="dq-annual">$0</div>
  <p id="dq-breakdown"></p>
  <p id="dq-note">This is an illustrative estimate based on your inputs. It excludes revenue loss, compliance penalties, and strategic cost.</p>
</div>
<div class="comparison-table-wrap" style="margin-top:36px">
  <table class="comparison-table">
    <thead><tr><th scope="col">Cost component</th><th scope="col">How it is estimated</th><th scope="col">What it misses</th></tr></thead>
    <tbody>
      <tr><th scope="row" class="feature-col">Direct correction</th><td>Errors per month × cost per error × 12</td><td>Customer churn and brand impact</td></tr>
      <tr><th scope="row" class="feature-col">Rework</th><td>Errors per month × rework hours × hourly rate × 12</td><td>Delayed decisions and opportunity cost</td></tr>
      <tr><th scope="row" class="feature-col">Compliance</th><td>Not included</td><td>Fines, remediation, and audit cost</td></tr>
      <tr><th scope="row" class="feature-col">Revenue</th><td>Not included</td><td>Lost sales, pricing errors, and retention</td></tr>
    </tbody>
  </table>
</div>
<p class="growth-note">${STANDARDS}</p>`,
    script: `(function(){
  var form = document.getElementById('dq-form');
  if(!form) return;
  var result = document.getElementById('dq-result');
  var annualEl = document.getElementById('dq-annual');
  var breakdownEl = document.getElementById('dq-breakdown');
  function num(id){ var el = document.getElementById(id); return el ? parseFloat(el.value) || 0 : 0; }
  function money(n){ return '$' + Math.round(n).toLocaleString('en-US'); }
  function calc(){
    var records = num('dq-records');
    var rate = num('dq-rate') / 100;
    var cost = num('dq-cost');
    var hours = num('dq-hours');
    var hourly = num('dq-rate-hour');
    var errors = records * rate;
    var direct = errors * cost;
    var rework = errors * hours * hourly;
    var monthly = direct + rework;
    var annual = monthly * 12;
    annualEl.textContent = money(annual);
    breakdownEl.textContent = 'About ' + Math.round(errors).toLocaleString('en-US') + ' errors per month. Direct correction: ' + money(direct) + ' per month. Rework: ' + money(rework) + ' per month. Monthly total: ' + money(monthly) + '.';
    result.hidden = false;
    if(typeof gtag === 'function') gtag('event', 'tool_complete', { tool: 'data_quality_cost', annual_cost: Math.round(annual), page_location: window.location.href });
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  form.addEventListener('submit', function(e){ e.preventDefault(); calc(); });
  var reset = document.getElementById('dq-reset');
  if(reset) reset.addEventListener('click', function(){ form.reset(); result.hidden = true; });
})();`,
    faqTitle: `Cost of bad data questions`,
    faq: [
      { q: `What counts as a data error?`, a: `A data error is a record that is wrong, incomplete, duplicated, late, or unusable for its intended purpose. Examples include an incorrect price, a missing customer identifier, a duplicate supplier, or a claim that fails validation.` },
      { q: `Why is this only an estimate?`, a: `The true cost includes lost revenue, customer churn, delayed decisions, compliance exposure, and opportunity cost, which vary by business and are not captured by a simple formula. The calculator gives a planning estimate for the measurable correction and rework cost.` },
      { q: `How do we find our error rate?`, a: `Profile a representative sample of records against the rules that matter to the business. Start with the critical data elements behind revenue, risk, and customer-facing reporting. A quality assessment can establish a baseline if you do not have one.` },
      { q: `What should we do with the result?`, a: `Use it to compare the scale of the problem with the cost of a quality program. The next step is to identify which error types drive most of the cost, then fix the highest-value root causes rather than every issue at once.` }
    ],
    related: [
      { kind: `Guide`, title: `The real cost of bad data`, desc: `How to quantify rework, lost revenue, and decision risk.`, href: `/blog/real-cost-of-bad-data/` },
      { kind: `Product`, title: `4DAlert Data Quality`, desc: `Monitor rules, freshness, and quality scorecards.`, href: `/products/data-quality/` },
      { kind: `Guide`, title: `Data quality framework`, desc: `Dimensions, rules, ownership, and operating cadence.`, href: `/blog/data-quality-framework/` },
      { kind: `Service`, title: `Data management and MDM`, desc: `Governance, stewardship, and data quality programs.`, href: `/data-management-mdm/` }
    ],
    ...CTA
  }
];

module.exports = { tools };
