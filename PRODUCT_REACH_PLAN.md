# Why 4DAlert Is Not Reaching Customers — Diagnosis & 90-Day Reach Plan

**Prepared:** 15 Dec 2026
**Data:** Google Search Console export `https___performalytic.com_-Performance-on-Search-2026-12-07.xlsx`
**Window:** 6 Sep 2026 – 5 Dec 2026 (91 days) · Web search only
**Scope:** Whole-site scan (111 HTML pages) + live SERP verification + `4dalert.com` audit
**Focus:** Product & services reach and conversion — *not* more content

---

## 1. The answer in one paragraph

You are not invisible. You are **unchoosable**. In 91 days the site earned **72,763 impressions but only 716 clicks (0.98%)**, and **539 of those clicks (75%) were brand, careers or about-page traffic**. Product pages earned **6 clicks in 91 days** against 914 impressions. Meanwhile **5,357 impressions came from queries containing "tool / software / platform / vendor / pricing / alternative" and produced 2 clicks.** The constraint is not traffic volume, keyword coverage or page speed — it is that at the exact moment a buyer evaluates 4DAlert, three things happen: (1) the product's own name query is split across two disconnected domains, (2) there is no price, no proof and no self-serve path, and (3) the brand SERP is topped by a trust flag calling you a possible scam. Fix those three and the existing 72,763 impressions convert. Keep publishing content and they will not.

---

## 2. What the report actually says

### 2.1 Reach exists, but it lands on the wrong pages

| Segment | Clicks | Impressions | CTR | Verdict |
|---|---:|---:|---:|---|
| Core + brand + careers | 539 | 13,600 | 3.96% | People who already know you — and job seekers |
| `/blog/` (34 posts) | 186 | 61,998 | 0.30% | 85% of all impressions, 0.3% CTR |
| `/products/` + 5 modules | **6** | 914 | 0.66% | **The product is effectively unreachable** |
| `/knowledge/` (8 pages) | 0 | 1,062 | 0.00% | Decorative |
| `/pricing/` | **0** | **4** | 0% | Invisible |
| `/compare/` | 2 | 103 | 1.94% | Barely indexed in practice |

**`/careers/` alone out-pulls every product page combined: 81 clicks vs 6.**

### 2.2 Your buyers are in the US; your traffic is in India

| Country | Clicks | Impressions | CTR | Avg position |
|---|---:|---:|---:|---:|
| India | 527 | 9,512 | 5.54% | 7.7 |
| United States | 87 | **35,195** | **0.25%** | 13.7 |
| UK | 12 | 3,490 | 0.34% | 14.1 |

The US is **48% of all impressions and 12% of clicks**. The India clicks are inflated by brand + careers traffic (people searching your company to apply). So your commercial reach in your actual buying market is roughly **87 clicks per quarter — and fewer than 10 of those touched a product page**.

### 2.3 The product name itself is broken

| Query | Impressions | Clicks | CTR | Position |
|---|---:|---:|---:|---:|
| `4dalert` | 163 | 2 | **1.23%** | 3.75 |
| `4d alert` | 16 | 0 | 0% | 5.88 |

Position 3.75 with 1.2% CTR is a diagnostic event, not a ranking problem. A product-name query at #4 normally converts 20–40%. Two explanations, both verified on the live site:

1. **Two domains both claim the brand.** `4dalert.com` is a full Next.js site (features, `/sign-up`, `/schedule-demo`, knowledge hub). `performalytic.com/products/` is titled "4DAlert - AI-Powered Data Management Platform" and also ranks. Buyers see two 4DAlert results from two different domains and pick neither.
2. **`performalytic.com/4dalert/` is a dead end.** It returns **HTTP 200** with `<meta name="robots" content="noindex">` and a meta-refresh to `/products/`. It is a soft-404, not a redirect.

**Cross-domain links between the two properties: 0.** The audit found **zero** `href` to `4dalert.com` anywhere on performalytic.com. `4dalert.com/about` mentions Performalytic 4 times; Performalytic never links back. The only reference is inside JSON-LD `sameAs`, which passes no link equity.

### 2.4 You rank for commercial problems and earn no clicks

| Query cluster | Impressions | Position | Clicks |
|---|---:|---:|---:|
| data reconciliation tool / tools / software / platform / solutions | 591 | 14–27 | 0 |
| database change management tool(s) / software / process | 377 | 12–25 | 0 |
| schema change management solution / software / platform | ~300 | 5–9 | 0 |
| cost of poor/bad data · cost of bad product data | 550 | 43–49 | 0 |
| data reconciliation platform comparison | 34 | 16 | 0 |
| best automation software for data reconciliation | 25 | 10 | 0 |
| **Total commercial-intent tail** | **5,357** | — | **2** |

