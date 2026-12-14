'use strict';

const { STATS, STANDARDS, CTA } = require('./growth-content-shared');

const services = [
  {
    url: '/data-engineering-devops/',
    title: `Data Engineering & DevOps Consulting | Performalytic`,
    description: `Design reliable data pipelines, database CI/CD, schema change automation, and observable data platforms with Performalytic's data engineering and DevOps team.`,
    keywords: `data engineering consulting, data DevOps, database CI/CD, data pipeline consulting, schema change management, data platform engineering`,
    crumb: `Data Engineering & DevOps`,
    badge: `Data platform engineering`,
    h1: `Data Engineering & DevOps Consulting`,
    hero: `Build pipelines, schemas, and platform operations that ship changes safely. Performalytic designs data engineering and database DevOps programs for enterprises running Snowflake, Databricks, Fabric, SAP, and relational estates.`,
    stats: STATS,
    visualLabel: `Release blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'Pipeline tests', value: 'In CI' },
      { label: 'Schema review', value: 'Automated' },
      { label: 'Change rollback', value: 'Documented' },
      { label: 'Lineage', value: 'Column-level' }
    ],
    meterLabel: 'Environment coverage',
    meterValue: 'Target 100%',
    meterWidth: '82%',
    serviceName: `Data Engineering & DevOps`,
    serviceType: `Data engineering, database CI/CD, and data platform operations`,
    quickTitle: `What is data engineering and DevOps?`,
    quickAnswer: `Data engineering and DevOps is the practice of building, testing, deploying, and operating the pipelines, schemas, and platforms that move enterprise data. It combines pipeline engineering, database change management, CI/CD, observability, and cost control so data teams can release changes safely and keep trust in production. Performalytic delivers it as a scoped program: assess the estate, design the target architecture, automate delivery, then operate and improve it.`,
    keyFacts: [
      `Pipeline engineering across batch, streaming, and reverse ETL.`,
      `Database CI/CD with schema diff, review gates, and rollback.`,
      `Observability for freshness, volume, schema, and quality.`,
      `Platform cost and performance tuning across Snowflake, Databricks, and Fabric.`,
      `Delivery in Chicago, India, or hybrid teams aligned to your time zone.`
    ],
    table: [
      ['Assessment', '2-4 weeks', 'Estate map, risk register, and prioritized roadmap'],
      ['Build', '6-12 weeks', 'Automated pipelines, release process, and observability'],
      ['Operate', 'Ongoing', 'SLOs, monitoring, incident response, and optimization']
    ],
    capLabel: `What we deliver`,
    capTitle: `From fragile pipelines to a governed release process`,
    capSubtitle: `One team across pipeline engineering, database change management, and platform operations.`,
    capabilities: [
      {
        title: `Data pipeline engineering`,
        body: `Batch, streaming, and reverse ETL pipelines with tests, lineage, and contract checks. We build for replay, backfill, and partial failure, not just the happy path.`,
        link: `/blog/database-ci-cd-pipeline/`,
        linkLabel: `Read the CI/CD guide`
      },
      {
        title: `Database CI/CD`,
        body: `Schema diff, migration review, environment promotion, and rollback for relational databases and cloud warehouses. Changes move through the same controls as application code.`,
        link: `/blog/database-change-management/`,
        linkLabel: `Database change management`
      },
      {
        title: `Schema change management`,
        body: `Detect drift, block unsafe changes, and keep models aligned across development, test, and production. Every change carries an owner, a diff, and an approval trail.`,
        link: `/blog/schema-drift/`,
        linkLabel: `Understand schema drift`
      },
      {
        title: `Data observability`,
        body: `Freshness, volume, schema, and quality checks with alert routing and named ownership. Incidents are detected before a dashboard or model is trusted.`,
        link: `/blog/data-quality-framework/`,
        linkLabel: `Build a quality framework`
      },
      {
        title: `Platform modernization`,
        body: `Migrate legacy warehouses and ETL to Snowflake, Databricks, Fabric, or cloud-native stacks with parallel runs, reconciliation, and cutover controls.`
      },
      {
        title: `Cost and performance`,
        body: `Tune warehouses, jobs, and storage with cost guardrails, workload isolation, and query-level accountability. Performance work is tied to a measured baseline.`
      }
    ],
    processTitle: `A four-stage delivery model`,
    processSubtitle: `Start with the highest-risk release path, prove the controls, then extend them across the estate.`,
    steps: [
      { title: `Assess`, body: `Map pipelines, schemas, deployment paths, and incident history. Identify the changes that create the most risk.` },
      { title: `Design`, body: `Define the target architecture, branching model, test strategy, and rollback rules before writing production code.` },
      { title: `Automate`, body: `Build pipelines and release controls in one vertical slice, then extend the pattern to the next domain.` },
      { title: `Operate`, body: `Run SLOs, monitor freshness and failures, review cost, and improve the process with measured evidence.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `What changes when delivery is engineered`,
    outcomeBody: [
      `Releases become boring. Schema changes, pipeline updates, and configuration moves follow a reviewed path with a rollback plan, so production risk is visible before deployment.`,
      `Incidents are caught earlier. Freshness, volume, schema, and quality checks create an evidence trail instead of a dashboard surprise.`,
      `Cost becomes a design input. Warehouse spend, job runtimes, and storage are reviewed against the workload that creates them.`,
      STANDARDS
    ],
    platforms: ['Snowflake', 'Databricks', 'Microsoft Fabric', 'dbt', 'Airflow', 'Azure Data Factory', 'AWS', 'Azure', 'GCP', 'SQL Server', 'PostgreSQL', 'Oracle', 'SAP'],
    proofTitle: `Where to start`,
    proof: [
      ['Release risk:', 'Start with schema diff and migration review on the database that changes most often.'],
      ['Pipeline trust:', 'Add freshness and volume checks to the pipelines that feed revenue reporting.'],
      ['Cost:', 'Profile warehouse spend and isolate the workloads that drive it.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    faqTitle: `Data engineering and DevOps questions`,
    faq: [
      { q: `What does a data engineering and DevOps engagement include?`, a: `It typically covers an assessment of pipelines and schemas, a target architecture, automated deployment and testing, observability, and an operating model. The first phase is scoped to one or two high-risk data domains so value is proven before a wider rollout.` },
      { q: `Do you work with our existing CI/CD tooling?`, a: `Yes. We work with GitHub Actions, GitLab CI, Azure DevOps, Jenkins, Bitbucket Pipelines, and cloud-native deployment services. The goal is to fit the controls into the toolchain your team already supports.` },
      { q: `Can you automate database changes without downtime?`, a: `In most cases, yes. We use expand-and-contract migrations, online schema change patterns, compatibility views, and phased cutovers. The safe pattern depends on the database engine, data volume, and how the application reads the schema.` },
      { q: `How do you measure pipeline reliability?`, a: `We define service-level objectives for freshness, completion, and quality, then track failure rate, mean time to detect, mean time to recover, and the percentage of changes that pass automated checks.` },
      { q: `Do you support Snowflake, Databricks, and Microsoft Fabric?`, a: `Yes. We deliver across Snowflake, Databricks, Microsoft Fabric, Synapse, BigQuery, Redshift, and traditional relational platforms, including SAP and Oracle estates.` }
    ],
    related: [
      { kind: `Guide`, title: `Database CI/CD pipeline guide`, desc: `How to put schema changes through the same review and release path as application code.`, href: `/blog/database-ci-cd-pipeline/` },
      { kind: `Guide`, title: `Schema drift: causes and fixes`, desc: `Why environments diverge and how to detect drift before it breaks a release.`, href: `/blog/schema-drift/` },
      { kind: `Product`, title: `4DAlert Schema Compare`, desc: `Compare environments, detect drift, and generate migration scripts.`, href: `/products/schema-compare/` },
      { kind: `Tool`, title: `Data reconciliation checklist`, desc: `A practical checklist for validating a migration or a critical data flow.`, href: `/tools/reconciliation-checklist/` }
    ],
    ...CTA
  },
  {
    url: '/data-management-mdm/',
    title: `Master Data Management & Governance Consulting | Performalytic`,
    description: `Plan and deliver master data management, entity resolution, data quality, and governance programs that create one trusted view of customers, products, suppliers, and finance.`,
    keywords: `master data management consulting, MDM implementation, data governance consulting, data quality consulting, entity resolution, golden record`,
    crumb: `Data Management & MDM`,
    badge: `Trusted enterprise data`,
    h1: `Master Data Management & Data Governance Consulting`,
    hero: `Create one trusted view of the entities your business runs on. Performalytic designs master data management, entity resolution, data quality, and governance programs that survive contact with real operations.`,
    stats: STATS,
    visualLabel: `MDM blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'Priority domains', value: 'Customer, product' },
      { label: 'Matching', value: 'Probabilistic + rules' },
      { label: 'Stewardship', value: 'Named owners' },
      { label: 'Golden record', value: 'Versioned' }
    ],
    meterLabel: 'Domain coverage',
    meterValue: 'Phased',
    meterWidth: '68%',
    serviceName: `Master Data Management & Data Governance`,
    serviceType: `Master data management, entity resolution, data quality, and data governance`,
    quickTitle: `What is master data management?`,
    quickAnswer: `Master data management is the discipline of defining, matching, governing, and sharing the core entities a business uses everywhere: customers, products, suppliers, locations, employees, and finance dimensions. An MDM program creates consistent identifiers, resolves duplicates, assigns stewardship, and publishes a trusted golden record. Performalytic delivers MDM as a phased program, starting with one domain and one measurable business outcome rather than a multi-year platform build.`,
    keyFacts: [
      `Domain discovery and business-critical data element definition.`,
      `Deterministic and probabilistic matching with survivorship rules.`,
      `Stewardship workflows, golden record versioning, and audit history.`,
      `Governance councils, policies, and measurable quality thresholds.`,
      `Integration with SAP, Salesforce, Dynamics 365, Snowflake, and Databricks.`
    ],
    table: [
      ['MDM assessment', '3-5 weeks', 'Domain map, business case, and operating model'],
      ['Design and pilot', '8-12 weeks', 'Data model, match rules, stewardship, and pilot domain'],
      ['Scale and operate', 'Ongoing', 'Additional domains, monitoring, and governance cadence']
    ],
    capLabel: `Capabilities`,
    capTitle: `MDM built around decisions, not just records`,
    capSubtitle: `A golden record only matters if it improves a quote, an order, a claim, a report, or a compliance answer.`,
    capabilities: [
      {
        title: `MDM strategy and business case`,
        body: `Identify the domains, decisions, and pain that justify MDM. Quantify duplicate records, rework, reporting conflict, and compliance exposure before choosing a platform.`,
        link: `/blog/what-is-master-data-management/`,
        linkLabel: `MDM fundamentals`
      },
      {
        title: `Entity resolution`,
        body: `Match records across systems with deterministic rules, probabilistic scoring, thresholds, and review queues. Every merge and unmerge is auditable.`,
        link: `/blog/entity-resolution-ai/`,
        linkLabel: `Entity resolution explained`
      },
      {
        title: `Data quality and stewardship`,
        body: `Define quality dimensions, thresholds, and ownership. Stewards work from exception queues instead of chasing spreadsheets.`,
        link: `/blog/data-quality-framework/`,
        linkLabel: `Data quality framework`
      },
      {
        title: `Governance operating model`,
        body: `Stand up the council, roles, policies, and escalation paths that keep definitions and ownership current after the project ends.`
      },
      {
        title: `Reference and hierarchy management`,
        body: `Manage code sets, hierarchies, and relationships with effective dates so finance, sales, and supply chain report from the same structure.`
      },
      {
        title: `MDM platform delivery`,
        body: `Implement or rationalize MDM tooling alongside SAP, Salesforce, Dynamics 365, Snowflake, Databricks, and custom applications.`
      }
    ],
    processTitle: `A phased MDM delivery model`,
    processSubtitle: `Prove one domain, one decision, and one measurable outcome before expanding the program.`,
    steps: [
      { title: `Discover`, body: `Interview business owners, profile source systems, and quantify duplicates, conflict, and rework.` },
      { title: `Define`, body: `Agree the entity model, critical data elements, match rules, survivorship, and stewardship roles.` },
      { title: `Implement`, body: `Build the pipeline, matching, golden record, exception queue, and integrations for the pilot domain.` },
      { title: `Govern`, body: `Run the council, monitor quality, expand domains, and keep definitions aligned to the business.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `One version of the customer, product, or supplier`,
    outcomeBody: [
      `Sales, service, finance, and supply chain work from the same identifiers and definitions, so reporting disagreements are resolved at the source rather than in a meeting.`,
      `Duplicate records, manual reconciliation, and failed onboarding drop because matching and stewardship become a repeatable process with named owners.`,
      `Audit and compliance answers become faster when golden records, merges, and changes carry a versioned history.`,
      STANDARDS
    ],
    platforms: ['SAP', 'Salesforce', 'Microsoft Dynamics 365', 'Snowflake', 'Databricks', 'Informatica', 'Profisee', 'Semarchy', 'Reltio', 'Azure', 'AWS'],
    proofTitle: `Where to start`,
    proof: [
      ['Customer domain:', 'Match customer records across CRM, ERP, and support to improve onboarding and reporting.'],
      ['Product domain:', 'Create one product hierarchy for pricing, inventory, and analytics.'],
      ['Supplier domain:', 'Resolve supplier duplicates and risk exposure across procurement systems.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    faqTitle: `Master data management questions`,
    faq: [
      { q: `How long does an MDM program take?`, a: `A focused pilot for one domain typically takes 8 to 12 weeks after a 3 to 5 week assessment. Enterprise rollouts across multiple domains usually run in phases over several quarters. The timeline depends on source-system complexity, data quality, and how quickly business owners can agree on definitions.` },
      { q: `Should we build or buy MDM software?`, a: `It depends on the number of domains, existing tooling, and the speed required. A buy decision often makes sense when you need stewardship workflows, matching, and audit history quickly. A build decision can make sense when the domain is narrow and the team already has strong platform engineering. We assess both options before recommending a path.` },
      { q: `How do you handle duplicate customer records?`, a: `We combine deterministic matching on trusted identifiers with probabilistic scoring on names, addresses, and other attributes. Thresholds route clear matches automatically, while ambiguous cases go to a stewardship review queue. Merges and unmerges are versioned and auditable.` },
      { q: `What is a golden record?`, a: `A golden record is the governed, survivorship-based view of an entity assembled from multiple source systems. It is not simply the last updated record. The rules that choose each attribute are documented, testable, and owned by the business.` },
      { q: `How does MDM connect to data governance?`, a: `MDM supplies the entity definitions, quality thresholds, and stewardship workflow. Governance supplies the decision rights, policies, and escalation path. Running MDM without governance usually produces a technically correct record that the business does not trust.` }
    ],
    related: [
      { kind: `Guide`, title: `What is master data management?`, desc: `Definitions, domains, architecture patterns, and the business case for MDM.`, href: `/blog/what-is-master-data-management/` },
      { kind: `Guide`, title: `Data quality framework`, desc: `How to define dimensions, thresholds, ownership, and monitoring.`, href: `/blog/data-quality-framework/` },
      { kind: `Product`, title: `4DAlert Master Data Management`, desc: `Model domains, match records, and govern golden records.`, href: `/products/master-data-management/` },
      { kind: `Product`, title: `4DAlert Data Quality`, desc: `Monitor rules, freshness, and quality scorecards.`, href: `/products/data-quality/` }
    ],
    ...CTA
  },
  {
    url: '/ai-consulting/',
    title: `AI Consulting for Enterprise Data Teams | Performalytic`,
    description: `Turn AI ambition into a governed production capability. Performalytic delivers AI strategy, RAG systems, AI agents, evaluation, and governance on enterprise data.`,
    keywords: `AI consulting, generative AI consulting, enterprise AI strategy, RAG consulting, AI agent development, AI governance`,
    crumb: `AI Consulting`,
    badge: `Applied AI, not demos`,
    h1: `AI Consulting for Enterprise Data Teams`,
    hero: `Move from AI experiments to a governed production capability. Performalytic connects AI strategy, retrieval, agents, evaluation, and data foundations so pilots reach real users with measurable value.`,
    stats: STATS,
    visualLabel: `AI delivery blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'Use cases', value: 'Scored by value' },
      { label: 'Retrieval', value: 'Grounded + cited' },
      { label: 'Evaluation', value: 'Before release' },
      { label: 'Guardrails', value: 'Policy-bound' }
    ],
    meterLabel: 'Pilot-to-production path',
    meterValue: 'Defined',
    meterWidth: '74%',
    serviceName: `AI Consulting`,
    serviceType: `AI strategy, retrieval-augmented generation, AI agents, evaluation, and AI governance`,
    quickTitle: `What does an AI consulting engagement deliver?`,
    quickAnswer: `An AI consulting engagement turns a business use case into a tested, governed capability. It covers use-case selection, data readiness, architecture, retrieval or agent design, evaluation, guardrails, and an operating model. Performalytic focuses on production outcomes: a defined user, a measurable baseline, a safe failure mode, and a path to scale. We do not stop at a demo or a strategy deck.`,
    keyFacts: [
      `Use-case portfolio scored by value, feasibility, and risk.`,
      `RAG and agent architectures grounded in governed enterprise data.`,
      `Evaluation sets, human review, and release gates before launch.`,
      `Policy, access control, and audit trails aligned to NIST AI RMF.`,
      `Delivery on Azure, AWS, GCP, Databricks, Snowflake, and Fabric.`
    ],
    table: [
      ['AI readiness', '2-4 weeks', 'Use-case portfolio, data gaps, and risk assessment'],
      ['Pilot', '6-10 weeks', 'Working system, evaluation results, and user feedback'],
      ['Production and governance', 'Ongoing', 'Guardrails, monitoring, retraining, and operating model']
    ],
    capLabel: `Capabilities`,
    capTitle: `From use case to governed production`,
    capSubtitle: `AI value depends on the data, evaluation, and controls around the model, not the model alone.`,
    capabilities: [
      {
        title: `AI strategy and portfolio`,
        body: `Score use cases by business value, data readiness, feasibility, and risk. Kill weak ideas early and fund the ones with a measurable user outcome.`,
        link: `/blog/responsible-ai-framework/`,
        linkLabel: `Responsible AI framework`
      },
      {
        title: `RAG and knowledge systems`,
        body: `Design retrieval, chunking, metadata, access control, citation, and evaluation for enterprise knowledge assistants that answer from trusted sources.`,
        link: `/blog/enterprise-rag-architecture/`,
        linkLabel: `Enterprise RAG architecture`
      },
      {
        title: `AI agents and workflow automation`,
        body: `Build agents with bounded tools, explicit permissions, human approval points, and failure handling. Autonomy is earned by evaluation, not assumed.`,
        link: `/blog/ai-agents-enterprise/`,
        linkLabel: `AI agents in the enterprise`
      },
      {
        title: `Evaluation and quality`,
        body: `Create golden sets, task-specific metrics, regression tests, and human review. Every release is compared against the baseline before it reaches users.`
      },
      {
        title: `AI governance and risk`,
        body: `Define acceptable use, data handling, model risk, vendor review, and audit evidence aligned to the NIST AI Risk Management Framework and your existing controls.`
      },
      {
        title: `Data foundations for AI`,
        body: `Fix the freshness, lineage, quality, and access gaps that make AI unreliable. Retrieval and agents are only as trustworthy as the data they can reach.`
      }
    ],
    processTitle: `A four-stage AI delivery model`,
    processSubtitle: `Frame the use case, prove it with evaluation, harden the controls, then scale the pattern.`,
    steps: [
      { title: `Frame`, body: `Define the user, decision, baseline, data sources, risk, and success metric.` },
      { title: `Prove`, body: `Build the smallest working system and test it against real tasks and a golden evaluation set.` },
      { title: `Harden`, body: `Add access control, guardrails, monitoring, human review, and failure handling.` },
      { title: `Scale`, body: `Reuse the architecture, evaluation harness, and governance pattern for the next use case.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `AI that reaches users with evidence`,
    outcomeBody: [
      `Teams get a working system, not a concept. The pilot has a defined user group, a baseline, evaluation results, and a documented path to production.`,
      `Risk is designed in. Access control, retrieval boundaries, human approval, logging, and fallback behavior are part of the architecture rather than an afterthought.`,
      `The next use case is faster because the evaluation harness, data connectors, and governance pattern are reusable.`,
      STANDARDS
    ],
    platforms: ['Azure OpenAI', 'OpenAI', 'Anthropic', 'Databricks', 'Snowflake', 'Microsoft Fabric', 'LangGraph', 'Azure AI Search', 'Pinecone', 'AWS Bedrock', 'Google Vertex AI'],
    proofTitle: `Where to start`,
    proof: [
      ['Knowledge assistant:', 'Ground answers in governed documents with citations and access control.'],
      ['Operations agent:', 'Automate a bounded workflow with human approval and an audit trail.'],
      ['AI readiness:', 'Assess data, use cases, and controls before committing to a platform.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    faqTitle: `Enterprise AI questions`,
    faq: [
      { q: `How do you choose the first AI use case?`, a: `We score candidates by business value, data readiness, technical feasibility, user adoption, and risk. The best first use case usually has a clear user, a measurable baseline, accessible source data, and a failure mode the business can tolerate while the system is evaluated.` },
      { q: `What is retrieval-augmented generation?`, a: `Retrieval-augmented generation, or RAG, combines a language model with a search layer over trusted content. The model answers from retrieved passages instead of relying only on its training data. A production RAG system also needs chunking, metadata, access control, citation, evaluation, and monitoring.` },
      { q: `How do you evaluate an AI system?`, a: `We build a golden set of real tasks and expected answers, then measure task-specific accuracy, groundedness, citation quality, refusal behavior, latency, and cost. Human review covers the cases automation cannot judge. Every release is compared against the previous baseline.` },
      { q: `Can AI agents take actions in our systems?`, a: `Yes, when the action is bounded and auditable. We define the tools, permissions, approval points, rate limits, and rollback path. High-impact actions require human confirmation, and every tool call is logged.` },
      { q: `How does AI governance fit into the project?`, a: `Governance is part of the design. We map the use case to your risk framework, define acceptable use and data handling, review vendors, and produce the evidence needed for internal audit. The NIST AI Risk Management Framework is a common reference.` }
    ],
    related: [
      { kind: `Guide`, title: `Enterprise RAG architecture`, desc: `Retrieval, chunking, access control, citations, and evaluation for production systems.`, href: `/blog/enterprise-rag-architecture/` },
      { kind: `Guide`, title: `AI agents in the enterprise`, desc: `Architecture, permissions, human approval, and failure handling for agentic systems.`, href: `/blog/ai-agents-enterprise/` },
      { kind: `Tool`, title: `RAG readiness assessment`, desc: `Score your data, content, evaluation, and governance readiness.`, href: `/tools/rag-readiness-assessment/` },
      { kind: `Service`, title: `Data engineering and DevOps`, desc: `Fix the pipelines and quality issues that make AI unreliable.`, href: `/data-engineering-devops/` }
    ],
    ...CTA
  }
];

const locals = [
  {
    url: '/chicago/data-analytics-consulting/',
    title: `Data Analytics Consulting in Chicago | Performalytic`,
    description: `Chicago data analytics consulting for BI modernization, data modeling, self-service analytics, and analytics operations. Meet our team at 111 W. Jackson Blvd.`,
    keywords: `data analytics consulting Chicago, BI consulting Chicago, Power BI consultant Chicago, analytics consulting firm Chicago`,
    crumb: `Data Analytics Consulting`,
    city: `Chicago`,
    badge: `Chicago-based delivery`,
    h1: `Data Analytics Consulting in Chicago`,
    hero: `Work with a Chicago data analytics team that can sit in the room with your business owners. Performalytic modernizes BI, fixes data models, and builds analytics operations for Chicago enterprises across finance, healthcare, manufacturing, and logistics.`,
    stats: STATS,
    visualLabel: `Chicago analytics blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'Engagement', value: 'Onsite + hybrid' },
      { label: 'First output', value: 'Decision map' },
      { label: 'BI platforms', value: 'Power BI, Tableau' },
      { label: 'Data platforms', value: 'Snowflake, Fabric' }
    ],
    meterLabel: 'Analytics adoption path',
    meterValue: 'Phased',
    meterWidth: '76%',
    serviceName: `Data Analytics Consulting`,
    serviceType: `Data analytics strategy, BI modernization, data modeling, and analytics operations`,
    quickTitle: `What does a Chicago data analytics consultant do?`,
    quickAnswer: `A Chicago data analytics consultant helps local teams turn scattered reports and conflicting metrics into a governed analytics capability. That includes interviewing business owners, defining metrics, modeling data, modernizing BI, enabling self-service, and running analytics operations. Performalytic delivers onsite workshops from our Chicago office and hybrid delivery with global engineering teams, so local context and scale are not a trade-off.`,
    keyFacts: [
      `Chicago HQ at 111 W. Jackson Blvd, Suite 1700.`,
      `Onsite discovery, workshops, and executive readouts.`,
      `Power BI, Tableau, Snowflake, Databricks, and Microsoft Fabric.`,
      `Industry experience in financial services, healthcare, manufacturing, and logistics.`,
      `Hybrid delivery with India-based engineering centers.`
    ],
    table: [
      ['Analytics assessment', '2-3 weeks', 'Decision map, metric definitions, and prioritized roadmap'],
      ['BI modernization', '6-12 weeks', 'Semantic model, governed reports, and adoption plan'],
      ['Managed analytics', 'Ongoing', 'Release cadence, quality checks, and enablement']
    ],
    capLabel: `Capabilities`,
    capTitle: `Analytics that Chicago teams actually use`,
    capSubtitle: `A dashboard is not an outcome. We design around the decision, the owner, and the action that follows.`,
    capabilities: [
      {
        title: `Analytics strategy`,
        body: `Map decisions to metrics, owners, and data sources. Identify which reports can be retired and which gaps actually block action.`,
        link: `/blog/choose-right-analytics-platform/`,
        linkLabel: `Choose a BI platform`
      },
      {
        title: `BI modernization`,
        body: `Rebuild legacy reports on a governed semantic model, reduce duplicate metrics, and improve performance without a big-bang cutover.`,
        link: `/bi-integration/`,
        linkLabel: `BI integration services`
      },
      {
        title: `Data modeling`,
        body: `Design dimensional and semantic models that are understandable, testable, and fast enough for daily use.`,
        link: `/products/enterprise-data-modeling/`,
        linkLabel: `Data modeling with 4DAlert`
      },
      {
        title: `Self-service enablement`,
        body: `Define certified datasets, naming conventions, and training so business analysts can answer their own questions safely.`
      },
      {
        title: `Embedded analytics`,
        body: `Put metrics inside the applications customers and operations teams already use, with access control and performance budgets.`
      },
      {
        title: `Analytics operations`,
        body: `Run a release cadence, monitor freshness and quality, and manage ownership after launch.`
      }
    ],
    processTitle: `A Chicago delivery model`,
    processSubtitle: `Local discovery, global engineering, and a measurable first release.`,
    steps: [
      { title: `Listen`, body: `Meet business owners in Chicago, review current reports, and document where decisions stall.` },
      { title: `Define`, body: `Agree metrics, owners, data sources, and the first release that proves the model.` },
      { title: `Build`, body: `Engineer the model and reports with quality checks, documentation, and enablement.` },
      { title: `Adopt`, body: `Train users, measure usage, retire duplicates, and set the ongoing operating cadence.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `Fewer reports, better decisions`,
    outcomeBody: [
      `Business owners get a smaller set of trusted metrics with clear definitions, owners, and freshness expectations.`,
      `Analysts spend less time reconciling spreadsheets and more time answering questions, because the semantic model and certified datasets carry the logic.`,
      `Chicago teams get local face time without losing access to a larger engineering organization.`,
      STANDARDS
    ],
    platforms: ['Power BI', 'Tableau', 'Snowflake', 'Databricks', 'Microsoft Fabric', 'Azure', 'SQL Server', 'SAP', 'Salesforce'],
    proofTitle: `Where to start`,
    proof: [
      ['Metric conflict:', 'Agree definitions for the ten metrics that appear in every executive review.'],
      ['Report sprawl:', 'Inventory reports, measure usage, and retire duplicates in phases.'],
      ['Slow dashboards:', 'Profile the semantic model and fix the queries users wait on every day.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    localTitle: `A Chicago data analytics team you can meet in person`,
    localBody: [
      `Chicago is a city of headquarters, regulated industries, and complex operating models. Analytics problems here rarely come from a lack of data. They come from definitions that drift between finance, operations, and technology, and from reports that were built for a previous decision.`,
      `Our Chicago team runs discovery and workshops onsite, then connects those decisions to engineering delivery across our global centers. That means your business owners get local context and your platform work gets the capacity to finish.`
    ],
    localProof: ['Financial services', 'Healthcare', 'Manufacturing', 'Transportation and logistics', 'Retail and consumer'],
    faqTitle: `Chicago data analytics questions`,
    faq: [
      { q: `Do you offer onsite analytics consulting in Chicago?`, a: `Yes. Discovery, workshops, executive readouts, and enablement can be delivered onsite at your Chicago office or at our office at 111 W. Jackson Blvd. Engineering and ongoing support can be hybrid or remote.` },
      { q: `Which Chicago industries do you serve?`, a: `We work with financial services, healthcare, manufacturing, transportation and logistics, retail, and professional services organizations. The common thread is a need to connect complex operational data to a decision that has to be made repeatedly.` },
      { q: `How quickly can an analytics project start?`, a: `A discovery or assessment can usually start within two to three weeks. A focused first release, such as a governed metric layer or a rebuilt executive dashboard, typically takes six to twelve weeks depending on data access and source-system complexity.` },
      { q: `Do you support hybrid and remote teams?`, a: `Yes. We use a hybrid model with local Chicago presence for discovery, workshops, and stakeholder alignment, and distributed engineering for build and operations.` },
      { q: `Where is your Chicago office?`, a: `Performalytic is located at 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, in the Chicago Loop.` }
    ],
    related: [
      { kind: `Hub`, title: `Chicago data consulting`, desc: `Explore all Performalytic services and local delivery options in Chicago.`, href: `/chicago/` },
      { kind: `Service`, title: `BI integration`, desc: `Connect BI tools, semantic models, and governed data sources.`, href: `/bi-integration/` },
      { kind: `Guide`, title: `How to choose a BI platform`, desc: `A practical comparison framework for analytics platform decisions.`, href: `/blog/choose-right-analytics-platform/` },
      { kind: `Tool`, title: `Data ROI calculator`, desc: `Estimate the value of a data or analytics initiative.`, href: `/tools/data-roi-calculator/` }
    ],
    ...CTA
  },
  {
    url: '/chicago/ai-consulting/',
    title: `AI Consulting in Chicago | Performalytic`,
    description: `Chicago AI consulting for enterprise strategy, RAG systems, AI agents, evaluation, and governance. Meet our team in the Chicago Loop.`,
    keywords: `AI consulting Chicago, generative AI consulting Chicago, RAG consulting Chicago, AI strategy consultant Chicago`,
    crumb: `AI Consulting`,
    city: `Chicago`,
    badge: `Chicago AI delivery`,
    h1: `AI Consulting in Chicago`,
    hero: `Turn AI pilots into governed systems your Chicago teams can trust. Performalytic connects use-case selection, retrieval, agents, evaluation, and data readiness for enterprises in the Chicago Loop and across the Midwest.`,
    stats: STATS,
    visualLabel: `Chicago AI blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'First step', value: 'Use-case scorecard' },
      { label: 'Retrieval', value: 'Cited answers' },
      { label: 'Evaluation', value: 'Golden set' },
      { label: 'Governance', value: 'NIST AI RMF' }
    ],
    meterLabel: 'Readiness path',
    meterValue: 'Assessed',
    meterWidth: '72%',
    serviceName: `AI Consulting`,
    serviceType: `AI strategy, RAG, AI agents, evaluation, and AI governance`,
    quickTitle: `What does a Chicago AI consultant deliver?`,
    quickAnswer: `A Chicago AI consultant helps local leadership choose the right use cases, prepare the data, and build governed systems that reach production. Performalytic delivers AI readiness assessments, RAG and agent pilots, evaluation harnesses, and governance from our Chicago office, with engineering support from our global delivery centers. The output is a working system, a measured baseline, and a clear scale decision.`,
    keyFacts: [
      `Chicago HQ at 111 W. Jackson Blvd, Suite 1700.`,
      `AI readiness, use-case scoring, and executive alignment.`,
      `RAG, knowledge assistants, and bounded AI agents.`,
      `Evaluation, guardrails, and NIST AI RMF alignment.`,
      `Onsite workshops with hybrid engineering delivery.`
    ],
    table: [
      ['AI readiness', '2-4 weeks', 'Use-case portfolio, data gaps, and risk view'],
      ['Pilot', '6-10 weeks', 'Working system, evaluation results, and user feedback'],
      ['Production and governance', 'Ongoing', 'Guardrails, monitoring, and operating model']
    ],
    capLabel: `Capabilities`,
    capTitle: `AI that survives contact with Chicago operations`,
    capSubtitle: `The model is the easy part. The data, evaluation, permissions, and adoption determine whether it works.`,
    capabilities: [
      {
        title: `AI readiness and use-case scoring`,
        body: `Assess data, infrastructure, skills, risk, and candidate use cases. Rank them by value and feasibility before committing budget.`,
        link: `/ai-consulting/`,
        linkLabel: `AI consulting services`
      },
      {
        title: `RAG and knowledge assistants`,
        body: `Build assistants that answer from governed documents with citations, access control, and retrieval evaluation.`,
        link: `/blog/enterprise-rag-architecture/`,
        linkLabel: `RAG architecture guide`
      },
      {
        title: `AI agents and workflow automation`,
        body: `Automate bounded tasks with explicit tools, permissions, human approval, and audit logs.`,
        link: `/blog/ai-agents-enterprise/`,
        linkLabel: `AI agent architecture`
      },
      {
        title: `Evaluation and quality`,
        body: `Create golden sets, task metrics, regression tests, and human review so releases improve rather than drift.`
      },
      {
        title: `AI governance`,
        body: `Define acceptable use, data handling, vendor review, model risk, and audit evidence aligned to the NIST AI Risk Management Framework.`
      },
      {
        title: `Data foundations`,
        body: `Fix freshness, lineage, quality, and access issues that make AI unreliable before scaling the use case.`
      }
    ],
    processTitle: `A Chicago AI delivery model`,
    processSubtitle: `Local alignment, a focused pilot, and a scale decision backed by evidence.`,
    steps: [
      { title: `Frame`, body: `Meet the business owner, define the user and decision, and set the baseline.` },
      { title: `Prove`, body: `Build the smallest system and test it against real tasks and a golden set.` },
      { title: `Harden`, body: `Add access control, guardrails, monitoring, and human review.` },
      { title: `Scale`, body: `Reuse the pattern and governance for the next use case.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `A pilot your leadership can evaluate`,
    outcomeBody: [
      `Leadership gets evidence: a defined user group, a baseline, evaluation results, cost, and a clear recommendation to scale, revise, or stop.`,
      `Risk is visible before launch. Access control, retrieval boundaries, human approval, logging, and fallback behavior are documented and tested.`,
      `The next AI use case starts faster because the data connectors, evaluation harness, and governance pattern are reusable.`,
      STANDARDS
    ],
    platforms: ['Azure OpenAI', 'OpenAI', 'Anthropic', 'Databricks', 'Snowflake', 'Microsoft Fabric', 'Azure AI Search', 'LangGraph', 'AWS Bedrock', 'Google Vertex AI'],
    proofTitle: `Where to start`,
    proof: [
      ['Knowledge assistant:', 'Ground answers in governed documents with citations and access control.'],
      ['Operations agent:', 'Automate a bounded workflow with human approval and an audit trail.'],
      ['AI readiness:', 'Assess data, use cases, and controls before committing to a platform.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    localTitle: `Chicago AI pilots with local accountability`,
    localBody: [
      `Chicago enterprises are under pressure to show AI progress without creating unmanaged risk. The most common failure is a demo that never reaches a real user because the data, permissions, or evaluation were never solved.`,
      `Our Chicago team works with business and technology leaders to frame a use case, define the evidence required, and build the system with governance from the start. Onsite workshops keep stakeholders aligned; global engineering keeps the delivery moving.`
    ],
    localProof: ['Financial services', 'Healthcare', 'Manufacturing', 'Insurance', 'Professional services'],
    faqTitle: `Chicago AI consulting questions`,
    faq: [
      { q: `Do you offer onsite AI consulting in Chicago?`, a: `Yes. AI readiness workshops, use-case scoring, executive readouts, and evaluation reviews can be delivered onsite in Chicago. Engineering and ongoing support can be hybrid or remote.` },
      { q: `What is a good first AI use case for a Chicago enterprise?`, a: `A good first use case has a clear user, a measurable baseline, accessible source data, and a failure mode the business can tolerate during evaluation. Knowledge assistants, internal search, and bounded operations workflows are common starting points.` },
      { q: `How do you prevent hallucination?`, a: `We ground answers in retrieved source content, require citations, restrict the model to approved sources, evaluate groundedness, and define refusal behavior. No system eliminates hallucination entirely, so the design also makes incorrect answers visible and correctable.` },
      { q: `Do you help with AI governance and policy?`, a: `Yes. We map the use case to your risk framework, define acceptable use and data handling, review vendors, and produce audit evidence. The NIST AI Risk Management Framework is a common reference.` },
      { q: `Where is your Chicago office?`, a: `Performalytic is located at 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, in the Chicago Loop.` }
    ],
    related: [
      { kind: `Service`, title: `AI consulting`, desc: `Strategy, RAG, agents, evaluation, and governance.`, href: `/ai-consulting/` },
      { kind: `Guide`, title: `Enterprise RAG architecture`, desc: `How to design retrieval, citations, access control, and evaluation.`, href: `/blog/enterprise-rag-architecture/` },
      { kind: `Tool`, title: `RAG readiness assessment`, desc: `Score your data, content, evaluation, and governance readiness.`, href: `/tools/rag-readiness-assessment/` },
      { kind: `Hub`, title: `Chicago data consulting`, desc: `Explore all Performalytic services in Chicago.`, href: `/chicago/` }
    ],
    ...CTA
  },
  {
    url: '/chicago/power-bi-consulting/',
    title: `Power BI Consulting in Chicago | Performalytic`,
    description: `Chicago Power BI consulting for semantic model design, DAX performance, report modernization, governance, and Microsoft Fabric migration.`,
    keywords: `Power BI consulting Chicago, Power BI consultant Chicago, DAX performance tuning, semantic model consulting, Fabric migration Chicago`,
    crumb: `Power BI Consulting`,
    city: `Chicago`,
    badge: `Chicago BI delivery`,
    h1: `Power BI Consulting in Chicago`,
    hero: `Make Power BI fast, governed, and worth trusting. Performalytic helps Chicago teams fix slow reports, rebuild semantic models, govern datasets, and plan a Microsoft Fabric migration without disrupting the business.`,
    stats: STATS,
    visualLabel: `Power BI blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'Model pattern', value: 'Star schema' },
      { label: 'Measures', value: 'Governed' },
      { label: 'Refresh', value: 'Monitored' },
      { label: 'Migration', value: 'Fabric-ready' }
    ],
    meterLabel: 'Model health path',
    meterValue: 'Assessed',
    meterWidth: '78%',
    serviceName: `Power BI Consulting`,
    serviceType: `Power BI model design, DAX performance, report modernization, governance, and Fabric migration`,
    quickTitle: `What does a Power BI consultant fix first?`,
    quickAnswer: `A Power BI consultant usually starts with the semantic model, because most slow or inconsistent reports trace back to model design, DAX, refresh strategy, or duplicated logic. Performalytic reviews the model, measures, refresh, security, and report layer, then fixes the highest-impact issues first. Chicago teams can meet us onsite for discovery and review, with engineering delivered through our global centers.`,
    keyFacts: [
      `Chicago HQ at 111 W. Jackson Blvd, Suite 1700.`,
      `Semantic model and star-schema review.`,
      `DAX performance tuning and measure governance.`,
      `Refresh, gateway, row-level security, and deployment pipeline review.`,
      `Microsoft Fabric migration planning and execution.`
    ],
    table: [
      ['Power BI health check', '1-2 weeks', 'Model review, performance findings, and fix plan'],
      ['Semantic model rebuild', '4-8 weeks', 'Governed model, measures, and report migration'],
      ['Managed BI', 'Ongoing', 'Release cadence, refresh monitoring, and enablement']
    ],
    capLabel: `Capabilities`,
    capTitle: `Fix the model before redesigning the report`,
    capSubtitle: `Most Power BI problems are model and process problems, not chart problems.`,
    capabilities: [
      {
        title: `Power BI health check`,
        body: `Review the semantic model, DAX, refresh, gateway, security, and report layer. Rank issues by user impact and effort.`
      },
      {
        title: `Semantic model design`,
        body: `Build a star schema with conformed dimensions, clean relationships, and measures that behave consistently across reports.`,
        link: `/products/enterprise-data-modeling/`,
        linkLabel: `Data modeling with 4DAlert`
      },
      {
        title: `DAX performance tuning`,
        body: `Find expensive measures, fix iterators and filters, reduce model size, and set performance budgets for critical pages.`
      },
      {
        title: `Report modernization`,
        body: `Consolidate duplicate reports, improve navigation and accessibility, and retire content that no longer supports a decision.`,
        link: `/bi-integration/`,
        linkLabel: `BI integration services`
      },
      {
        title: `Governance and deployment`,
        body: `Use deployment pipelines, endorsed datasets, sensitivity labels, and row-level security to make releases predictable.`
      },
      {
        title: `Microsoft Fabric migration`,
        body: `Assess what moves to Fabric, what stays in Power BI, and how to migrate without breaking refresh or security.`
      }
    ],
    processTitle: `A Power BI delivery model`,
    processSubtitle: `Measure first, fix the model, then modernize the report layer.`,
    steps: [
      { title: `Assess`, body: `Profile the model, DAX, refresh, security, and usage. Identify the reports users wait on.` },
      { title: `Fix`, body: `Resolve the highest-impact model and performance issues before adding new content.` },
      { title: `Modernize`, body: `Rebuild or consolidate reports on the governed model and retire duplicates.` },
      { title: `Operate`, body: `Monitor refresh, usage, and performance, and run a release cadence.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `Reports that open quickly and agree with each other`,
    outcomeBody: [
      `Users get faster reports and consistent numbers because the logic lives in a governed semantic model rather than in dozens of report-level calculations.`,
      `The BI team gets a release process, refresh monitoring, and ownership so problems are caught before an executive meeting.`,
      `Fabric migration becomes a sequence of controlled moves instead of a flag day.`,
      STANDARDS
    ],
    platforms: ['Power BI', 'Microsoft Fabric', 'Azure Synapse', 'SQL Server', 'Snowflake', 'Databricks', 'Azure Data Factory', 'SAP'],
    proofTitle: `Where to start`,
    proof: [
      ['Slow reports:', 'Profile the slowest pages and fix the measures and relationships behind them.'],
      ['Metric conflict:', 'Move shared logic into the semantic model and endorse the dataset.'],
      ['Refresh failure:', 'Review gateway, credentials, capacity, and source latency before changing the schedule.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    localTitle: `Chicago Power BI expertise, onsite when it matters`,
    localBody: [
      `Many Chicago teams have years of Power BI content but no clear model ownership. Reports accumulate, measures duplicate, refresh fails quietly, and users stop trusting the numbers.`,
      `We start with a health check and a prioritized fix plan, then work through the model, DAX, and report layer. Discovery and reviews can happen onsite in Chicago, while engineering and monitoring run through our global delivery model.`
    ],
    localProof: ['Financial services', 'Healthcare', 'Manufacturing', 'Logistics', 'Retail'],
    faqTitle: `Chicago Power BI questions`,
    faq: [
      { q: `Do you offer onsite Power BI consulting in Chicago?`, a: `Yes. Health checks, model reviews, workshops, and executive readouts can be delivered onsite in Chicago. Build, tuning, and ongoing support can be hybrid or remote.` },
      { q: `Why is our Power BI report slow?`, a: `Common causes include a wide or snowflaked model, expensive DAX iterators, too many visuals on a page, inefficient relationships, and refresh or capacity limits. A health check profiles the model and the slowest pages to find the actual cause before changing anything.` },
      { q: `Can you migrate our reports to Microsoft Fabric?`, a: `Yes. We assess the semantic models, data sources, refresh, security, and report dependencies, then define a migration sequence. The goal is to move capability without breaking refresh, row-level security, or user access.` },
      { q: `Do you build new reports or fix existing ones?`, a: `Both. Many engagements start with a health check and a focused fix, then move into rebuilding or consolidating reports on a governed model. We avoid redesigning a report when the underlying model is the real problem.` },
      { q: `Where is your Chicago office?`, a: `Performalytic is located at 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, in the Chicago Loop.` }
    ],
    related: [
      { kind: `Service`, title: `BI integration`, desc: `Connect BI tools, semantic models, and governed data sources.`, href: `/bi-integration/` },
      { kind: `Guide`, title: `How to choose a BI platform`, desc: `A practical comparison framework for analytics platform decisions.`, href: `/blog/choose-right-analytics-platform/` },
      { kind: `Tool`, title: `Data ROI calculator`, desc: `Estimate the value of a data or analytics initiative.`, href: `/tools/data-roi-calculator/` },
      { kind: `Hub`, title: `Chicago data consulting`, desc: `Explore all Performalytic services in Chicago.`, href: `/chicago/` }
    ],
    ...CTA
  },
  {
    url: '/chicago/data-engineering/',
    title: `Data Engineering Consulting in Chicago | Performalytic`,
    description: `Chicago data engineering consulting for pipelines, database DevOps, cloud migration, observability, and platform cost control.`,
    keywords: `data engineering consulting Chicago, data pipeline consultant Chicago, database DevOps Chicago, cloud data migration Chicago`,
    crumb: `Data Engineering`,
    city: `Chicago`,
    badge: `Chicago data engineering`,
    h1: `Data Engineering Consulting in Chicago`,
    hero: `Build data pipelines and platform operations that hold up under real Chicago workloads. Performalytic delivers pipeline engineering, database DevOps, migration, observability, and cost control for enterprise data teams.`,
    stats: STATS,
    visualLabel: `Chicago engineering blueprint`,
    visualTag: `2026`,
    visualMetrics: [
      { label: 'Pipelines', value: 'Tested in CI' },
      { label: 'Schema changes', value: 'Reviewed' },
      { label: 'Observability', value: 'End-to-end' },
      { label: 'Migration', value: 'Parallel run' }
    ],
    meterLabel: 'Platform coverage',
    meterValue: 'Phased',
    meterWidth: '80%',
    serviceName: `Data Engineering`,
    serviceType: `Data pipelines, database DevOps, cloud migration, observability, and platform cost control`,
    quickTitle: `What does a Chicago data engineering team deliver?`,
    quickAnswer: `A Chicago data engineering team builds and operates the pipelines, schemas, and platforms that move and protect enterprise data. Performalytic delivers pipeline engineering, database CI/CD, cloud migration, observability, and cost control from our Chicago office and global delivery centers. We start with the data flow that creates the most business risk, then extend the same tested pattern across the estate.`,
    keyFacts: [
      `Chicago HQ at 111 W. Jackson Blvd, Suite 1700.`,
      `Batch, streaming, and reverse ETL pipeline delivery.`,
      `Database CI/CD, schema review, and rollback controls.`,
      `Migration with parallel runs and reconciliation.`,
      `Observability, cost control, and managed operations.`
    ],
    table: [
      ['Engineering assessment', '2-4 weeks', 'Pipeline map, risk register, and roadmap'],
      ['Build or migrate', '6-12 weeks', 'Tested pipelines, release controls, and cutover'],
      ['Operate', 'Ongoing', 'SLOs, monitoring, cost review, and improvement']
    ],
    capLabel: `Capabilities`,
    capTitle: `Engineering for pipelines, schemas, and platforms`,
    capSubtitle: `The goal is not more pipelines. It is data that arrives on time, changes safely, and costs what it should.`,
    capabilities: [
      {
        title: `Pipeline engineering`,
        body: `Batch, streaming, and reverse ETL pipelines with tests, lineage, replay, and backfill.`,
        link: `/data-engineering-devops/`,
        linkLabel: `Data engineering and DevOps`
      },
      {
        title: `Database DevOps`,
        body: `Schema diff, migration review, environment promotion, and rollback for relational and cloud warehouses.`,
        link: `/blog/database-ci-cd-pipeline/`,
        linkLabel: `Database CI/CD guide`
      },
      {
        title: `Cloud data migration`,
        body: `Move warehouses and ETL to Snowflake, Databricks, Fabric, or cloud-native stacks with parallel runs and reconciliation.`
      },
      {
        title: `Data observability`,
        body: `Freshness, volume, schema, and quality checks with alert routing and named ownership.`,
        link: `/blog/data-quality-framework/`,
        linkLabel: `Data quality framework`
      },
      {
        title: `Platform cost control`,
        body: `Profile warehouse spend, isolate workloads, and tune jobs against a measured baseline.`
      },
      {
        title: `Managed data operations`,
        body: `Run the platform after launch with SLOs, incident response, release cadence, and continuous improvement.`
      }
    ],
    processTitle: `A Chicago engineering delivery model`,
    processSubtitle: `Local discovery, disciplined engineering, and a controlled cutover.`,
    steps: [
      { title: `Assess`, body: `Map pipelines, schemas, deployment paths, and incident history.` },
      { title: `Design`, body: `Define the target architecture, test strategy, and rollback rules.` },
      { title: `Build`, body: `Deliver a tested vertical slice, then extend the pattern across domains.` },
      { title: `Operate`, body: `Run SLOs, monitor quality and cost, and improve with evidence.` }
    ],
    outcomeLabel: `Outcomes`,
    outcomeTitle: `Data delivery the business can plan around`,
    outcomeBody: [
      `Releases become predictable because schema and pipeline changes move through automated checks and a documented rollback path.`,
      `Incidents are detected earlier and diagnosed faster because freshness, volume, schema, and quality signals are connected to ownership.`,
      `Migration risk drops when parallel runs and reconciliation prove the new platform before cutover.`,
      STANDARDS
    ],
    platforms: ['Snowflake', 'Databricks', 'Microsoft Fabric', 'dbt', 'Airflow', 'Azure Data Factory', 'AWS', 'Azure', 'GCP', 'SQL Server', 'PostgreSQL', 'Oracle', 'SAP'],
    proofTitle: `Where to start`,
    proof: [
      ['Migration:', 'Run the new platform in parallel and reconcile before cutover.'],
      ['Release risk:', 'Add schema diff and migration review to the highest-change database.'],
      ['Cost:', 'Profile warehouse spend and isolate the workloads that drive it.']
    ],
    proofHref: `/case-studies/`,
    proofLink: `See customer results`,
    localTitle: `Chicago data engineering with delivery accountability`,
    localBody: [
      `Chicago enterprises run complex estates: ERP and CRM systems, legacy warehouses, cloud platforms, and a growing set of operational data stores. The engineering problem is rarely a single pipeline. It is the release process, ownership, and observability around the whole estate.`,
      `Our Chicago team works onsite with platform and business owners to map the estate and agree on the first high-risk flow. Engineering then runs through our global centers, with local reviews at each milestone.`
    ],
    localProof: ['Financial services', 'Healthcare', 'Manufacturing', 'Logistics', 'Retail'],
    faqTitle: `Chicago data engineering questions`,
    faq: [
      { q: `Do you offer onsite data engineering consulting in Chicago?`, a: `Yes. Discovery, architecture reviews, and cutover planning can be delivered onsite in Chicago. Build, operations, and 24x7 support can be hybrid or remote.` },
      { q: `Can you migrate our warehouse without downtime?`, a: `In most cases we can minimize downtime with parallel runs, change data capture, compatibility views, and a phased cutover. The exact approach depends on data volume, source systems, and how the business uses the warehouse.` },
      { q: `Do you build pipelines or manage them too?`, a: `Both. Some clients need a pipeline or migration delivered; others want ongoing operations with SLOs, monitoring, incident response, and cost review. We scope either model.` },
      { q: `How do you control cloud data platform costs?`, a: `We establish a cost baseline, attribute spend to workloads and teams, tune the highest-cost queries and jobs, and add guardrails. Cost is reviewed alongside performance so savings do not create new reliability problems.` },
      { q: `Where is your Chicago office?`, a: `Performalytic is located at 111 W. Jackson Blvd, Suite 1700, Chicago, IL 60604, in the Chicago Loop.` }
    ],
    related: [
      { kind: `Service`, title: `Data engineering and DevOps`, desc: `Pipelines, database CI/CD, observability, and platform operations.`, href: `/data-engineering-devops/` },
      { kind: `Guide`, title: `Schema drift: causes and fixes`, desc: `Why environments diverge and how to detect drift early.`, href: `/blog/schema-drift/` },
      { kind: `Product`, title: `4DAlert Schema Compare`, desc: `Compare environments, detect drift, and generate migrations.`, href: `/products/schema-compare/` },
      { kind: `Hub`, title: `Chicago data consulting`, desc: `Explore all Performalytic services in Chicago.`, href: `/chicago/` }
    ],
    ...CTA
  }
];

module.exports = { services, locals };
