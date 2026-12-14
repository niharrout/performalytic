'use strict';

const { STATS, STANDARDS, CTA } = require('./growth-content-shared');

const products = [
  {
    url: '/products/data-reconciliation/',
    title: `Automated Data Reconciliation | 4DAlert`,
    description: `4DAlert reconciles source and target systems at scale with business rules, tolerance thresholds, exception workflows, and an auditable run history.`,
    keywords: `automated data reconciliation, data reconciliation software, source to target reconciliation, reconciliation tool, financial reconciliation`,
    crumb: `Data Reconciliation`,
    badge: `4DAlert product`,
    h1: `Automated Data Reconciliation`,
    hero: `Prove that source and target systems agree, at the record level and on your business rules. 4DAlert compares data across databases, warehouses, and clouds, routes exceptions to owners, and keeps an auditable run history.`,
    stats: STATS,
    visualLabel: `Reconciliation run`,
    visualTag: `Sample run`,
    visualMetrics: [
      { label: 'Records compared', value: '48.2M' },
      { label: 'Mismatches found', value: '312' },
      { label: 'Tolerance breaches', value: '4' },
      { label: 'Run time', value: '6m 12s' }
    ],
    meterLabel: 'Match rate',
    meterValue: '99.99%',
    meterWidth: '99%',
    productName: `4DAlert Data Reconciliation`,
    serviceType: `Automated data reconciliation`,
    features: [
      `Source-to-target record comparison`,
      `Business-rule and tolerance thresholds`,
      `Exception queue with ownership`,
      `Auditable run history`,
      `Cross-cloud and on-premises connectors`,
      `Scheduled and on-demand runs`
    ],
    quickTitle: `What does automated data reconciliation do?`,
    quickAnswer: `Automated data reconciliation compares two or more datasets, applies business rules and tolerances, and reports where they disagree. It replaces manual spreadsheet checks with repeatable runs, exception routing, and an audit trail. 4DAlert connects to databases, warehouses, and cloud platforms, compares records at scale, and gives owners a queue of mismatches to resolve. The result is faster close, safer migrations, and evidence that critical data flows are correct.`,
    keyFacts: [
      `Record-level and aggregate comparison across systems.`,
      `Rules for rounding, timing, currency, and business tolerances.`,
      `Exception routing with owner, status, and resolution notes.`,
      `Run history and evidence for audit and migration sign-off.`,
      `Works with Snowflake, Databricks, SQL Server, Oracle, PostgreSQL, SAP, and flat files.`
    ],
    table: [
      ['Continuous reconciliation', 'Hourly or daily', 'Early warning on critical data flows'],
      ['Migration validation', 'Cutover window', 'Evidence that source and target agree'],
      ['Audit reconciliation', 'Monthly or quarterly', 'Signed-off control evidence']
    ],
    capLabel: `Capabilities`,
    capTitle: `Reconcile at the level your business needs`,
    capSubtitle: `Record-level matching, aggregate checks, or both, with rules that reflect how the business actually works.`,
    capabilities: [
      {
        title: `Source-to-target comparison`,
        body: `Compare keys, counts, sums, and full records across databases, warehouses, and files. Choose the comparison depth for each data set.`,
        link: `/blog/data-reconciliation-guide/`,
        linkLabel: `Data reconciliation guide`
      },
      {
        title: `Business rules and tolerances`,
        body: `Apply rounding, timing, currency, and threshold rules so the run reports real differences rather than expected variation.`
      },
      {
        title: `Exception workflow`,
        body: `Route mismatches to the right owner with context, status, and resolution notes. Nobody works from a static spreadsheet.`,
        link: `/blog/automated-data-reconciliation/`,
        linkLabel: `Automated reconciliation`
      },
      {
        title: `Audit trail`,
        body: `Keep a versioned history of runs, rules, findings, and resolutions for internal audit and migration sign-off.`
      },
      {
        title: `Cross-cloud coverage`,
        body: `Reconcile across Snowflake, Databricks, SQL Server, Oracle, PostgreSQL, SAP, and cloud storage without building a separate pipeline for each pair.`
      },
      {
        title: `Scheduling and alerts`,
        body: `Run on a schedule or on demand, and alert owners when a threshold is breached or a run fails.`
      }
    ],
    processTitle: `How a reconciliation run works`,
    processSubtitle: `Connect the systems, define the rules, run the comparison, and resolve the exceptions.`,
    steps: [
      { title: `Connect`, body: `Add source and target connections with read-only credentials and scoped access.` },
      { title: `Define`, body: `Choose keys, fields, aggregates, tolerances, and the owner for each exception type.` },
      { title: `Run`, body: `Execute on demand or on a schedule and compare records at scale.` },
      { title: `Resolve`, body: `Work exceptions, record resolutions, and keep the evidence for audit.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `Close faster and migrate with evidence`,
    outcomeBody: [
      `Finance and operations teams spend less time reconciling spreadsheets and more time resolving the exceptions that matter.`,
      `Migration and platform cutover decisions are backed by a repeatable comparison instead of a sample check.`,
      `Audit questions are answered from a run history rather than a reconstruction after the fact.`,
      STANDARDS
    ],
    platforms: ['Snowflake', 'Databricks', 'SQL Server', 'Oracle', 'PostgreSQL', 'SAP', 'Microsoft Fabric', 'Azure', 'AWS', 'Google Cloud'],
    proofTitle: `Common starting points`,
    proof: [
      ['ERP to warehouse:', 'Prove that finance data in the warehouse matches the ERP source.'],
      ['Migration:', 'Compare legacy and new platforms during parallel run and at cutover.'],
      ['Cross-cloud:', 'Reconcile data shared between Snowflake, Databricks, and operational systems.']
    ],
    proofHref: `/compare/`,
    proofLink: `Compare 4DAlert`,
    faqTitle: `Data reconciliation questions`,
    faq: [
      { q: `What is the difference between data reconciliation and data validation?`, a: `Data validation checks whether individual records meet rules such as format, range, or referential integrity. Data reconciliation compares two datasets to confirm they agree, often after a migration, a batch load, or a financial close. The two are complementary: validation catches bad records, reconciliation catches disagreement between systems.` },
      { q: `How much data can 4DAlert reconcile?`, a: `4DAlert is designed for enterprise data volumes and compares records, aggregates, and keys at scale. The practical run time depends on data volume, connection throughput, comparison depth, and the number of rules. We size a pilot against your actual systems rather than quoting a generic limit.` },
      { q: `Can we reconcile data across cloud platforms?`, a: `Yes. 4DAlert connects to cloud warehouses, relational databases, SAP, and files, so you can compare data across Snowflake, Databricks, SQL Server, Oracle, PostgreSQL, and cloud storage.` },
      { q: `How are mismatches handled?`, a: `Mismatches are written to an exception queue with the rule, the source and target values, and an owner. Owners record a resolution, and the full history is retained for audit.` },
      { q: `Does 4DAlert replace our existing ETL or quality tools?`, a: `No. It complements them. ETL moves data and quality tools validate records. 4DAlert proves that systems agree and gives you the evidence trail for close, migration, and audit.` }
    ],
    related: [
      { kind: `Guide`, title: `What is data reconciliation?`, desc: `Definitions, methods, controls, and the cost of manual reconciliation.`, href: `/blog/data-reconciliation-guide/` },
      { kind: `Guide`, title: `Automated data reconciliation`, desc: `How automation changes reconciliation speed, coverage, and evidence.`, href: `/blog/automated-data-reconciliation/` },
      { kind: `Tool`, title: `Reconciliation checklist`, desc: `A practical readiness checklist for a reconciliation program.`, href: `/tools/reconciliation-checklist/` },
      { kind: `Product`, title: `4DAlert Data Quality`, desc: `Monitor rules, freshness, and quality scorecards.`, href: `/products/data-quality/` }
    ],
    ...CTA
  },
  {
    url: '/products/data-quality/',
    title: `Data Quality Monitoring & Rules | 4DAlert`,
    description: `4DAlert monitors data quality with rules, profiling, freshness and volume checks, anomaly detection, scorecards, and owner-based alerting.`,
    keywords: `data quality software, data quality monitoring, data quality rules, data observability, data quality scorecard`,
    crumb: `Data Quality`,
    badge: `4DAlert product`,
    h1: `Data Quality Monitoring`,
    hero: `Know when data is wrong before the business does. 4DAlert profiles data, runs quality rules, monitors freshness and volume, and routes issues to the people who can fix them.`,
    stats: STATS,
    visualLabel: `Quality scorecard`,
    visualTag: `Sample data`,
    visualMetrics: [
      { label: 'Active checks', value: '1,284' },
      { label: 'Pass rate', value: '98.6%' },
      { label: 'Open incidents', value: '7' },
      { label: 'Freshness SLA', value: 'Met' }
    ],
    meterLabel: 'Quality score',
    meterValue: '98.6%',
    meterWidth: '98%',
    productName: `4DAlert Data Quality`,
    serviceType: `Data quality monitoring`,
    features: [
      `Rule library and custom checks`,
      `Column profiling and anomaly detection`,
      `Freshness and volume monitoring`,
      `Quality scorecards`,
      `Owner-based alert routing`,
      `Incident history and trend analysis`
    ],
    quickTitle: `What does data quality monitoring cover?`,
    quickAnswer: `Data quality monitoring checks whether data is complete, valid, unique, timely, and consistent with expectations. It combines rules, profiling, freshness, volume, and anomaly detection, then alerts the owner when a threshold is breached. 4DAlert runs those checks across databases, warehouses, and pipelines, records incidents, and reports quality trends by domain. The goal is to catch problems before they reach a dashboard, a model, or a customer.`,
    keyFacts: [
      `Rules for completeness, validity, uniqueness, range, and referential integrity.`,
      `Freshness and volume checks tied to service-level expectations.`,
      `Column profiling and anomaly detection for unexpected change.`,
      `Scorecards by domain, dataset, and owner.`,
      `Incident history for root cause and audit.`
    ],
    table: [
      ['Critical data elements', 'Daily or hourly', 'Early warning on revenue and risk data'],
      ['Pipeline monitoring', 'Every run', 'Fail fast before bad data spreads'],
      ['Domain scorecard', 'Weekly or monthly', 'Trend reporting for data owners']
    ],
    capLabel: `Capabilities`,
    capTitle: `Quality checks that match how the data is used`,
    capSubtitle: `A check is only useful if it reflects a real expectation and has an owner who can act.`,
    capabilities: [
      {
        title: `Rule library`,
        body: `Start with standard checks for completeness, validity, uniqueness, range, and referential integrity, then add domain-specific rules.`,
        link: `/blog/data-quality-framework/`,
        linkLabel: `Data quality framework`
      },
      {
        title: `Profiling and anomaly detection`,
        body: `Profile columns and detect unexpected shifts in distribution, null rate, or cardinality before a user reports a problem.`
      },
      {
        title: `Freshness and volume`,
        body: `Define expected arrival times and row counts, then alert when a pipeline is late, empty, or unusually large.`
      },
      {
        title: `Scorecards and ownership`,
        body: `Report quality by domain and assign an owner for every rule so issues have a path to resolution.`
      },
      {
        title: `Incident workflow`,
        body: `Track open incidents, root cause, resolution, and recurrence. Quality improves when the same issue does not return silently.`
      },
      {
        title: `Pipeline integration`,
        body: `Run checks inside dbt, Airflow, Databricks, Snowflake, or custom pipelines and block downstream use when a critical check fails.`
      }
    ],
    processTitle: `How a quality program starts`,
    processSubtitle: `Pick the data that matters, define expectations, run checks, and assign owners.`,
    steps: [
      { title: `Prioritize`, body: `Identify the critical data elements behind revenue, risk, and customer-facing reporting.` },
      { title: `Define`, body: `Write rules and thresholds with the business owner, not in isolation.` },
      { title: `Monitor`, body: `Run checks on schedule or in the pipeline and route failures to owners.` },
      { title: `Improve`, body: `Review trends, fix root causes, and retire checks that no longer reflect the business.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `Fewer surprises, faster fixes`,
    outcomeBody: [
      `Data owners learn about failures from an alert, not from an executive asking why a number changed.`,
      `The team can show quality trends by domain, which makes investment and prioritization concrete.`,
      `Root-cause work replaces repeated firefighting because incidents and resolutions are recorded.`,
      STANDARDS
    ],
    platforms: ['Snowflake', 'Databricks', 'SQL Server', 'Oracle', 'PostgreSQL', 'SAP', 'dbt', 'Airflow', 'Microsoft Fabric'],
    proofTitle: `Common starting points`,
    proof: [
      ['Revenue reporting:', 'Check the data behind bookings, revenue, and pipeline reporting first.'],
      ['Customer data:', 'Monitor completeness and duplicates in customer and contact records.'],
      ['Pipeline health:', 'Add freshness and volume checks to the pipelines that run overnight.']
    ],
    proofHref: `/compare/`,
    proofLink: `Compare 4DAlert`,
    faqTitle: `Data quality questions`,
    faq: [
      { q: `What are the dimensions of data quality?`, a: `Common dimensions include completeness, validity, uniqueness, timeliness, consistency, and accuracy. A useful rule set ties each dimension to a specific business expectation, such as an order date that cannot be in the future or a customer record that must have a valid identifier.` },
      { q: `How is data quality monitoring different from data testing?`, a: `Testing usually runs at development or deployment time. Monitoring runs continuously in production against real data. Both matter: tests catch defects before release, and monitoring catches changes in source systems, volumes, and business conditions after release.` },
      { q: `Do we need to write every rule ourselves?`, a: `No. 4DAlert provides standard checks and profiling that generate candidate rules, and your team adds domain-specific logic. The business owner should approve thresholds for critical data elements.` },
      { q: `Can checks run inside our pipelines?`, a: `Yes. Checks can run on a schedule or be called from dbt, Airflow, Databricks, Snowflake, or custom jobs. Critical failures can block downstream use.` },
      { q: `How do you measure data quality improvement?`, a: `Track pass rate, incident count, time to detect, time to resolve, and recurrence by domain. A scorecard is useful only if the underlying rules reflect decisions the business cares about.` }
    ],
    related: [
      { kind: `Guide`, title: `Data quality framework`, desc: `Dimensions, rules, ownership, and operating cadence.`, href: `/blog/data-quality-framework/` },
      { kind: `Guide`, title: `The real cost of bad data`, desc: `How to quantify rework, lost revenue, and decision risk.`, href: `/blog/real-cost-of-bad-data/` },
      { kind: `Tool`, title: `Cost of bad data calculator`, desc: `Estimate the annual cost of errors and rework.`, href: `/tools/data-quality-cost-calculator/` },
      { kind: `Product`, title: `4DAlert Data Reconciliation`, desc: `Prove that source and target systems agree.`, href: `/products/data-reconciliation/` }
    ],
    ...CTA
  },
  {
    url: '/products/master-data-management/',
    title: `Master Data Management Software | 4DAlert`,
    description: `4DAlert master data management software for domain modeling, entity matching, golden records, hierarchies, stewardship, and governance.`,
    keywords: `master data management software, MDM tool, golden record software, entity resolution software, data stewardship`,
    crumb: `Master Data Management`,
    badge: `4DAlert product`,
    h1: `Master Data Management`,
    hero: `Create one governed view of customers, products, suppliers, and other core entities. 4DAlert combines domain modeling, matching, survivorship, stewardship, and golden record history in one place.`,
    stats: STATS,
    visualLabel: `MDM workspace`,
    visualTag: `Sample data`,
    visualMetrics: [
      { label: 'Domains live', value: '3' },
      { label: 'Match rate', value: '97.4%' },
      { label: 'Golden records', value: '2.1M' },
      { label: 'Stewardship queue', value: '148' }
    ],
    meterLabel: 'Golden record coverage',
    meterValue: '87%',
    meterWidth: '87%',
    productName: `4DAlert Master Data Management`,
    serviceType: `Master data management`,
    features: [
      `Domain and entity modeling`,
      `Deterministic and probabilistic matching`,
      `Survivorship and golden records`,
      `Hierarchy and relationship management`,
      `Stewardship review queue`,
      `Versioned audit history`
    ],
    quickTitle: `What does 4DAlert MDM do?`,
    quickAnswer: `4DAlert master data management defines the core entities a business shares, matches records across source systems, applies survivorship rules, and publishes a governed golden record. It includes domain modeling, hierarchies, stewardship queues, and a versioned audit history. Teams use it to resolve duplicate customers, standardize products, and give finance, sales, and operations one trusted view without replacing every source system.`,
    keyFacts: [
      `Model customers, products, suppliers, locations, and custom domains.`,
      `Match with rules and probabilistic scoring, then review exceptions.`,
      `Publish golden records with versioned survivorship rules.`,
      `Manage hierarchies and relationships with effective dates.`,
      `Integrate with SAP, Salesforce, Dynamics 365, Snowflake, and Databricks.`
    ],
    table: [
      ['Domain pilot', '8-12 weeks', 'One governed domain with golden records'],
      ['Multi-domain rollout', 'Quarterly phases', 'Additional domains and shared governance'],
      ['Stewardship operations', 'Ongoing', 'Review queues, quality trends, and policy updates']
    ],
    capLabel: `Capabilities`,
    capTitle: `The building blocks of a governed domain`,
    capSubtitle: `Model the entity, match the records, choose the truth, and keep the history.`,
    capabilities: [
      {
        title: `Domain modeling`,
        body: `Define entities, attributes, critical data elements, identifiers, and relationships with business owners.`,
        link: `/blog/what-is-master-data-management/`,
        linkLabel: `MDM fundamentals`
      },
      {
        title: `Entity matching`,
        body: `Combine deterministic rules with probabilistic scoring, thresholds, and a review queue for ambiguous matches.`,
        link: `/blog/entity-resolution-ai/`,
        linkLabel: `Entity resolution`
      },
      {
        title: `Survivorship and golden records`,
        body: `Choose the winning value for each attribute with documented, testable rules, and keep a versioned history of every change.`
      },
      {
        title: `Hierarchies and relationships`,
        body: `Manage product, customer, and organizational hierarchies with effective dates so reporting stays consistent over time.`
      },
      {
        title: `Stewardship`,
        body: `Give data stewards a queue of exceptions with context, ownership, and resolution history.`
      },
      {
        title: `Governance integration`,
        body: `Connect definitions, quality thresholds, and audit evidence to your broader data governance operating model.`,
        link: `/data-management-mdm/`,
        linkLabel: `MDM consulting`
      }
    ],
    processTitle: `How an MDM rollout works`,
    processSubtitle: `Start with one domain and one decision, then extend the model.`,
    steps: [
      { title: `Model`, body: `Agree entities, attributes, identifiers, and owners for the first domain.` },
      { title: `Match`, body: `Configure rules and scoring, then review a sample with business stewards.` },
      { title: `Publish`, body: `Apply survivorship, create golden records, and integrate them into downstream systems.` },
      { title: `Govern`, body: `Operate the stewardship queue, monitor quality, and add domains.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `One trusted view, with the history to prove it`,
    outcomeBody: [
      `Sales, service, finance, and supply chain use the same customer, product, or supplier identifiers.`,
      `Duplicate records and manual reconciliation decline because matching and stewardship become a repeatable process.`,
      `Every merge, survivorship decision, and hierarchy change is versioned for audit.`,
      STANDARDS
    ],
    platforms: ['SAP', 'Salesforce', 'Microsoft Dynamics 365', 'Snowflake', 'Databricks', 'Microsoft Fabric', 'Azure', 'AWS', 'Informatica', 'Profisee', 'Semarchy', 'Reltio'],
    proofTitle: `Common starting points`,
    proof: [
      ['Customer:', 'Resolve duplicates across CRM, ERP, and support systems.'],
      ['Product:', 'Create one product hierarchy for pricing, inventory, and analytics.'],
      ['Supplier:', 'Resolve supplier duplicates and risk exposure across procurement.']
    ],
    proofHref: `/compare/`,
    proofLink: `Compare 4DAlert`,
    faqTitle: `Master data management questions`,
    faq: [
      { q: `Is 4DAlert an MDM platform or a matching tool?`, a: `It is an MDM platform for governed domains. It includes domain modeling, matching, survivorship, golden records, hierarchies, stewardship, and audit history. It can also be used for a narrower entity-resolution project before a full MDM rollout.` },
      { q: `How does matching work?`, a: `Matching combines deterministic rules on trusted identifiers with probabilistic scoring on attributes such as name, address, and date. Thresholds control automatic matches, and ambiguous cases go to a stewardship review queue.` },
      { q: `What is survivorship?`, a: `Survivorship is the set of rules that decides which source value becomes the golden record value for each attribute. Rules can prefer the most recent value, the most trusted source, the most complete value, or a business-specific priority.` },
      { q: `Can we keep our existing source systems?`, a: `Yes. MDM does not require replacing CRM, ERP, or operational systems. It creates a governed view and can write back or publish golden records to downstream systems.` },
      { q: `How long does a first domain take?`, a: `A focused pilot typically takes 8 to 12 weeks after discovery, depending on source-system access, data quality, and how quickly business owners agree on definitions and survivorship rules.` }
    ],
    related: [
      { kind: `Guide`, title: `What is master data management?`, desc: `Definitions, domains, architecture, and the business case.`, href: `/blog/what-is-master-data-management/` },
      { kind: `Guide`, title: `MDM implementation patterns`, desc: `Operating models and rollout patterns for enterprise MDM.`, href: `/blog/mdm-implementation-patterns/` },
      { kind: `Service`, title: `Data management and MDM consulting`, desc: `Strategy, governance, and delivery for MDM programs.`, href: `/data-management-mdm/` },
      { kind: `Product`, title: `4DAlert Data Quality`, desc: `Monitor quality rules and stewardship trends.`, href: `/products/data-quality/` }
    ],
    ...CTA
  },
  {
    url: '/products/schema-compare/',
    title: `Schema Compare & Change Detection | 4DAlert`,
    description: `4DAlert schema compare detects drift across environments, generates migration scripts, and adds review gates to database change delivery.`,
    keywords: `schema compare tool, schema diff, database schema comparison, schema drift detection, database migration automation`,
    crumb: `Schema Compare`,
    badge: `4DAlert product`,
    h1: `Schema Compare and Change Detection`,
    hero: `See exactly how environments differ before a change reaches production. 4DAlert compares schemas, detects drift, generates migration scripts, and gives database changes a reviewable path.`,
    stats: STATS,
    visualLabel: `Schema comparison`,
    visualTag: `Sample run`,
    visualMetrics: [
      { label: 'Objects compared', value: '4,812' },
      { label: 'Differences', value: '23' },
      { label: 'Unsafe changes', value: '2' },
      { label: 'Approval status', value: 'Review' }
    ],
    meterLabel: 'Environment alignment',
    meterValue: '99.5%',
    meterWidth: '99%',
    productName: `4DAlert Schema Compare`,
    serviceType: `Schema comparison and database change detection`,
    features: [
      `Environment-to-environment schema diff`,
      `Drift detection and alerts`,
      `Migration script generation`,
      `Review and approval gates`,
      `CI/CD integration`,
      `Rollback planning`
    ],
    quickTitle: `What does schema compare do?`,
    quickAnswer: `Schema compare identifies differences between database schemas, such as tables, columns, indexes, constraints, and procedures. 4DAlert compares development, test, and production environments, highlights unsafe changes, and generates migration scripts for review. It helps teams catch drift, prevent surprise production changes, and put database updates through the same review path as application code.`,
    keyFacts: [
      `Compare schemas across relational databases and cloud warehouses.`,
      `Detect drift between environments before release.`,
      `Generate migration scripts with a reviewable diff.`,
      `Flag destructive or unsafe changes.`,
      `Integrate with CI/CD and change approval workflows.`
    ],
    table: [
      ['Release check', 'Every deployment', 'Block unexpected schema differences'],
      ['Drift audit', 'Daily or weekly', 'Catch manual production changes'],
      ['Migration review', 'Per change', 'Approve a safe, reversible script']
    ],
    capLabel: `Capabilities`,
    capTitle: `Make schema change visible and reviewable`,
    capSubtitle: `A schema diff is only useful if it reaches the release process with enough context to approve or reject it.`,
    capabilities: [
      {
        title: `Environment diff`,
        body: `Compare schemas object by object and see added, removed, and changed tables, columns, indexes, constraints, and procedures.`
      },
      {
        title: `Drift detection`,
        body: `Detect manual production changes and environment divergence before they break a deployment or a report.`,
        link: `/blog/schema-drift/`,
        linkLabel: `Schema drift explained`
      },
      {
        title: `Migration scripts`,
        body: `Generate migration and rollback scripts from the diff, then review them before execution.`,
        link: `/blog/schema-migration-best-practices/`,
        linkLabel: `Migration best practices`
      },
      {
        title: `Safety checks`,
        body: `Flag destructive changes, locking operations, and changes that are likely to break dependent objects.`
      },
      {
        title: `CI/CD integration`,
        body: `Run schema comparison as a pipeline step and fail the build when an unapproved difference appears.`,
        link: `/blog/database-ci-cd-pipeline/`,
        linkLabel: `Database CI/CD`
      },
      {
        title: `Audit history`,
        body: `Keep a record of comparisons, approvals, and executed changes for release and audit review.`
      }
    ],
    processTitle: `How schema comparison fits a release`,
    processSubtitle: `Compare, review, approve, deploy, and verify.`,
    steps: [
      { title: `Compare`, body: `Diff the source and target environments and classify each change.` },
      { title: `Review`, body: `Inspect the generated script and the impact on dependent objects.` },
      { title: `Approve`, body: `Route the change through the approval gate and record the decision.` },
      { title: `Verify`, body: `Re-compare after deployment to confirm the environments match.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `No surprise schema changes in production`,
    outcomeBody: [
      `Release reviews show the actual schema delta instead of relying on a developer's memory or a manual checklist.`,
      `Drift is caught before it breaks a report, a pipeline, or an application deployment.`,
      `Database changes carry the same review and audit evidence as application code.`,
      STANDARDS
    ],
    platforms: ['SQL Server', 'Oracle', 'PostgreSQL', 'MySQL', 'Snowflake', 'Databricks', 'Microsoft Fabric', 'Azure SQL', 'Amazon Redshift'],
    proofTitle: `Common starting points`,
    proof: [
      ['Release safety:', 'Add a schema diff gate to the deployment pipeline.'],
      ['Drift:', 'Compare production to source control on a schedule.'],
      ['Migration:', 'Generate and review a rollback script before cutover.']
    ],
    proofHref: `/compare/`,
    proofLink: `Compare 4DAlert`,
    faqTitle: `Schema compare questions`,
    faq: [
      { q: `What is schema drift?`, a: `Schema drift is an unexpected difference between database schemas that should be the same, usually caused by manual production changes, hotfixes, or inconsistent deployment paths. It can break applications, reports, and pipelines. Detection requires comparing environments regularly and tying changes to a reviewed process.` },
      { q: `Does schema compare generate migration scripts?`, a: `Yes. 4DAlert generates a migration script from the diff, along with a rollback view where supported. The script should still be reviewed by an engineer before execution.` },
      { q: `Can it compare cloud warehouses?`, a: `Yes. It supports relational databases and cloud warehouses including SQL Server, Oracle, PostgreSQL, MySQL, Snowflake, Databricks, Microsoft Fabric, Azure SQL, and Amazon Redshift.` },
      { q: `How does it integrate with CI/CD?`, a: `Schema comparison can run as a pipeline step and fail the build when an unapproved difference appears. That makes schema change part of the same review and deployment path as application code.` },
      { q: `Does it replace database migration tools?`, a: `No. It complements them. Migration tools apply changes; schema compare shows what is different, flags risk, and verifies the result. Many teams use both.` }
    ],
    related: [
      { kind: `Guide`, title: `Schema compare guide`, desc: `How schema comparison works and what to look for in a tool.`, href: `/blog/schema-compare-guide/` },
      { kind: `Guide`, title: `Schema drift: causes and fixes`, desc: `Why environments diverge and how to detect it early.`, href: `/blog/schema-drift/` },
      { kind: `Service`, title: `Data engineering and DevOps`, desc: `Pipelines, database CI/CD, and platform operations.`, href: `/data-engineering-devops/` },
      { kind: `Guide`, title: `Database CI/CD pipeline`, desc: `Put schema changes through the same path as application code.`, href: `/blog/database-ci-cd-pipeline/` }
    ],
    ...CTA
  }
];

module.exports = { products };