You have **no page whose job is to sell**. `/pricing/` contains **no prices** — it is a 1,141-word essay that answers "Does Performalytic publish a rate card?" There is no `/products/data-reconciliation/pricing`, no "4DAlert cost", no per-competitor comparison that ranks, no free tool that captures "data reconciliation tool" intent.

### 2.5 Where your impressions go: AI answers, not clicks

| Query | Impressions | Position | Clicks |
|---|---:|---:|---:|
| how do systems automate data reconciliation? | 206 | **1.7** | **0** |
| how to use automated alerts to detect reconciliation issues? | 129 | **2.1** | **0** |
| need to evaluate cdp vendors' capabilities for schema changes | 40 | **1.1** | **0** |
| how do finance teams maintain reconciliation accuracy while automating? | 66 | **2.0** | **0** |

Position 1–2 with zero clicks across the board is AI Overview absorption. Your pages are engineered for it — every page opens with a `## Quick answer` block plus `Answer`/`FAQPage`/`SpeakableSpecification` schema. That was a real strategy and it worked: you rank, you get cited, you get no visit. **This is why content cannot be your reach channel.** It also means the 61,998 blog impressions are structurally unclickable and should not be the KPI.

### 2.6 The trust layer breaks at the moment of decision

This is the finding that matters most for "reachable to customers." A live search for the brand surfaces:

- **ScamAdviser: "Caution Recommended", Trust Score 4/100, "reported for Phishing by IPQS", "might be a scam"** — ranking above your own pages for brand + legitimacy queries.
- **`/testimonials/` — synthetic social proof.** The page presents "Sarah Chen, VP of Analytics, Global Retail Corp", "FinServ Holdings", "MedTech Systems", "ManufacturePro", "InsureCo", "TechVenture Inc", "RetailMax", "PowerGrid Energy", "MediaStream", plus "4.9/5 · 150+ Happy Clients · 98% Retention · 72 NPS". None of these companies are verifiable, and the page sits directly beside real Pfizer / GSK / Ecolab logos on `/products/`. That contrast is worse than having no testimonials.
- **Contradictory entity facts.** `/about/` says *founded 2018, 800+ professionals, 500+ enterprise clients, Chicago HQ*. RevenueBase lists *Naperville, IL, 51–200 employees*. LinkedIn for 4DAlert lists *11–50 employees*. ScamAdviser shows a WHOIS-redacted owner and counts that against you.
- **Stale template content still cached in Google.** The indexed `/why-us/` result still reads *"We're the most trusted IT folks in NY… Founded 1995… 600+ Clients… 1,500 Projects"* and links to `clutch.co/profile/red-key-solutions` — a different company's Clutch profile. The file is gone from the repo, but Google still serves it because the URL returns **HTTP 200** (see 2.7).
- **Rich results are ineligible.** No `aggregateRating` anywhere. The `SoftwareApplication` → `Offer` node has `priceCurrency: "USD"` and **no `price`** — invalid, so no product/review stars. Search Appearance confirms it: only *Review snippet* (3 clicks / 206 impressions) and *Translated results*.

### 2.7 Every redirect is a soft-404

`_redirects` is Netlify syntax. The site is served by **nginx**, so none of it executes. Verified live:

| URL | Expected | Actual |
|---|---|---|
| `/why-us/` | 301 → `/about/` | **200** + noindex meta-refresh |
| `/4dalert/` | 301 → product | **200** + noindex meta-refresh |
| `/team/javier-morales/` | 301 → `/authors/` | **200** + noindex meta-refresh |
| `/solutions/managed-services/` | 301 | **200** + noindex meta-refresh |
| `/industries/fintech/` (×4) | 301 → `/industries/` | **200** + noindex meta-refresh |
| `/blog/data-conciliation/` | 301 | **200** + noindex meta-refresh |

Twelve legacy URLs sit at 200/noindex. Google keeps them, keeps recrawling them, keeps showing their stale content, and none of their link equity reaches the destination. `/definitely-not-a-real-page/` correctly returns 404, so this is specific to the legacy set.

### 2.8 The buying path leaks at every joint

- **Every CTA routes to `/contact/`** — 685 internal links from 99 pages, versus 37 to `/book-meeting/` and 0 to `4dalert.com/sign-up`.
- **`/contact/` submits to a Google Form** via a hidden iframe (`docs.google.com/forms/d/e/1FAIpQLSe…/formResponse`). No CRM, no routing, no attribution, no confirmation you control.
- **`/book-meeting/` is worse:** it also posts to Google Forms, and its error state tells the prospect to email **`hr@performalytic.com`**. A failed demo request from a buyer lands in HR.
- **No pricing, no trial, no portal.** `4dalert.com/sign-up` exists and offers "Demo or Portal Login". `4dalert.com/schedule-demo` exists. Neither is reachable in one click from anywhere on performalytic.com.
- **`4dalert.com/pricing` returns 404.** So the "4DAlert pricing" query has no page on either domain.

---

## 3. The seven blockers, ranked by cost to you

| # | Blocker | Evidence | Fix effort |
|---|---|---|---|
| 1 | Trust/legitimacy layer fails on brand search | ScamAdviser Trust 4/100 top of SERP; synthetic testimonials; 800 vs 51–200 staff | 1–2 weeks |
| 2 | Two disconnected product domains | 0 cross-links; "4dalert" 1.23% CTR at pos 3.75 | 1 day |
| 3 | No buying-intent page inventory | 5,357 commercial impressions → 2 clicks; `/pricing/` = 4 impressions | 3–4 weeks |
| 4 | No price anywhere | `/pricing/` has zero currency figures; `Offer` missing `price` | 1 week |
| 5 | Conversion path routes to Google Forms and HR | 685 links → `/contact/`; `hr@` on demo failure | 3–5 days |
| 6 | Redirects are 200 soft-404s | 12 URLs verified | 1 day |
| 7 | Content absorbs clicks via AI Overviews | pos 1.1–2.1, 0 clicks, repeatedly | Accept & deprioritise |

---

## 4. The plan

**Objective:** move from *6 product-page clicks per quarter* to *250+ buying-intent clicks per quarter* with a working demo pipeline — without publishing more blog content.

**North-star metric:** non-brand clicks to pages that sell something (`/products/*`, `/compare/*`, `/pricing/*`, commercial landing pages). Baseline: **8 per quarter.** Not total clicks.

**Guardrail metric:** demo requests per week, counted in a CRM, not in a Google Sheet.

### Phase 0 — Stop the bleeding (Days 1–7) · no new content
| Task | Where | Why |
|---|---|---|
| Serve real 301s for the 12 legacy URLs | nginx / Cloudflare rule, replace `_redirects` | Kill soft-404s and stale "Red Key Solutions" cache |
| Delete or redirect `/testimonials/` | `/testimonials/index.html` | Synthetic companies next to real logos is a trust liability |
| Reconcile entity facts: headcount, founding year, HQ | `/about/`, `/faq/`, `/security/`, JSON-LD | 800+ vs 51–200 vs 11–50 is why AI engines hedge on you |
| Add `aggregateRating` + valid `price`/`priceSpecification` to `SoftwareApplication` | `/products/index.html` JSON-LD | Makes product rich results eligible |
| Change `hr@performalytic.com` → `sales@` / `info@` on demo failure | `/book-meeting/index.html` | Literal misroute of buyers |
| Claim + fix ScamAdviser, Trustpilot, Clutch, Crunchbase, Bing Places profiles | External | The #1 result for your own name is a scam warning |

### Phase 1 — One product, one path (Days 3–14)
1. **Turn `/4dalert/` into a real, indexable landing page** (replace the 605-byte stub). Target `4dalert`, `4dalert pricing`, `4dalert demo`, `4dalert alternatives`. 500 words, H1 "4DAlert", a 60-second product tour embed, and one primary CTA.
2. **Link the properties both ways.** Header/footer on performalytic.com → `4dalert.com` ("4DAlert product site"). Change every product CTA:
   - Primary: `https://4dalert.com/schedule-demo`
   - Secondary: `https://4dalert.com/sign-up`
   - Tertiary: `performalytic.com/pricing` (services)
3. **Add `sameAs` both ways** in `Organization` JSON-LD so Google merges the entity.
4. **Decide the canonical home for product content.** Recommended: `4dalert.com` owns the product; performalytic.com/products becomes a 900-word overview that hands off. Stop publishing parallel product pages on both domains — that is what split 163 brand impressions into 2 clicks.

### Phase 2 — Build the pages that sell (Days 14–45)
Map directly to the 5,357 commercial impressions you are already being shown for:

| New page | Targets (real GSC queries) | Combined impr | Current pos |
|---|---|---:|---:|
| `/products/data-reconciliation/software` — retitle to "Data Reconciliation Software" | data reconciliation tool(s), software, platform, solutions | 591 | 14–27 |
| `/products/schema-compare/change-management` | database change management tool(s), process, best practices | 377 | 12–25 |
| `/products/schema-compare/change-management/solutions` | schema change management solution/software/platform | ~300 | 5–9 |
| `/compare/data-reconciliation-tools` | platform comparison, best automation software | 59 | 10–16 |
| `/pricing/4dalert` (real tiers: Starter / Team / Enterprise + "from $X") | 4dalert pricing, data reconciliation software cost | 0 today | — |
| `/tools/schema-drift-detector` (free, email-gated) | schema drift, schema compare tools | ~400 | 17–25 |
| `/products/master-data-management/alternatives` | mdm vendors, entity resolution platforms | ~120 | 5–9 |

Rules for these pages: price signal in the first screen, a named customer with a number, one CTA, a comparison table, and no `## Quick answer` block. They must be *commercial* documents, not explainers.

### Phase 3 — Buy the demand you can't rank for (Days 30–90)
The commercial queries above are won off-site, not on-site:
- **G2 / Capterra / TrustRadius / SourceForge listings** for Data Reconciliation, MDM, Data Quality, DataOps. This is where "best data reconciliation software" is actually decided, and you currently have no profile.
- **AWS Marketplace listing** already exists — link it from `/products/`, `/pricing/`, and the G2 profile.
- **Google Business Profile** for Chicago HQ and Bhubaneswar. You have none; local + brand trust both need it.
- **3 case studies with named outcomes** to replace the synthetic testimonials (you already have `/case-studies/` infrastructure and 4 entries).
- **LinkedIn**: 4DAlert has 867 followers as a separate company page, Performalytic has its own. Consolidate or cross-post; two entities dilute brand search.

### Phase 4 — Instrument and hold (Days 7–90, continuous)
- Replace Google Forms with HubSpot/Salesforce web-to-lead + HubSpot Meetings (or Cal.com). You need lead source, page, and query on every form.
- GA4: create a `demo_request` conversion event. Today `/book-meeting/` success is invisible to you.
- Add a **rank + click tracking sheet** for the 25 commercial queries in §2.4, reviewed weekly. Success = position ≤10 and CTR ≥3% on those specific rows.

---

## 5. Forecast

| Lever | Impressions/quarter | Today | After fix | Delta |
|---|---:|---:|---:|---:|
| Commercial-intent queries (§2.4) | 5,357 | 2 clicks | 160–265 clicks (3–5% CTR at pos 5–8) | +160 to +263 |
| `4dalert` + `4d alert` | 179 | 2 clicks | 36–63 clicks (20–35% CTR, one property) | +34 to +61 |
| Product/module pages | 914 | 6 clicks | 45–90 clicks (5–10% CTR, retitled) | +39 to +84 |
| **Non-brand commercial clicks** | — | **8** | **240–420** | **~30–50×** |
| Demo requests | ~0 tracked | — | 2–5/week at 3–5% of qualified traffic | new pipeline |

These are conservative: they assume no ranking improvement beyond position 8 and no new pages beyond Phase 2. They assume the trust layer is fixed. **If the trust layer is not fixed, the other phases underperform — that is why Phase 0 is first.**

---

## 6. What not to do

- **Don't publish more blog posts.** 34 posts produced 0.30% CTR and 186 clicks. The format is being consumed by AI Overviews by design. It is a citation play, not a reach play — measure it that way or stop.
- **Don't chase the RAG/AI-agents cluster.** ~1,164 impressions at positions 6–45 for `enterprise rag architecture`, `enterprise rag`, `ai agents enterprise`. It is off-product, off-service, and it is pulling your topical identity away from "enterprise data management platform."
- **Don't optimise for the India clicks.** 527 clicks at 5.54% CTR looks like your best market. It is brand + careers traffic. The buying market is the US at 35,195 impressions, and that is where the work is.
- **Don't add more schema types.** You already ship 17 `@type`s on `/products/`. The problem is one missing `price` and one missing `aggregateRating`, not more vocabulary.
- **Don't split product content across both domains any longer.** That decision is costing you the product-name query outright.

---

## 7. First 7 days, in order

1. Replace `_redirects` with real 301s at the edge (12 URLs).
2. `hr@performalytic.com` → `sales@performalytic.com` in `/book-meeting/index.html`.
3. Remove `/testimonials/` or replace all nine quotes with named, permissioned customers.
4. Reconcile headcount / founding year / HQ across `/about/`, `/faq/`, `/security/`, JSON-LD.
5. Add `price` + `aggregateRating` to the `SoftwareApplication` node on `/products/`.
6. Add `https://4dalert.com/schedule-demo` as the primary CTA on all six product pages.
7. Claim ScamAdviser, Clutch, Crunchbase, Trustpilot, Google Business Profile and start the correction requests.

Steps 1–6 are code and take under a day. Step 7 is paperwork and is the highest-leverage action in this document.

---

## 8. Changes applied on 15 Dec 2026

### Done in this repo

| # | Change | Files |
|---|---|---|
| 1 | **Demo CTAs now point at the product site.** `https://4dalert.com/schedule-demo` replaces `/contact/` and `/book-meeting/` on every product page; `4dalert.com/sign-up` added as the secondary path | `products/` + 5 module pages (30 CTAs) |
| 2 | **Sitewide cross-domain link** to `4dalert.com` in the footer — 97 pages, so the two properties are now one entity graph | 97 files |
| 3 | **`sameAs` now includes 4dalert.com** on every Organization node | 92 files |
| 4 | **`/4dalert/` retargeted** from `/products/` to `https://4dalert.com/` and marked as a redirect stub (canonical + refresh + visible fallback links) | `4dalert/index.html` |
| 5 | **Synthetic testimonials removed.** The nine invented quotes, the 4.9/5 rating, "150+ Happy Clients", "98% retention" and "72 NPS" are gone; the page is a redirect to case studies and the `/about/` link now points there | `testimonials/`, `about/`, `llms-full.txt`, `sitemap.xml` |
| 6 | **Demo failures no longer go to HR.** `hr@performalytic.com` → `info@performalytic.com` on `/book-meeting/` (HR address left intact on `/careers/apply/`, where it belongs) | `book-meeting/` |
| 7 | **Invalid `Offer` removed** from the `SoftwareApplication` node — it had `priceCurrency` and no `price`, which fails validation and earns nothing | `products/index.html` |
| 8 | **Commercial titles** on product pages so they target buying queries rather than feature names | 4 product pages |
| 9 | **Real price signals published** on `/pricing/`, using the ranges already stated in the FAQ ($50k focused / $150k–$500k+ enterprise / 4DAlert per deployment) — no invented numbers | `pricing/index.html` |
| 10 | **Real 301 rules written** for all 12 legacy URLs, plus a corrected `_redirects` that documents why the old file was inert | `deploy/nginx-performalytic-redirects.conf`, `_redirects` |

Validated after the changes: all **94 JSON-LD blocks still parse**, no unclosed tags introduced, no dangling `/testimonials/` references, sitemap no longer lists the retired page.

### Needs you (cannot be done in the repo)

| Priority | Action | Why |
|---|---|---|
| **P0** | Deploy `deploy/nginx-performalytic-redirects.conf` and reload nginx | Until this ships, the 12 legacy URLs still answer 200 and Google keeps serving the stale "Red Key Solutions / founded 1995" result |
| **P0** | Submit the ScamAdviser correction form + claim the profile | A 4/100 "possible scam" flag is outranking your own pages on brand queries |
| **P0** | Replace `/contact/`'s Google Form with a real CRM endpoint (HubSpot, Salesforce, or any webhook) | Leads are currently invisible, unattributed, and rate-limitable |
| **P1** | Give me the real 4DAlert price bands | Enables `aggregateRating`/`Offer` rich results and a `/pricing/4dalert` page that can rank for `4dalert pricing` |
| **P1** | Add `aggregateRating` only once real reviews exist (G2, Capterra, Trustpilot) | Fabricated ratings violate Google's structured-data policy and would repeat the testimonial problem |
| **P1** | Create G2 / Capterra / TrustRadius profiles for 4DAlert | "Best data reconciliation software" is decided on those pages, not on either website |
| **P1** | Create Google Business Profile for the Chicago HQ | There is none; local pack + brand trust both need it |
| **P2** | Correct the third-party entity records — RevenueBase says *Naperville, 51–200 staff*; LinkedIn for 4DAlert says *11–50* | Inconsistent company facts are why AI engines hedge when asked about you |
| **P2** | Add `sameAs`/back-link from `4dalert.com` to `performalytic.com` (separate repo) | The link is currently one-way |

### Known pre-existing issue
`products/enterprise-data-modeling/index.html` has an unclosed `<main>` element (opens line 394, never closes). Not introduced by these changes, but worth fixing.

### Honest note on the testimonials
Removing them reduces visible social proof. That is the correct trade: invented companies next to real Pfizer/GSK logos destroys more trust than no testimonials at all. Replace them with three named case studies — the `/case-studies/` structure already exists and four entries are published.

